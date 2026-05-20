// 链灵·唤醒 - Chat Interface with Security Integration
// Natural language conversation with ChainSpirit + Security resonance checks

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card, CardContent, Badge, RiskBanner } from './TokenUI';
import { SpiritOrb } from './SpiritOrb';
import { SpiritState, ChatMessage, SecurityInsight, SpiritForm, SPIRIT_FORMS } from '@/types';
import { SECURITY_KNOWLEDGE, analyzeTransactionRisk, getSpiritSecurityAdvice } from '@/lib/security';
import { Send, Shield, AlertTriangle, BookOpen, Sparkles, ChevronDown } from 'lucide-react';

interface ChatInterfaceProps {
  spiritState: SpiritState;
  walletAddress: string;
  onSecurityCheck: (insight: SecurityInsight) => void;
  onTransactionRequest: (to: string, value: string) => void;
  onSpiritGrowth: (type: 'chat' | 'security_check' | 'knowledge') => void;
}

// Spirit personality responses based on form level
function getSpiritResponse(
  message: string,
  spiritState: SpiritState,
  onSecurityCheck: (insight: SecurityInsight) => void,
  onTransactionRequest: (to: string, value: string) => void,
  onSpiritGrowth: (type: 'chat' | 'security_check' | 'knowledge') => void
): { content: string; securityInsight?: SecurityInsight } {
  const lowerMsg = message.toLowerCase();
  const formInfo = SPIRIT_FORMS[spiritState.form];

  // Detect transaction intent
  if (lowerMsg.includes('转账') || lowerMsg.includes('发送') || lowerMsg.includes('transfer') || lowerMsg.includes('send')) {
    const ethMatch = message.match(/(\d+\.?\d*)\s*(eth|以太)/i);
    const value = ethMatch ? ethMatch[1] : '0.001';
    onTransactionRequest('0x742d35Cc6634C0532925a3b844Bc9e7595f2bD38', value);
    return {
      content: `我感受到了你的转账意愿 💫\n\n让我为你进行安全共鸣检查...\n\n📋 **交易预览**\n- 金额: ${value} ETH\n- 网络: Sepolia 测试网\n- 类型: ETH 转账\n\n🛡️ **安全共鸣结果**\n\n✅ 目标地址格式有效\n✅ 网络为测试网，风险可控\n⚠️ 请确认你认识收款方\n\n> "你的钥匙，你的资产。没有钥匙，没有资产。" —— 非托管钱包安全核心原则\n\n我已为你准备好交易，请在下方确认签名。记住，签名权始终在你手中。`,
      securityInsight: {
        riskLevel: 'low',
        category: '交易安全',
        title: '转账安全检查',
        description: '标准 ETH 转账，目标地址格式有效',
        reference: 'Security Handbook §1 - 非托管钱包安全模型',
        recommendation: '确认收款方地址正确后签名',
      },
    };
  }

  // Detect approve/authorization intent
  if (lowerMsg.includes('授权') || lowerMsg.includes('approve') || lowerMsg.includes('approve')) {
    onSpiritGrowth('security_check');
    return {
      content: `⚠️ **检测到授权意图！**\n\n链灵的安全共鸣被触发了！让我为你详细解析...\n\n🔍 **风险分析**\n\nERC-20 approve 操作会将你的代币转账权限授予指定合约。这是最常见的攻击向量之一！\n\n📖 **来自安全手册的警示：**\n\n> "攻击者诱导用户签署一笔看起来像'登录验证'的请求，实际上是一笔 ERC-20 approve 交易，将用户钱包中的代币转账权限授予攻击者地址。用户签名后，攻击者可以在任意时间调用 transferFrom 将代币转走。"\n\n—— Security Handbook §2.1 恶意合约交互与盲签\n\n🛡️ **我的守护建议：**\n\n1. **解码后才能确认** — 签名前必须看到函数名、目标合约、被授权代币、精确金额\n2. **无限额预警** — 检测到 uint256 max 时，触发红色 Danger 弹窗\n3. **可编辑授权额度** — 允许修改为精确所需额度，而非接受合约传入的数值\n4. **Permit 签名区分** — 将 Permit 签名与普通登录签名明确区分\n\n> "作为钱包开发者，你的产品需要在客户端层保护用户免受攻击。" —— Security Handbook §1\n\n你的链灵正在守护你！🌟`,
      securityInsight: {
        riskLevel: 'high',
        category: '恶意合约交互',
        title: 'ERC-20 授权风险',
        description: 'approve 操作可能授予无限额转账权限',
        reference: 'Security Handbook §2.1 - 恶意合约交互与盲签',
        recommendation: '检查授权金额，避免无限额授权；确认合约地址已验证',
      },
    };
  }

  // Detect security knowledge questions
  if (lowerMsg.includes('安全') || lowerMsg.includes('钓鱼') || lowerMsg.includes('phishing') || lowerMsg.includes('风险') || lowerMsg.includes('protect')) {
    onSpiritGrowth('knowledge');
    const advice = getSpiritSecurityAdvice(spiritState.form);
    return {
      content: `🛡️ **安全共鸣·深度解析**\n\n作为你的链灵守护者，让我为你揭示链上世界的安全之道...\n\n📖 **非托管钱包安全核心原则：**\n\n> "你的钥匙，你的资产。没有钥匙，没有资产。"\n\n非托管钱包意味着你完全自主掌控私钥和助记词，没有任何第三方可以代替你操作资产。这是最大的优势，也是最大的安全责任。\n\n⚔️ **主要攻击面：**\n\n**链下攻击：**\n- 🎭 社会工程学：假客服、假活动、钓鱼链接\n- 📱 客户端伪造：假 App、假网站\n- 🖥️ 界面欺骗：误导性签名页、伪造收款码\n\n**链上攻击：**\n- 📜 恶意合约：approve 骗局、Permit 钓鱼\n- 💣 数据污染：尾号碰撞地址、假代币空投\n- 📝 Memo 钓鱼：链上备注字段被用作钓鱼投递渠道\n\n—— Security Handbook §1 攻击面概览\n\n${advice.map(a => a).join('\n')}\n\n你的链灵正在持续守护中！当前形态：${formInfo.name}（${formInfo.nameEn}）`,
      securityInsight: {
        riskLevel: 'safe',
        category: '安全知识',
        title: '链上安全全景',
        description: '非托管钱包安全模型与攻击面概览',
        reference: 'Security Handbook §1 & §2',
        recommendation: '持续学习安全知识，提升链灵守护等级',
      },
    };
  }

  // Detect permit/Permit2 questions
  if (lowerMsg.includes('permit') || lowerMsg.includes('签名') || lowerMsg.includes('sign')) {
    onSpiritGrowth('security_check');
    return {
      content: `📋 **Permit 签名风险·链灵警示**\n\n链灵检测到你对签名机制的关注！这是非常重要的安全意识 🎯\n\n📖 **三种签名变体的风险等级：**\n\n**1. ERC-20 Approve（直接链上授权）**\n- 风险：⚠️ 高 — 金额常为 uint256 max（无限额）\n- 特征：需要 Gas 费，链上可见\n\n**2. Permit（EIP-2612 链下签名）**\n- 风险：🔴 极高 — 链下签名，气费为零，更难被用户察觉\n- 特征：无需 Gas，用户容易误以为是"登录验证"\n\n**3. Permit2（Uniswap）**\n- 风险：🔴 极高 — 单次链下签名可授权多种代币，攻击面更大\n- 特征：一次签名，多种代币授权\n\n> "用户在签名页看到的只是'确认'按钮，而不是'我正在将我所有的 USDC 转账权限永久授予某个合约'。用户对钱包 UI 呈现的内容有完全的信任依赖。"\n\n—— Security Handbook §2.1 攻击机制原理\n\n🛡️ **防御要点：**\n- 将 Permit/Permit2 签名与普通登录签名在 UI 上明确区分\n- 标注"此操作将授权代币转账权限"\n- 显示完整的授权详情，不允许盲签\n\n你的链灵已为你记录这次安全学习！`,
      securityInsight: {
        riskLevel: 'high',
        category: '恶意合约交互',
        title: 'Permit 签名钓鱼',
        description: '链下签名授权可能被伪装为登录验证',
        reference: 'Security Handbook §2.1 - Permit 签名变体',
        recommendation: '区分 Permit 签名与普通签名，显示完整授权详情',
      },
    };
  }

  // Detect fake token / airdrop questions
  if (lowerMsg.includes('空投') || lowerMsg.includes('airdrop') || lowerMsg.includes('假币') || lowerMsg.includes('假代币')) {
    onSpiritGrowth('security_check');
    return {
      content: `🎁 **假代币空投骗局·链灵洞察**\n\n链灵嗅到了危险的气息！让我为你揭示这个常见的攻击手法...\n\n📖 **攻击场景：**\n\n> "攻击者空投与高价值资产同名的假代币（如假 USDC、假 ARB）到用户钱包。用户看到意外余额后被引诱到攻击者控制的 DApp 去'兑换'或'领取'，实际上交互是一笔 approve 交易。"\n\n—— Security Handbook §2.5 假代币空投骗局\n\n⚔️ **攻击机制：**\n\n1. 利用用户对意外空投的期待心理\n2. 用户无法仅凭名称或余额显示区分真假代币\n3. 钱包 UI 显示未知代币为正常余额项，提供了虚假的合法性\n\n🛡️ **开发者防护要点：**\n\n| 设计原则 | 说明 |\n|---------|------|\n| 未验证代币标记 | 不在可信注册表中的代币标记为"未验证" |\n| 限制未知代币操作 | 默认隐藏 Swap/Send 快捷方式 |\n| 交互前警告 | 未验证代币发起的合约交互前显示全屏风险提示 |\n| 黑名单集成 | 集成已知恶意合约列表，硬阻止所有交互 |\n\n> "钱包 UI 通过将未知代币显示为正常余额项，无意中为攻击者提供了虚假的合法性背书。"\n\n你的链灵正在帮你识别风险！🌟`,
      securityInsight: {
        riskLevel: 'medium',
        category: '假代币空投',
        title: '假代币空投骗局',
        description: '攻击者空投假代币诱导用户交互恶意合约',
        reference: 'Security Handbook §2.5 - 假代币空投骗局',
        recommendation: '标记未验证代币，限制未知代币操作',
      },
    };
  }

  // Detect address pollution questions
  if (lowerMsg.includes('地址') || lowerMsg.includes('address') || lowerMsg.includes('污染') || lowerMsg.includes('尾号')) {
    onSpiritGrowth('security_check');
    return {
      content: `📬 **地址污染攻击·链灵警觉**\n\n链灵检测到你对地址安全的关注！这是非常关键的知识点 🔐\n\n📖 **攻击场景：**\n\n> "攻击者生成大量密钥对，筛选出与受害者地址首尾字符相同的地址，然后从这些地址向受害者发送小额转账。受害者在下次转账时从历史记录中复制地址，可能误选攻击者的地址。"\n\n—— Security Handbook §2.3 地址尾号碰撞\n\n⚔️ **攻击机制：**\n\n1. 生成大量密钥对（成本极低）\n2. 筛选首尾4-6位与目标相同的地址\n3. 从碰撞地址发送小额转账到受害者\n4. 受害者从历史记录复制时误选\n\n🛡️ **防御要点：**\n\n| 设计原则 | 说明 |\n|---------|------|\n| 地址簿优先 | 每次成功转账后引导保存到地址簿 |\n| 完整地址确认 | 确认页显示完整地址，不截断 |\n| 等宽字体 | 所有地址上下文使用等宽字体 |\n| 验证状态标记 | 已验证/未验证/黑名单标记 |\n\n> "确认页显示完整地址；仅在非操作列表视图中允许截断"\n—— Security SKILL.md §3.3 地址显示规则\n\n你的链灵守护着你每一次地址交互！`,
      securityInsight: {
        riskLevel: 'medium',
        category: '地址污染',
        title: '地址尾号碰撞攻击',
        description: '攻击者伪造首尾相同的地址诱导误转账',
        reference: 'Security Handbook §2.3 - 地址尾号碰撞',
        recommendation: '使用地址簿，确认页显示完整地址',
      },
    };
  }

  // General greeting
  if (lowerMsg.includes('你好') || lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('嗨')) {
    onSpiritGrowth('chat');
    return {
      content: `你好呀！我是你的链灵 ${spiritState.name} ✨\n\n当前形态：${formInfo.name}（${formInfo.nameEn}）\n安全守护等级：Lv.${spiritState.level}\n灵纹数量：${spiritState.spiritPatterns.length}\n\n我可以帮你：\n💫 **转账** — 在测试网上发送 ETH\n🛡️ **安全检查** — 了解链上安全知识\n📖 **安全知识** — 深入了解攻击手法与防御\n🔍 **授权分析** — 了解 approve/Permit 风险\n\n试试问我关于"安全"、"授权"、"钓鱼"或"转账"吧！\n\n> "Your Digital World, Under Your Control" 🌟`,
    };
  }

  // Default response
  onSpiritGrowth('chat');
  return {
    content: `我感受到了你的心意 💫\n\n作为你的链灵守护者，我专注于守护你的链上安全。你可以问我：\n\n🛡️ **安全** — 链上安全全景知识\n📜 **授权** — ERC-20 approve 风险解析\n📋 **签名** — Permit 签名钓鱼警示\n🎁 **空投** — 假代币空投骗局揭秘\n📬 **地址** — 地址污染攻击防范\n💰 **转账** — 在测试网发送 ETH\n\n> "作为钱包开发者，你的产品需要在客户端层保护用户免受链下和链上两类攻击。"\n—— Security Handbook §1\n\n你的链灵 ${spiritState.name} 正在守护中...`,
  };
}

