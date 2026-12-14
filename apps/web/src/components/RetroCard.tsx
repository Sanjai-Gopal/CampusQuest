import type { HTMLAttributes, ReactNode } from 'react';

export type RetroCardTone = 'default' | 'accent' | 'xp';

export interface RetroCardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  badge?: string;
  badgeTone?: 'open' | 'closed' | 'xp';
  tone?: RetroCardTone;
  children: ReactNode;
}

const BADGE_CLASS: Record<NonNullable<RetroCardProps['badgeTone']>, string> = {
  open: 'cq-badge-open',
  closed: 'cq-badge-closed',
  xp: 'cq-badge-xp',
};

export function RetroCard({
  title,
  badge,
  badgeTone = 'xp',
  tone = 'default',
  className = '',
  children,
  ...props
}: RetroCardProps) {
  const toneBorder =
    tone === 'accent'
      ? 'border-[var(--cq-accent)]'
      : tone === 'xp'
        ? 'border-[var(--cq-xp)]'
        : '';

  return (
    <section
      className={`nes-container is-rounded cq-retro-card p-4 sm:p-5 ${toneBorder} ${className}`.trim()}
      {...props}
    >
      {(title || badge) && (
        <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title && (
            <h2 className="cq-pixel-heading text-xs sm:text-sm">{title}</h2>
          )}
          {badge && (
            <span
              className={`cq-pixel-heading inline-flex items-center px-2 py-1 text-[10px] ${BADGE_CLASS[badgeTone]}`}
            >
              {badge}
            </span>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
