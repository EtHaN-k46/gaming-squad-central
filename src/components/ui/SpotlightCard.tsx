import type { CSSProperties, ReactNode, Ref } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { useSpotlight } from '@/hooks/useSpotlight';

interface SpotlightCardProps {
  children: ReactNode;
  /** Tint for the cursor-following highlight; defaults to --brand-action. */
  tint?: string;
  className?: string;
  style?: CSSProperties;
  /** Merge onto the single child (e.g. a react-router Link) instead of rendering a div. */
  asChild?: boolean;
}

const SpotlightCard = ({ children, tint, className, style, asChild = false }: SpotlightCardProps) => {
  const ref = useSpotlight<HTMLElement>();
  const Comp = asChild ? Slot : 'div';

  return (
    <Comp
      ref={ref as unknown as Ref<HTMLDivElement>}
      className={['ntg-spotlight', className].filter(Boolean).join(' ')}
      style={{ ...(tint ? ({ '--spot-tint': tint } as CSSProperties) : {}), ...style }}
    >
      {children}
    </Comp>
  );
};

export default SpotlightCard;
