// 链灵·唤醒 - Resonance History Component
// Past security guardian moments

'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, Badge } from './TokenUI';
import { ResonanceRecord, SPIRIT_FORMS } from '@/types';
import { Shield, AlertTriangle, Star, Zap, Clock } from 'lucide-react';

interface ResonanceHistoryProps {
  records: ResonanceRecord[];
}

const typeIcons: Record<string, { icon: React.ReactNode; color: string }> = {
  security_check: { icon: <Shield size={16} />, color: 'text-spirit-glow' },
  risk_detected: { icon: <AlertTriangle size={16} />, color: 'text-risk-medium' },
  transaction_signed: { icon: <Zap size={16} />, color: 'text-spirit-cyan' },
  pattern_unlocked: { icon: <Star size={16} />, color: 'text-spirit-amber' },
  evolution: { icon: <Star size={16} />, color: 'text-spirit-rose' },
};

export function ResonanceHistory({ records }: ResonanceHistoryProps) {
  if (records.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Clock className="w-8 h-8 text-token-muted/30 mx-auto mb-3" />
          <p className="text-token-muted text-sm">暂无共鸣记录</p>
          <p className="text-token-muted/50 text-xs mt-1">与链灵互动，开始你的守护之旅</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-spirit-cyan" />
            <CardTitle>共鸣记录</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {records.slice(-20).reverse().map((record, i) => {
              const typeInfo = typeIcons[record.type] || typeIcons.security_check;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 bg-spirit-deep/30 rounded-xl border border-white/5"
                >
                  <div className={`${typeInfo.color} mt-0.5`}>
                    {typeInfo.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-white text-sm font-medium">{record.title}</p>
                      {record.riskLevel && <Badge riskLevel={record.riskLevel}>{record.riskLevel === 'safe' ? '安全' : record.riskLevel === 'low' ? '低风险' : record.riskLevel === 'medium' ? '中风险' : record.riskLevel === 'high' ? '高风险' : '危险'}</Badge>}
                      {record.spiritForm && (
                        <span className="text-xs text-token-muted">
                          {SPIRIT_FORMS[record.spiritForm].icon}
                        </span>
                      )}
                    </div>
                    <p className="text-token-muted text-xs">{record.description}</p>
                    <p className="text-token-muted/50 text-[10px] mt-1">
                      {new Date(record.timestamp).toLocaleString('zh-CN')}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
