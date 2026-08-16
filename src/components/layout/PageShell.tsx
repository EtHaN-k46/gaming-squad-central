import type { ReactNode } from 'react';

interface PageShellProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

const PageShell = ({
  children,
  title,
  description,
  className = '',
  centered = false,
}: PageShellProps) => (
  <div className={`min-h-screen bg-zinc-950 pt-20 ${className}`}>
    <div
      className={`container mx-auto px-4 py-10 md:py-12 max-w-7xl ${
        centered ? 'flex flex-col items-center justify-center min-h-[calc(100dvh-5rem)]' : ''
      }`}
    >
      {title && (
        <header className={`mb-10 ${centered ? 'text-center' : ''}`}>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-50 tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="text-zinc-400 mt-3 max-w-2xl leading-relaxed">{description}</p>
          )}
        </header>
      )}
      {children}
    </div>
  </div>
);

export default PageShell;
