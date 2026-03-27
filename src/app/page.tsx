'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formConfig } from '@/config/formConfig';
import { useFormStore } from '@/lib/store';
import { LanguageSelector } from '@/components/LanguageSelector';
import { QuestionCard } from '@/components/QuestionCard';
import { ProgressBar } from '@/components/ProgressBar';

export default function Home() {
  const { currentStep, data, nextStep, prevStep } = useFormStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Filter questions dynamically based on answers
  const activeQuestions = useMemo(() => {
    return formConfig.filter((q) => {
      if (!q.dependsOn) return true;
      const { field, value } = q.dependsOn;
      const dependencyMet = Array.isArray(value)
        ? value.includes(data[field])
        : data[field] === value;
      return dependencyMet;
    });
  }, [data]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to submit form');
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentStep < activeQuestions.length) {
      nextStep();
    } else {
      handleSubmit();
    }
  };

  const currentQuestion = activeQuestions[currentStep - 1]; // step 0 is language

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-lg">
        {currentStep > 0 && !isSuccess && (
          <ProgressBar current={currentStep - 1} total={activeQuestions.length} />
        )}

        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <LanguageSelector key="lang-select" onSelect={nextStep} />
          )}

          {currentStep > 0 && !isSuccess && !isSubmitting && currentQuestion && (
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              language={data.language}
              onNext={handleNext}
              onPrev={prevStep}
              isFirst={currentStep === 1}
              isLast={currentStep === activeQuestions.length}
            />
          )}

          {isSubmitting && (
            <motion.div
              key="submitting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center space-y-6 min-h-[50vh]"
            >
              <div className="w-16 h-16 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 animate-pulse">
                Transmitting Orders...
              </p>
            </motion.div>
          )}

          {isSuccess && !isSubmitting && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-8 text-center rounded-3xl"
            >
              <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <svg className="w-12 h-12 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight drop-shadow-md">Orders Received!</h2>
              <p className="text-lg text-slate-400 mb-10 leading-relaxed font-medium">
               Your KvK formation has been successfully recorded. See you on the battlefield!
              </p>
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg active:scale-[0.98]"
              >
                Submit New Entry
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
