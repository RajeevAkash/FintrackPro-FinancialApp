import React from 'react';
import { motion } from 'framer-motion';
interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  color?: 'mint' | 'coral' | 'blue' | 'yellow';
  showLabel?: boolean;
  height?: string;
  className?: string;
}
export function ProgressBar({
  value,
  max = 100,
  color = 'mint',
  showLabel = false,
  height = 'h-3',
  className = ''
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, value / max * 100));
  const colorClasses = {
    mint: 'bg-mint-500',
    coral: 'bg-coral-400',
    blue: 'bg-blue-500',
    yellow: 'bg-yellow-400'
  };
  const bgClasses = {
    mint: 'bg-mint-100',
    coral: 'bg-coral-100',
    blue: 'bg-blue-100',
    yellow: 'bg-yellow-100'
  };
  return (
    <div className={`w-full ${className}`}>
      {showLabel &&
      <div className="flex justify-between mb-1 text-xs font-semibold text-slate-500">
          <span>Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      }
      <div
        className={`w-full ${bgClasses[color]} rounded-full overflow-hidden ${height}`}>

        <motion.div
          initial={{
            width: 0
          }}
          animate={{
            width: `${percentage}%`
          }}
          transition={{
            duration: 1,
            ease: 'easeOut',
            delay: 0.2
          }}
          className={`${height} ${colorClasses[color]} rounded-full`} />

      </div>
    </div>);

}