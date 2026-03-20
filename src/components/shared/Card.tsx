interface CardProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`card-surface p-6 ${className}`}>
      {children}
    </div>
  );
}
