import type { HTMLProps } from "react";

export default function CancelCircleIcon(props: HTMLProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M19.1608 10.6513C19.1608 6.04889 15.4298 2.31793 10.8275 2.31793C6.2251 2.31793 2.49414 6.04889 2.49414 10.6513C2.49414 15.2536 6.2251 18.9846 10.8275 18.9846C15.4298 18.9846 19.1608 15.2536 19.1608 10.6513Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3271 13.1512L8.32764 8.15125M8.32817 13.1512L13.3276 8.15125"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
