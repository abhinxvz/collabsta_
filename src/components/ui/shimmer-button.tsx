'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ShimmerButtonProps {
  children: React.ReactNode
  className?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  showArrow?: boolean
  variant?: 'primary' | 'secondary'
}

export function ShimmerButton({
  children,
  className,
  href,
  onClick,
  type = 'button',
  disabled = false,
  showArrow = true,
  variant = 'primary',
}: ShimmerButtonProps) {
  const isPrimary = variant === 'primary'

  const content = (
    <span
      className={cn(
        'relative flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200',
        isPrimary
          ? 'bg-gradient-to-b from-[#8b5cf6] to-[#6d28d9] text-white shadow-[0_0_24px_rgba(124,58,237,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] group-hover:brightness-110 group-hover:shadow-[0_0_32px_rgba(139,92,246,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]'
          : 'bg-[#0e0b1a]/90 text-zinc-200 ring-1 ring-white/12 group-hover:bg-[#161128] group-hover:text-white group-hover:ring-violet-400/40'
      )}
    >
      <span className="flex items-center gap-2">{children}</span>
      {showArrow && (
        <svg
          fill="none"
          height="16"
          viewBox="0 0 24 24"
          width="16"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <path
            d="M10.75 8.75L14.25 12L10.75 15.25"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
          />
        </svg>
      )}
    </span>
  )

  const baseClasses = cn(
    'group relative inline-flex cursor-pointer items-center justify-center rounded-full no-underline transition-transform duration-200 active:scale-[0.98]',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  )
}
