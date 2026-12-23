import type { ReactNode } from 'react'
import { Container } from './Container'

type PageContainerProps = {
  children: ReactNode
  className?: string
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return <Container className={`py-12 sm:py-16 ${className}`}>{children}</Container>
}
