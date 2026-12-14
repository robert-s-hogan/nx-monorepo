// From Feather (MIT). See libs/icons/LICENSES.md.
import { IconBase, IconBaseProps } from '../icon-base';

export function FiSlash(props: IconBaseProps) {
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
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </IconBase>
  );
}
