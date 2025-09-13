import React from 'react'
import { clsx } from 'clsx'

const variants = {
  default: 'bg-primary text-white hover:bg-blue-600',
  secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  outline: 'border border-gray-300 text-text hover:bg-gray-50',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
  ghost: 'text-text hover:bg-gray-100',
  link: 'text-primary hover:underline',
}

const sizes = {
  default: 'px-4 py-2 text-sm',
  small: 'px-3 py-1.5 text-xs',
  large: 'px-6 py-3 text-base',
}

export default function Button({
  children,
  variant = 'default',
  size = 'default',
  className,
  disabled,
  ...props
}) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}