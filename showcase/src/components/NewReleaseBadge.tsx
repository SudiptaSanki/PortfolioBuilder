'use client';

interface NewReleaseBadgeProps {
  className?: string;
  label?: string;
}

export default function NewReleaseBadge({
  className = '',
  label = 'New',
}: NewReleaseBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-[#ef4444]/40 bg-[#2a1013]/90 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-[#fecaca] ${className}`}
      title="Recently added to the catalog"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
