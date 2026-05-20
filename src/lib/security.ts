// 链灵·唤醒 - Security Knowledge Base
// Deeply integrated from imToken Security Materials (SKILL.md + Handbook)
// All security insights reference real attack scenarios and defense principles

import { SecurityKnowledgeEntry, RiskLevel, RiskCheck, SecurityInsight } from '@/types';

// Complete security knowledge base from Security Materials
export const SECURITY_KNOWLEDGE: SecurityKnowledgeEntry[] = [
  // 1. Malicious Contract Interaction & Blind Signing
  {
    id: 'blind_signing',
    category: '恶意合约交互',
    threat: '盲签（Blind Signing）',
    mechanism: '攻击者诱导用户签署一笔看起来像"登录验证"或"普通付款"的请求，实际上是一笔 ERC-20 approve 交易，将用户钱包中的代币转账权限授予攻击者地址。用户签名后，攻击者可在任意时间调用 transferFrom 将代币转走。',
    defense: '签名按钮激活前，必须展示：函数名、目标合约地址（附验证状态）、被授权代币、精确金额。检测到 uint256 max 时，触发红色 Danger 弹窗。',
    reference: 'Security Handbook §2.1 - 恶意合约交互与盲签',
    severity: 'danger',
  },
  {
    id: 'erc20_approve',
    category: '恶意合约交互',
    threat: 'ERC-20 无限额授权（Unlimited Approve）',
    mechanism: '直接链上授权，金额常为 uint256 max（无限额），攻击者可随时调用 transferFrom 转走所有该代币。',
    defense: '检测到无限额 approve 时触发 Danger 弹窗；允许用户在确认前将授权金额改为精确所需额度。',
    reference: 'Security Handbook §2.1 - ERC-20 approve 变体',
    severity: 'danger',
  },
  {
    id: 'permit_phishing',
    category: '恶意合约交互',
    threat: 'Permit（EIP-2612）链下签名钓鱼',
    mechanism: '链下签名，气费为零，更难被用户察觉。用户签署一个看似无害的消息，实际上授权了代币转账权限。',
    defense: '将 Permit / Permit2 签名与普通登录签名在 UI 上明确区分，标注"此操作将授权代币转账权限"。',
    reference: 'Security Handbook §2.1 - Permit 签名变体',
    severity: 'high',
  },
  {
    id: 'permit2_attack',
    category: '恶意合约交互',
    threat: 'Permit2（Uniswap）多代币授权',
    mechanism: '单次链下签名可授权多种代币，攻击面更大。一次签名可能暴露钱包中所有相关代币。',
    defense: '明确展示 Permit2 签名将授权的代币列表和额度；对多代币授权触发额外确认步骤。',
    reference: 'Security Handbook §2.1 - Permit2 变体',
    severity: 'danger',
  },
  // 2. Address Poisoning
  {
    id: 'address_poisoning',
    category: '地址污染',
    threat: '尾号碰撞地址攻击',
    mechanism: '攻击者生成与用户常用地址首尾字符相同的地址，发送零值交易到用户钱包。用户在转账时可能从历史记录中误选攻击者地址。',
    defense: '地址簿优先：引导用户将成功转账的地址保存到地址簿；转账时优先从地址簿选择而非历史记录。',
    reference: 'Security Handbook §2.3 - 地址污染攻击',
    severity: 'high',
  },
  // 3. Transaction Memo Phishing
  {
    id: 'memo_phishing',
    category: '数据污染',
    threat: '链上 Memo 钓鱼',
    mechanism: '攻击者发送小额加密货币到受害者地址，在交易备注中嵌入钓鱼指引。用户误将备注内容当作钱包官方通知。',
    defense: '将备注视为不可信输入，进行 XSS 清理；默认折叠包含联系方式、URL 的备注内容，显示风险标签。',
    reference: 'Security Handbook §2.4 - Memo 钓鱼攻击',
    severity: 'medium',
  },
  // 4. Fake Token Airdrop
  {
    id: 'fake_airdrop',
    category: '假代币空投',
    threat: '假代币空投骗局',
    mechanism: '攻击者空投与高价值资产同名的假代币，诱导用户到攻击者控制的 DApp "兑换"或"领取"，实际是 approve 交易。',
    defense: '未验证代币标记"Unverified"徽章；隐藏未验证代币的 Swap/Send 快捷方式；合约交互前显示全屏风险提示。',
    reference: 'Security Handbook §2.5 - 假代币空投骗局',
    severity: 'high',
  },
  // 5. Social Engineering
  {
    id: 'social_engineering',
    category: '社会工程学',
    threat: '假客服/假活动钓鱼',
    mechanism: '攻击者冒充钱包官方客服或活动方，通过社交媒体、邮件等渠道诱导用户泄露助记词或私钥。',
    defense: '钱包永远不会要求用户提供助记词；在设置页面明确标注"任何索要助记词的人都是骗子"。',
    reference: 'Security Handbook §1 - 链下攻击面：社会工程学',
    severity: 'danger',
  },
  {
    id: 'client_forgery',
    category: '客户端伪造',
    threat: '假 App / 假网站',
    mechanism: '攻击者创建与官方钱包高度相似的应用或网站，用户在其中输入助记词后资产被盗。',
    defense: '验证应用来源；不在非官方渠道下载钱包；检查 URL 是否正确。',
    reference: 'Security Handbook §1 - 链下攻击面：客户端伪造',
    severity: 'danger',
  },
  // 6. UI Deception
  {
    id: 'ui_deception',
    category: '界面欺骗',
    threat: '误导性签名页 / 伪造收款码',
    mechanism: '攻击者构造特殊的 DApp 界面，使签名页显示的内容与实际交易不符，或伪造收款二维码。',
    defense: '签名前展示完整的交易解码信息；确认页显示完整地址（不截断）；交易摘要卡片包含所有关键信息。',
    reference: 'Security Handbook §1 - 链下攻击面：界面欺骗',
    severity: 'high',
  },
];

