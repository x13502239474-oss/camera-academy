import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { BookmarksPage } from './pages/BookmarksPage';
import { BrandDetailPage } from './pages/BrandDetailPage';
import { BrandLessonPage } from './pages/BrandLessonPage';
import { BrandsPage } from './pages/BrandsPage';
import { FoundationsPage } from './pages/FoundationsPage';
import { GlossaryDetailPage } from './pages/GlossaryDetailPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { HomePage } from './pages/HomePage';
import { LabsPage } from './pages/LabsPage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { PracticeDetailPage } from './pages/PracticeDetailPage';
import { PracticePage } from './pages/PracticePage';
import { SearchPage } from './pages/SearchPage';
import { VideoDetailPage } from './pages/VideoDetailPage';
import { LearningProvider } from './store/useLearningStore';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <LearningProvider>
      <HashRouter>
        <ScrollToTop />
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/foundations" element={<FoundationsPage />} />
            <Route path="/foundations/:lessonId" element={<LessonDetailPage />} />

            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/brands/:brandId" element={<BrandDetailPage />} />
            <Route path="/brands/:brandId/:lessonId" element={<BrandLessonPage />} />

            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/:guideId" element={<PracticeDetailPage />} />
            <Route path="/video/:lessonId" element={<VideoDetailPage />} />

            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/glossary/:entryId" element={<GlossaryDetailPage />} />

            <Route path="/labs" element={<LabsPage />} />
            <Route path="/labs/:labId" element={<LabsPage />} />

            <Route path="/search" element={<SearchPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </HashRouter>
    </LearningProvider>
  );
};

export default App;
