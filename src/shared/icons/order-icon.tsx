import type {HTMLProps} from "react";

type OrderIconProps = HTMLProps<SVGSVGElement> & {
    direction?: "asc" | "desc" | null;
    activeColor?: string;
    inactiveColor?: string;
};

export default function OrderIcon({
                                      direction = null,
                                      activeColor = "#2563EB",
                                      inactiveColor = "#9CA3AF",
                                      ...props
                                  }: OrderIconProps) {
    return (
        <svg
            {...props}
            width="9"
            height="12"
            viewBox="0 0 9 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M4.04145 0L8.0829 4.5H0L4.04145 0Z"
                fill={direction === "asc" ? activeColor : inactiveColor}
            />
            <path
                d="M4.04145 12L8.0829 7.5H0L4.04145 12Z"
                fill={direction === "desc" ? activeColor : inactiveColor}
            />
        </svg>
    );
}
