interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * SectionContainer component
 * Semantic container for grouping related content
 */
export function SectionContainer({
  children,
  className = '',
}: SectionContainerProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {children}
    </div>
  );
}
