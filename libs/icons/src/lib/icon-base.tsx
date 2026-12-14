import type { ReactNode, SVGProps } from 'react';

// Same props and <svg> output as react-icons' IconBase (minus IconContext,
// which nothing here used), so swapping the import didn't change any markup.
export interface IconBaseProps extends SVGProps<SVGSVGElement> {
  size?: string | number;
  color?: string;
  title?: string;
}

export type IconType = (props: IconBaseProps) => ReactNode;

interface Props extends IconBaseProps {
  attr: SVGProps<SVGSVGElement>;
  children: ReactNode;
}

export function IconBase({
  attr,
  size,
  title,
  style,
  children,
  ...svgProps
}: Props) {
  const computedSize = size || '1em';
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      {...attr}
      {...svgProps}
      style={{ color: svgProps.color, ...style }}
      height={computedSize}
      width={computedSize}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
