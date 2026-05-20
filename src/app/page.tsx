// 链灵·唤醒 - Main Page
// ChainSpirit: Awakening - The complete ritual experience

'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ParticleBackground } from '@/components/ParticleBackground';
import { RitualCeremony } from '@/components/RitualCeremony';
import { SpiritOrb, AwakeningAnimation } from '@/components/SpiritOrb';
import { ChatInterface } from '@/components/ChatInterface';
import { GrowthSystem } from '@/components/GrowthSystem';
import { ResonanceHistory } from '@/components/ResonanceHistory';
import { TransactionSign } from '@/components/TransactionSign';
import { Button, Badge } from '@/components/TokenUI';
import {
  AppPhase,
  SpiritState,
  SpiritForm,
  WalletState,
  ChatMessage,
  ResonanceRecord,
  SecurityInsight,
  SPIRIT_FORMS,
} from '@/types';
import {
  saveWalletState,
  loadWalletState,
  saveSpiritState,
  loadSpiritState,
  saveChatHistory,
  loadChatHistory,
  saveResonanceRecords,
  loadResonanceRecords,
  saveEncryptedKey,
  loadEncryptedKey,
  clearAllData,
} from '@/lib/storage';
import {
  encryptPrivateKey,
  decryptPrivateKey,
  getBalance,
  formatAddress,
  signAndSendTransaction,
  SEPOLIA_CHAIN_ID,
} from '@/lib/wallet';
import { processSpiritGrowth, calculateSecurityScore } from '@/lib/spirit';
import { Wallet, MessageCircle, TrendingUp, History, Settings, LogOut, RefreshCw, ExternalLink } from 'lucide-react';

type TabType = 'chat' | 'growth' | 'history';

