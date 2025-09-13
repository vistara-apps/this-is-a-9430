import React from 'react'
import { clsx } from 'clsx'

export default function Card({ children, className, variant = 'default', ...props }) {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg border border-gray-200',
        variant === 'elevated' && 'shadow-lg',
        variant === 'default' && 'shadow-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className, ...props }) {
  return (
    <div className={clsx('px-6 py-4 border-b border-gray-200', className)} {...props}>
      {children}
    </div>
  )
}

export function CardContent({ children, className, ...props }) {
  return (
    <div className={clsx('px-6 py-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className, ...props }) {
  return (
    <h3 className={clsx('text-lg font-semibold text-text', className)} {...props}>
      {children}
    </h3>
  )
}