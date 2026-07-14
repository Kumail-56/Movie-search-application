import { motion } from 'framer-motion';

export function Spinner({ size = 40 }: { size?: number }) {
  return (
    <motion.div
      className="rounded-full border-2 border-primary-500/20 border-t-primary-500"
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
    />
  );
}

export function FullPageSpinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24">
      <Spinner size={48} />
      <p className="text-ink-400 text-sm font-medium">{label}</p>
    </div>
  );
}
