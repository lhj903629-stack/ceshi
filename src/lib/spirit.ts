// 链灵·唤醒 - Spirit Growth System
// ChainSpirit evolves based on user's security behavior

import { SpiritState, SpiritForm, SpiritPattern, EvolutionRecord, SPIRIT_FORMS } from '@/types';

// All unlockable spirit patterns (灵纹)
const ALL_PATTERNS: Omit<SpiritPattern, 'unlockedAt'>[] = [
  // Security patterns
  { id: 'first_check', name: '初识守护', nameEn: 'First Guard', description: '完成第一次安全检查', category: 'security', icon: '🛡️' },
  { id: 'approve_aware', name: '授权之眼', nameEn: 'Approve Eye', description: '识别了 ERC-20 授权风险', category: 'security', icon: '👁️' },
  { id: 'phishing_shield', name: '钓鱼之盾', nameEn: 'Phishing Shield', description: '成功防御钓鱼攻击', category: 'security', icon: '🔰' },
  { id: 'blind_sign_block', name: '盲签克星', nameEn: 'Blind Sign Blocker', description: '阻止了一次盲签操作', category: 'security', icon: '🚫' },
  { id: 'permit_watcher', name: 'Permit 守望', nameEn: 'Permit Watcher', description: '识别了 Permit 签名风险', category: 'security', icon: '📋' },
  { id: 'unlimited_guard', name: '无限额之锁', nameEn: 'Unlimited Guard', description: '阻止了无限额授权', category: 'security', icon: '🔒' },
  // Wisdom patterns
  { id: 'first_chat', name: '灵语初通', nameEn: 'First Whisper', description: '与链灵完成第一次对话', category: 'wisdom', icon: '💬' },
  { id: 'knowledge_seeker', name: '求知之心', nameEn: 'Knowledge Seeker', description: '主动询问安全知识', category: 'wisdom', icon: '📚' },
  { id: 'security_scholar', name: '安全学者', nameEn: 'Security Scholar', description: '学习了5个安全知识点', category: 'wisdom', icon: '🎓' },
  // Courage patterns
  { id: 'first_tx', name: '初行之力', nameEn: 'First Step', description: '完成第一笔测试网交易', category: 'courage', icon: '⚡' },
  { id: 'careful_signer', name: '审慎签名', nameEn: 'Careful Signer', description: '在安全检查后完成签名', category: 'courage', icon: '✍️' },
  { id: 'risk_challenger', name: '风险挑战者', nameEn: 'Risk Challenger', description: '主动检查高风险交易', category: 'courage', icon: '⚔️' },
  // Harmony patterns
  { id: 'address_book', name: '地址之友', nameEn: 'Address Friend', description: '使用地址簿发送交易', category: 'harmony', icon: '📖' },
  { id: 'verified_sender', name: '验证行者', nameEn: 'Verified Sender', description: '向已验证地址发送交易', category: 'harmony', icon: '✅' },
  { id: 'daily_guardian', name: '日常守护', nameEn: 'Daily Guardian', description: '连续3天与链灵互动', category: 'harmony', icon: '🌅' },
];

// Create initial spirit state
export function createInitialSpirit(name: string): SpiritState {
  return {
    name,
    form: 'seed',
    level: 1,
    securityScore: 0,
    totalInteractions: 0,
    securityChecks: 0,
    transactionsSigned: 0,
    spiritPatterns: [],
    evolutionHistory: [],
    birthTime: Date.now(),
  };
}

// Calculate security score based on behavior
export function calculateSecurityScore(state: SpiritState): number {
  let score = 0;

  // Base score from security checks
  score += Math.min(state.securityChecks * 5, 30);

  // Score from transactions (careful signing)
  score += Math.min(state.transactionsSigned * 3, 20);

  // Score from patterns unlocked
  const securityPatterns = state.spiritPatterns.filter(p => p.category === 'security');
  score += Math.min(securityPatterns.length * 8, 30);

  // Score from interactions (engagement)
  score += Math.min(state.totalInteractions * 1, 20);

  return Math.min(score, 100);
}

