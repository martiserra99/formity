/** The icons of the images in .github/images. */

interface IconProps {
  className?: string;
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="12"
      viewBox="0 0 17 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 7h15m-6 -6l6 6 -6 6" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="12"
      viewBox="0 0 17 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 7h-15m6 -6l-6 6 6 6" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="9"
      viewBox="0 0 13 11"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1.5 5.5l3.5 3.5 6.5 -7" />
    </svg>
  );
}

export function Pencil({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 17 17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2 11l10 -10 4 4 -10 10 -5 1zM10 3l4 4" />
    </svg>
  );
}

/** The mark of Formity. */
export function Logo({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 26 26"
      className={className}
    >
      <rect width="26" height="26" rx="4" fill="#00d492" />
      <path
        d="M11.9632 11.8555L11.1456 15.2832L10.7949 16.7523C10.496 18.0045 9.3768 18.8883 8.08909 18.8883H5.93066L7.42561 11.8555H11.9632ZM19.0283 11.8555L18.2998 15.2832H12.5657L13.384 11.8555H19.0283ZM20.0692 7.11133L19.3407 10.539H7.73804L7.99826 9.31481C8.27137 8.02999 9.40574 7.11133 10.7191 7.11133H20.0692Z"
        fill="#050c14"
      />
    </svg>
  );
}
