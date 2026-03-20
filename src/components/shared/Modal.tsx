'use client';

import { useEffect, useRef } from 'react';
import { IconClose } from '@/components/shared/Icons';

interface ModalProps {
  readonly title: string;
  readonly children: React.ReactNode;
  readonly onClose: () => void;
}

export function Modal({ title, children, onClose }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
    >
      <div className="card-surface-elevated max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="flex items-center justify-between p-5 border-b border-edge">
          <h2 className="text-lg font-display font-semibold text-txt">{title}</h2>
          <button
            onClick={onClose}
            className="text-txt-muted hover:text-txt p-1 transition-colors"
            aria-label="Close"
          >
            <IconClose />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
