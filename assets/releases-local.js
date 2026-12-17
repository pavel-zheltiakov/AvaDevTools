// The release being prepared right now — shown on the Releases page before the
// GitHub release exists (it is created when the version tag is pushed). An entry
// whose tag already exists on GitHub is ignored, so this never duplicates or
// overrides a published release. Updated each release round with RELEASE_NOTES.md.
window.LOCAL_RELEASES = [{
  tag_name: 'v12.1.12',
  name: 'AvaDevTools 12.1.12',
  published_at: '2026-12-17T00:00:00Z',
  html_url: 'https://github.com/pavel-zheltiakov/AvaDevTools/releases',
  body: "Find a burst of activity on the Timeline and follow a single event through your app.\n\n## New Features\n\n- **Activity over time** — click a bar or drag across the chart to inspect a time range.\n- **Origin colors** — see how many rows came from each source in a bar or selection.\n- **Timeline search** — combine words across event names, sources, routes, handlers and call stacks.\n- **Activity filters** — isolate handled or unhandled events or choose the activity types to display.\n\n## Changes\n\n- **Event capture** — choose Common, All or None from the registered routed events.\n- **Timeline details** — hover over a symbol for its meaning or open a row to see where the event was handled.\n- **Logs** — scan aligned timestamps, severity labels and areas alongside wrapped messages.\n\n## Bug Fixes\n\n- **Late registrations** — reopening the event picker includes events registered after DevTools opened.\n- **Nested events** — raising a second event inside a handler preserves the outer route.\n- **Route labels** — direct and tunnel-only events now show the correct direction.\n"
}];
