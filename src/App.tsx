import { Header, Layout, Main } from '@/components/layout'
import { ModeContextProvider } from '@/providers'

export default function App() {
  return (
    <ModeContextProvider defaultMode="system" storageKey="app_theme">
      <Layout>
        <Header />
        <Main />
      </Layout>
    </ModeContextProvider>
  )
}
