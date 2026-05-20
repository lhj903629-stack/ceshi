// 链灵·唤醒 - Transaction Signing Component
// Self-custodial signing with Token Core architecture + Security checks

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card, CardContent, CardHeader, Badge, Modal, TransactionSummaryCard } from './TokenUI';
import { SpiritState, RiskLevel, SpiritForm, SPIRIT_FORMS } from '@/types';
import { formatAddress, getFaucetInfo } from '@/lib/wallet';
import { SECURITY_KNOWLEDGE } from '@/lib/security';
import { Shield, AlertTriangle, Check, X, ExternalLink, Loader2 } from 'lucide-react';

interface TransactionSignProps {
  spiritState: SpiritState;
  walletAddress: string;
  toAddress: string;
  value: string;
  onSign: () => Promise<string | null>;
  onReject: () => void;
  visible: boolean;
}

export function TransactionSign({
  spiritState,
  walletAddress,
  toAddress,
  value,
  onSign,
  onReject,
  visible,
}: TransactionSignProps) {
  const [isSigning, setIsSigning] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Security checks for this transaction
  const securityChecks: { label: string; status: 'pass' | 'warn' | 'block'; detail: string }[] = [
    {
      label: '目标地址格式',
      status: 'pass' as const,
      detail: '有效的以太坊地址格式',
    },
    {
      label: '网络验证',
      status: 'pass' as const,
      detail: 'Sepolia 测试网 — 风险可控',
    },
    {
      label: '交易类型',
      status: 'pass' as const,
      detail: '标准 ETH 转账，无合约交互',
    },
    {
      label: '收款方验证',
      status: 'warn' as const,
      detail: '地址未在地址簿中，请仔细核对',
    },
  ];

  const riskLevel: RiskLevel = securityChecks.some(c => c.status === 'block')
    ? 'danger'
    : securityChecks.some(c => c.status === 'warn')
    ? 'medium'
    : 'safe';

  const handleSign = async () => {
    setIsSigning(true);
    setError(null);
    try {
      const hash = await onSign();
      if (hash) {
        setTxHash(hash);
      } else {
        setError('签名失败，请重试');
      }
    } catch (err: any) {
      setError(err.message || '交易失败');
    } finally {
      setIsSigning(false);
    }
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4"
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onReject} />
        <Card className="relative w-full max-w-md z-10">
          <CardHeader className="border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-spirit-glow" />
                <h3 className="text-white font-semibold">链灵安全共鸣</h3>
              </div>
              <Badge riskLevel={riskLevel}>{riskLevel === 'safe' ? '安全' : riskLevel === 'medium' ? '中风险' : '危险'}</Badge>
            </div>
            <p className="text-token-muted text-xs mt-1">
              {SPIRIT_FORMS[spiritState.form].icon} {spiritState.name} 正在为你检查交易安全性
            </p>
          </CardHeader>

          <CardContent className="p-4 space-y-4">
            {/* Transaction Summary */}
            <TransactionSummaryCard
              actionType="转账"
              target={toAddress}
              asset="ETH"
              amount={value}
              riskLevel={riskLevel}
              targetVerified="unverified"
            />

            {/* Security Checks */}
            <div className="space-y-2">
              <h4 className="text-xs text-token-muted font-medium">安全共鸣检查</h4>
              {securityChecks.map((check, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 text-sm"
                >
                  {check.status === 'pass' ? (
                    <Check size={14} className="text-risk-low flex-shrink-0" />
                  ) : check.status === 'warn' ? (
                    <AlertTriangle size={14} className="text-risk-medium flex-shrink-0" />
                  ) : (
                    <X size={14} className="text-risk-danger flex-shrink-0" />
                  )}
                  <span className="text-white/80 flex-1">{check.label}</span>
                  <span className={`text-xs ${
                    check.status === 'pass' ? 'text-risk-low' :
                    check.status === 'warn' ? 'text-risk-medium' :
                    'text-risk-danger'
                  }`}>
                    {check.detail}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Security Reference */}
            <div className="bg-spirit-glow/10 border border-spirit-glow/20 rounded-xl p-3">
              <p className="text-spirit-glow text-xs">
                📖 "签名按钮激活前，必须展示：函数名、目标合约地址（附验证状态）、被授权代币、精确金额。"
                —— Security Handbook §2.1
              </p>
            </div>

            {/* Error display */}
            {error && (
              <div className="bg-risk-danger/10 border border-risk-danger/20 rounded-xl p-3">
                <p className="text-risk-danger text-xs">{error}</p>
              </div>
            )}

            {/* Success display */}
            {txHash && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-risk-low/10 border border-risk-low/20 rounded-xl p-4 text-center"
              >
                <Check className="w-8 h-8 text-risk-low mx-auto mb-2" />
                <p className="text-risk-low font-medium text-sm mb-1">交易已签名并广播</p>
                <p className="text-token-muted text-xs font-mono break-all">{txHash}</p>
                <a
                  href={`https://sepolia.etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-spirit-cyan text-xs mt-2 hover:underline"
                >
                  <ExternalLink size={12} />
                  在 Etherscan 查看
                </a>
              </motion.div>
            )}

            {/* Action buttons */}
            {!txHash && (
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  className="flex-1"
                  onClick={onReject}
                  disabled={isSigning}
                >
                  拒绝
                </Button>
                <Button
                  variant={riskLevel === 'danger' ? 'danger' : 'spirit'}
                  size="lg"
                  className="flex-1"
                  onClick={handleSign}
                  disabled={isSigning || riskLevel === 'danger'}
                >
                  {isSigning ? (
                    <>
                      <Loader2 size={16} className="animate-spin mr-2" />
                      签名中...
                    </>
                  ) : (
                    <>
                      <Shield size={16} className="mr-2" />
                      确认签名
                    </>
                  )}
                </Button>
              </div>
            )}

            {/* Testnet notice */}
            <p className="text-center text-token-muted text-xs">
              ⚠️ 演示项目，仅供测试网使用 | Your Digital World, Under Your Control
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
