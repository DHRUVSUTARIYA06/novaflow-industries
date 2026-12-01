import { MotionConfig } from 'framer-motion'
import { Layout } from './components'
import { HomePage } from './pages/HomePage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <HomePage />
      </Layout>
    </MotionConfig>
  )
}

export default App
