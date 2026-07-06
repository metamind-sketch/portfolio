import { motion } from 'motion/react';

interface DynamicFluidAssetProps {
  imageSrc: string;
  className?: string;
  size?: number; // width & height in px
  delay?: number;
}

export const DynamicFluidAsset = ({
  imageSrc,
  className = '',
  size = 180,
  delay = 0,
}: DynamicFluidAssetProps) => {
  return (
    <div
      className={`relative select-none pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Dynamic Trail Echo Layer 4 */}
      <motion.div
        animate={{
          scale: [1, 1.15, 0.95, 1],
          rotate: [0, 8, -8, 0],
          x: [0, 15, -10, 0],
          y: [0, -12, 12, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.9,
        }}
        className="absolute inset-0 rounded-full border-2 border-purple-500/10 mix-blend-multiply flex items-center justify-center opacity-20 scale-120"
      />

      {/* Dynamic Trail Echo Layer 3 */}
      <motion.div
        animate={{
          scale: [1, 1.1, 0.98, 1],
          rotate: [0, 5, -5, 0],
          x: [0, 10, -8, 0],
          y: [0, -8, 8, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.6,
        }}
        className="absolute inset-0 rounded-full border border-purple-500/20 mix-blend-multiply flex items-center justify-center opacity-40 scale-112"
      />

      {/* Dynamic Trail Echo Layer 2 */}
      <motion.div
        animate={{
          scale: [1, 1.05, 0.99, 1],
          rotate: [0, 3, -3, 0],
          x: [0, 5, -4, 0],
          y: [0, -4, 4, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.3,
        }}
        className="absolute inset-0 rounded-full border border-purple-500/30 mix-blend-multiply flex items-center justify-center opacity-60 scale-106"
      />

      {/* Primary Glowing Shadow backer */}
      <div className="absolute inset-4 bg-purple-400/20 blur-xl rounded-full" />

      {/* Primary Floating 3D Object Container */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 6, -6, 0],
          scale: [1, 1.03, 0.97, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay,
        }}
        className="relative w-full h-full rounded-full overflow-hidden mix-blend-multiply flex items-center justify-center"
      >
        <img
          src={imageSrc}
          alt="Animated 3D Fluid Shape"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="referrer"
        />
      </motion.div>

      {/* Outer Floating Particle Accent */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          x: [0, -10, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 1.2,
        }}
        className="absolute -top-3 -right-3 w-4 h-4 rounded-full bg-purple-400/30 blur-xs mix-blend-multiply"
      />
    </div>
  );
};
