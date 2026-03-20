interface BadgeProps {
  readonly variant: 'success' | 'danger' | 'warning' | 'info';
  readonly children: React.ReactNode;
}

const variantStyles = {
  success: 'bg-ok-bg text-ok border-ok-edge',
  danger: 'bg-err-bg text-err border-err-edge',
  warning: 'bg-warn-bg text-warn border-warn-edge',
  info: 'bg-info-bg text-info border-info-edge',
};

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium border ${variantStyles[variant]}`}>
      {children}
    </span>
  );
}
