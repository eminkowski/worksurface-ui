import { DocPage, DocSection, ViewportFrame } from '../components/DocChrome';
import { WorkspaceDemo } from '../WorkspaceDemo';

export function OperationsWorkspacePage() {
  return (
    <DocPage
      eyebrow="Compositions"
      title="Relay workspace"
      description="Billing holds, access incidents, and audit exports composed with Worksurface patterns. This page shows the system at product scale; documentation starts on Introduction and Action review."
      wide
    >
      <DocSection
        title="Live composition"
        description="Compact queue, filter toolbar, ActionReview, Dialog, Menu, Popover, Tooltip, and activity timeline. Resize to see region collapse."
      >
        <ViewportFrame defaultSize="wide" label="Workspace viewport">
          <div className="ws-composition-frame">
            <WorkspaceDemo />
          </div>
        </ViewportFrame>
      </DocSection>
    </DocPage>
  );
}
