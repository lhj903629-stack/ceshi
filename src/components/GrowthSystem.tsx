// 链灵·唤醒 - Growth System Component
// Spirit evolution, patterns, and security score visualization

'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, Badge } from './TokenUI';
import { SpiritOrb } from './SpiritOrb';
import { SpiritState, SpiritForm, SPIRIT_FORMS } from '@/types';
import { getEvolutionProgress } from '@/lib/spirit';
import { TrendingUp, Award, Star, Lock, Unlock, Zap, Shield } from 'lucide-react';

interface GrowthSystemProps {
  spiritState: SpiritState;
}

export function GrowthSystem({ spiritState }: GrowthSystemProps) {
  const progress = getEvolutionProgress(spiritState);
  const formInfo = SPIRIT_FORMS[spiritState.form];
  const nextFormInfo = progress.next ? SPIRIT_FORMS[progress.next] : null;

  return (
    <div className="space-y-4">
      {/* Current Form Display */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <SpiritOrb form={spiritState.form} size="lg" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-white font-bold text-lg">{formInfo.name}</h3>
                <Badge variant="spirit">{formInfo.nameEn}</Badge>
              </div>
              <p className="text-token-muted text-sm mb-3">{formInfo.description}</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-spirit-glow text-lg font-bold">Lv.{spiritState.level}</p>
                  <p className="text-token-muted text-xs">守护等级</p>
                </div>
                <div className="text-center">
                  <p className="text-spirit-cyan text-lg font-bold">{spiritState.securityScore}</p>
                  <p className="text-token-muted text-xs">安全分数</p>
                </div>
                <div className="text-center">
                  <p className="text-spirit-amber text-lg font-bold">{spiritState.spiritPatterns.length}</p>
                  <p className="text-token-muted text-xs">灵纹数量</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Evolution Progress */}
      {nextFormInfo && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-spirit-glow" />
              <CardTitle>进化之路</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <SpiritOrb form={spiritState.form} size="sm" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-sm">{formInfo.name}</span>
                  <span className="text-white text-sm">{nextFormInfo.name}</span>
                </div>
                {/* Level progress */}
                <div className="mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-token-muted text-xs">守护等级</span>
                    <span className="text-token-muted text-xs">
                      {spiritState.level} / {nextFormInfo.minLevel}
                    </span>
                  </div>
                  <div className="h-2 bg-spirit-deep rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-spirit-glow to-spirit-cyan rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress.levelProgress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
                {/* Score progress */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-token-muted text-xs">安全分数</span>
                    <span className="text-token-muted text-xs">
                      {spiritState.securityScore} / {nextFormInfo.minScore}
                    </span>
                  </div>
                  <div className="h-2 bg-spirit-deep rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-spirit-emerald to-spirit-cyan rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress.scoreProgress}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    />
                  </div>
                </div>
              </div>
              <SpiritOrb form={progress.next!} size="sm" animated={false} />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Spirit Patterns (灵纹) */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-spirit-amber" />
            <CardTitle>灵纹图鉴</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {spiritState.spiritPatterns.map((pattern, i) => (
              <motion.div
                key={pattern.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-spirit-deep/50 border border-white/10 rounded-xl p-3"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{pattern.icon}</span>
                  <div>
                    <p className="text-white text-xs font-medium">{pattern.name}</p>
                    <p className="text-token-muted text-[10px]">{pattern.nameEn}</p>
                  </div>
                </div>
                <p className="text-token-muted text-[10px]">{pattern.description}</p>
              </motion.div>
            ))}

            {/* Locked patterns placeholder */}
            {[1, 2, 3].slice(0, Math.max(0, 3 - spiritState.spiritPatterns.length % 3)).map((_, i) => (
              <div
                key={`locked-${i}`}
                className="bg-spirit-deep/30 border border-white/5 rounded-xl p-3 flex items-center justify-center"
              >
                <div className="text-center">
                  <Lock className="w-4 h-4 text-token-muted/30 mx-auto mb-1" />
                  <p className="text-token-muted/30 text-[10px]">未解锁</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-spirit-deep/50 rounded-xl p-3 text-center">
              <Zap className="w-4 h-4 text-spirit-glow mx-auto mb-1" />
              <p className="text-white text-sm font-bold">{spiritState.totalInteractions}</p>
              <p className="text-token-muted text-[10px]">总交互次数</p>
            </div>
            <div className="bg-spirit-deep/50 rounded-xl p-3 text-center">
              <Shield className="w-4 h-4 text-spirit-cyan mx-auto mb-1" />
              <p className="text-white text-sm font-bold">{spiritState.securityChecks}</p>
              <p className="text-token-muted text-[10px]">安全检查次数</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


