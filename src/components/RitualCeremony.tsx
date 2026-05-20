// 链灵·唤醒 - Ritual Ceremony Component
// The sacred wallet creation/import ceremony

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from './TokenUI';
import { createWallet, importWalletFromMnemonic, formatAddress } from '@/lib/wallet';
import { Shield, Key, Sparkles, AlertTriangle, Copy, Check, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface RitualCeremonyProps {
  onComplete: (data: {
    address: string;
    mnemonic: string;
    privateKey: string;
    method: 'create' | 'import';
  }) => void;
}

export function RitualCeremony({ onComplete }: RitualCeremonyProps) {
  const [step, setStep] = useState<'choose' | 'create' | 'import' | 'mnemonic' | 'confirm'>('choose');
  const [walletData, setWalletData] = useState<{ address: string; mnemonic: string; privateKey: string } | null>(null);
  const [importMnemonic, setImportMnemonic] = useState('');
  const [importError, setImportError] = useState('');
  const [showMnemonic, setShowMnemonic] = useState(false);
  const [mnemonicConfirmed, setMnemonicConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCreate = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const data = createWallet();
      setWalletData(data);
      setStep('mnemonic');
      setIsAnimating(false);
    }, 1500);
  };

  const handleImport = () => {
    if (!importMnemonic.trim()) {
      setImportError('请输入助记词');
      return;
    }
    const result = importWalletFromMnemonic(importMnemonic.trim());
    if (!result) {
      setImportError('助记词无效，请检查后重试');
      return;
    }
    setWalletData({
      address: result.address,
      mnemonic: importMnemonic.trim(),
      privateKey: result.privateKey,
    });
    setStep('confirm');
  };

  const handleCopyMnemonic = async () => {
    if (walletData) {
      await navigator.clipboard.writeText(walletData.mnemonic);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConfirm = () => {
    if (walletData) {
      onComplete({
        ...walletData,
        method: step === 'mnemonic' ? 'create' : 'import',
      });
    }
  };

  const mnemonicWords = walletData?.mnemonic.split(' ') || [];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <AnimatePresence mode="wait">
        {/* Step: Choose */}
        {step === 'choose' && (
          <motion.div
            key="choose"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-lg w-full"
          >
            <div className="text-center mb-10">
              <motion.div
                className="inline-block mb-6"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-spirit-glow to-spirit-cyan flex items-center justify-center mx-auto shadow-lg shadow-spirit-glow/30">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </motion.div>
              <h1 className="text-3xl font-bold text-white mb-3 animate-text-glow">
                契约仪式
              </h1>
              <p className="text-token-muted text-sm leading-relaxed max-w-sm mx-auto">
                在链上世界，你的密钥就是你的主权。通过契约仪式，唤醒属于你的链灵，守护你的数字资产。
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-spirit-amber">
                <AlertTriangle size={14} />
                <span>所有操作均在本地完成，密钥永不离开你的设备</span>
              </div>
            </div>

            <div className="space-y-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card className="cursor-pointer hover:border-spirit-glow/40 transition-all duration-300 group" onClick={handleCreate}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-spirit-glow/20 flex items-center justify-center group-hover:bg-spirit-glow/30 transition-colors">
                        <Key className="w-6 h-6 text-spirit-glow" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1">铸造新契约</h3>
                        <p className="text-token-muted text-xs">创建全新钱包，生成新的助记词和密钥</p>
                      </div>
                      <Badge variant="spirit">推荐</Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card className="cursor-pointer hover:border-spirit-cyan/40 transition-all duration-300 group" onClick={() => setStep('import')}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-spirit-cyan/20 flex items-center justify-center group-hover:bg-spirit-cyan/30 transition-colors">
                        <Shield className="w-6 h-6 text-spirit-cyan" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1">续写旧约</h3>
                        <p className="text-token-muted text-xs">导入已有助记词，恢复你的链灵</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <p className="text-center text-token-muted text-xs mt-8">
              🔒 Your Digital World, Under Your Control
            </p>
          </motion.div>
        )}

        {/* Step: Import Mnemonic */}
        {step === 'import' && (
          <motion.div
            key="import"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-lg w-full"
          >
            <button
              onClick={() => { setStep('choose'); setImportError(''); }}
              className="flex items-center gap-2 text-token-muted hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="text-sm">返回</span>
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-spirit-cyan/20 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-spirit-cyan" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">续写旧约</h2>
              <p className="text-token-muted text-sm">输入你的助记词，恢复链灵的守护</p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4">
                  <label className="text-sm text-token-muted mb-2 block">助记词（12或24个单词）</label>
                  <textarea
                    value={importMnemonic}
                    onChange={(e) => { setImportMnemonic(e.target.value); setImportError(''); }}
                    placeholder="输入你的助记词，用空格分隔..."
                    className="w-full h-32 bg-spirit-deep/50 border border-white/10 rounded-xl p-4 text-white text-sm font-mono placeholder:text-token-muted/50 focus:outline-none focus:border-spirit-cyan/50 resize-none"
                  />
                  {importError && (
                    <p className="text-risk-danger text-xs mt-2">{importError}</p>
                  )}
                </div>

                <div className="bg-spirit-amber/10 border border-spirit-amber/20 rounded-xl p-3 mb-4">
                  <p className="text-spirit-amber text-xs flex items-start gap-2">
                    <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                    <span>助记词是你的资产主权的唯一凭证。请确保在安全环境下操作，切勿在不信任的设备上输入真实助记词。本演示仅供测试网使用。</span>
                  </p>
                </div>

                <Button
                  variant="spirit"
                  size="lg"
                  className="w-full"
                  onClick={handleImport}
                >
                  缔结契约
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step: Show Mnemonic (Create) */}
        {step === 'mnemonic' && walletData && (
          <motion.div
            key="mnemonic"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-lg w-full"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2 animate-text-glow">契约密语</h2>
              <p className="text-token-muted text-sm">这是你的助记词——链灵与你之间的神圣契约</p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="bg-risk-danger/10 border border-risk-danger/20 rounded-xl p-3 mb-6">
                  <p className="text-risk-danger text-xs flex items-start gap-2">
                    <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                    <span>请将助记词抄写在安全的离线位置。任何人获得你的助记词即可控制你的资产。切勿截图、拍照或通过网络传输。</span>
                  </p>
                </div>

                <div className="relative mb-6">
                  <div className="grid grid-cols-3 gap-2">
                    {mnemonicWords.map((word, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-spirit-deep/50 border border-white/10 rounded-lg p-2 text-center"
                      >
                        <span className="text-token-muted text-xs mr-1">{i + 1}.</span>
                        <span className="text-white text-sm font-mono">
                          {showMnemonic ? word : '••••'}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-3 mt-4">
                    <button
                      onClick={() => setShowMnemonic(!showMnemonic)}
                      className="flex items-center gap-1.5 text-token-muted hover:text-white text-xs transition-colors"
                    >
                      {showMnemonic ? <EyeOff size={14} /> : <Eye size={14} />}
                      {showMnemonic ? '隐藏' : '显示'}
                    </button>
                    <button
                      onClick={handleCopyMnemonic}
                      className="flex items-center gap-1.5 text-token-muted hover:text-white text-xs transition-colors"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? '已复制' : '复制'}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-2 mb-6">
                  <input
                    type="checkbox"
                    checked={mnemonicConfirmed}
                    onChange={(e) => setMnemonicConfirmed(e.target.checked)}
                    className="mt-1 rounded border-white/20 bg-spirit-deep"
                  />
                  <span className="text-token-muted text-xs">
                    我已安全备份助记词，理解助记词是恢复资产的唯一方式，丢失助记词将无法找回资产。
                  </span>
                </div>

                <Button
                  variant="spirit"
                  size="lg"
                  className="w-full"
                  disabled={!mnemonicConfirmed}
                  onClick={() => setStep('confirm')}
                >
                  我已安全备份，继续
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Step: Confirm */}
        {step === 'confirm' && walletData && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-lg w-full"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2 animate-text-glow">契约确认</h2>
              <p className="text-token-muted text-sm">确认你的链灵契约信息</p>
            </div>

            <Card>
              <CardContent className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-token-muted mb-1 block">钱包地址</label>
                  <div className="bg-spirit-deep/50 border border-white/10 rounded-lg p-3">
                    <p className="text-white text-sm font-mono break-all">{walletData.address}</p>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-token-muted mb-1 block">网络</label>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">Sepolia 测试网</Badge>
                    <span className="text-xs text-token-muted">Chain ID: 11155111</span>
                  </div>
                </div>

                <div className="bg-spirit-emerald/10 border border-spirit-emerald/20 rounded-xl p-3">
                  <p className="text-spirit-emerald text-xs flex items-start gap-2">
                    <Shield size={14} className="flex-shrink-0 mt-0.5" />
                    <span>你的密钥已安全保存在本地设备中。链灵将守护你的每一次链上操作，确保安全与自主可控。</span>
                  </p>
                </div>

                <div className="bg-spirit-amber/10 border border-spirit-amber/20 rounded-xl p-3">
                  <p className="text-spirit-amber text-xs">
                    ⚠️ 本项目为演示项目，仅供测试网使用。请勿在此输入真实资产相关的助记词。
                  </p>
                </div>

                <Button
                  variant="spirit"
                  size="lg"
                  className="w-full"
                  onClick={handleConfirm}
                >
                  ✨ 唤醒链灵
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading animation */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-spirit-deep/80 backdrop-blur-sm"
          >
            <div className="text-center">
              <motion.div
                className="w-24 h-24 rounded-full bg-gradient-to-br from-spirit-glow to-spirit-cyan mx-auto mb-6"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <p className="text-white text-lg animate-text-glow">正在铸造契约...</p>
              <p className="text-token-muted text-sm mt-2">密钥在本地生成中</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
