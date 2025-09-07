import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        {...props}
    >
        <path fill="#48AAE6" d="M128 34.5L32 221.5h76.5L128 34.5z" />
        <path fill="#36A875" d="M128 34.5L224 221.5h-76.5L128 34.5z" />
    </svg>
  ),
};
