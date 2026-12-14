// From Feather (MIT). See libs/icons/LICENSES.md.
import { IconBase, IconBaseProps } from '../icon-base';

export function FiAward(props: IconBaseProps) {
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
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </IconBase>
  );
}
