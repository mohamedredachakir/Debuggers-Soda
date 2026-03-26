import { SVGProps } from "react";
import clsx from "clsx";

export function FizziLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      width="166"
      height="87"
      fill="none"
      viewBox="0 0 166 87"
      className={clsx("group", props.className)}
      aria-labelledby="fizzi-logo-title"
    >
      <title id="fizzi-logo-title">Debuggers</title>
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="24"
        fontWeight="800"
        fill="currentColor"
        fontFamily="monospace"
        className="tracking-tighter"
      >
        [ DEBUGGERS ]
      </text>
      <defs>
        <clipPath id="clip0_342_66">
          <path fill="currentColor" d="M0 0h166v87H0z"></path>
        </clipPath>
      </defs>
    </svg>
  );
}
