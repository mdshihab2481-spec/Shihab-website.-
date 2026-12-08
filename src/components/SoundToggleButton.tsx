import { useEffect, useState, memo } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  isSoundEnabled,
  subscribeSoundPreference,
  toggleSoundPreference,
} from '../utils/uiSound';

interface SoundToggleButtonProps {
  variant?: 'navbar' | 'floating';
}

export const SoundToggleButton = memo(function SoundToggleButton({
  variant = 'navbar',
}: SoundToggleButtonProps) {
  const [enabled, setEnabled] = useState<boolean>(() => isSoundEnabled());

  useEffect(() => {
    return subscribeSoundPreference(setEnabled);
  }, []);

  const handleToggle = () => {
    const next = toggleSoundPreference();
    setEnabled(next);
  };

  const positioningClasses =
    variant === 'floating'
      ? 'fixed top-3.5 right-4 sm:top-[60px] sm:right-8 z-[60]'
      : 'relative z-40';

  return (
    <motion.button
      id={variant === 'floating' ? 'floating-sound-toggle-btn' : 'navbar-sound-toggle-btn'}
      type="button"
      onClick={handleToggle}
      aria-label={enabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
      aria-pressed={enabled}
      title={enabled ? 'UI Sound: ON (Click to mute)' : 'UI Sound: MUTED (Click to enable)'}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
      className={`${positioningClasses} group inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full sm:backdrop-blur-md border transition-colors duration-150 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black touch-manipulation ${
        enabled
          ? 'bg-cyan-950/65 border-cyan-400/60 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.28)] hover:border-cyan-300'
          : 'bg-slate-950/75 border-white/15 text-slate-400 hover:text-slate-200 hover:border-white/30 shadow-[0_4px_16px_rgba(0,0,0,0.5)]'
      }`}
    >
      {enabled ? (
        <Volume2 className="w-4 h-4 text-cyan-300" />
      ) : (
        <VolumeX className="w-4 h-4 text-slate-400 group-hover:text-slate-200 transition-colors duration-150" />
      )}
    </motion.button>
  );
});
