// From Tabler Icons (MIT). See libs/icons/LICENSES.md.
import { IconBase, IconBaseProps } from '../icon-base';

export function IconX(props: IconBaseProps) {
  return (
    <IconBase
      attr={{
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '2',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }}
      {...props}
    >
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </IconBase>
  );
}
