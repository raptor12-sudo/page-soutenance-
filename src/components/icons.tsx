const s = { width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true } as const;

export const SocialIcon = ({ name }: { name: "LinkedIn" | "Instagram" | "X" | "TikTok" }) => {
  switch (name) {
    case "LinkedIn":
      return (
        <svg {...s} fill="currentColor">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.06c.53-1 1.83-1.75 3.44-1.75 3.7 0 4.2 2.3 4.2 5.3v5.95h-4v-5.3c0-1.3-.03-2.9-1.8-2.9-1.8 0-2.1 1.4-2.1 2.8v5.4h-4v-11z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...s} fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "X":
      return (
        <svg {...s} width={18} height={18} fill="currentColor">
          <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...s} fill="currentColor">
          <path d="M16.6 2h-3.4v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.3V6.5A4.6 4.6 0 0 1 16.6 2z" />
        </svg>
      );
  }
};
