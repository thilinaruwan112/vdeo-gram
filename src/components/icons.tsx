import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10.66 8.86 14 11.14a.8.8 0 0 1 0 1.72l-3.34 2.28" />
      <path d="M7.46 6.5A5.5 5.5 0 0 1 12 5.5a5.5 5.5 0 0 1 4.54 1" />
      <path d="M4.33 9.71A9.5 9.5 0 0 1 12 5.5a9.5 9.5 0 0 1 7.67 4.21" />
      <path d="M12 20a14.5 14.5 0 0 1-10.3-4.2" />
      <path d="M12 20a14.5 14.5 0 0 0 10.3-4.2" />
    </svg>
  );
}
