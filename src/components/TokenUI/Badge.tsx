// Token UI - Badge Component (Risk Level Badges per Security Materials §3)

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { RiskLevel } from '@/types';

function cn(...inputs: (string | undefined | false | null)[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'spirit';
  riskLevel?: RiskLevel;
  children: React.ReactNode;
  className?: string;
}

const riskLevelMap: Record<RiskLevel, { bg: string; text: string; label: string }> = {
  safe: { bg: 'bg-risk-low/20', text: 'text-risk-low', label: '安全' },
  low: { bg: 'bg-spirit-emerald/20', text: 'text-spirit-emerald', label: '低风险' },
  medium: { bg: 'bg-risk-medium/20', text: 'text-risk-medium', label: '中风险' },
  high: { bg: 'bg-risk-high/20', text: 'text-risk-high', label: '高风险' },
  danger: { bg: 'bg-risk-danger/20', text: 'text-risk-danger', label: '危险' },
};

export function Badge({ variant = 'default', riskLevel, children, className }: BadgeProps) {
  if (riskLevel) {
    const style = riskLevelMap[riskLevel];
    return (
      <span className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        style.bg, style.text,
        className
      )}>
        {children || style.label}
      </span>
    );
  }

  const variants = {
    default: 'bg-white/10 text-white/80',
    success: 'bg-risk-low/20 text-risk-low',
    warning: 'bg-risk-medium/20 text-risk-medium',
    danger: 'bg-risk-danger/20 text-risk-danger',
    info: 'bg-spirit-cyan/20 text-spirit-cyan',
    spirit: 'bg-spirit-glow/20 text-spirit-glow',
  };

  return (
    <span className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}

// Risk Banner Component (per Security Materials §3.1)
interface RiskBannerProps {
  severity: 'warning' | 'danger';
  message: string;
  detail?: string;
  onLearnMore?: () => void;
}

export function RiskBanner({ severity, message, detail, onLearnMore }: RiskBannerProps) {
  const styles = {
    warning: 'bg-risk-medium/20 border-risk-medium/40 text-risk-medium',
    danger: 'bg-risk-danger/20 border-risk-danger/40 text-risk-danger',
  };

  return (
    <div className={cn(
      'w-full rounded-xl border p-4 flex items-start gap-3',
      styles[severity]
    )}>
      <span className="text-xl flex-shrink-0">
        {severity === 'danger' ? '🚨' : '⚠️'}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm">{message}</p>
        {detail && <p className="text-xs mt-1 opacity-80">{detail}</p>}
      </div>
      {onLearnMore && (
        <button
          onClick={onLearnMore}
          className="text-xs underline flex-shrink-0 hover:opacity-80"
        >
          了解更多
        </button>
      )}
    </div>
  );
}

// Verification Badge (per Security Materials §3.3)
interface VerificationBadgeProps {
  status: 'verified' | 'unverified' | 'blacklisted';
}

export function VerificationBadge({ status }: VerificationBadgeProps) {
  const styles = {
    verified: { bg: 'bg-risk-low/20', text: 'text-risk-low', icon: '✓', label: '已验证' },
    unverified: { bg: 'bg-risk-medium/20', text: 'text-risk-medium', icon: '?', label: '未验证' },
    blacklisted: { bg: 'bg-risk-danger/20', text: 'text-risk-danger', icon: '✕', label: '黑名单' },
  };

  const style = styles[status];

  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
      style.bg, style.text
    )}>
      <span className="font-bold">{style.icon}</span>
      {style.label}
    </span>
  );
}
