import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DocsShell } from './components/DocsShell';
import { IntroductionPage } from './pages/IntroductionPage';
import { ColorPage } from './pages/ColorPage';
import { TypographyPage } from './pages/TypographyPage';
import { SpacingPage } from './pages/SpacingPage';
import { SurfacesPage } from './pages/SurfacesPage';
import { MotionPage } from './pages/MotionPage';
import { FocusFoundationPage } from './pages/FocusFoundationPage';
import { DensityPage } from './pages/DensityPage';
import { DecisionsPage } from './pages/DecisionsPage';
import { AdoptionPage } from './pages/AdoptionPage';
import { QualityPage } from './pages/QualityPage';
import { GridPage, InlinePage, StackPage } from './pages/PrimitivePages';
import { ButtonPage, TextFieldPage } from './pages/ButtonPage';
import { SelectionControlsPage } from './pages/SelectionControlsPage';
import { OverlaysPage } from './pages/OverlaysPage';
import { DialogPage } from './pages/OverlayPages';
import { ActionReviewPage } from './pages/ActionReviewPage';
import { ActivityTimelinePage } from './pages/PatternPages';
import { QueueControlsPage } from './pages/QueueControlsPage';
import { OperationsWorkspacePage } from './pages/OperationsWorkspacePage';
import './demo.css';

export function App() {
  return (
    <BrowserRouter>
      <DocsShell>
        <Routes>
          <Route path="/" element={<IntroductionPage />} />
          <Route path="/foundations/color" element={<ColorPage />} />
          <Route path="/foundations/typography" element={<TypographyPage />} />
          <Route path="/foundations/spacing" element={<SpacingPage />} />
          <Route path="/foundations/surfaces" element={<SurfacesPage />} />
          <Route path="/foundations/elevation" element={<Navigate to="/foundations/surfaces" replace />} />
          <Route path="/foundations/radii" element={<Navigate to="/foundations/surfaces" replace />} />
          <Route path="/foundations/motion" element={<MotionPage />} />
          <Route path="/foundations/focus" element={<FocusFoundationPage />} />
          <Route path="/foundations/density" element={<DensityPage />} />
          <Route path="/foundations/decisions" element={<DecisionsPage />} />
          <Route path="/foundations/adoption" element={<AdoptionPage />} />
          <Route path="/foundations/quality" element={<QualityPage />} />
          <Route path="/primitives/stack" element={<StackPage />} />
          <Route path="/primitives/inline" element={<InlinePage />} />
          <Route path="/primitives/grid" element={<GridPage />} />
          <Route path="/primitives/surface" element={<Navigate to="/foundations/surfaces" replace />} />
          <Route path="/primitives/text" element={<Navigate to="/foundations/typography" replace />} />
          <Route path="/components/button" element={<ButtonPage />} />
          <Route path="/components/text-field" element={<TextFieldPage />} />
          <Route path="/components/checkbox" element={<Navigate to="/components/selection" replace />} />
          <Route path="/components/selection" element={<SelectionControlsPage />} />
          <Route path="/components/menu" element={<Navigate to="/components/overlays" replace />} />
          <Route path="/components/tooltip" element={<Navigate to="/components/overlays" replace />} />
          <Route path="/components/popover" element={<Navigate to="/components/overlays" replace />} />
          <Route path="/components/overlays" element={<OverlaysPage />} />
          <Route path="/components/dialog" element={<DialogPage />} />
          <Route path="/patterns/action-review" element={<ActionReviewPage />} />
          <Route
            path="/patterns/proposed-action"
            element={<Navigate to="/patterns/action-review" replace />}
          />
          <Route path="/patterns/activity-timeline" element={<ActivityTimelinePage />} />
          <Route path="/patterns/filter-toolbar" element={<Navigate to="/patterns/queue-controls" replace />} />
          <Route path="/patterns/compact-queue" element={<Navigate to="/patterns/queue-controls" replace />} />
          <Route path="/patterns/queue-controls" element={<QueueControlsPage />} />
          <Route path="/compositions/operations-workspace" element={<OperationsWorkspacePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DocsShell>
    </BrowserRouter>
  );
}
