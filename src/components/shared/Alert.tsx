import { IconCheckCircle, IconXCircle, IconWarning, IconInfo } from '@/components/shared/Icons';

interface AlertProps {
  readonly variant: 'success' | 'danger' | 'warning' | 'info';
  readonly title?: string;
  readonly children: React.ReactNode;
}

const variantConfig = {
  success: {
    container: 'bg-ok-bg border-ok-edge',
    text: 'text-ok/80',
    accent: 'text-ok',
    Icon: IconCheckCircle,
  },
  danger: {
    container: 'bg-err-bg border-err-edge',
    text: 'text-err/80',
    accent: 'text-err',
    Icon: IconXCircle,
  },
  warning: {
    container: 'bg-warn-bg border-warn-edge',
    text: 'text-warn/80',
    accent: 'text-warn',
    Icon: IconWarning,
  },
  info: {
    container: 'bg-info-bg border-info-edge',
    text: 'text-info/80',
    accent: 'text-info',
    Icon: IconInfo,
  },
};

export function Alert({ variant, title, children }: AlertProps) {
  const cfg = variantConfig[variant];
  const { Icon } = cfg;
  return (
    <div role="alert" className={`rounded-lg border p-4 ${cfg.container}`}>
      <div className="flex gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${cfg.accent}`} />
        <div className={cfg.text}>
          {title && <p className={`font-semibold mb-1 ${cfg.accent}`}>{title}</p>}
          <div className="text-sm leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
