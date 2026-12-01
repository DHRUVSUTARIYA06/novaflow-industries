import { MotionConfig } from 'framer-motion'
import { Layout, SplashScreen } from './components'
import { HomePage } from './pages/HomePage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen />
      <Layout>
        <HomePage />
      </Layout>
    </MotionConfig>
  )
}

export default App