export default function HomePage() {
  const [phase, setPhase] = useState<AppPhase>('landing');
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [spirit, setSpirit] = useState<SpiritState | null>(null);
  const [privateKey, setPrivateKey] = useState<string>('');
  const [records, setRecords] = useState<ResonanceRecord[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [showTxSign, setShowTxSign] = useState(false);
  const [txTo, setTxTo] = useState('');
  const [txValue, setTxValue] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Load saved state on mount
  useEffect(() => {
    const savedWallet = loadWalletState();
    const savedSpirit = loadSpiritState();
    const savedRecords = loadResonanceRecords();

    if (savedWallet && savedSpirit) {
      setWallet(savedWallet);
      setSpirit(savedSpirit);
      setRecords(savedRecords);
      setPhase('main');
    }
  }, []);

  // Handle ritual completion
  const handleRitualComplete = useCallback(async (data: {
    address: string;
    mnemonic: string;
    privateKey: string;
    method: 'create' | 'import';
  }) => {
    setPrivateKey(data.privateKey);

    // Encrypt and store private key locally
    const encrypted = await encryptPrivateKey(data.privateKey, 'chainspirit-demo');
    if (encrypted) {
      saveEncryptedKey(encrypted);
    }

    // Create wallet state
    const walletState: WalletState = {
      address: data.address,
      isLocked: false,
      chainId: SEPOLIA_CHAIN_ID,
      networkName: 'Sepolia 测试网',
      balance: '0',
    };

    // Create initial spirit state
    const spiritState: SpiritState = {
      name: data.method === 'create' ? '灵种·初生' : '灵种·归来',
      form: 'seed',
      level: 1,
      securityScore: 0,
      totalInteractions: 0,
      securityChecks: 0,
      transactionsSigned: 0,
      spiritPatterns: [{
        id: 'first_bond',
        name: '契约之印',
        nameEn: 'Bond Seal',
        description: data.method === 'create' ? '通过铸造新契约唤醒链灵' : '通过续写旧约恢复链灵',
        unlockedAt: Date.now(),
        category: 'courage',
        icon: '🔮',
      }],
      evolutionHistory: [],
      birthTime: Date.now(),
    };

    setWallet(walletState);
    setSpirit(spiritState);

    saveWalletState(walletState);
    saveSpiritState(spiritState);

    // Start awakening animation
    setPhase('awakening');

    // Try to fetch balance
    try {
      const balance = await getBalance(data.address);
      walletState.balance = balance;
      setWallet({ ...walletState });
      saveWalletState(walletState);
    } catch {
      // Balance fetch failed, continue anyway
    }
  }, []);

  // Handle awakening complete
  const handleAwakeningComplete = useCallback(() => {
    setPhase('main');
  }, []);

  // Handle spirit growth
  const handleSpiritGrowth = useCallback((type: 'chat' | 'security_check' | 'knowledge') => {
    if (!spirit) return;

    const result = processSpiritGrowth(spirit, type);
    setSpirit(result.state);
    saveSpiritState(result.state);

    // Add resonance record for significant events
    if (type === 'security_check') {
      const newRecord: ResonanceRecord = {
        id: `res-${Date.now()}`,
        timestamp: Date.now(),
        type: 'security_check',
        title: '安全共鸣检查',
        description: '链灵进行了一次安全共鸣检查',
        details: {},
      };
      setRecords(prev => {
        const updated = [...prev, newRecord];
        saveResonanceRecords(updated);
        return updated;
      });
    }

    // Check for evolution
    if (result.evolved && result.newForm) {
      const evoRecord: ResonanceRecord = {
        id: `evo-${Date.now()}`,
        timestamp: Date.now(),
        type: 'evolution',
        title: `链灵进化：${SPIRIT_FORMS[result.newForm].name}`,
        description: `进化为 ${SPIRIT_FORMS[result.newForm].name}`,
        spiritForm: result.newForm,
        details: {},
      };
      setRecords(prev => {
        const updated = [...prev, evoRecord];
        saveResonanceRecords(updated);
        return updated;
      });
    }

    // Check for new patterns
    if (result.unlockedPattern) {
      const patternRecord: ResonanceRecord = {
        id: `pat-${Date.now()}`,
        timestamp: Date.now(),
        type: 'pattern_unlocked',
        title: `灵纹解锁：${result.unlockedPattern.name}`,
        description: result.unlockedPattern.description,
        details: { patternId: result.unlockedPattern.id },
      };
      setRecords(prev => {
        const updated = [...prev, patternRecord];
        saveResonanceRecords(updated);
        return updated;
      });
    }
  }, [spirit]);

  // Handle security check
  const handleSecurityCheck = useCallback((insight: SecurityInsight) => {
    if (!spirit) return;

    const riskRecord: ResonanceRecord = {
      id: `risk-${Date.now()}`,
      timestamp: Date.now(),
      type: insight.riskLevel === 'safe' ? 'security_check' : 'risk_detected',
      title: insight.title,
      description: insight.description,
      riskLevel: insight.riskLevel,
      details: { reference: insight.reference, category: insight.category },
    };
    setRecords(prev => {
      const updated = [...prev, riskRecord];
      saveResonanceRecords(updated);
      return updated;
    });
  }, [spirit]);

  // Handle transaction request
  const handleTransactionRequest = useCallback((to: string, value: string) => {
    setTxTo(to);
    setTxValue(value);
    setShowTxSign(true);
  }, []);

  // Handle transaction signing
  const handleSignTransaction = useCallback(async (): Promise<string | null> => {
    if (!privateKey || !txTo || !txValue) return null;

    try {
      const result = await signAndSendTransaction(
        privateKey,
        txTo,
        txValue,
        SEPOLIA_CHAIN_ID
      );

      if (result) {
        // Update spirit state
        if (spirit) {
          const updated = {
            ...spirit,
            transactionsSigned: spirit.transactionsSigned + 1,
            totalInteractions: spirit.totalInteractions + 1,
          };
          setSpirit(updated);
          saveSpiritState(updated);
        }

        // Add record
        const txRecord: ResonanceRecord = {
          id: `tx-${Date.now()}`,
          timestamp: Date.now(),
          type: 'transaction_signed',
          title: '交易已签名',
          description: `发送 ${txValue} ETH 到 ${formatAddress(txTo)}`,
          details: { hash: result.hash, to: txTo, value: txValue },
        };
        setRecords(prev => {
          const updated = [...prev, txRecord];
          saveResonanceRecords(updated);
          return updated;
        });

        // Refresh balance
        if (wallet) {
          try {
            const balance = await getBalance(wallet.address);
            setWallet(prev => prev ? { ...prev, balance } : null);
          } catch {}
        }
      }

      return result?.hash || null;
    } catch (error: any) {
      console.error('Transaction failed:', error);
      return null;
    }
  }, [privateKey, txTo, txValue, spirit, wallet]);

  // Refresh balance
  const handleRefreshBalance = useCallback(async () => {
    if (!wallet) return;
    setIsRefreshing(true);
    try {
      const balance = await getBalance(wallet.address);
      setWallet(prev => prev ? { ...prev, balance } : null);
      saveWalletState({ ...wallet, balance });
    } catch {}
    setIsRefreshing(false);
  }, [wallet]);

  // Reset wallet
  const handleReset = useCallback(() => {
    clearAllData();
    setWallet(null);
    setSpirit(null);
    setPrivateKey('');
    setRecords([]);
    setPhase('landing');
  }, []);

  // Landing page
  if (phase === 'landing') {
    return (
      <>
        <ParticleBackground />
        <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-lg w-full text-center"
          >
            {/* Logo */}
            <motion.div
              className="mb-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-spirit-glow via-spirit-cyan to-spirit-emerald mx-auto shadow-2xl shadow-spirit-glow/30 flex items-center justify-center">
                <span className="text-5xl">🔮</span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-4xl font-bold text-white mb-2 animate-text-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              链灵·唤醒
            </motion.h1>
            <motion.p
              className="text-spirit-cyan text-lg mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              ChainSpirit: Awakening
            </motion.p>
            <motion.p
              className="text-token-muted text-sm mb-8 max-w-sm mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              通过契约仪式唤醒你的链上守护灵，在 AI 的引导下安全探索链上世界。
              你的密钥，你的资产，你的主权。
            </motion.p>

            {/* Features */}
            <motion.div
              className="grid grid-cols-3 gap-3 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              {[
                { icon: '🛡️', label: '安全守护', desc: '深度安全检查' },
                { icon: '🔮', label: '链灵共生', desc: 'AI 对话引导' },
                { icon: '⚡', label: '自托管签名', desc: '密钥永不离机' },
              ].map((feat, i) => (
                <div key={i} className="bg-spirit-dark-card/50 border border-white/5 rounded-xl p-3">
                  <span className="text-2xl">{feat.icon}</span>
                  <p className="text-white text-xs font-medium mt-1">{feat.label}</p>
                  <p className="text-token-muted text-[10px]">{feat.desc}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              <Button
                variant="spirit"
                size="lg"
                className="w-full text-lg py-6"
                onClick={() => setPhase('ritual')}
              >
                ✨ 开始契约仪式
              </Button>
            </motion.div>

            {/* Security notice */}
            <motion.p
              className="text-token-muted/50 text-xs mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              🔒 所有操作均在本地完成 · 密钥永不离开设备 · 仅供测试网使用
            </motion.p>
            <motion.p
              className="text-token-muted/30 text-[10px] mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              imToken 10周年 AI 共创作品 | Your Digital World, Under Your Control
            </motion.p>
          </motion.div>
        </div>
      </>
    );
  }

  // Ritual ceremony
  if (phase === 'ritual') {
    return (
      <>
        <ParticleBackground />
        <RitualCeremony onComplete={handleRitualComplete} />
      </>
    );
  }

  // Awakening animation
  if (phase === 'awakening') {
    return (
      <>
        <ParticleBackground />
        <div className="min-h-screen flex items-center justify-center relative z-10">
          <AwakeningAnimation onComplete={handleAwakeningComplete} />
        </div>
      </>
    );
  }

  // Main interface
  if (!wallet || !spirit) return null;

  return (
    <>
      <ParticleBackground />
      <div className="min-h-screen flex flex-col relative z-10">
        {/* Top bar */}
        <header className="flex items-center justify-between p-4 border-b border-white/10 bg-spirit-deep/50 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <SpiritOrb form={spirit.form} size="sm" />
            <div>
              <h1 className="text-white font-bold text-sm">链灵·唤醒</h1>
              <p className="text-token-muted text-xs">
                {formatAddress(wallet.address)} · {wallet.networkName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Balance */}
            <button
              onClick={handleRefreshBalance}
              className="flex items-center gap-1.5 bg-spirit-dark-card/50 border border-white/10 rounded-lg px-3 py-1.5 hover:border-spirit-glow/30 transition-all"
            >
              <span className="text-white text-sm font-medium">
                {parseFloat(wallet.balance).toFixed(4)} ETH
              </span>
              <RefreshCw size={12} className={`text-token-muted ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>

            {/* Settings */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg bg-spirit-dark-card/50 border border-white/10 hover:border-spirit-glow/30 transition-all"
            >
              <Settings size={16} className="text-token-muted" />
            </button>
          </div>
        </header>

        {/* Settings dropdown */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-white/10 bg-spirit-deep/80 backdrop-blur-xl overflow-hidden"
            >
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-token-muted text-sm">钱包地址</span>
                  <span className="text-white text-xs font-mono">{wallet.address}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-token-muted text-sm">链灵形态</span>
                  <Badge variant="spirit">
                    {SPIRIT_FORMS[spirit.form].icon} {SPIRIT_FORMS[spirit.form].name}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-token-muted text-sm">安全分数</span>
                  <span className="text-spirit-cyan text-sm font-bold">{spirit.securityScore}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://sepolia.etherscan.io/address/${wallet.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1 text-xs text-spirit-cyan bg-spirit-dark-card/50 border border-white/10 rounded-lg py-2 hover:border-spirit-cyan/30"
                  >
                    <ExternalLink size={12} />
                    Etherscan
                  </a>
                  <button
                    onClick={handleReset}
                    className="flex-1 flex items-center justify-center gap-1 text-xs text-risk-danger bg-spirit-dark-card/50 border border-white/10 rounded-lg py-2 hover:border-risk-danger/30"
                  >
                    <LogOut size={12} />
                    重置钱包
                  </button>
                </div>
                <p className="text-center text-token-muted/50 text-[10px]">
                  ⚠️ 演示项目，仅供测试网使用
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab bar */}
        <div className="flex border-b border-white/10 bg-spirit-deep/30 backdrop-blur-xl">
          {[
            { id: 'chat' as TabType, icon: MessageCircle, label: '对话' },
            { id: 'growth' as TabType, icon: TrendingUp, label: '成长' },
            { id: 'history' as TabType, icon: History, label: '共鸣' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm transition-all ${
                activeTab === tab.id
                  ? 'text-spirit-glow border-b-2 border-spirit-glow'
                  : 'text-token-muted hover:text-white'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'chat' && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="h-full"
              >
                <ChatInterface
                  spiritState={spirit}
                  walletAddress={wallet.address}
                  onSecurityCheck={handleSecurityCheck}
                  onTransactionRequest={handleTransactionRequest}
                  onSpiritGrowth={handleSpiritGrowth}
                />
              </motion.div>
            )}

            {activeTab === 'growth' && (
              <motion.div
                key="growth"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="h-full overflow-y-auto p-4"
              >
                <GrowthSystem spiritState={spirit} />
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="h-full overflow-y-auto p-4"
              >
                <ResonanceHistory records={records} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Transaction signing modal */}
        <TransactionSign
          spiritState={spirit}
          walletAddress={wallet.address}
          toAddress={txTo}
          value={txValue}
          onSign={handleSignTransaction}
          onReject={() => setShowTxSign(false)}
          visible={showTxSign}
        />
      </div>
    </>
  );
}
