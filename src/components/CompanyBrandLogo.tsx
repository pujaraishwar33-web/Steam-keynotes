import React from 'react';

export type CompanyBrandId =
  | 'google'
  | 'youtube'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'whatsapp'
  | 'apple'
  | 'netflix'
  | 'tiktok'
  | 'amazon'
  | 'ycombinator'
  | 'openai'
  | 'nvidia'
  | 'stripe'
  | 'airbnb'
  | 'dropbox'
  | 'gemini'
  | 'grok'
  | 'copilot'
  | 'tesla';

interface CompanyBrandLogoProps {
  brand: CompanyBrandId;
  className?: string;
}

export const CompanyBrandLogo: React.FC<CompanyBrandLogoProps> = ({
  brand,
  className = 'w-16 h-16',
}) => {
  switch (brand) {
    case 'google':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Google logo">
          <path
            fill="#FFC107"
            d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
          />
          <path
            fill="#FF3D00"
            d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
          />
          <path
            fill="#1976D2"
            d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
          />
        </svg>
      );

    case 'youtube':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="YouTube logo">
          <path
            fill="#FF0000"
            d="M43.2,15.3c-0.5-1.8-1.9-3.2-3.7-3.7C36.2,10.7,24,10.7,24,10.7s-12.2,0-15.5,0.9c-1.8,0.5-3.2,1.9-3.7,3.7C3.9,18.6,3.9,24,3.9,24s0,5.4,0.9,8.7c0.5,1.8,1.9,3.2,3.7,3.7c3.3,0.9,15.5,0.9,15.5,0.9s12.2,0,15.5-0.9c1.8-0.5,3.2-1.9,3.7-3.7c0.9-3.3,0.9-8.7,0.9-8.7S44.1,18.6,43.2,15.3z"
          />
          <polygon fill="#FFFFFF" points="20,18.2 30.8,24 20,29.8" />
        </svg>
      );

    case 'facebook':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Facebook logo">
          <circle cx="24" cy="24" r="21" fill="#1877F2" />
          <path
            fill="#FFFFFF"
            d="M30.5,27.1l0.9-5.8h-5.6v-3.8c0-1.6,0.8-3.1,3.3-3.1h2.6v-4.9c0,0-2.3-0.4-4.6-0.4c-4.7,0-7.7,2.8-7.7,8v4.2h-5.1v5.8h5.1v17.4c1.5,0.3,3,0.5,4.6,0.5c0.6,0,1.2,0,1.8-0.1V27.1H30.5z"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Instagram logo">
          <defs>
            <radialGradient id="igBrandGrad" cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#FDF497" />
              <stop offset="10%" stopColor="#FDF497" />
              <stop offset="45%" stopColor="#FD5949" />
              <stop offset="68%" stopColor="#D6249F" />
              <stop offset="92%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#igBrandGrad)" />
          <rect
            x="11.5"
            y="11.5"
            width="25"
            height="25"
            rx="7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
          />
          <circle cx="24" cy="24" r="5.8" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
          <circle cx="31.5" cy="16.5" r="1.7" fill="#FFFFFF" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="LinkedIn logo">
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#0A66C2" />
          <circle cx="14.8" cy="14.5" r="2.7" fill="#FFFFFF" />
          <rect x="12.4" y="19.5" width="4.8" height="16.5" rx="0.6" fill="#FFFFFF" />
          <path
            fill="#FFFFFF"
            d="M21.2,19.5h4.5v2.3h0.1c0.7-1.2,2.2-2.5,4.6-2.5c4.8,0,5.7,3.1,5.7,7.2V36h-4.8v-8.3c0-2-0.1-4.5-2.8-4.5c-2.8,0-3.2,2.2-3.2,4.4V36h-4.8V19.5z"
          />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="WhatsApp logo">
          <path
            fill="#25D366"
            d="M24,4C13,4,4.1,12.9,4.1,23.9c0,3.5,0.9,7,2.7,10L4,44l10.4-2.7c2.9,1.6,6.2,2.4,9.6,2.4h0c11,0,19.9-8.9,19.9-19.9S35,4,24,4z"
          />
          <path
            fill="#FFFFFF"
            d="M34.2,29.5c-0.6-0.3-3.3-1.6-3.8-1.8c-0.5-0.2-0.9-0.3-1.3,0.3c-0.4,0.6-1.4,1.8-1.8,2.2c-0.3,0.4-0.7,0.4-1.2,0.1c-0.6-0.3-2.4-0.9-4.5-2.8c-1.7-1.5-2.8-3.3-3.1-3.9c-0.3-0.6,0-0.9,0.2-1.2c0.3-0.3,0.6-0.7,0.8-1c0.3-0.3,0.4-0.6,0.6-0.9c0.2-0.4,0.1-0.7-0.1-1c-0.1-0.3-1.3-3.1-1.7-4.2c-0.5-1.1-0.9-0.9-1.3-1c-0.3,0-0.7,0-1.1,0s-1,0.1-1.5,0.7c-0.5,0.6-2,1.9-2,4.7s2.1,5.5,2.3,5.8c0.3,0.4,4.1,6.2,9.8,8.7c1.4,0.6,2.4,0.9,3.3,1.2c1.4,0.4,2.6,0.4,3.6,0.2c1.1-0.2,3.3-1.4,3.8-2.7c0.5-1.3,0.5-2.5,0.3-2.7C35.1,29.9,34.7,29.8,34.2,29.5z"
          />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Apple logo">
          <path
            fill="#1D1D1F"
            d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
          />
        </svg>
      );

    case 'netflix':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Netflix logo">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#141414" />
          <path fill="#B20710" d="M15,10h5.5v28H15V10z M27.5,10H33v28h-5.5V10z" />
          <polygon fill="#E50914" points="15,10 20.5,10 33,38 27.5,38" />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="TikTok logo">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#0F0F0F" />
          <path
            transform="translate(0.3,-1.2)"
            fill="#25F4EE"
            d="M28.4,12.5c0.4,3.4,2.8,5.8,6.1,6.1v4.2c-2.2,0.1-4.2-0.6-6.1-1.9v8.4c0,4.8-3.9,8.7-8.7,8.7c-4.8,0-8.7-3.9-8.7-8.7c0-4.7,3.8-8.6,8.5-8.7v4.5c-2.2,0.1-4,2-4,4.2c0,2.3,1.9,4.2,4.2,4.2c2.3,0,4.2-1.9,4.2-4.2V12.5H28.4z"
          />
          <path
            transform="translate(2.7,0.8)"
            fill="#FE2C55"
            d="M28.4,12.5c0.4,3.4,2.8,5.8,6.1,6.1v4.2c-2.2,0.1-4.2-0.6-6.1-1.9v8.4c0,4.8-3.9,8.7-8.7,8.7c-4.8,0-8.7-3.9-8.7-8.7c0-4.7,3.8-8.6,8.5-8.7v4.5c-2.2,0.1-4,2-4,4.2c0,2.3,1.9,4.2,4.2,4.2c2.3,0,4.2-1.9,4.2-4.2V12.5H28.4z"
          />
          <path
            transform="translate(1.5,-0.2)"
            fill="#FFFFFF"
            d="M28.4,12.5c0.4,3.4,2.8,5.8,6.1,6.1v4.2c-2.2,0.1-4.2-0.6-6.1-1.9v8.4c0,4.8-3.9,8.7-8.7,8.7c-4.8,0-8.7-3.9-8.7-8.7c0-4.7,3.8-8.6,8.5-8.7v4.5c-2.2,0.1-4,2-4,4.2c0,2.3,1.9,4.2,4.2,4.2c2.3,0,4.2-1.9,4.2-4.2V12.5H28.4z"
          />
        </svg>
      );

    case 'amazon':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Amazon logo">
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            fontWeight="800"
            fontSize="33"
            fill="#111827"
          >
            a
          </text>
          <path
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
            d="M10.5,33.5 Q24,41.5 37,33.2"
          />
          <path
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M32.8,32.2 L37.8,32.8 L36.1,37.4"
          />
        </svg>
      );

    case 'ycombinator':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Y Combinator logo">
          <rect x="4" y="4" width="40" height="40" rx="8" fill="#F26522" />
          <path
            fill="#FFFFFF"
            d="M15.8,14h4.4l3.8,8.8L27.8,14h4.4l-6.3,13v9h-3.8v-9L15.8,14z"
          />
        </svg>
      );

    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className={className} role="img" aria-label="OpenAI logo">
          <path
            fill="#111827"
            d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z"
          />
        </svg>
      );

    case 'nvidia':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="NVIDIA logo">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#76B900" />
          <path
            fill="#FFFFFF"
            d="M21.2,17.2v-2.6c0.3,0,0.6,0,0.9,0c8.1-0.2,13.4,6.9,13.4,6.9s-5.7,7.9-11.8,7.9c-0.9,0-1.7-0.1-2.5-0.4v-7.2c3.3,0.4,4,1.9,6,5.2l4.4-3.7c0,0-3.2-4.2-8.7-4.2c-0.6,0-1.2,0.1-1.7,0.1v-2z M21.2,10.8v3.8c0.3,0,0.6,0,0.9,0c10.3-0.3,17.1,8.5,17.1,8.5s-7.7,9.4-15.8,9.4c-0.8,0-1.5-0.1-2.2-0.2v2.4c0.6,0.1,1.2,0.1,1.8,0.1c7.5,0,12.9-3.8,18.2-8.3c0.9,0.7,4.5,2.4,5.2,3.1c-5,4.2-16.6,7.6-23.2,7.6c-0.7,0-1.3,0-2-0.1v3.4h-8.8V10.8H21.2z M21.2,29v2.3c-6.9-1.2-8.8-8.3-8.8-8.3s3.3-3.7,8.8-4.3v2.5c0,0-0.1,0-0.1,0c-2.9-0.3-5.2,2.4-5.2,2.4S17.2,27.9,21.2,29z"
            transform="scale(0.82) translate(4.5, 4.5)"
          />
        </svg>
      );

    case 'stripe':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Stripe logo">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#635BFF" />
          <path
            fill="#FFFFFF"
            d="M22.5,19.7c0-1.2,1-1.7,2.6-1.7c2.3,0,5.2,0.7,7.5,1.9v-6.7c-2.5-1-5-1.4-7.5-1.4c-6.1,0-10.2,3.2-10.2,8.5c0,8.3,11.4,7,11.4,10.5c0,1.4-1.2,1.9-2.9,1.9c-2.6,0-5.8-1-8.4-2.5v6.8c2.9,1.2,5.8,1.8,8.4,1.8c6.3,0,10.6-3.1,10.6-8.5C34,21.3,22.5,22.9,22.5,19.7z"
          />
        </svg>
      );

    case 'airbnb':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Airbnb logo">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#FF5A5F" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M24,11.5c-2.5,4.8-9,14.2-9,18.7c0,3.6,2.8,6.3,6.2,6.3c2.3,0,4.3-1.4,5.4-3.3c1.1,1.9,3.1,3.3,5.4,3.3c3.4,0,6.2-2.7,6.2-6.3c0-4.5-6.5-13.9-9-18.7c-0.7-1.4-1.8-2-2.6-2S24.7,10.1,24,11.5z"
          />
          <circle cx="24" cy="27.2" r="2.7" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
        </svg>
      );

    case 'dropbox':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Dropbox logo">
          <polygon fill="#0061FF" points="16,9 6,15.5 16,22 26,15.5" />
          <polygon fill="#0061FF" points="32,9 22,15.5 32,22 42,15.5" />
          <polygon fill="#0061FF" points="6,28.5 16,35 26,28.5 16,22" />
          <polygon fill="#0061FF" points="32,22 22,28.5 32,35 42,28.5" />
          <polygon fill="#0061FF" points="16,37.2 24,32 32,37.2 24,42.5" />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Gemini logo">
          <defs>
            <linearGradient id="geminiSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1C7DFB" />
              <stop offset="55%" stopColor="#8E6AEF" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiSparkGrad)"
            d="M24,4C24.8,14.8,33.2,23.2,44,24C33.2,24.8,24.8,33.2,24,44C23.2,33.2,14.8,24.8,4,24C14.8,23.2,23.2,14.8,24,4Z"
          />
        </svg>
      );

    case 'grok':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Grok logo">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#111827" />
          <circle cx="24" cy="24" r="10.5" fill="none" stroke="#FFFFFF" strokeWidth="3.2" />
          <line
            x1="12.5"
            y1="35.5"
            x2="35.5"
            y2="12.5"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'copilot':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Microsoft Copilot logo">
          <defs>
            <linearGradient id="copilotBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="copilotWarm" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            fill="url(#copilotBlue)"
            d="M17.5,11C12.2,11,8,15.5,8,21v6c0,5.5,4.2,10,9.5,10c4.8,0,8.2-3.4,10.5-8.6L24.5,19C22.9,14.2,20.8,11,17.5,11Z"
          />
          <path
            fill="url(#copilotWarm)"
            d="M30.5,11c5.3,0,9.5,4.5,9.5,10v6c0,5.5-4.2,10-9.5,10c-4.8,0-8.2-3.4-10.5-8.6L23.5,19C25.1,14.2,27.2,11,30.5,11Z"
            opacity="0.92"
          />
          <rect x="19" y="18" width="10" height="12" rx="5" fill="#FFFFFF" />
        </svg>
      );

    case 'tesla':
      return (
        <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Tesla logo">
          <path
            fill="#E82127"
            d="M24,42.5l4.2-23.6c3.9,0,5.2,0.4,5.4,2.2c0,0,2.7-1,4-3c-5.3-2.5-10.5-2.6-10.5-2.6L24,19.4l-3.1-3.9c0,0-5.2,0.1-10.5,2.6c1.3,2,4,3,4,3c0.2-1.8,1.5-2.2,5.4-2.2L24,42.5z M24,12.8c4.4,0,9.5,0.7,14.7,2.8c0.7-1.2,0.9-1.7,0.9-1.7c-5.6-2.2-11.2-3-15.6-3c-4.4,0-10,0.8-15.6,3c0,0,0.3,0.7,0.9,1.7C14.5,13.5,19.6,12.8,24,12.8z"
          />
        </svg>
      );
  }
};
