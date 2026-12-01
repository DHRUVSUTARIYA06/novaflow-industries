import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Layout, SplashScreen } from './components'
import { HomePage } from './pages/HomePage'

export function App() {
  const [heroRevealReady, setHeroRevealReady] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen onExitStart={() => setHeroRevealReady(true)} />
      <Layout>
        <HomePage pageRevealed={heroRevealReady} />
      </Layout>
    </MotionConfig>
  )
}

export default App
