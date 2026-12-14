// From Feather (MIT). See libs/icons/LICENSES.md.
import { IconBase, IconBaseProps } from '../icon-base';

export function FiMinus(props: IconBaseProps) {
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
      <line x1="5" y1="12" x2="19" y2="12" />
    </IconBase>
  );
}
