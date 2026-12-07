import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ROUTES } from '@/routes/routePaths'

const HomePage = lazy(() => import('@/pages/home/HomePage'))
const AboutPage = lazy(() => import('@/pages/about/AboutPage'))
const ServicesPage = lazy(() => import('@/pages/services/ServicesPage'))
const ProjectsPage = lazy(() => import('@/pages/projects/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('@/pages/projects/ProjectDetailPage'))
const ProcessPage = lazy(() => import('@/pages/process/ProcessPage'))
const JournalPage = lazy(() => import('@/pages/journal/JournalPage'))
const ArticlePage = lazy(() => import('@/pages/journal/ArticlePage'))
const ContactPage = lazy(() => import('@/pages/contact/ContactPage'))
const ConsultationPage = lazy(() => import('@/pages/consultation/ConsultationPage'))
const CareersPage = lazy(() => import('@/pages/careers/CareersPage'))
const FaqPage = lazy(() => import('@/pages/faq/FaqPage'))
const LegalPage = lazy(() => import('@/pages/legal/LegalPage'))
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'))

export function AppRoutes() {
  return (
    <Suspense fallback={<div className="page-loading" role="status">CORAL&nbsp; / &nbsp;INTERIORS</div>}>
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.services} element={<ServicesPage />} />
        <Route path={ROUTES.projects} element={<ProjectsPage />} />
        <Route path={ROUTES.projectDetail} element={<ProjectDetailPage />} />
        <Route path={ROUTES.process} element={<ProcessPage />} />
        <Route path={ROUTES.journal} element={<JournalPage />} />
        <Route path={ROUTES.article} element={<ArticlePage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route path={ROUTES.consultation} element={<ConsultationPage />} />
        <Route path={ROUTES.careers} element={<CareersPage />} />
        <Route path={ROUTES.faq} element={<FaqPage />} />
        <Route path={ROUTES.privacy} element={<LegalPage type="privacy" />} />
        <Route path={ROUTES.terms} element={<LegalPage type="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

