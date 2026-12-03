import { useEffect, useRef, useState } from 'react';

export interface LoggedEvent {
  id: number;
  time: string;
  name: string;
  detail?: string;
}

interface EventLogStripProps {
  events: LoggedEvent[];
  onClear: () => void;
  defaultOpen?: boolean;
}

export function EventLogStrip({ events, onClear, defaultOpen = false }: EventLogStripProps) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const prevCountRef = useRef(events.length);

  useEffect(() => {
    if (prevCountRef.current === 0 && events.length > 0) {
      setExpanded(true);
    }
    prevCountRef.current = events.length;
  }, [events.length]);

  return (
    <div className="doc-events">
      <div className="doc-events__head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>Live Events</span>
          <span className="doc-pill doc-pill--accent">{events.length}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {events.length > 0 && (
            <button type="button" className="doc-segmented__btn" onClick={onClear}>
              Clear
            </button>
          )}
          <button
            type="button"
            className="doc-segmented__btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Collapse' : 'Expand'}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="doc-events__body" aria-live="polite">
          {events.length === 0 ? (
            <span style={{ color: 'var(--doc-text-muted)' }}>
              Interact with the component above to inspect dispatched CustomEvents.
            </span>
          ) : (
            events.map((ev) => (
              <div key={ev.id} className="doc-events__row">
                <span className="doc-events__time">{ev.time}</span>
                <span className="doc-events__name">{ev.name}</span>
                {ev.detail && <span>{ev.detail}</span>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
