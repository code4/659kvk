'use client';

import { motion } from 'framer-motion';
import { useFormStore } from '@/lib/store';
import { Language } from '@/config/formConfig';

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
];

export function LanguageSelector({ onSelect }: { onSelect: () => void }) {
  const setField = useFormStore((state) => state.setField);

  const handleSelect = (code: Language) => {
    setField('language', code);
    onSelect();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center space-y-8 w-full max-w-md mx-auto"
    >
      <div className="text-center space-y-3 mb-4">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-sm">
          Kingshot Alliance
        </h1>
        <p className="text-slate-400 text-lg">KvK Coordination Setup</p>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        {languages.map((lang, idx) => (
          <motion.button
            key={lang.code}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(lang.code)}
            className="glass-panel flex flex-col items-center justify-center p-6 rounded-2xl border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800 transition-colors shadow-lg"
          >
            <span className="text-4xl mb-3 drop-shadow-md">{lang.flag}</span>
            <span className="font-medium text-slate-200">{lang.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