// Get security knowledge by category
export function getKnowledgeByCategory(category: string): SecurityKnowledgeEntry[] {
  return SECURITY_KNOWLEDGE.filter(k => k.category === category);
}

// Get all categories
export function getSecurityCategories(): string[] {
  return [...new Set(SECURITY_KNOWLEDGE.map(k => k.category))];
}

// Perform risk analysis on a transaction (inspired by Token Core CLI analyze command)
export function analyzeTransactionRisk(tx: {
  to: string;
  value: string;
  data?: string;
}): RiskCheck[] {
  const checks: RiskCheck[] = [];

  // Check 1: Is this a contract interaction?
  const isLikelyContract = tx.data && tx.data !== '0x' && tx.data.length > 10;
  if (isLikelyContract) {
    checks.push({
      name: '合约交互检测',
      status: 'warn',
      detail: '此交易包含合约调用数据，请确认您了解合约功能',
      reference: 'Security Handbook §2.1 - 恶意合约交互与盲签',
    });

    // Check for approve pattern
    const dataLower = tx.data!.toLowerCase();
    if (dataLower.includes('095ea7b3')) {
      // approve function selector
      checks.push({
        name: 'ERC-20 Approve 检测',
        status: 'warn',
        detail: '检测到 ERC-20 approve 操作，请确认授权代币和额度',
        reference: 'Security Handbook §2.1 - ERC-20 approve 变体',
      });

      // Check for unlimited approve (uint256 max)
      if (dataLower.includes('ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff')) {
        checks.push({
          name: '无限额授权检测',
          status: 'block',
          detail: '⚠️ 检测到无限额授权（uint256 max）！这允许合约转走您所有的该代币',
          reference: 'Security Handbook §2.1 - 无限额授权',
        });
      }
    }

    // Check for permit pattern
    if (dataLower.includes('d505accf') || dataLower.includes('2b67b570')) {
      checks.push({
        name: 'Permit 签名检测',
        status: 'warn',
        detail: '检测到 Permit/Permit2 签名请求，此操作将授权代币转账权限',
        reference: 'Security Handbook §2.1 - Permit 签名变体',
      });
    }
  } else {
    checks.push({
      name: '合约交互检测',
      status: 'pass',
      detail: '此交易为普通 ETH 转账，无合约交互',
      reference: '',
    });
  }

  // Check 2: Address verification
  if (tx.to) {
    checks.push({
      name: '地址验证',
      status: 'pass',
      detail: '请确认收款地址是否在您的地址簿中',
      reference: 'Security Handbook §2.3 - 地址污染攻击',
    });
  }

  // Check 3: Value check
  if (tx.value && parseFloat(tx.value) > 0) {
    checks.push({
      name: '转账金额确认',
      status: 'pass',
      detail: `转账金额：${tx.value} ETH，请确认金额正确`,
      reference: '',
    });
  }

  return checks;
}

// Generate security insight for chat
export function generateSecurityInsight(
  topic: string,
  context?: string
): SecurityInsight | null {
  const knowledge = SECURITY_KNOWLEDGE.find(
    k => k.threat.includes(topic) || k.category.includes(topic) || k.id === topic
  );

  if (!knowledge) {
    // Try partial match
    const partial = SECURITY_KNOWLEDGE.find(
      k => k.threat.toLowerCase().includes(topic.toLowerCase()) ||
           k.defense.toLowerCase().includes(topic.toLowerCase())
    );
    if (!partial) return null;
    return {
      riskLevel: partial.severity,
      category: partial.category,
      title: partial.threat,
      description: partial.mechanism,
      reference: partial.reference,
      recommendation: partial.defense,
    };
  }

  return {
    riskLevel: knowledge.severity,
    category: knowledge.category,
    title: knowledge.threat,
    description: knowledge.mechanism,
    reference: knowledge.reference,
    recommendation: knowledge.defense,
  };
}

// Get spirit's security advice based on form level
export function getSpiritSecurityAdvice(form: string): string[] {
  const baseAdvice = [
    '🔑 你的钥匙，你的资产。没有钥匙，没有资产。',
    '🛡️ 任何索要助记词的人都是骗子，包括"官方客服"。',
    '⚠️ 签名前务必看清交易详情，不要盲签。',
  ];

  const advancedAdvice = [
    ...baseAdvice,
    '🔍 检查合约交互的函数名和参数，警惕 approve 和 permit 操作。',
    '💰 无限额授权（uint256 max）极其危险，请修改为精确额度。',
    '📬 不明来源的代币可能是钓鱼诱饵，不要轻易交互。',
  ];

  const expertAdvice = [
    ...advancedAdvice,
    '🔗 地址污染攻击会伪造首尾相同的地址，请使用地址簿。',
    '📝 链上 Memo 内容不可信，可能包含钓鱼信息。',
    '🌐 只从官方渠道下载钱包应用，警惕伪造 App。',
    '🔐 Permit2 签名可授权多种代币，务必仔细审查。',
  ];

  switch (form) {
    case 'seed':
    case 'sprout':
      return baseAdvice;
    case 'crystal':
      return advancedAdvice;
    case 'phoenix':
    case 'celestial':
      return expertAdvice;
    default:
      return baseAdvice;
  }
}

// Get overall risk level from checks
export function getOverallRiskLevel(checks: RiskCheck[]): RiskLevel {
  if (checks.some(c => c.status === 'block')) return 'danger';
  if (checks.some(c => c.status === 'warn')) return 'high';
  return 'safe';
}