// Check if spirit should evolve
export function checkEvolution(state: SpiritState): SpiritForm | null {
  const score = calculateSecurityScore(state);
  const formOrder: SpiritForm[] = ['seed', 'sprout', 'crystal', 'phoenix', 'celestial'];

  let targetForm: SpiritForm = 'seed';
  for (const form of formOrder) {
    const requirements = SPIRIT_FORMS[form];
    if (state.level >= requirements.minLevel && score >= requirements.minScore) {
      targetForm = form;
    }
  }

  if (targetForm !== state.form) {
    return targetForm;
  }
  return null;
}

// Evolve spirit to new form
export function evolveSpirit(state: SpiritState, newForm: SpiritForm): SpiritState {
  const oldForm = state.form;
  const score = calculateSecurityScore(state);

  const evolution: EvolutionRecord = {
    from: oldForm,
    to: newForm,
    timestamp: Date.now(),
    trigger: `安全分数 ${score}，等级 ${state.level}`,
    newPatterns: [],
  };

  return {
    ...state,
    form: newForm,
    evolutionHistory: [...state.evolutionHistory, evolution],
  };
}

// Try to unlock a pattern
export function tryUnlockPattern(
  state: SpiritState,
  patternId: string
): { state: SpiritState; unlocked: boolean; pattern?: SpiritPattern } {
  if (state.spiritPatterns.some(p => p.id === patternId)) {
    return { state, unlocked: false };
  }

  const patternTemplate = ALL_PATTERNS.find(p => p.id === patternId);
  if (!patternTemplate) {
    return { state, unlocked: false };
  }

  const newPattern: SpiritPattern = {
    ...patternTemplate,
    unlockedAt: Date.now(),
  };

  const newState: SpiritState = {
    ...state,
    spiritPatterns: [...state.spiritPatterns, newPattern],
    level: state.level + 1,
  };

  return { state: newState, unlocked: true, pattern: newPattern };
}

// Increment interaction count
export function incrementInteraction(state: SpiritState): SpiritState {
  return {
    ...state,
    totalInteractions: state.totalInteractions + 1,
  };
}

// Increment security check count
export function incrementSecurityCheck(state: SpiritState): SpiritState {
  return {
    ...state,
    securityChecks: state.securityChecks + 1,
  };
}

// Increment transaction count
export function incrementTransaction(state: SpiritState): SpiritState {
  return {
    ...state,
    transactionsSigned: state.transactionsSigned + 1,
  };
}

// Get spirit's dialogue personality based on form
export function getSpiritPersonality(form: SpiritForm): {
  tone: string;
  greeting: string;
  style: string;
} {
  switch (form) {
    case 'seed':
      return {
        tone: '好奇、纯真',
        greeting: '你好呀～我是你的链灵，刚刚被唤醒！我会努力守护你的安全～',
        style: '用可爱的语气说话，偶尔用～和表情，但安全提醒会很认真',
      };
    case 'sprout':
      return {
        tone: '活泼、机敏',
        greeting: '嗨！我感觉到力量在成长！让我来帮你检查安全吧～',
        style: '更加自信，会主动提醒安全事项，用活泼的语气',
      };
    case 'crystal':
      return {
        tone: '沉稳、睿智',
        greeting: '灵光已现，我能洞察更多隐藏的风险了。有什么需要我帮你检查的吗？',
        style: '沉稳有力，安全分析更加深入，会引用具体的安全案例',
      };
    case 'phoenix':
      return {
        tone: '威严、守护',
        greeting: '守护之力已觉醒。你的链上安全，由我来守护。',
        style: '庄重威严，安全警告更加有力，会详细解释攻击原理',
      };
    case 'celestial':
      return {
        tone: '超然、全知',
        greeting: '万物皆链，链皆安全。我已洞悉一切风险，随我前行。',
        style: '超然智慧，安全分析全面深入，能预见潜在威胁',
      };
    default:
      return {
        tone: '友好',
        greeting: '你好！',
        style: '友好',
      };
  }
}

