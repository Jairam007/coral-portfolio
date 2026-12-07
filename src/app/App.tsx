import { HashRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { BackToTop } from '@/components/common/BackToTop'
import { SiteFrame } from '@/components/layout/SiteFrame'
import { AppRoutes } from '@/routes/AppRoutes'
import '@/styles/App.css'

export default function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <SiteFrame>
          <AppRoutes />
        </SiteFrame>
        <BackToTop />
      </MotionConfig>
    </HashRouter>
  )
}

