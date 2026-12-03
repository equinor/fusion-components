export interface ApiPropRow {
  prop: string;
  attr?: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ApiEventRow {
  event: string;
  reactProp?: string;
  payload: string;
  description: string;
}

export interface ApiSlotRow {
  slot: string;
  description: string;
}

export interface ApiTokenRow {
  token: string;
  defaultValue: string;
  description: string;
}

export interface ApiSpec {
  props: ApiPropRow[];
  events?: ApiEventRow[];
  slots?: ApiSlotRow[];
  tokens?: ApiTokenRow[];
}

function renderTypeUnion(typeStr: string) {
  const parts = typeStr
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    return <code className="doc-code-type">{typeStr}</code>;
  }
  return (
    <span className="doc-type-union">
      {parts.map((part, idx) => (
        <span key={part} className="doc-type-union__item">
          {idx > 0 && <span className="doc-type-union__sep">|</span>}
          <code className="doc-code-type">{part}</code>
        </span>
      ))}
    </span>
  );
}

export function ApiReference({ api }: { api: ApiSpec }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 className="doc-section-title">Properties &amp; Attributes</h2>
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Attribute</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {api.props.map((row) => (
                <tr key={row.prop}>
                  <td>
                    <code className="doc-code-name">{row.prop}</code>
                  </td>
                  <td>{row.attr ? <code className="doc-code-default">{row.attr}</code> : '—'}</td>
                  <td>{renderTypeUnion(row.type)}</td>
                  <td>
                    {row.defaultValue ? (
                      <code className="doc-code-default">{row.defaultValue}</code>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {api.events && api.events.length > 0 && (
        <div>
          <h2 className="doc-section-title">Events</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>DOM Event</th>
                  <th>React Prop</th>
                  <th>Detail Payload</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {api.events.map((row) => (
                  <tr key={row.event}>
                    <td>
                      <code className="doc-code-name">{row.event}</code>
                    </td>
                    <td>
                      {row.reactProp ? (
                        <code className="doc-code-default">{row.reactProp}</code>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>
                      <code className="doc-code-type">{row.payload}</code>
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {api.slots && api.slots.length > 0 && (
        <div>
          <h2 className="doc-section-title">Slots</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Slot</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {api.slots.map((row) => (
                  <tr key={row.slot}>
                    <td>
                      <code className="doc-code-name">{row.slot}</code>
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {api.tokens && api.tokens.length > 0 && (
        <div>
          <h2 className="doc-section-title">CSS Tokens &amp; Parts</h2>
          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead>
                <tr>
                  <th>Token / Part</th>
                  <th>Default</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {api.tokens.map((row) => (
                  <tr key={row.token}>
                    <td>
                      <code className="doc-code-name">{row.token}</code>
                    </td>
                    <td>
                      <code className="doc-code-default">{row.defaultValue}</code>
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