// Get available patterns to unlock next
export function getNextUnlockablePatterns(state: SpiritState): Omit<SpiritPattern, 'unlockedAt'>[] {
  const unlockedIds = state.spiritPatterns.map(p => p.id);
  return ALL_PATTERNS.filter(p => !unlockedIds.includes(p.id));
}

// Get spirit form info
export function getSpiritFormInfo(form: SpiritForm) {
  return SPIRIT_FORMS[form];
}

// Get progress to next evolution
export function getEvolutionProgress(state: SpiritState): {
  current: SpiritForm;
  next: SpiritForm | null;
  levelProgress: number;
  scoreProgress: number;
} {
  const formOrder: SpiritForm[] = ['seed', 'sprout', 'crystal', 'phoenix', 'celestial'];
  const currentIndex = formOrder.indexOf(state.form);
  const score = calculateSecurityScore(state);

  if (currentIndex >= formOrder.length - 1) {
    return {
      current: state.form,
      next: null,
      levelProgress: 100,
      scoreProgress: 100,
    };
  }

  const nextForm = formOrder[currentIndex + 1];
  const nextReqs = SPIRIT_FORMS[nextForm];
  const currentReqs = SPIRIT_FORMS[state.form];

  const levelRange = nextReqs.minLevel - currentReqs.minLevel;
  const scoreRange = nextReqs.minScore - currentReqs.minScore;

  return {
    current: state.form,
    next: nextForm,
    levelProgress: levelRange > 0 ? Math.min(((state.level - currentReqs.minLevel) / levelRange) * 100, 100) : 100,
    scoreProgress: scoreRange > 0 ? Math.min(((score - currentReqs.minScore) / scoreRange) * 100, 100) : 100,
  };
}

// Process spirit growth from user actions
export function processSpiritGrowth(
  state: SpiritState,
  action: 'chat' | 'security_check' | 'knowledge' | 'transaction' | 'reject_risk'
): { state: SpiritState; evolved: boolean; newForm?: SpiritForm; unlockedPattern?: SpiritPattern } {
  let newState = { ...state };
  
  // Increment counters
  newState = incrementInteraction(newState);
  
  switch (action) {
    case 'chat':
      // Try unlock first_chat pattern
      const chatResult = tryUnlockPattern(newState, 'first_chat');
      if (chatResult.unlocked) {
        newState = chatResult.state;
        return { state: newState, evolved: false, unlockedPattern: chatResult.pattern };
      }
      break;
    case 'security_check':
      newState = incrementSecurityCheck(newState);
      const checkResult = tryUnlockPattern(newState, 'first_check');
      if (checkResult.unlocked) {
        newState = checkResult.state;
        return { state: newState, evolved: false, unlockedPattern: checkResult.pattern };
      }
      break;
    case 'knowledge':
      const knowledgeResult = tryUnlockPattern(newState, 'knowledge_seeker');
      if (knowledgeResult.unlocked) {
        newState = knowledgeResult.state;
        return { state: newState, evolved: false, unlockedPattern: knowledgeResult.pattern };
      }
      break;
    case 'transaction':
      newState = incrementTransaction(newState);
      const txResult = tryUnlockPattern(newState, 'first_tx');
      if (txResult.unlocked) {
        newState = txResult.state;
        return { state: newState, evolved: false, unlockedPattern: txResult.pattern };
      }
      break;
    case 'reject_risk':
      const rejectResult = tryUnlockPattern(newState, 'blind_sign_block');
      if (rejectResult.unlocked) {
        newState = rejectResult.state;
        return { state: newState, evolved: false, unlockedPattern: rejectResult.pattern };
      }
      break;
  }

  // Check for evolution
  const newForm = checkEvolution(newState);
  if (newForm) {
    const evolvedState = evolveSpirit(newState, newForm);
    return { state: evolvedState, evolved: true, newForm };
  }

  return { state: newState, evolved: false };
}
