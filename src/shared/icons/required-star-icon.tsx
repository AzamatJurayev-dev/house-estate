import type { HTMLProps } from "react";

export default function RequiredStarIcon(props: HTMLProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      width="6"
      height="7"
      viewBox="0 0 6 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.44559 6.54545L2.54005 4.44744L0.770164 5.58594L0.22826 4.64134L2.10752 3.68182L0.22826 2.7223L0.770164 1.7777L2.54005 2.91619L2.44559 0.818182H3.52443L3.42997 2.91619L5.19985 1.7777L5.74176 2.7223L3.86249 3.68182L5.74176 4.64134L5.19985 5.58594L3.42997 4.44744L3.52443 6.54545H2.44559Z"
        fill="#FF4E4E"
      />
    </svg>
  );
}
