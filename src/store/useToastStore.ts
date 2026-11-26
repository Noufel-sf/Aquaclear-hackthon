import { create } from 'zustand';

export type ToastVariant = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  variant: ToastVariant;
}

interface ToastState {
  toast: ToastMessage | null;
  showToast: (title: string, options?: { message?: string; variant?: ToastVariant }) => void;
  hideToast: () => void;
}

let timeoutId: ReturnType<typeof setTimeout> | null = null;

export const useToastStore = create<ToastState>((set) => ({
  toast: null,
  showToast: (title, options) => {
    if (timeoutId) clearTimeout(timeoutId);
    const id = String(Date.now());
    set({
      toast: {
        id,
        title,
        message: options?.message,
        variant: options?.variant ?? 'info',
      },
    });
    timeoutId = setTimeout(() => {
      set((state) => (state.toast?.id === id ? { toast: null } : state));
    }, 3200);
  },
  hideToast: () => {
    if (timeoutId) clearTimeout(timeoutId);
    set({ toast: null });
  },
}));
