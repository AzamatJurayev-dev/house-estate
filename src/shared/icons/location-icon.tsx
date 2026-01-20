import type { SVGProps } from "react";

export default function LocationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 12 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8 5.83337C8 6.93794 7.10457 7.83337 6 7.83337C4.89543 7.83337 4 6.93794 4 5.83337C4 4.7288 4.89543 3.83337 6 3.83337C7.10457 3.83337 8 4.7288 8 5.83337Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 0.833374C8.70587 0.833374 11 3.11873 11 5.89131C11 8.70804 8.66851 10.6847 6.515 12.0288C6.35806 12.1192 6.18058 12.1667 6 12.1667C5.81942 12.1667 5.64194 12.1192 5.485 12.0288C3.3355 10.6716 1 8.71778 1 5.89131C1 3.11873 3.29413 0.833374 6 0.833374Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M10 12.8334C10 13.5698 8.20914 14.1667 6 14.1667C3.79086 14.1667 2 13.5698 2 12.8334"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
