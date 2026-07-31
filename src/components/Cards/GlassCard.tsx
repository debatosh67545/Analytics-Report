import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  actionSlot?: React.ReactNode;
  id?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  title,
  subtitle,
  actionSlot,
  id,
}) => {
  return (
    <div
      id={id}
      className={`rounded-2xl bg-slate-900/80 border border-slate-800/80 p-5 shadow-xl backdrop-blur-md transition-all ${className}`}
    >
      {(title || actionSlot) && (
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/70">
          <div>
            {title && <h3 className="font-bold text-base text-white tracking-wide">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {actionSlot && <div>{actionSlot}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
