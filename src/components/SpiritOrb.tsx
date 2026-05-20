// 链灵·唤醒 - Spirit Orb Component
// The visual representation of the ChainSpirit with glow and animation

'use client';

import { motion } from 'framer-motion';
import { SpiritForm, SPIRIT_FORMS } from '@/types';

interface SpiritOrbProps {
  form: SpiritForm;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  onClick?: () => void;
}

const sizeMap = {
  sm: 60,
  md: 100,
  lg: 160,
  xl: 240,
};

export function SpiritOrb({ form, size = 'md', animated = true, onClick }: SpiritOrbProps) {
  const formInfo = SPIRIT_FORMS[form];
  const px = sizeMap[size];
  const [color1, color2] = formInfo.colors;

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      style={{ width: px, height: px }}
      onClick={onClick}
      animate={animated ? {
        y: [0, -8, 0],
        scale: [1, 1.02, 1],
      } : {}}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color1}33 0%, transparent 70%)`,
        }}
        animate={animated ? {
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Middle glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '15%',
          background: `radial-gradient(circle, ${color1}66 0%, ${color2}33 50%, transparent 70%)`,
          filter: 'blur(8px)',
        }}
        animate={animated ? {
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        } : {}}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.3,
        }}
      />

      {/* Core orb */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '25%',
          background: `radial-gradient(circle at 35% 35%, ${color2}cc, ${color1}ee 60%, ${color1}88)`,
          boxShadow: `0 0 ${px / 3}px ${color1}66, 0 0 ${px / 2}px ${color2}33, inset 0 0 ${px / 4}px ${color2}44`,
        }}
        animate={animated ? {
          rotate: [0, 360],
        } : {}}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Inner highlight */}
      <div
        className="absolute rounded-full"
        style={{
          inset: '30%',
          background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent 60%)`,
        }}
      />

      {/* Spirit icon */}
      <div
        className="absolute inset-0 flex items-center justify-center text-2xl"
        style={{ fontSize: px * 0.25 }}
      >
        {formInfo.icon}
      </div>

      {/* Orbiting particles for higher forms */}
      {form !== 'seed' && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: color2,
                boxShadow: `0 0 6px ${color2}`,
                top: '50%',
                left: '50%',
              }}
              animate={{
                x: [0, Math.cos((i * 2 * Math.PI) / 3) * px * 0.45, 0],
                y: [0, Math.sin((i * 2 * Math.PI) / 3) * px * 0.45, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            />
          ))}
        </>
      )}

      {/* Phoenix/Celestial aura */}
      {(form === 'phoenix' || form === 'celestial') && (
        <motion.div
          className="absolute inset-[-20%] rounded-full"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${color1}44, transparent, ${color2}44, transparent)`,
            filter: 'blur(4px)',
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </motion.div>
  );
}

// Awakening animation component
interface AwakeningAnimationProps {
  onComplete: () => void;
}

export function AwakeningAnimation({ onComplete }: AwakeningAnimationProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Awakening orb with dramatic animation */}
      <motion.div
        className="relative"
        initial={{ scale: 0 }}
        animate={{
          scale: [0, 0.5, 1.2, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 3,
          times: [0, 0.2, 0.5, 0.7, 0.85, 1],
          ease: 'easeInOut',
        }}
        onAnimationComplete={() => {
          setTimeout(onComplete, 1500);
        }}
      >
        <SpiritOrb form="seed" size="xl" animated={true} />

        {/* Burst effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.6) 0%, transparent 70%)',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 2, 3],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 2,
            delay: 1,
            ease: 'easeOut',
          }}
        />
      </motion.div>

      {/* Awakening text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <h2 className="text-2xl font-bold text-white mb-2 animate-text-glow">
          链灵已唤醒
        </h2>
        <p className="text-spirit-cyan text-sm">
          你的链上守护灵已与你缔结契约
        </p>
      </motion.div>
    </motion.div>
  );
}
