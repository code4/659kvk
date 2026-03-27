import { create } from 'zustand';

interface FormState {
  currentStep: number;
  data: Record<string, any>;
  setField: (key: string, value: any) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

export const useFormStore = create<FormState>((set) => ({
  currentStep: 0,
  data: {},
  setField: (key, value) =>
    set((state) => ({ data: { ...state.data, [key]: value } })),
  nextStep: () =>
    set((state) => ({ currentStep: state.currentStep + 1 })),
  prevStep: () =>
    set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
  reset: () => set({ currentStep: 0, data: {} }),
}));
