import { RequireAuth } from '@/components/custom/require-auth'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <div className="px-2.5 py-4 md:px-5 md:py-8 lg:px-7.5">{children}</div>
    </RequireAuth>
  )
}
