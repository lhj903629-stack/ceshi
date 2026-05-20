// Token UI - Modal Component (Confirmation Modal per Security Materials §3.2)

'use client';

import { useEffect, useCallback } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { X } from 'lucide-react';

function cn(...inputs: (string | undefined | false | null)[]) {
  return twMerge(clsx(inputs));
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  danger?: boolean; // Danger modals are not dismissible by clicking outside
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ open, onClose, title, children, danger = false, size = 'md' }: ModalProps) {
  const handleBackdropClick = useCallback(() => {
    if (!danger) onClose();
  }, [danger, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleBackdropClick}
      />
      <div className={cn(
        'relative w-full mx-4 rounded-2xl border border-white/10',
        'bg-gradient-to-br from-spirit-dark-card to-spirit-deep',
        'shadow-2xl animate-in fade-in zoom-in-95',
        sizes[size]
      )}>
        {title && (
          <div className="flex items-center justify-between p-6 pb-0">
            <h2 className={cn(
              'text-lg font-semibold',
              danger ? 'text-risk-danger' : 'text-white'
            )}>
              {title}
            </h2>
            {!danger && (
              <button
                onClick={onClose}
                className="text-token-muted hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>
        )}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

// Transaction Summary Card (per Security Materials §3.4)
interface TransactionSummaryCardProps {
  actionType: string;
  target: string;
  targetVerified?: 'verified' | 'unverified' | 'blacklisted';
  asset: string;
  amount: string;
  isUnlimited?: boolean;
  estimatedGas?: string;
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'danger';
}

export function TransactionSummaryCard({
  actionType,
  target,
  targetVerified = 'unverified',
  asset,
  amount,
  isUnlimited = false,
  estimatedGas,
  riskLevel,
}: TransactionSummaryCardProps) {
  const riskColors = {
    safe: 'border-risk-low/40',
    low: 'border-spirit-emerald/40',
    medium: 'border-risk-medium/40',
    high: 'border-risk-high/40',
    danger: 'border-risk-danger/40',
  };

  return (
    <div className={cn(
      'rounded-xl border p-4 space-y-3 bg-spirit-deep/50',
      riskColors[riskLevel]
    )}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-token-muted">操作类型</span>
        <span className="text-sm font-medium text-white">{actionType}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-token-muted">目标合约/地址</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-mono text-white">{target}</span>
          <span className={cn(
            'text-xs px-1.5 py-0.5 rounded',
            targetVerified === 'verified' ? 'bg-risk-low/20 text-risk-low' :
            targetVerified === 'blacklisted' ? 'bg-risk-danger/20 text-risk-danger' :
            'bg-risk-medium/20 text-risk-medium'
          )}>
            {targetVerified === 'verified' ? '✓ 已验证' : targetVerified === 'blacklisted' ? '✕ 黑名单' : '? 未验证'}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-token-muted">资产与金额</span>
        <span className={cn(
          'text-sm font-medium',
          isUnlimited ? 'text-risk-danger' : 'text-white'
        )}>
          {isUnlimited ? '⚠️ 无限额 (uint256 max)' : `${amount} ${asset}`}
        </span>
      </div>
      {estimatedGas && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-token-muted">预估 Gas</span>
          <span className="text-sm text-white">{estimatedGas}</span>
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-sm text-token-muted">风险等级</span>
        <span className={cn(
          'text-xs px-2 py-1 rounded-full font-medium',
          riskLevel === 'safe' ? 'bg-risk-low/20 text-risk-low' :
          riskLevel === 'low' ? 'bg-spirit-emerald/20 text-spirit-emerald' :
          riskLevel === 'medium' ? 'bg-risk-medium/20 text-risk-medium' :
          riskLevel === 'high' ? 'bg-risk-high/20 text-risk-high' :
          'bg-risk-danger/20 text-risk-danger'
        )}>
          {riskLevel === 'safe' ? '🟢 安全' :
           riskLevel === 'low' ? '🟢 低风险' :
           riskLevel === 'medium' ? '🟡 中风险' :
           riskLevel === 'high' ? '🟠 高风险' :
           '🔴 危险'}
        </span>
      </div>
    </div>
  );
}
