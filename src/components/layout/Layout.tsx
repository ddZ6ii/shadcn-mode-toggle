import { cn } from '@/lib/utils'
import React from 'react'

type LayoutProps = React.HTMLAttributes<HTMLDivElement>

export default function Layout({
  children,
  className,
  ...restProps
}: LayoutProps) {
  return (
    <div
      className={cn(
        'grid-rows[auto_1fr] grid h-screen place-content-start gap-4 p-4',
        className,
      )}
      {...restProps}
    >
      {children}
    </div>
  )
}
