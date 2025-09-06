import React from 'react'

export default function Spinner({ size = 'md', className = '' }) {
  const sizeClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-10 w-10' : size === 'xl' ? 'h-12 w-12' : 'h-6 w-6'

  return (
    <span
      className={`inline-block ${sizeClass} animate-spin rounded-full border-2 border-neutral-500 border-t-transparent align-[-2px] ${className}`}
      role="status"
      aria-label="Loading"
    />
  )
}
