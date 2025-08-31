import { Logo, ModeToggle } from '@/components/ui'
import { cn } from '@/lib/utils'

type HeaderProps = React.HTMLAttributes<HTMLDivElement>

export default function Header({ className, ...restProps }: HeaderProps) {
  return (
    <header className={cn('flex justify-between', className)} {...restProps}>
      <Logo />
      <ModeToggle />
    </header>
  )
}
