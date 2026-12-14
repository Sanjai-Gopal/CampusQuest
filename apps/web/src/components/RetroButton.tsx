import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type RetroButtonVariant = 'primary' | 'success' | 'warning' | 'error' | 'ghost';

export interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  size?: 'sm' | 'md';
  children: ReactNode;
}

const NES_VARIANT_CLASS: Record<RetroButtonVariant, string> = {
  primary: 'nes-btn is-primary',
  success: 'nes-btn is-success',
  warning: 'nes-btn is-warning',
  error: 'nes-btn is-error',
  ghost: 'nes-btn',
};

const SIZE_CLASS: Record<NonNullable<RetroButtonProps['size']>, string> = {
  sm: 'px-2.5 py-1 text-[10px]',
  md: 'px-3.5 py-2 text-xs',
};

export function RetroButton({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}: RetroButtonProps) {
  return (
    <button
      type={type}
      className={`${NES_VARIANT_CLASS[variant]} cq-retro-btn ${SIZE_CLASS[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
