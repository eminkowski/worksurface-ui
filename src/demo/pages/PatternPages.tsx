import { DocPage, DocSection, Specimen } from '../components/DocChrome';
import { ActivityTimeline } from '../../patterns/ActivityTimeline';
import { SAMPLE_ACTIVITY } from '../domain';

export function ActivityTimelinePage() {
  return (
    <DocPage
      eyebrow="Patterns"
      title="Activity timeline"
      description="Chronological evidence for a Relay case: human actions, customer replies, and agent proposals. It is an audit-oriented list, not a chat transcript."
    >
      <Specimen label="REL-8841 recent activity">
        <ActivityTimeline entries={SAMPLE_ACTIVITY} />
      </Specimen>

      <DocSection title="Contract">
        <ul className="ws-dense-list">
          <li>
            Tone on the left rail (review, success, danger) is secondary - labels still spell out
            what happened
          </li>
          <li>Meta stays mono for actor and time</li>
          <li>Keep propose and confirm as separate events when both occur</li>
          <li>Do not use the timeline as a free-form conversation view</li>
        </ul>
      </DocSection>
    </DocPage>
  );
}