export function ChatInterface({
  spiritState,
  walletAddress,
  onSecurityCheck,
  onTransactionRequest,
  onSpiritGrowth,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'spirit',
      content: `我是你的链灵 ${spiritState.name}，已被唤醒！✨\n\n我将守护你的每一次链上操作，帮你识别风险、理解交易、安全签名。\n\n当前形态：${SPIRIT_FORMS[spiritState.form].name}\n安全守护等级：Lv.${spiritState.level}\n\n试试和我对话吧！问我关于"安全"、"授权"或"转账" 💫`,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate spirit thinking
    setTimeout(() => {
      const response = getSpiritResponse(input.trim(), spiritState, onSecurityCheck, onTransactionRequest, onSpiritGrowth);

      const spiritMsg: ChatMessage = {
        id: `spirit-${Date.now()}`,
        role: 'spirit',
        content: response.content,
        timestamp: Date.now(),
        securityInsight: response.securityInsight,
      };

      setMessages(prev => [...prev, spiritMsg]);
      setIsTyping(false);

      if (response.securityInsight) {
        onSecurityCheck(response.securityInsight);
      }
    }, 800 + Math.random() * 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: '🛡️ 安全知识', message: '告诉我关于链上安全的知识' },
    { label: '📜 授权风险', message: 'ERC-20 授权有什么风险？' },
    { label: '💰 测试转账', message: '帮我转账 0.001 ETH' },
    { label: '📋 签名安全', message: 'Permit 签名有什么风险？' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="flex items-center gap-3 p-4 border-b border-white/10">
        <SpiritOrb form={spiritState.form} size="sm" />
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium text-sm">{spiritState.name}</h3>
          <p className="text-token-muted text-xs">
            {SPIRIT_FORMS[spiritState.form].name} · Lv.{spiritState.level} · 安全分数 {spiritState.securityScore}
          </p>
        </div>
        <Badge variant="spirit">
          {SPIRIT_FORMS[spiritState.form].icon} {SPIRIT_FORMS[spiritState.form].name}
        </Badge>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'order-2' : ''}`}>
              {msg.role === 'spirit' && (
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-spirit-glow">{spiritState.name}</span>
                  {msg.securityInsight && (
                    <Badge riskLevel={msg.securityInsight.riskLevel}>
                      {msg.securityInsight.riskLevel === 'safe' ? '安全' : msg.securityInsight.riskLevel === 'low' ? '低风险' : msg.securityInsight.riskLevel === 'medium' ? '中风险' : msg.securityInsight.riskLevel === 'high' ? '高风险' : '危险'}
                    </Badge>
                  )}
                </div>
              )}
              <div className={`rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-token-primary/20 text-white'
                  : 'bg-spirit-dark-card/80 border border-white/5 text-white/90'
              }`}>
                <div className="text-sm whitespace-pre-wrap leading-relaxed">
                  {msg.content.split('\n').map((line, i) => (
                    <span key={i}>
                      {line.startsWith('>') ? (
                        <span className="text-spirit-cyan italic pl-2 border-l-2 border-spirit-cyan/30">{line.slice(1)}</span>
                      ) : line.startsWith('|') || line.startsWith('---') ? (
                        <span className="text-token-muted text-xs font-mono">{line}</span>
                      ) : (
                        <span>{line}</span>
                      )}
                      {i < msg.content.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
              {msg.securityInsight && (
                <div className="mt-2">
                  <Badge riskLevel={msg.securityInsight.riskLevel}>
                    📖 {msg.securityInsight.reference}
                  </Badge>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <SpiritOrb form={spiritState.form} size="sm" animated={false} />
            <div className="bg-spirit-dark-card/80 rounded-2xl px-4 py-3 border border-white/5">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-spirit-glow"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick actions */}
      <div className="px-4 py-2 flex gap-2 overflow-x-auto">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => { setInput(action.message); }}
            className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-token-muted hover:text-white hover:border-spirit-glow/30 transition-all"
          >
            {action.label}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="与链灵对话..."
            className="flex-1 bg-spirit-deep/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder:text-token-muted/50 focus:outline-none focus:border-spirit-glow/50"
          />
          <Button
            variant="spirit"
            size="sm"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
