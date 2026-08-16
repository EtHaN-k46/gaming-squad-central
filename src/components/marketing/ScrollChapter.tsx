import type { ReactNode } from 'react';
import type { ChapterId } from './scrollWorld/chapters';

interface ScrollChapterProps {
  id: ChapterId;
  children: ReactNode;
  className?: string;
}

const ScrollChapter = ({ id, children, className = '' }: ScrollChapterProps) => (
  <section
    data-chapter={id}
    className={`min-h-[100dvh] flex flex-col justify-center py-12 pt-24 ${className}`}
  >
    <div className="container mx-auto px-4 max-w-7xl w-full">{children}</div>
  </section>
);

export default ScrollChapter;
