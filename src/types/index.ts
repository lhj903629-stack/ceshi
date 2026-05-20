// 链灵·唤醒 - ChainSpirit: Awakening Type Definitions

export type AppPhase = 'landing' | 'ritual' | 'awakening' | 'main';

export type RitualStep = 'choose' | 'create' | 'import' | 'confirm';

export type SpiritForm = 'seed' | 'sprout' | 'crystal' | 'phoenix' | 'celestial';

export type RiskLevel = 'safe' | 'low' | 'medium' | 'high' | 'danger';

export interface WalletState {
  address: string;
  isLocked: boolean;
  chainId: number;
  networkName: string;
  balance: string;
}

export interface SpiritState {
  name: string;
  form: SpiritForm;
  level: number;
  securityScore: number;
  totalInteractions: number;
  securityChecks: number;
  transactionsSigned: number;
  spiritPatterns: SpiritPattern[];
  evolutionHistory: EvolutionRecord[];
  birthTime: number;
}

export interface SpiritPattern {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  unlockedAt: number;
  category: 'security' | 'wisdom' | 'courage' | 'harmony';
  icon: string;
}

export interface EvolutionRecord {
  from: SpiritForm;
  to: SpiritForm;
  timestamp: number;
  trigger: string;
  newPatterns: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'spirit';
  content: string;
  timestamp: number;
  securityInsight?: SecurityInsight;
  transactionRequest?: TransactionRequest;
}

export interface SecurityInsight {
  riskLevel: RiskLevel;
  category: string;
  title: string;
  description: string;
  reference: string; // Reference to Security Materials
  recommendation: string;
}

export interface TransactionRequest {
  to: string;
  value: string;
  data?: string;
  chainId: number;
  gasLimit?: string;
  riskAnalysis: RiskAnalysis;
}

export interface RiskAnalysis {
  overallRisk: RiskLevel;
  checks: RiskCheck[];
  summary: string;
}

export interface RiskCheck {
  name: string;
  status: 'pass' | 'warn' | 'block';
  detail: string;
  reference: string;
}

export interface ResonanceRecord {
  id: string;
  timestamp: number;
  type: 'security_check' | 'risk_detected' | 'transaction_guard' | 'transaction_signed' | 'threat_detected' | 'pattern_unlocked' | 'evolution';
  title: string;
  description: string;
  riskLevel?: RiskLevel;
  spiritForm?: SpiritForm;
  details: Record<string, string>;
}

export interface SecurityKnowledgeEntry {
  id: string;
  category: string;
  threat: string;
  mechanism: string;
  defense: string;
  reference: string;
  severity: RiskLevel;
}

// Spirit form definitions
export const SPIRIT_FORMS: Record<SpiritForm, {
  name: string;
  nameEn: string;
  description: string;
  minLevel: number;
  minScore: number;
  colors: string[];
  icon: string;
}> = {
  seed: {
    name: '灵种',
    nameEn: 'Spirit Seed',
    description: '刚刚被唤醒的链灵，蕴含无限可能',
    minLevel: 1,
    minScore: 0,
    colors: ['#7c3aed', '#a78bfa'],
    icon: '🌱',
  },
  sprout: {
    name: '灵芽',
    nameEn: 'Spirit Sprout',
    description: '开始理解安全之道的链灵，灵光初现',
    minLevel: 3,
    minScore: 40,
    colors: ['#06b6d4', '#67e8f9'],
    icon: '✨',
  },
  crystal: {
    name: '灵晶',
    nameEn: 'Spirit Crystal',
    description: '安全意识觉醒的链灵，能洞察隐藏风险',
    minLevel: 5,
    minScore: 65,
    colors: ['#10b981', '#6ee7b7'],
    icon: '💎',
  },
  phoenix: {
    name: '灵凤',
    nameEn: 'Spirit Phoenix',
    description: '历经安全考验的链灵，守护之力强大',
    minLevel: 8,
    minScore: 80,
    colors: ['#f59e0b', '#fbbf24'],
    icon: '🔥',
  },
  celestial: {
    name: '天灵',
    nameEn: 'Celestial Spirit',
    description: '安全之道的至高形态，万物守护',
    minLevel: 12,
    minScore: 95,
    colors: ['#f43f5e', '#fb7185'],
    icon: '🌟',
  },
};
