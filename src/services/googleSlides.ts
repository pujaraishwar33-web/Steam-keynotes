import { SlideMeta } from '../data/slidesData';

export interface ExportedSlidesResult {
  presentationId: string;
  title: string;
  url: string;
  slideCount: number;
}

export interface ImportedSlideSummary {
  objectId: string;
  index: number;
  title: string;
  bodyText: string;
  speakerNotes: string;
}

export interface LoadedGooglePresentation {
  presentationId: string;
  title: string;
  url: string;
  slides: ImportedSlideSummary[];
}

export function extractPresentationId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/\/presentation\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return trimmed;
}

function extractTextFromElements(elements: any[] = []): string {
  const chunks: string[] = [];
  for (const el of elements) {
    const textElements = el?.shape?.text?.textElements;
    if (Array.isArray(textElements)) {
      const line = textElements
        .map((te: any) => te?.textRun?.content ?? '')
        .join('')
        .trim();
      if (line) chunks.push(line);
    }
  }
  return chunks.join('\n').trim();
}

export async function fetchGoogleSlidesPresentation(
  accessToken: string,
  presentationIdOrUrl: string
): Promise<LoadedGooglePresentation> {
  const presentationId = extractPresentationId(presentationIdOrUrl);
  if (!presentationId) {
    throw new Error('Please enter a valid Google Slides URL or presentation ID.');
  }

  const res = await fetch(
    `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Failed to load Google Slides presentation (${res.status}).`
    );
  }

  const data = await res.json();
  const rawSlides: any[] = data.slides || [];

  const slides: ImportedSlideSummary[] = rawSlides.map((slide, idx) => {
    const pageElements: any[] = slide.pageElements || [];
    let title = '';
    const bodyParts: string[] = [];

    for (const el of pageElements) {
      const placeholderType = el?.shape?.placeholder?.type;
      const text = extractTextFromElements([el]);
      if (!text) continue;
      if (placeholderType === 'TITLE' || placeholderType === 'CENTERED_TITLE') {
        title = title ? `${title} ${text}` : text;
      } else {
        bodyParts.push(text);
      }
    }

    if (!title && bodyParts.length > 0) {
      title = bodyParts.shift() || `Slide ${idx + 1}`;
    }

    const speakerNotesElements = slide?.slideProperties?.notesPage?.pageElements || [];
    const speakerNotes = speakerNotesElements
      .filter((el: any) => el?.shape?.placeholder?.type === 'BODY')
      .map((el: any) => extractTextFromElements([el]))
      .filter(Boolean)
      .join('\n')
      .trim();

    return {
      objectId: slide.objectId,
      index: idx + 1,
      title: title || `Slide ${idx + 1}`,
      bodyText: bodyParts.join('\n'),
      speakerNotes,
    };
  });

  return {
    presentationId: data.presentationId,
    title: data.title || 'Untitled Presentation',
    url: `https://docs.google.com/presentation/d/${data.presentationId}/edit`,
    slides,
  };
}

export async function exportKeynoteToGoogleSlides(
  accessToken: string,
  slides: SlideMeta[],
  deckTitle = 'STEAM Education Keynote — Durgalaxmi Model Secondary School'
): Promise<ExportedSlidesResult> {
  // 1. Create presentation
  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title: deckTitle }),
  });

  if (!createRes.ok) {
    const errBody = await createRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Failed to create presentation (${createRes.status}).`
    );
  }

  const created = await createRes.json();
  const presentationId: string = created.presentationId;
  const firstDefaultSlideId: string | undefined = created.slides?.[0]?.objectId;

  // 2. Build all 20 slides with deterministic placeholder IDs
  const requests: any[] = [];

  if (firstDefaultSlideId) {
    requests.push({ deleteObject: { objectId: firstDefaultSlideId } });
  }

  slides.forEach((slide, idx) => {
    const slideId = `steam_slide_${idx + 1}`;
    const titleId = `steam_title_${idx + 1}`;
    const bodyId = `steam_body_${idx + 1}`;

    requests.push({
      createSlide: {
        objectId: slideId,
        insertionIndex: idx,
        slideLayoutReference: {
          predefinedLayout: 'TITLE_AND_BODY',
        },
        placeholderIdMappings: [
          {
            layoutPlaceholder: { type: 'TITLE', index: 0 },
            objectId: titleId,
          },
          {
            layoutPlaceholder: { type: 'BODY', index: 0 },
            objectId: bodyId,
          },
        ],
      },
    });

    const fullTitle = `${String(slide.id).padStart(2, '0')}. ${slide.title}`;
    const fullBody = [
      slide.summary,
      '',
      ...slide.bullets.map((b) => `• ${b}`),
    ].join('\n');

    requests.push({
      insertText: {
        objectId: titleId,
        insertionIndex: 0,
        text: fullTitle,
      },
    });

    requests.push({
      insertText: {
        objectId: bodyId,
        insertionIndex: 0,
        text: fullBody,
      },
    });
  });

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errBody = await batchRes.json().catch(() => ({}));
    throw new Error(
      errBody?.error?.message || `Failed to populate slides (${batchRes.status}).`
    );
  }

  // 3. Fetch created presentation to retrieve speakerNotesObjectIds and populate speaker notes
  const refreshedRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (refreshedRes.ok) {
    const refreshed = await refreshedRes.json();
    const noteRequests: any[] = [];
    const createdSlides: any[] = refreshed.slides || [];

    createdSlides.forEach((createdSlide, idx) => {
      const meta = slides[idx];
      const speakerNotesId =
        createdSlide?.slideProperties?.notesPage?.notesProperties?.speakerNotesObjectId;
      if (meta && speakerNotesId) {
        const notesText = [
          `Main Explanation: ${meta.notes.mainExplanation}`,
          `What to Say: ${meta.notes.whatToSay}`,
          `Real-World Example: ${meta.notes.realWorldExample}`,
          `Question for Students: ${meta.notes.questionForStudents}`,
          `Suggested Interaction: ${meta.notes.suggestedInteraction}`,
        ].join('\n\n');

        noteRequests.push({
          insertText: {
            objectId: speakerNotesId,
            insertionIndex: 0,
            text: notesText,
          },
        });
      }
    });

    if (noteRequests.length > 0) {
      await fetch(
        `https://slides.googleapis.com/v1/presentations/${encodeURIComponent(presentationId)}:batchUpdate`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ requests: noteRequests }),
        }
      );
    }
  }

  return {
    presentationId,
    title: deckTitle,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: slides.length,
  };
}
