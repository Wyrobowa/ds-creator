import type { HTMLAttributes } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps extends Omit<HTMLAttributes<HTMLHRElement>, 'color'> {
  className?: string;
  orientation?: DividerOrientation;
  thickness?: number | string;
  length?: number | string;
  spacing?: number | string;
  inset?: number | string;
}
