export function renderApp(container, { fusion, env }) {
  const root = document.createElement('section');
  root.className = 'demo-app-root';
  root.dataset.appKey = env.manifest?.appKey ?? 'unknown';
  root.dataset.hasFusion = String(Boolean(fusion?.modules));
  root.textContent = `Mounted ${env.manifest?.displayName ?? 'Demo App'} (${env.config?.environment?.envName ?? 'default'})`;
  container.appendChild(root);

  return () => {
    const tracker = globalThis.__FWC_DEMO_APP_TEARDOWNS__;
    if (Array.isArray(tracker)) {
      tracker.push(env.manifest?.appKey ?? 'unknown');
    }
    root.remove();
  };
}

export default renderApp;
