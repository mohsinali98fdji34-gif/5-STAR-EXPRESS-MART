import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-24 md:bottom-6 right-4 z-[120] flex flex-col gap-2.5 pointer-events-none max-w-sm w-[calc(100%-2rem)]">
        <AnimatePresence>
          {toasts.map((toast) => {
            const isSuccess = toast.type === 'success';
            const isError = toast.type === 'error';
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-3d border backdrop-blur-xl ${
                  isSuccess
                    ? 'bg-[#064E3B]/95 text-white border-emerald-400/30'
                    : isError
                    ? 'bg-red-900/95 text-white border-red-400/30'
                    : 'bg-white/95 text-[#052E16] border-emerald-900/10'
                }`}
              >
                {isSuccess ? (
                  <CheckCircle2 className="w-5 h-5 text-[#FACC15] shrink-0" />
                ) : isError ? (
                  <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />
                ) : (
                  <Info className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                <span className="text-sm font-medium flex-1">{toast.message}</span>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="Dismiss notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
