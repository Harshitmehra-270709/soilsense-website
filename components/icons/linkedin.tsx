import * as React from "react";
import { SVGProps } from "react";

export const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    viewBox="0 0 32 32"
    fill="none"
    {...props}
  >
    <g fill="currentColor">
      <path d="M7.5 5.5C7.5 6.6 6.6 7.5 5.5 7.5C4.4 7.5 3.5 6.6 3.5 5.5C3.5 4.4 4.4 3.5 5.5 3.5C6.6 3.5 7.5 4.4 7.5 5.5Z" />
      <path d="M3.5 9.5H7.5V28.5H3.5V9.5Z" />
      <path d="M16.5 9.5H20.5V12.5C21.2 11.2 22.7 9.5 25.5 9.5C30.5 9.5 31.5 12.5 31.5 16.5V28.5H27.5V17.5C27.5 15.5 27.5 13.5 25.5 13.5C23.5 13.5 23.5 15.5 23.5 17.5V28.5H19.5V9.5H16.5Z" />
    </g>
  </svg>
);

export default LinkedInIcon;
