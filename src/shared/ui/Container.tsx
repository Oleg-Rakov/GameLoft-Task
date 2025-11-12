import { PropsWithChildren } from 'react'
import { Toaster } from 'sonner'

export function Container({ children }: PropsWithChildren) {
  return (
    <div className="container mx-auto px-4">
      <Toaster richColors position="bottom-right" expand />
      {children}
    </div>
  )
}
