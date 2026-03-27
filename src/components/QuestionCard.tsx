'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Question, Language } from '@/config/formConfig';
import { useFormStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface Props {
  question: Question;
  language: Language;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuestionCard({ question, language, onNext, onPrev, isFirst, isLast }: Props) {
  const { data, setField } = useFormStore();
  const value = data[question.id] || (question.type === 'multiselect' ? [] : '');
  const [error, setError] = useState(false);

  const handleNext = () => {
    if (question.required && (!value || (Array.isArray(value) && value.length === 0))) {
      setError(true);
      return;
    }
    setError(false);
    onNext();
  };

  const renderInput = () => {
    switch (question.type) {
      case 'text':
      case 'number':
        return (
          <input
            type={question.type}
            value={value}
            onChange={(e) => {
              setError(false);
              setField(question.id, e.target.value);
            }}
            placeholder="..."
            className="w-full bg-slate-900/80 border border-slate-600 rounded-xl px-4 py-4 text-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-inner"
          />
        );
      case 'select':
        return (
          <div className="grid gap-3">
            {question.options?.[language]?.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  setError(false);
                  setField(question.id, opt.value);
                  setTimeout(handleNext, 300); // Auto-advance on select for smoothness
                }}
                className={cn(
                  "flex items-center justify-between p-4 rounded-xl border transition-all text-left group",
                  value === opt.value
                    ? "bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                    : "bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-700/60"
                )}
              >
                <span className="text-lg font-medium">{opt.label}</span>
                {value === opt.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white"
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        );
      case 'multiselect':
        return (
          <div className="grid gap-3">
            {question.options?.[language]?.map((opt) => {
              const isSelected = Array.isArray(value) && value.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => {
                    setError(false);
                    const currentArr = Array.isArray(value) ? value : [];
                    if (isSelected) {
                      setField(question.id, currentArr.filter(v => v !== opt.value));
                    } else {
                      setField(question.id, [...currentArr, opt.value]);
                    }
                  }}
                  className={cn(
                    "flex items-center p-4 rounded-xl border transition-all text-left",
                    isSelected
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                      : "bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-700/60"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 mr-4 rounded border flex items-center justify-center transition-all",
                    isSelected ? "bg-blue-500 border-blue-500" : "border-slate-500 bg-slate-900"
                  )}>
                    {isSelected && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </div>
                  <span className="text-lg font-medium">{opt.label}</span>
                </button>
              );
            })}
          </div>
        );
      case 'slider':
        return (
          <div className="pt-8 pb-4">
            <input
              type="range"
              min="1"
              max="24"
              value={value || 1}
              onChange={(e) => {
                setError(false);
                setField(question.id, e.target.value);
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center mt-8 text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              {value || 1} <span className="text-xl font-medium text-slate-400">hrs</span>
            </div>
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="glass-panel p-6 sm:p-8 rounded-3xl">
        <h2 className="text-2xl font-bold text-white mb-8 leading-tight">
          {question.label[language]}
        </h2>
        
        <div className="mb-8 min-h-[150px]">
          {renderInput()}
        </div>

        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-rose-400 text-sm mb-4 font-medium"
          >
            Please provide an answer to continue.
          </motion.p>
        )}

        <div className="flex gap-4 mt-8 pt-4 border-t border-slate-700/50">
          {!isFirst && (
            <button
              onClick={onPrev}
              className="px-6 py-3 rounded-xl font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700 transition-colors border border-slate-600"
            >
              Back
            </button>
          )}
          
          {question.type !== 'select' && (
            <button
              onClick={handleNext}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] active:scale-[0.98]"
            >
              {isLast ? 'Submit Formation' : 'Continue'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
