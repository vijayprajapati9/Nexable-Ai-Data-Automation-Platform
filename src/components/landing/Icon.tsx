import { SVGProps, ReactNode } from "react";

/**
 * Inline SVG icon system. Uses currentColor so icons inherit text color.
 * Sourced from the uploaded SVG package (Heroicons-style outline/solid).
 * Add subtle animations via the `animate` prop.
 */

type IconName = 
  | "chevron-down"
  | "chevron-right"
  | "chevron-left"
  | "chevron-up"
  | "x-mark"
  | "arrow-path"
  | "arrow-trending-up"
  | "search"
  | "link"
  | "cog"
  | "chart-pie"
  | "cube"
  | "shield"
  | "agent"
  | "flow"
  | "bolt"
  | "play"
  | "check"
  | "star";

type AnimationType = "spin" | "float" | "pulse" | "glow";

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  fill?: string;
  animate?: AnimationType;
}

const paths: Record<IconName, ReactNode> = {
  "chevron-down": (
    <path d="m19.5 8.25l-7.5 7.5l-7.5-7.5" />
  ),
  "chevron-right": (
    <path d="m8.25 4.5l7.5 7.5l-7.5 7.5" />
  ),
  "chevron-left": (
    <path d="M15.75 19.5L8.25 12l7.5-7.5" />
  ),
  "chevron-up": (
    <path d="m4.5 15.75l7.5-7.5l7.5 7.5" />
  ),
  "x-mark": (
    <path d="M6 18L18 6M6 6l12 12" />
  ),
  "arrow-path": (
    <path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
  ),
  "arrow-trending-up": (
    <path d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20l-3.5-3.5" />
    </>
  ),
  link: (
    <path d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
  ),
  cog: (
    <>
      <path d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93c.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204c.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78c-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107c-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93c-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204c-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78c.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107c.397-.165.71-.505.78-.929l.15-.894Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "chart-pie": (
    <>
      <path d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
      <path d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
    </>
  ),
  cube: (
    <path d="M21 7.5l-9-5l-9 5m18 0l-9 5m9-5v9l-9 5m0-9L3 7.5m9 5v9.5M3 7.5v9l9 5" />
  ),
  shield: (
    <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9c-4.5-.5-8-4-8-9V6l8-3Zm-3 9.5l2.2 2.2L15.5 10.5" />
  ),
  agent: (
    <>
      <circle cx="12" cy="9" r="3.5" />
      <path d="M5 20c.8-3.5 3.7-6 7-6s6.2 2.5 7 6" />
      <path d="M12 3v2M5 5l1.5 1.5M19 5l-1.5 1.5" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="4" width="6" height="6" rx="1.5" />
      <rect x="15" y="14" width="6" height="6" rx="1.5" />
      <path d="M9 7h4a2 2 0 0 1 2 2v6" />
    </>
  ),
  bolt: (
    <path d="M13 2L4 14h6l-1 8l9-12h-6l1-8Z" />
  ),
  play: (
    <path d="M8 5v14l11-7z" />
  ),
  check: (
    <path d="M4.5 12.75l6 6l9-13.5" />
  ),
  star: (
    <path d="M12 2.5l2.9 6.6l7.1.7l-5.4 4.9l1.6 7L12 18.1L5.8 21.7l1.6-7l-5.4-4.9l7.1-.7L12 2.5z" />
  ),
};

export default function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.5,
  fill = "none",
  animate,
  ...rest
}: IconProps) {
  const animCls = animate ? {
    spin: "animate-spin-slow",
    float: "animate-float",
    pulse: "animate-pulse",
    glow: "animate-glow",
  }[animate] : undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${animCls || ""} ${className}`}
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
