// AvaDevTools site string resources. One object per language; site.js applies them.
window.I18N = {

en: {
  title: 'AvaDevTools — free DevTools for Avalonia 12',
  descr: 'Free in-process developer tools for Avalonia 12: tree inspector, live property editing, styles, 3D view, event timeline, logs and go-to-source. Press F12.',
  nav: { docs: 'Documentation', releases: 'Releases', feedback: 'Feedback' },
  fb: { issues: 'Report a bug or request a feature', tg: 'News, questions, quick help' },
  hero: {
    title: 'DevTools for <em>Avalonia 12</em>.<br>Free. In-process. One key away.',
    tag: 'The built-in F12 tools are gone in Avalonia 12. AvaDevTools brings them back — inspector, live editors, styles, 3D view, timeline, logs, a Problems pane and Ctrl+K search — as a single free NuGet package.',
    get: 'Get started', stories: 'See it in action', copy: 'copy',
  },
  video: { h: 'See it in action', sub: 'A real workflow: pick, edit, trace, watch events fire — fifty seconds from F12 to fixed.' },
  wn: { h: "What's New in 12.1.12", docs: 'Documentation →', notes: 'Version history →' },
  video2: { h: 'The smart tree, in 40 seconds', sub: 'Pick, peel hidden levels, open folds precisely, hide noise, scope and search — one continuous workflow.' },
  video3: { h: 'Value tracking, in 45 seconds', sub: 'Track one property across the whole tree: colors by value, a live legend, fold-to-changes and pinned rows — one continuous workflow.' },
  stories: {
    h: 'Stories', wn: 'activity',
    lead: 'Every major feature as a step-by-step story: scroll, and each action unfolds exactly the way it happens on screen — at your pace, nothing to scrub or rewind.',
    list: [
      {
        "key": "activity",
        "groups": ["New features", "Improvements", "Fixes"],
        "close": "Close",
        "h": "Trace a burst of activity",
        "sub": "Find a burst of activity on the Timeline and follow a single event through your app.",
        "steps": [
          {
            "t": "Trace a burst of activity",
            "d": "Find a burst of activity on the Timeline and follow a single event through your app.",
            "newsTitle": "What's New in 12.1.12",
            "news": [
              {
                "k": "Activity over time",
                "d": "click a bar or drag across the chart to inspect a time range."
              },
              {
                "k": "Origin colors",
                "d": "see how many rows came from each source in a bar or selection."
              },
              {
                "k": "Timeline search",
                "d": "combine words across event names, sources, routes, handlers and call stacks."
              },
              {
                "k": "Activity filters",
                "d": "isolate handled or unhandled events or choose the activity types to display."
              },
              {
                "k": "Event capture",
                "d": "choose Common, All or None from the registered routed events."
              },
              {
                "k": "Timeline details",
                "d": "hover over a symbol for its meaning or open a row to see where the event was handled."
              },
              {
                "k": "Logs",
                "d": "scan aligned timestamps, severity labels and areas alongside wrapped messages."
              },
              {
                "k": "Late registrations",
                "d": "reopening the event picker includes events registered after DevTools opened."
              },
              {
                "k": "Nested events",
                "d": "raising a second event inside a handler preserves the outer route."
              },
              {
                "k": "Route labels",
                "d": "direct and tunnel-only events now show the correct direction."
              }
            ]
          },
          {
            "img": "story/u06.png",
            "t": "Choose what to record",
            "d": "Observe a control, then open Capture events. Common selects frequent actions. All includes high-volume input such as pointer moves. Reopen the picker after a new control registers events."
          },
          {
            "img": "story/u02.png",
            "t": "Read the bars",
            "d": "Each bar counts matching rows in one interval. Its colored segments match the Origin badges. Hover over a bar for counts by origin."
          },
          {
            "img": "story/u07.png",
            "t": "Isolate the first burst",
            "d": "Drag across the first group of bars. Four rows remain, including a binding warning and a click. Clear range keeps your search and activity filters."
          },
          {
            "img": "story/u05.png",
            "t": "Follow the click",
            "d": "Open Button.Click to see the source, route and handlers. The marked hop shows where the event became handled."
          }
        ]
      },
      { key: 'editors', h: "Property editors", sub: "See the value, shape the gradient, and follow the binding.",
        steps: [
          { t: "Property editors", d: "See the value, shape the gradient, and follow the binding.", newsTitle: "What's New in 12.1.11", news: [{"k":"Color previews","d":"view solid colors and gradients over a transparency checkerboard, with contrasting hex labels for solid colors."},{"k":"Gradient editor","d":"drag linear-gradient endpoints and stops, rotate the direction, edit brush geometry, and copy the current brush as XAML."},{"k":"Binding editor","d":"follow live values through a flow diagram with property completion, converter stages, errors, and return-flow testing."},{"k":"MultiBinding","d":"group inputs by source instance and open each child’s own flow diagram with independent converter, format, null and fallback settings."},{"k":"Converter picker","d":"select application, resource and standard Avalonia converters using the binding’s single-value or multi-value interface."},{"k":"Thickness editor","d":"edit four sides around a content rectangle, with Enter advancing to the next input."},{"k":"Source links","d":"open property attributes, property-element bindings and identifiable code assignments with the shared blue editor button."},{"k":"Desktop display preview","d":"starts hidden until selected; phone previews remain visible by default."},{"k":"Binding indicators","d":"direct XAML values no longer appear as bindings, and temporary binding edits no longer appear as animations."},{"k":"Binding experiments","d":"protect the original binding’s source from experiment values and restore reverse updates on reset."},{"k":"Popup discovery","d":"recover already-open popups on Avalonia versions that expose the open-popup lists."}] },
          { img: 'story/editors-gradient.png', t: "Gradient canvas", d: "Drag S and E on the gradient canvas to place its endpoints, drag the rotation grip to change direction, and move stops along the line. Edit Start and End with separate X and Y percentage fields. Click a stop color for the standard color picker; Copy XAML exports the current brush." },
          { t: "Color previews", d: "Click any part of a color rectangle to open its editor. Solid colors show a contrasting hex value; gradients keep the row compact. The checkerboard shows transparency." },
          { img: 'story/editors-binding.png', t: "Binding flow", d: "Click anywhere in a bound-value field to open its flow diagram. Pick a source property with ⊙ or Ctrl+Space; completion shows names, current values and types. Source headers include the class, instance hash and inspector. Animated lines follow the direction. Edit the component value and press Enter or Test for TwoWay or OneWayToSource return testing. ConvertBack has its own observed input and output. Converter rendering never calls application converters." },
          { img: 'story/editors-multibinding.png', t: "MultiBinding: many inputs, one output", d: "Children sharing the same source instance appear under one class and identity header. Each indexed input keeps its original binding order. A MultiBinding converter produces one Out value, which can wrap across lines; its picker lists IMultiValueConverter implementations. Application types, existing resource instances and standard Avalonia converters are discovered separately from single-value converters." },
          { img: 'story/editors-binding-input.png', t: "A flow diagram for each child", d: "Select a left-aligned child row to open a compact floating diagram above the source rectangle. Its destination is a converter input index and value. Edit that child’s property path, IValueConverter, format, target-null and fallback settings. Close keeps the draft; Apply binding in the parent applies the complete MultiBinding, and Reset original restores it. Children can be added or removed, including nested MultiBinding." },
          { img: 'story/editors-binding-source.png', t: "Open the property definition", d: "The Source popup links to the property’s own XAML attribute or property element, including MultiBinding, with the shared blue external-link button. The excerpt highlights the definition line. Recognizable runtime assignments offer a Code candidate link; runtime values do not retain an assignment call site. Converter and source instance inspectors use the same editor button." },
        ] },
      { key: 'phone', h: '📱 DevTools for your phone app', sub: 'The window you use on the desktop, pointed at an app on a phone — with the phone\u2019s screen beside the tree, one click from any element.',
        steps: [
          { t: '📱 DevTools for your phone app',
            d: '12.1.9 gave an agent every tool against an iPhone or Android app and gave you nothing to look at. The tree, the properties and the screenshots all existed on the phone and reached your desk as prose.',
            d2: 'So the window goes to the phone. The library already inside your app answers with data, and the DevTools window on your computer draws it: every tab, the same as on the desktop, and the phone\u2019s screen beside the tree.',
            newsTitle: 'New in 12.1.10',
            news: [
              { k: 'DevTools for your phone app', d: 'the full window on an app on an iPhone, an Android phone or a simulator; Connect finds it, and a click on the display preview selects.' },
            ] },
          { img: 'story/p02.png', t: 'Connect, and the window is the phone\u2019s', d: 'Press <b>Connect</b> in DevTools on your computer. It lists every app that answers, by its own name \u2014 on the simulator, on an iPhone on a cable, on an Android phone \u2014 with no port to forward. Choose one and a DevTools window opens on it, with the phone\u2019s screen standing beside the tree.' },
          { img: 'story/p03.png', t: 'Click the screen, not the phone', d: 'The <b>display preview</b> is the phone\u2019s screen, refreshed about once a second. Click anything on it and that element is selected and outlined \u2014 the click only selects, it never reaches the app. The phone can stay on its cable; <b>Pick</b> still takes a tap on it when you have it in hand.' },
          { img: 'story/p04.png', t: 'Every tab, as on the desktop', d: 'It is the same window, not a second viewer that drifts from the first: properties with their priorities and sources, styles, the size story, problems, the timeline, logs, sessions and variants \u2014 answered by the engines inside the app and drawn by the window you already know.' },
          { img: 'story/p05.png', t: 'Even the 3D view', d: 'The phone\u2019s screen, exploded into its layers: orbit it and click a layer to select it. Editing values, \u2744 Hold and variants work over the connection too, behind the same switches an agent needs to do the same.' },
        ] },
      { key: 'mobile', h: '📱 Off the desktop', sub: 'Your phone app, over MCP: every tool answers against the view it is showing, and the tools that act use a finger.',
        steps: [
          { t: '📱 Off the desktop',
            d: 'A phone app never had an inspector. There is no F12 on a phone and no room for a second window, and an agent asked to fix a phone screen could read the XAML but not the screen it produced.',
            d2: 'So the tool goes where the application goes. The MCP endpoint runs inside your app, so on an iPhone or an Android phone every tool answers against the view it is showing \u2014 the tree, problems, screenshots, recording and replay \u2014 and the tools that act use a finger.',
            newsTitle: 'New in 12.1.9',
            news: [
              { k: 'MCP on iOS and Android', d: 'every tool against your phone app; click taps, drag and scroll move a finger.' },
            ] },
          { t: 'One port forward, and the tools arrive', d: 'Attach with the server on, run the app, and reach it from your computer: the iOS simulator shares the Mac\u2019s loopback as it is, an iPhone on a cable needs <b>iproxy</b>, an Android phone <b>adb forward</b>. The server is named after your app, as on the desktop, and the view the phone is showing is the top of the tree.',
        code: [
          '$ iproxy 5171:5171',
          '',
          '$ list_windows',
          '  #1 EmbeddableControlRoot 430x932 holding MainView',
          '',
          '$ find_elements  {"query": "TabItem", "limit": 3}',
          '  #6 TabItem 242x48',
          '  #7 TabItem 217x48',
          '  #8 TabItem 190x48',
        ] },
          { t: 'A click is a tap', d: 'On a touch screen nothing a user does arrives as a mouse, so nothing the agent does does either. <b>click</b> puts a finger down and lifts it, <b>drag</b> and <b>scroll</b> move one at the pace a hand moves, and gesture recognisers see what they see from a thumb. The reply is still the application\u2019s verdict \u2014 whether anything handled it, and where focus went.',
        code: [
          '$ click  {"elementId": 6}',
          '  Tapped #6 TabItem at (141, 649).',
          '  The application handled it.',
          '  Focus moved from nothing to #6 TabItem.',
        ] },
          { t: 'And what a phone does not have, it says', d: 'A finger does not hover, and a phone view has no size of its own to set. Rather than answer about a state no user can reach, the tool refuses, says why, and points at what does work. F12 is left to your app: there is no window to open.',
        code: [
          '$ hover  {"elementId": 6}',
          '  This is a touch screen, and a finger does not hover: it is',
          '  over something only while it presses it, so nothing a user',
          '  does leaves the pointer over an element. pin_class with',
          '  :pointerover shows the hover styling if that is what you',
          '  need to see, and click taps.',
          '',
          '$ run_variants  {"axis": "Window size", "values": ["360x640"]}',
          '  Window size \u00b7 360 \u00d7 640  \u2014 not run: nothing here is a',
          '  window \u2014 on a phone the operating system sets the view\u2019s',
          '  size, so there is no size of its own to set',
        ] },
        ] },
      { key: 'conditions', h: '◐ It only looks right in your conditions', sub: 'Your theme, your text size, your window width. Read it again in somebody else’s — and hear only what got worse.',
        steps: [
          { t: '◐ It only looks right in your conditions',
            d: 'Everything DevTools has told you so far was measured in one place: your theme, your text size, your window width, your reading direction. That is one point in the space your application has to work across — and it is the one point where the bugs are not.',
            d2: 'So the tab moves your chair. Pick a property, pick a value, press Add — theme, text scale, window size, text direction, language, and any axis your application cares to register — one at a time, each applied to the real application and taken back off it — reporting only what got <i>worse</i>, because a tool that lists what was always true is a tool you scroll past.',
            newsTitle: 'New in 12.1.8',
            news: [
              { k: 'Variants tab', d: 'another theme, text size, window size, direction, language \u2014 or an axis of your own. Only what got worse, read three ways, and saved as a PDF.' },
            ] },
          { img: 'story/c02.png', t: 'Axis, value, Add', d: 'The property is the thing on screen, not the value \u2014 <b>Theme</b>, <b>Text scale</b>, <b>Window size</b>, <b>Text direction</b>, <b>Language</b>, each with a sentence saying what moves when it does and a list of values worth trying. Pick one, press Add, and it joins the run; type the one that is not on the list and it joins too, so a window size is 1024x768 or the wall display you actually ship on. Every name in the dropdown carries a line saying what that property varies and three of the values it varies it at, and every row on the list wears a <b>?</b> carrying the same \u2014 which matters most for the axes your own application registers, where a name like <b>Console profile</b> tells a reader nothing on its own. Nothing has to be filled in first: it opens with one value on each axis already there, because the value is in pressing the button. What you build is remembered against that application, so a different project does not hand you the last one\u2019s answers. Each variant is a reversible change to the circumstances rather than to the application \u2014 the variant your windows are asked to draw in, the font sizes the theme hands out, the window\u2019s size, the direction text runs, the culture it looks its strings up in.' },
          { img: 'story/c04.png', t: 'Only what got worse', d: 'Six problems across four variants — and the list that asked for them has folded away, because reading a run is not the same afternoon as building one. Under the buttons the tab says what a run reads: the window it is attached to, and in it whatever was on screen when Run was pressed. What stands in its place is the same rows, marked: light and right-to-left came back clean and say so with a tick, 200% got worse without costing anybody a word, and 360 px is the cross. A tick is the whole report for a value that came through clean, and a variant that never ran is marked differently again — the distinction the tab exists to keep. Press a mark and its findings open under that row — no heading over them, because the property is on the row and the value is in the chip you pressed — gathered by what kind of thing they are rather than repeated per element: two labels cut off, three headings pushed off the edge with nothing to scroll them back. Each carries a picture of that control as it looked under the variant, taken during the run because a moment later the application is back to normal — and where the label was squeezed to half a pixel, a picture of the place it should have been.' },
          { img: 'story/c06.png', t: 'The same run, gathered', d: 'One run, three readings, and none of them is a summary of the others. This is the <b>table</b>: variant, problem, and the elements it happened to. The variant is printed where it changes and the kind of problem where it changes, so what you scan down the middle of the page is a list of distinct problems rather than the same paragraph three times \u2014 one problem that three elements share is one row wearing <b>\u00d73</b>, with the three of them in the column beside it. And notice what is <i>not</i> here: no Check variants, no picker, no line about what the next run would read. A report is a thing to read, and the only way off the page is <b>\u2190 Back</b>.' },
          { img: 'story/c07.png', t: 'One at a time, at the size it happened', d: 'The reading the pictures are for. <b>\u2039 2 / 6 \u203a</b> over it: which of how many, the value it came from, the sentence, the element \u2014 and the screenshot filling the pane rather than sitting at life size, up to four times, in square pixels rather than smoothed. Half of these are four pixels of a clipped descender, and a 90-pixel picture in the middle of an empty pane is a report with the evidence left out. The arrows stop at both ends rather than starting again, so you can tell when you have seen them all. And <b>Save as PDF</b> takes the whole run out of the tab \u2014 what was checked, what refused and why, every problem as a table, then each one again with its picture \u2014 for the reviewer on the pull request and the designer who has to agree the layout is wrong, neither of whom can press the button.' },
          { img: 'story/c05.png', t: 'In the pane you already keep open', d: 'A bug found under a variant is not a different kind of bug — it is one found somewhere you were not standing. The findings land in Problems under <b>Variants</b>, with the variant written into the sentence, ranked with everything else that is wrong with the application, and clicking through to the element like every other row there. Fix one and run again: the rows the run no longer finds leave with it.' },
          { t: 'And the application is exactly where you left it',
            d: 'Every change is recorded at the moment it is made and released in a finally — the restore-ledger discipline ❄ Hold has used since 12.1.0 — and one restore failing does not strand the ones queued behind it. The self-tests assert the application is identical afterwards, down to the resource dictionary the text scale shadows. An agent gets the same run behind a permission of its own: it writes your application’s properties, so your handlers run, and it presses nothing.',
            code: [
              '$ run_variants  {\"axis\": \"size\", \"values\": [\"360x640\", \"1024x768\"]}',
              '  Window size · 360 × 640   — 5 findings',
              '      error #2 TextBlock “RECENT BUILDS”  text is cut off here',
              '            and reads in full at the baseline',
              '  Window size · 1024 × 768  — nothing changed for the worse',
            ] },
        ] },
      { key: 'repro', h: '⏺ Keep the repro', sub: 'Record what you did, freeze what should be true, and replay it later — in the window, or on the build server with nobody watching.',
        steps: [
          { t: '⏺ Keep the repro',
            d: 'A bug six steps deep is reproducible for exactly as long as somebody keeps performing the six steps. Handed to a teammate it becomes a paragraph of instructions; handed to CI it becomes nothing at all.',
            d2: 'So the session becomes the artefact. Everything the application receives is written down while you work — yours and an agent’s alike — checked against what you say should be true, and replayed later through the same real input.',
            newsTitle: 'New in 12.1.7',
            news: [
              { k: 'Session tab', d: 'records your clicks and typing, plays them back' },
              { k: 'Checks', d: 'mark what should be true, while you record' },
              { k: 'Replay in CI', d: 'the build server runs it and fails when the app breaks' },
              { k: 'Agents too', d: 'record and replay over MCP' },
              { k: 'Fixed the 3D view', d: 'layers sat in the wrong place, text read mirrored' },
            ] },
          { img: 'story/r02.png', t: 'It writes itself down while you work', d: 'Nothing was configured and no selector was typed by hand. The list is what the application actually received — a click on the deploy button, a drag of the throttle, the word put into the filter — each named the way you named the control, with the second it arrived. An agent’s actions land in the same list: since 12.1.6 both arrive as the same platform input, so a session does not care whose hand it was.' },
          { img: 'story/r03.png', t: 'A check is a fact you froze', d: 'A recording with no expectation is a macro: it proves the steps ran, not that they worked. Select an element, press ✓, and the menu is built out of that element as it stands right now — every line already carrying the value it would assert. You choose what matters; the value is read for you while it is still on screen, which is the one moment it cannot be wrong.' },
          { img: 'story/r04.png', t: 'Replay: the same input, in the same order', d: 'Six steps, green. The three actions went in as real platform input through the path 12.1.6 built, the check re-read the property through the formatter the Properties pane reads through, and the last two — nothing new in Problems, no new binding error — were added without being asked for. Replay flat out, at the speed it was recorded, four times that, or one step per press of Next.' },
          { img: 'story/r05.png', t: 'And when it diverges, it says why', d: 'Somebody disabled the button between the recording and now. The replay does not report a click it never performed: it stops at step 1 of 6, gives the reason in the application’s own terms, writes a screenshot of the moment beside the session file, and selects the element in the tree. The state that failed is still on screen — which is the whole reason to replay in the window rather than in CI.' },
          { t: 'The same file, on the build machine', d: 'A session is JSON at a path you chose, and it belongs in the repository beside the bug it reproduces. On a build machine the application replays it on start and exits with the answer — 0 replayed, 1 diverged, 2 the file itself was the problem — printing the PASS/FAIL lines the self-tests have printed since 12.1.0. A CI step that greps for FAIL has nothing new to learn.',
            code: [
              '$ AVA_DEVTOOLS_REPLAY=repro/filter-loses-its-text.json ./MyApp',
              '  REPLAY PASS 1. click Button #DeployButton',
              '  REPLAY PASS 2. drag Slider #Throttle by 60, 0',
              '  REPLAY FAIL 3. ✓ TextBox #BuildFilter.Text is orbit',
              '  REPLAY      Text is , and the session expected orbit.',
              '  REPLAY 2 pass, 1 fail  (filter-loses-its-text.json)',
            ] },
        ] },
      { key: 'input', h: '⌁ Input over MCP', sub: 'An agent can click, type and drag your application — real platform input, behind a switch of its own, with everything it did on the Timeline.',
        steps: [
          { t: '⌁ Input over MCP',
            d: 'An agent could read every consequence of an action and had no way to perform one. It could see that a flyout was open but not open it, read a validation message but not type the value that produces it.',
            d2: 'Now it can act: seven tools that click, hover, drag, scroll, press keys, type text and move focus — real platform input, behind a permission of its own, with every action on your Timeline as well as its own.',
            newsTitle: 'New in 12.1.6',
            news: [
              { k: 'Eight new tools, 25 in all', d: 'click, hover, drag, scroll, keys, text, focus, wait' },
              { k: 'Real input, not simulated', d: 'your handlers run as for a person' },
              { k: 'An input lane on the Timeline', d: 'every action, above what it caused' },
              { k: 'A marker over the application', d: 'a pill naming what is happening' },
              { k: 'No pretend success', d: 'an impossible action is refused, with the reason' },
            ] },
          { img: 'story/i02.png', t: 'That is your application, being clicked', d: 'Nothing was raised at the button. The action went in as a raw platform event through Avalonia’s own input manager — the same door the operating system uses — so hit testing found the target, the handler ran because it was reached, and the deploy is really running. The violet pill is the tool saying so: an application moving on its own is a bug hunt, one that names its visitor is a session.' },
          { img: 'story/i03.png', t: 'The click, above everything it caused', d: 'Focus, pressed, the status text going from idle to deploying 65% with MainWindow.OnDeployClick behind it, then Button.Click itself — all under the one row that explains them. Typed text and a key chord land in the same lane a moment later. This is your feed, not only the agent’s: when something else is driving your application, its actions have to appear above their consequences.' },
          { img: 'story/i04.png', t: 'It waited for you to allow it', d: 'The server is one switch and input is another. Ticking Allow input is what turns seven of the twenty-five tools on; it takes effect on the next call rather than the next run, so un-ticking it stops an agent mid-session, and the line underneath stops saying read-only the moment it is ticked. A click runs your handlers, and your handlers can do whatever your application can do.' },
          { img: 'story/i05.png', t: 'Which tools can act, and what has been asked of them', d: 'The tab marks the acting tools with ⌁ in the colour the Timeline uses, and counts the calls made to each one. Sixteen only look; two freeze transient state; seven act. The counters are how you find out afterwards exactly what an agent did — and the status line says input is allowed for as long as it is.' },
          { t: 'The reply is the application’s verdict', d: 'An action that reported only “clicked” would be worth little. Each one says what the application did about it: whether anything handled it, where focus went, what opened or closed, what text changed. And wait_for is how an agent knows the application has finished reacting instead of sleeping and hoping.',
            code: [
              '$ click  {"elementId": 2}',
              '  Clicked #2 Button #DeployButton at (871, 398). The application handled it.',
              '  Focus moved from nothing to #2 Button #DeployButton.',
              '',
              '$ wait_for  {"query": "deploying"}',
              '  There after 1 ms.',
              '  #9 Run #StatusRun  "deploying 65%"',
            ] },
          { t: 'It refuses rather than pretending', d: 'The dangerous reply is a cheerful “clicked” for a click that did nothing. A target that is covered, disabled, invisible, zero-sized or not a rectangle at all is refused in its own words — and so is input that would quietly mean something else.',
            code: [
              '$ click  {"elementId": 2}',
              '  #2 Button #DeployButton is at (871, 396), but what is on top there is',
              '  #14 LightDismissOverlayLayer. A click would go to that, not to this.',
              '',
              '$ type_text  {"elementId": 10, "text": "a\\nb"}',
              '  That string contains a newline or a tab. Those are keys, not text: type',
              '  the line, then press_key Enter (or Tab).',
            ] },
        ] },
      { key: 'a11y', h: '🩻 The other tree', sub: 'The tree a screen reader walks, an audit that reads it for you, and every keyboard stop numbered over the running application.',
        steps: [
          { t: '🩻 The other tree',
            d: 'Your application has two trees. One is the tree you see; the other is the one a screen reader walks — different membership, different nesting, different names.',
            d2: 'Every accessibility bug is a disagreement between the two, and until now you could not look at the second one from inside the process that builds it.',
            newsTitle: 'New in 12.1.5',
            news: [
              { k: 'The accessibility tree', d: 'a third mode beside visual and logical, with the announced name and the role as columns' },
              { k: 'Tab-order overlay', d: 'every keyboard stop numbered over the running application, anything Tab never reaches boxed in red' },
              { k: 'Findings in Problems', d: 'controls announced as nothing but their role, keyboard traps, WCAG 2.1 contrast' },
              { k: 'Accessibility over MCP', d: 'get_tab_order, the new mode in get_tree, the new category in get_problems' },
              { k: 'MCP', d: 'settings in one place, and the tab counts the calls made to each tool' },
              { k: 'UI improvements', d: 'draggable tree columns with every edge drawn, ellipsized Problems rows' },
            ] },
          { img: 'story/y02.png', t: 'Switch the tree to what a screen reader sees', d: 'The mode dropdown has a third entry. The tree rebuilds against the automation peers and gains two columns — the announced name and the role — so what each element will be called out as reads in the same glance as its structure. It is the control view, not the raw peer tree: 66 nodes where the visual tree has 228, and the difference is the whole point.' },
          { img: 'story/y03.png', t: 'Announced as nothing but its role', d: 'Press Scan now and the audit runs with everything else. Four controls here answer to "edit", "combobox", "slider" and "button" and nothing more — the type, never the purpose. Open a row and it says what will be announced and what the control is missing, next to the broken bindings and the shadowed resource keys.' },
          { img: 'story/y04.png', t: 'See where the keyboard goes', d: 'Pressing Tab is the cheapest accessibility test there is and the one nobody runs, because finding out means pressing it thirty times and remembering what happened. Switch the overlay on and every stop is numbered over the running application, threaded in visiting order, the wrap back to the start dashed. The thread crossing the window twice is the finding: this form does not read in the order it looks.' },
          { t: 'An agent has no fingers', d: 'So it asks. The walk is the framework’s own, which means an agent gets the order Tab actually takes — and the audit answers, in the same breath, which of those stops will announce as nothing at all. Stop 8 has nothing to call itself.',
            code: [
              '$ get_tab_order  {}',
              '  10 tab stops, cycling',
              '',
              '   1  #7 Button  eu-central ▾',
              '   2  #8 CheckBox  auto',
              '   3  #9 Button  Scale up',
              '   4  #10 Button  Scale down',
              '   5  #4 ToggleSwitch  ToggleSwitch "AutoScale"',
              '   ⋯',
              '   8  #1 TextBox  TextBox',
              '',
              '$ get_problems  {"scan": true}',
              '  ERROR Accessibility  TextBox #1',
              '        an Edit with no accessible name — a screen reader',
              '        announces it as "edit" and nothing else',
            ] },
        ] },
      { key: 'agent', h: '🤖 The app answers for itself', sub: 'The stack behind every change, the slow frames beside it — and a read-only MCP endpoint that hands the whole tool to a coding agent.',
        steps: [
          { t: '🤖 The app answers for itself',
            d: 'A wrong value tells you what it is, never who set it. And the agent you asked to fix it is reading source code for a state that only exists while the app runs.',
            d2: 'Now one reproduction records the stack behind every change, slow frames land beside what the app was doing, and a coding agent can call the same engines the tabs use — read-only, over loopback.',
            newsTitle: 'New in 12.1.4',
            news: [
              { k: 'An MCP endpoint', d: 'on loopback, read-only until you say otherwise — twenty-five tools hand a coding agent the tree, properties, styles, layout, resources, problems, timeline, logs and screenshots, and clicking and typing if you allow it' },
              { k: 'A tab and a settings page', d: 'turn the endpoint on, set its port, and see what an agent has asked for so far' },
              { k: 'One line to register it', d: 'the ⚙ card hands you the claude mcp add or codex mcp add command, carrying this application’s own name and port' },
              { k: 'Cause capture', d: 'the call stack behind every recorded change, so one reproduction answers "who changed this" for every hit at once' },
              { k: 'Break next', d: 'arms the debugger for exactly one change, for when a live stack with locals is what you need' },
              { k: 'A perf lane', d: 'slow frames and layout passes filed into the timeline beside what the app was doing' },
              { k: 'Walk the view model', d: 'inspect_object follows the data context into its collections and the objects inside them' },
              { k: 'Reach the transient UI', d: 'an agent can list what is open, freeze it, and force :pointerover on something that has no pointer' },
            ] },
          { img: 'story/a02.png', t: 'Every row names who did it', d: 'Turn Cause on and reproduce once. Each row carries the first of your own frames inline — MainWindow.OnDeployClick — so a feed of twenty changes is twenty answers instead of twenty more questions. Nothing stops and nothing pauses: the app runs at speed.' },
          { img: 'story/a03.png', t: 'Open the whole stack', d: 'The detail card lists the stack innermost first, every frame a link into your editor. Only your own frames are named — framework runs between them collapse into "⋯ 26 framework frames", and DevTools drops its own plumbing entirely.' },
          { img: 'story/a04.png', t: 'Slow frames, beside what caused them', d: 'Perf meters the running application and files the slow ones into the same feed: a 38.7 ms layout pass and a 363.6 ms frame, right after the click. Slow is measured against the budget the display is actually keeping — the median of recent frames, so one stall cannot redefine normal.' },
          { t: 'Three calls, and an agent has the line', d: 'The XAML says Aprover; the view model offers Approver. A scan that finds bindings which have not fired yet, a walk into the data context, and the declaration site — the agent knows the line to edit, with no debugger attached and nothing typed into your app.',
            code: [
              '$ get_problems  {"scan": true}',
              '  Scanned 266 elements, 455 bindings.',
              '  ERROR Binding  Run #2.Text',
              "        'Aprover' resolves to nothing — the binding never produces a value",
              '',
              '$ inspect_object  {"elementId": 2, "path": "DataContext"}',
              '  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus',
              '  properties:',
              '    Approver = on-call: mira',
              '',
              '$ get_element  {"elementId": 2}',
              '  declared at: MainWindow.axaml:309',
            ] },
          { t: 'The answers nothing else can give it', d: 'Who changed this, and what a hover looks like to something with no pointer. Sixteen of the twenty-five tools only read. Freezing popups takes a second opt-in and puts everything back; clicking and typing take one of their own, and every injected action is marked on the timeline.',
            code: [
              '$ get_timeline  {"elementId": 11}',
              '  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11',
              '       stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main',
              '',
              '$ pin_class  {"elementId": 24, "pseudoClass": ":pointerover"}',
              '  #24 now holds :pointerover. It renders as if the pointer were there —',
              '  screenshot it, then unpin. Puts itself back in 120s if you do not.',
            ] },
        ] },
      { key: 'live', h: '⚡ The tree shows now', sub: 'A live tree of every window in the application — changes appear as they happen, the tool brings its own theme, and gestures remap in a settings card.',
        steps: [
          { t: '⚡ The tree shows now',
            d: 'The tree was a snapshot: open a dialog, expand a flyout, add a row — and it kept showing the world as it was at the last Refresh.',
            d2: 'The tree shows now: it follows the application live, every window lives in one DevTools rooted at the application, the tool brings its own theme, and gestures remap in a settings card.',
            newsTitle: 'New in 12.1.3',
            news: [
              { k: 'A live tree', d: 'that follows the application — dialogs, flyouts and new rows appear as they happen' },
              { k: 'A pause button', d: 'that queues changes behind a dot instead of moving the tree under your pointer' },
              { k: 'One DevTools for every window', d: 'rooted at the application, dialogs included' },
              { k: 'Its own theme', d: 'so the tool looks right whatever theme your application uses, or none' },
              { k: 'Remappable gestures', d: 'in a settings card — press the new keys for open, hold and hover-inspect' },
              { k: 'The version on the toolbar', d: 'turning blue with an ↑ when a newer one is out — click it for the notes' },
            ] },
          { img: 'story/l02.png', t: 'Changes appear as they happen', d: 'Add a row, open a flyout, remove a control — the tree splices the change in within a quarter of a second and the new line flashes, the way live sizes always did. Expansion, folds, scope and selection survive every update.' },
          { img: 'story/l03.png', t: 'Pause when you need to read', d: 'The pulse button next to Refresh pauses live updates; changes queue behind a dot instead of moving the tree under your pointer. Resume applies the queue at once — and Refresh keeps working in either state.' },
          { img: 'story/l04.png', t: 'Every window, one DevTools', d: 'The tree is rooted at the application: every window is a top-level node, dialogs included, appearing and disappearing live. F12 in any window focuses the same DevTools and selects that window.' },
          { img: 'story/l05.png', t: 'Scope to one window', d: 'Scoping to a window gives it the whole tree, with breadcrumbs leading back to the application. Timeline, Problems and search span all windows either way.' },
          { img: 'story/l06.png', t: 'Make the tool yours', d: 'The settings card remaps the open and hold gestures by pressing the new keys, switches the hover-inspect chord when Ctrl+Shift clashes with your app, and tunes countdown, stay-on-top, live tree and update checks. And DevTools now brings its own theme — it looks right whatever theme your application uses, or none.' },
        ] },
      { key: 'find', h: '🔎 Find everything', sub: 'What broke, the thing showing those words, which resource won, who handled that event — found in one place.',
        steps: [
          { t: '🔎 Find everything',
            d: 'Your app knows what is wrong — a failed binding, a shadowed resource, a handler that swallowed the click. The evidence was scattered across logs, dictionaries and code.',
            d2: 'Find everything: a Problems pane collects what is broken, Ctrl+K finds anything by the words on screen, resource lookups explain themselves, events name the handler that ran, and file:line links open your own IDE.',
            newsTitle: 'New in 12.1.2',
            news: [
              { k: 'A Problems pane', d: 'collecting binding failures, app errors and duplicated resource keys, each with a plain-language reason' },
              { k: 'Ctrl+K search', d: 'over actions, elements, resources and properties — type the words you see on screen' },
              { k: 'Resource lookups', d: 'that show every definition of a key in resolution order, the winner marked' },
              { k: 'Handlers by name', d: 'on the event route — MainWindow.OnDeployClick, with a go-to-source link' },
              { k: 'file:line links', d: 'that open your own IDE — detected per platform, running windows reused' },
            ] },
          { img: 'story/f02.png', t: 'Everything broken, one list', d: 'The Problems pane collects binding failures, app errors and duplicated resource keys — errors first, each with a plain-language reason. Scan now probes every live binding and catches what failed before DevTools opened.' },
          { img: 'story/f03.png', t: 'Ctrl+K finds anything', d: 'One search over actions, elements, resources and properties — categorized as you type. Type the words you see on screen and find the thing showing them; an empty query lists every action.' },
          { img: 'story/f04.png', t: 'Which resource won?', d: 'Every definition of a key in resolution order — the winner marked, the shadowed ones struck through, the defining XAML one click below. Edits apply live.' },
          { img: 'story/f05.png', t: 'Who handled that event?', d: 'Event details replay the route as it ran: every element visited, the handlers named — MainWindow.OnDeployClick — each with a go-to-source link, and the hop that set Handled flagged.' },
          { img: 'story/f06.png', t: 'Links open your IDE', d: 'Rider, VS Code and Visual Studio are detected on Windows, macOS and Linux; the IDE that launched the app opens without asking, running windows are reused, and a chooser remembers your pick — Shift+click brings it back.' },
        ] },
      { key: 'explain', h: '🔍 Explain everything', sub: 'Why this size, what lives inside this value, who moved focus, how this gradient looks — answered in place.',
        steps: [
          { t: '🔍 Explain everything',
            d: 'DevTools show you every value. Why the value is what it is — a width, a focus jump, the inside of a DataContext — stayed your job to reconstruct.',
            d2: 'Explain everything: the Layout tab explains how an element got its size, any value opens in the inspector, focus changes land on the Timeline, and gradient brushes get a visual editor.',
            newsTitle: 'New in 12.1.1',
            news: [
              { k: 'A Layout tab', d: 'that reconstructs how an element got its size, down to the property that decided it' },
              { k: 'A value inspector', d: 'on every reference value — properties and fields, read live, nested objects included' },
              { k: 'Search and pin', d: 'inside big objects, so a type reopens showing just the members you care about' },
              { k: 'Focus on the Timeline', d: 'next to the events that caused it, with the focused element always named' },
              { k: 'A gradient editor', d: 'with color stops, offsets, geometry and spread mode — previewed live' },
            ] },
          { img: 'story/e02.png', t: 'Why this size?', d: 'The Layout tab reconstructs the decision: what the parent offered, what the element asked for, which constraint decided, and what alignment did with the remainder. The deciding property links straight to where it is set — and a 3×3 pad edits alignment in one click.' },
          { img: 'story/e03.png', t: 'Inspect any value', d: 'Every reference value in the Properties panel gets a 🔍 — the DataContext opens as a live card: properties and fields, nested objects that drill deeper, 👁 observe on the Timeline, a jump to the C# source.' },
          { img: 'story/e04.png', t: 'Search and pin what matters', d: 'Big objects stay manageable: search members by name or value, pin the ones you care about — the type reopens showing just those, the rest behind "show all".' },
          { img: 'story/e05.png', t: 'The focus story', d: 'Focus changes land on the Timeline next to the events that caused them, and the status bar always names the focused element — turn on follow and the tree tracks it live.' },
          { img: 'story/e06.png', t: 'Edit gradients visually', d: 'Gradient brushes open a real editor: color stops with a picker, offsets, geometry, spread mode — with a live preview that applies as you change it.' },
        ] },
      { key: 'hold', h: '❄ Hold the moment', sub: 'Popups, flyouts, tooltips and hover styling — frozen mid-flight with one gesture, then inspected like ordinary UI.',
        steps: [
          { t: '❄ Hold the moment',
            d: 'Tooltips, flyouts and hover styling live only while the pointer keeps them alive — the moment you reach for an inspector, the thing you were chasing dismisses itself.',
            d2: 'Freeze popups, flyouts, tooltips and hover styling with one gesture — press Shift+F12 while your app shows the moment — then walk into the frozen scene and inspect it like anything else. Plus a pin-states panel, copy-as-bug-report and Office-style menus.',
            newsTitle: 'New with Hold',
            news: [
              { k: 'One freezing gesture', d: 'Shift+F12 holds popups, flyouts, tooltips and hover styling exactly as they are' },
              { k: 'A walkable frozen scene', d: 'where the popup is ordinary UI — select it, read properties, bounds and styles' },
              { k: 'A pin-states panel', d: 'that forces :pointerover, :pressed, :focus or any custom pseudo-class' },
              { k: 'Copy as bug report', d: 'a DPI-correct screenshot, or the pseudo-XAML path, bounds and every non-default property' },
              { k: 'A clean release', d: 'Esc restores everything exactly as it was, and custom countdowns are remembered' },
            ] },
          { img: 'story/h02.png', t: 'Freeze it mid-flight', d: 'Arm the countdown from the ❄ button — or press Shift+F12 right in the app — and stage the moment while the pill floats above. At zero the open flyout stops obeying focus: it stays exactly as it was, and everything the hold keeps alive wears a ❄ badge in the tree.' },
          { img: 'story/h03.png', t: 'Walk into the frozen scene', d: 'The popup is ordinary UI now: select a menu item, read its properties, bounds and styles — nothing dismisses while the hold is on.' },
          { img: 'story/h04.png', t: 'Pin the states you need', d: 'The Styles tab grows a pin-states panel: force :pointerover, :pressed, :focus or any custom pseudo-class — the app renders it as if the mouse were still there.' },
          { img: 'story/h05.png', t: 'Copy as bug report', d: '📷 puts a DPI-correct screenshot on the clipboard — or a full report: pseudo-XAML path, bounds and every non-default property, ready to paste into an issue.' },
          { img: 'story/h06.png', t: 'Release when done', d: 'Esc in the app — or Unfreeze in the ❄ chooser — restores everything exactly as it was. Custom countdowns are remembered for next time.' },
        ] },
      { key: 'tree', h: 'The smart tree', sub: 'Pick, peel hidden levels, open folds precisely, hide noise, scope and search — one continuous workflow.',
        steps: [
          { img: 'story/s01.png', t: 'Pick — the tree compacts', d: 'Click ⌖ Pick element, then click anything in the running app. The tree collapses to your window, your views and the target — every wrapper run folds into a "⋯ N levels" chip.' },
          { img: 'story/s02.png', t: 'Step through hidden levels', d: 'Press Alt+↑ — exactly one hidden level opens per step. No tree explosions.' },
          { img: 'story/s03.png', t: 'Click a fold…', d: 'A picker lists the hidden elements, rendered like the tree itself.' },
          { img: 'story/s04.png', t: '…and only that element appears', d: 'The chip splits around your choice: "⋯ N levels" + element + "⋯ M levels".' },
          { img: 'story/s05.png', t: 'Hide the noise', d: 'Press Delete — the element folds back into the chip it came from.' },
          { img: 'story/s06.png', t: 'An Office-style menu', d: 'Ancestors, Descendants, Element and Copy submenus — an icon and a shortcut for every action, ancestors first, matching the tree’s up-then-down reading order.' },
          { img: 'story/s07.png', t: 'Collapse ancestors', d: 'Shift+↑ keeps your views visible and folds the wrappers away.' },
          { img: 'story/s08.png', t: 'Scope', d: 'Any element becomes the root, with clickable breadcrumbs. Esc leads back.' },
          { img: 'story/s09.png', t: 'Search', d: 'Find by type, name or style class — F3 cycles through the matches.' },
          { img: 'story/s10.png', t: 'Live sizes', d: 'The size column flashes as the app changes — resize and watch.' },
        ] },
      { key: 'track', h: 'Value tracking', sub: 'Track one property across the whole tree: colors by value, a live legend, fold-to-changes and pinned rows — one continuous workflow.',
        steps: [
          { img: 'story/t01.png', t: 'Two hidden buttons on every row', d: 'Hover any Properties row: ⊙ track follows the value across the tree, 📌 pin keeps the row on top.' },
          { img: 'story/t02.png', t: 'One click — the tree, colored by value', d: 'Track DataContext: the MainViewModel everywhere it inherits, an OrbitViewModel island, null in its own bucket.' },
          { img: 'story/t03.png', t: 'A legend that counts everything', d: 'Every value in the tree with a live count — and instances get ordinals: "OrbitViewModel #1".' },
          { img: 'story/t04.png', t: 'Values change — colors follow', d: 'A second OrbitViewModel assigned in the running app: same type, its own color — #2. Re-classified within 250 ms, even inside folded chips.' },
          { img: 'story/t05.png', t: 'Fold to changes', d: 'One click keeps only the elements where the value differs from its parent — every DataContext boundary on one screen.' },
          { img: 'story/t06.png', t: 'Pin what you watch', d: '📌 floats your properties to the top of the list; the rest waits behind "Show more".' },
        ] },
      { key: 'timeline', h: 'One timeline: events, properties, view models', sub: 'Mark what you care about — everything it does lands in one chronological feed, cause and effect side by side.',
        steps: [
          { img: 'story/u01.png', t: 'Nothing is recorded until you say so', d: 'Mark a slider, a button and a view model — the watchlist chips show exactly what the timeline is allowed to see.' },
          { img: 'story/u02.png', t: 'Four lanes, one chronological feed', d: '⚡ routed events, ◆ property changes, ↻ view-model notifies and ⚠ binding errors interleave — quiet stretches become "⋯ +1.2 s" markers.' },
          { img: 'story/u03.png', t: 'A bound change opens its whole binding', d: 'Old → new, priority, the metadata default — and the expression walk: every path step with its live source and value. The ↞ cause link names the notify that produced it.' },
          { img: 'story/u04.png', t: 'Any instance, inspected', d: '🔍 opens a reflection card — properties and fields read live. 👁 adds a view model to the watchlist from anywhere.' },
          { img: 'story/u05.png', t: 'Events carry their route', d: 'Direction, source, args — and the visual chain the event bubbled through, every element clickable.' },
          { img: 'story/u06.png', t: 'You choose the events', d: 'The full routed-event registry with a filter and a Common preset — captured only inside observed subtrees.' },
        ] },
    ],
  },
  tour: [
    { img: 'tab-properties.png', t: 'Inspect and edit everything — live',
      lead: 'Every property of the selected element with typed editors and full provenance.',
      pts: ['Grouped attached properties, resizable columns, instant filter',
            'Color swatches with a live picker, segmented enum switches, checkboxes',
            'Source badges: ✏️ set by hand · 🎨 style · ⇡ inherited — click to see where and how',
            'Locally-set values highlighted so overrides stand out'] },
    { img: 'tab-styles.png', t: 'Styles with go-to-source',
      lead: 'The full cascade for the element: theme, styles with selectors, template and local values.',
      pts: ['Edit setter values as live local overrides, browser-devtools style',
            'file:line links with syntax-highlighted XAML previews',
            'Bindings traced to the view-model member — one click to your editor'] },
    { img: 'tab-3d.png', t: 'Your UI in 3D',
      lead: 'The window exploded into textured layers from a live snapshot.',
      pts: ['Drag to orbit, wheel to zoom, click a layer to select it in the tree',
            'Visual · merged, Visual · all or Logical granularity',
            'Spot stray overlays and z-order surprises instantly'] },
    { img: 'tab-layout.png', t: 'Box model like the browser',
      lead: 'Margin, border and padding as interactive bands — edit any side in place.',
      pts: ['Size, min/max, desired, bounds and alignment at a glance',
            'Changes apply to the running app immediately'] },
  ],
  feat: {
    h: 'Everything you expect from DevTools', sub: 'Attach once, press F12 in any window.',
    cards: [
      { i: '📱', t: 'DevTools for your phone app', d: 'Press Connect and the DevTools window opens on an app running on an iPhone, an Android phone or a simulator \u2014 every tab, no port forwarding, and a display preview of the phone\u2019s screen that selects whatever you click.' },
      { i: '◐', t: 'It only looks right in your conditions', d: 'Pick a property, pick a value, press Add \u2014 theme, text scale, window size, text direction, language \u2014 and read the application again at every value on the list, hearing only what got worse: text cut off, content pushed off the window, contrast lost, text that did not get bigger when the reader turned it up. Presets from a phone column to 4K, or type the size you actually ship on. An application can register axes of its own. Everything is put back exactly as it was found.' },
      { i: '⏺', t: 'Keep the repro', d: 'Record what the application receives — yours and an agent’s alike — freeze what should be true while it still is, and replay it later: in the window at any pace, or on the build server, where it exits non-zero at the first divergence.' },
      { i: '🌳', t: 'Live smart tree', d: 'A tree that reads like XAML and follows the application live: structural changes splice in as they happen and flash, with a pause button for reading. Syntax colors, code-style folding, a compact pick view, hide, focus, scope and search.' },
      { i: '🪟', t: 'All windows, one DevTools', d: 'The tree is rooted at the application — every window is a top-level node, appearing and disappearing live. F12 anywhere focuses the same DevTools; scope gives one window the whole tree.' },
      { i: '🎯', t: 'Value tracking', d: 'Track any property across the whole tree: same value = same color, null in its own bucket, a live legend with counts — and "Fold to changes" shows every boundary at once.' },
      { i: '❄', t: 'Hold the moment', d: 'Shift+F12 freezes what your app shows right now — open popups, flyouts, tooltips, hover styling. Inspect the frozen scene like ordinary UI; Esc restores everything exactly as it was. A pin-states panel forces :focus, :disabled or any custom pseudo-class on demand.' },
      { i: '⚠️', t: 'Problems pane', d: 'Only what is broken — binding failures first — errors before warnings, each with a plain reason, a reveal link and the full binding walk. Scan now catches errors that fired before DevTools opened.' },
      { i: '🩻', t: 'The other tree', d: 'What a screen reader walks, beside what you see: role, announced name and patterns per element. A tab-order overlay numbers every keyboard stop over the running app, WCAG contrast is measured the way the standard defines it, and unnamed controls, keyboard traps and unreachable focus stops file into Problems with everything else.' },
      { i: '⌨️', t: 'Ctrl+K: find anything', d: 'One search over actions, elements, resources and properties — type the words you see on screen and find the thing showing them.' },
      { i: '🏆', t: 'Which resource won?', d: 'Every definition of a key in resolution order — the winner marked, shadowed ones struck through, live edits and one-click source.' },
      { i: '📷', t: 'Copy as bug report', d: 'One click puts a DPI-correct screenshot plus a readable report — pseudo-XAML path, bounds, non-default properties — on the clipboard. Rich targets paste both, image targets the PNG, text targets the markdown.' },
      { i: '🔍', t: 'Inspect any value', d: 'Any object in the Properties panel opens in a live inspector card: drill into nested values, search members by name or value, pin members per type, 👁 observe on the Timeline, jump to the C# source.' },
      { i: '📏', t: 'Why this size?', d: 'The Layout tab reconstructs how the element got its size — what the parent offered, what it asked for, which constraint decided, what alignment did — and links to where the deciding value is set.' },
      { i: '✏️', t: 'Live property editing', d: 'Edit colors, gradients, Thickness and live bindings. Follow converter values in a flow diagram, inspect grouped MultiBinding inputs, and open each property definition without rebuilding.' },
      { i: '📌', t: 'Pinned properties', d: 'Pin the properties you actually watch — they float to a group at the top of the list; everything else waits behind "Show more". Persisted per user.' },
      { i: '🎨', t: 'Color picker', d: 'Every Color and brush gets a swatch with a full color picker flyout. Gradient brushes get a visual gradient editor — stops, geometry, spread, live preview. Changes apply live as you drag.' },
      { i: '📐', t: 'Layout box model', d: 'Interactive margin / border / padding bands with per-side editing, plus size, constraints and alignment at a glance.' },
      { i: '🧩', t: 'Styles & value frames', d: 'Every applied style, theme and local value with its setters, priority and active state. Edit setter values as live local overrides.' },
      { i: '🧊', t: '3D exploded view', d: 'Your window as textured layers in 3D — orbit, zoom, click to select. Visual, merged or logical tree granularity.' },
      { i: '🔗', t: 'Go to source', d: 'file:line for elements, styles, bindings and view models. Syntax-highlighted XAML/C# previews — and links open your own IDE: Rider, VS Code or Visual Studio, on any OS.' },
      { i: '⏱', t: 'Timeline', d: "Search across sources and handlers, then drag over the color-coded chart to inspect the events behind a spike." },
    { i: '🕰', t: 'Cause capture', d: 'Every recorded change carries the call stack that caused it, trimmed to your own frames. Reproduce once and read all the culprits in order, each frame linking to its source — no breakpoint per hit. Break next escalates to the debugger for exactly one change.' },
    { i: '📈', t: 'Perf lane', d: 'Slow frames and layout passes filed into the same feed as everything else, so a stall is readable next to what the app was doing. Slow is measured against the budget your display actually keeps, never an average.' },
    { i: '🤖', t: 'Let an agent look (MCP)', d: 'A Model Context Protocol endpoint on loopback, off unless asked for and read-only until you say otherwise: twenty-nine tools hand a coding agent the tree, properties, styles, layout, resources, problems, timeline, logs and screenshots of the running application — and, behind a switch of its own, the ability to click and type in it.' },
      { i: '📜', t: 'Log viewer', d: 'Binding errors, layout and property-system messages — even without LogToTrace(). Filtered, batched and feedback-loop safe.' },
      { i: '📊', t: 'Renderer overlays', d: 'FPS meter, layout/render time graphs and dirty-rect flashing on the inspected window, one toggle away.' },
      { i: '🕵️', t: 'Source of every value', d: 'See whether a value is default, set by hand, styled, templated or inherited — and jump to the ancestor or the exact XAML that set it.' },
      { i: '🌒', t: 'IDE-style dark UI', d: 'Compact Rider/Unity-like controls, scoped strictly to the tool window — with its own bundled theme, so DevTools renders right under Fluent, Simple, a third-party theme or none. Your application’s theme is never touched.' },
      { i: '⚙️', t: 'Settings & remappable gestures', d: 'Remap the open and hold gestures by pressing the new keys, switch the hover-inspect chord to Alt or off, tune the hold countdown, stay-on-top, live tree and update check — saved per machine.' },
    ],
  },
  quick: { h: 'Quick start', sub: 'Two lines in your App.axaml.cs — Debug builds only, nothing ships in Release.' },
  footer: { home: 'Home', docs: 'Docs' },
  docs: {
    title: 'Documentation — AvaDevTools', h: 'Documentation',
    lead: 'Free in-process DevTools for Avalonia 12 — a free analog of the classic F12 tools.',
    contents: 'Contents',
    groups: [
      { t: 'Getting started', ids: ['install', 'quickstart'] },
      { t: 'Features', ids: ['livetree', 'windows', 'phone', 'settings', 'problems', 'a11y', 'conditions', 'palette', 'resources', 'inlines', 'applogs', 'hold', 'tree', 'tracking', 'layout', 'inspector', 'timeline', 'cause', 'perf', 'session', 'tabs', 'capture', 'source'] },
      { t: 'Agents (MCP)', ids: ['mcp', 'mcpconnect', 'mcpmobile', 'mcptools', 'mcpinput', 'mcpcases'] },
      { t: 'Reference', ids: ['options', 'env', 'limits', 'feedback', 'updates'] },
    ],
    sections: [
      { id: 'install', t: 'Installation', html: `<pre><code>dotnet add package AvaDevTools</code></pre>
<p>The package targets <code>net8.0</code> and works with Avalonia <strong>12.x</strong>. Reference it Debug-only if you prefer:</p>
<pre><code>&lt;PackageReference Include=<span class="s">"AvaDevTools"</span> Condition=<span class="s">"'$(Configuration)' == 'Debug'"</span> /&gt;</code></pre>` },
      { id: 'quickstart', t: 'Quick start', html: `<pre><code><span class="k">using</span> AvaDevTools;

<span class="k">public override void</span> Initialize()
{
    AvaloniaXamlLoader.Load(<span class="k">this</span>);
<span class="c">#if DEBUG</span>
    <span class="k">this</span>.AttachAvaDevTools();          <span class="c">// all windows, F12 opens the tools</span>
<span class="c">#endif</span>
}</code></pre>
<p>Or attach to a single window: <code>myWindow.AttachAvaDevTools()</code>. Press <span class="kbd">F12</span> in any window — on desktop, every window shares one DevTools rooted at the application (see <a href="#windows">All windows, one DevTools</a>). The DevTools window stays on top by default (📌 toggle in the toolbar).</p>
<p>Hold <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span> over the running app to inspect the element under the pointer — exactly like the classic DevTools.</p>
<p>Press <span class="kbd">Shift</span>+<span class="kbd">F12</span> while the app shows a transient state — an open flyout, a tooltip, hover styling — to freeze it and inspect at leisure: see <a href="#hold">❄ Hold the moment</a>.</p>
<p>Inside DevTools, <span class="kbd">Ctrl</span>+<span class="kbd">K</span> searches everything at once — actions, elements by the text they show, resources, properties: see <a href="#palette">Ctrl+K: find anything</a>.</p>` },
      { id: 'livetree', t: 'Live tree', html: `<p>The tree keeps itself in step with the application. Elements appearing and disappearing splice in and out as they happen — batched four times a second — and fresh lines flash the way the live <b>Size</b> column always did. Expansion, folds, scope, focus and selection survive every update.</p>
<h3>Step 1. Watch a change land</h3>
<ol class="steps"><li>Expand the part of the tree you are working on.</li>
<li>Make the application change — open a flyout, add a list row, remove a control.</li>
<li>The change splices in within a quarter of a second; the new line flashes and fades.</li></ol>
<p class="tip">A change with nowhere to land — something moving below a collapsed element or inside a fold — flashes the nearest line that <i>is</i> visible, so a quiet tree always means a quiet application.</p>
<div class="shot"><img src="assets/img/docs/live-splice.png" alt="A freshly added element flashing in the live tree"><span class="cap">A spawned element right after its splice — the flash fades over a second.</span></div>
<h3>Step 2. Pause while you read</h3>
<p>The pulse button next to ↻ pauses live updates. Changes queue instead of moving the tree under your pointer — a dot on the button shows something is waiting. Resuming applies the queue at once, and ↻ refreshes manually in either state.</p>
<p class="tip">Very large trees pause themselves when watching them would cost too much — the pulse’s tooltip explains, and ↻ always works.</p>
<h3>Step 3. Opt out if you prefer snapshots</h3>
<p>Set <code>LiveTree = false</code> in the options — or flip <b>Live tree</b> in the <a href="#settings">settings card</a> — and the tree behaves exactly as before: a snapshot that ↻ refreshes.</p>` },
      { id: 'windows', t: 'All windows, one DevTools', html: `<p>On desktop the tree is rooted at the application: its root is the App object and every window is a top-level node — dialogs opened later included, appearing and disappearing live. One DevTools serves them all.</p>
<h3>Step 1. Press F12 anywhere</h3>
<ol class="steps"><li>Press <span class="kbd">F12</span> in any window of the application.</li>
<li>The same DevTools opens or comes to front, with that window’s node selected.</li></ol>
<div class="shot"><img src="assets/img/docs/windows-tree.png" alt="The application-rooted tree with two windows as top-level nodes"><span class="cap">The App root with two windows — the second one arrived live the moment it opened.</span></div>
<h3>Step 2. Focus on one window</h3>
<p>Scope to a window (<span class="kbd">S</span> on its line, or the context menu) and it becomes the whole tree, with breadcrumbs leading back to the application. Timeline, Problems, Ctrl+K and the resolution explainer span all windows either way; the 3D view renders the selected element’s window.</p>
<p class="tip">Prefer the old behavior? <code>ClassicPerWindowMode = true</code> gives every window its own DevTools again; embedded (non-window) hosts always keep their own.</p>` },
      { id: 'settings', t: 'Settings', html: `<p>The ⚙ button at the toolbar’s right edge opens the settings card: <b>General</b> for gestures and the tool's own behaviour, <b>MCP</b> for the endpoint an agent connects to. Choices are saved per machine, win over the options passed in code, and gestures apply immediately.</p>
<h3>Step 1. Remap a gesture</h3>
<ol class="steps"><li>Click the gesture box next to <b>Open DevTools</b> or <b>Hold the moment</b>.</li>
<li>Press the new key combination — it is saved as you press it. <span class="kbd">Esc</span> cancels; × restores the default.</li></ol>
<div class="shot"><img src="assets/img/docs/settings-card.png" alt="The settings card with gesture capture boxes"><span class="cap">The card: gestures, the hover-inspect chord, hold countdown, stay-on-top, live tree, update check.</span></div>
<h3>Step 2. Tame the hover-inspect chord</h3>
<p>Ctrl+Shift hover is the classic inspect gesture — and some applications use exactly that chord themselves. Switch it to <b>Alt</b>, or off entirely; the Ctrl+K entry for picking always shows the current chord.</p>
<h3>Step 3. Open the port for an agent</h3>
<p>The <b>MCP</b> page carries the endpoint: a switch that opens and closes it there and then, the port, the three permissions — whether an agent may freeze popups, whether it may <a href="#conditions">read the application under other variants</a>, and whether it may <a href="#mcpinput">click and type</a> — and the one line that registers this application with Claude Code or Codex, with a Copy button. Turning it off here outranks <code>AVA_DEVTOOLS_MCP</code>: a port you closed stays closed on the next run. See <a href="#mcpconnect">Connect it to Claude Code or Codex</a>.</p>` },
      { id: 'problems', t: 'Problems pane', html: `<p>A binding fails silently and the evidence is scattered: an empty control here, a log line there. The <b>Problems</b> tab collects what is broken in one list — binding failures first of all — errors before warnings, each with a plain-language reason.</p>
<h3>Step 1. Problems arrive on their own</h3>
<p>Binding errors and error-level app logs land in the list the moment they are logged; repeats collapse into one row with a ×N counter instead of flooding the list.</p>
<h3>Step 2. Scan for what fired before DevTools opened</h3>
<p>Apps bind at startup; DevTools opens later — the earliest failures are exactly the ones no live capture saw. Press <b>Scan now</b>: it probes every live binding in the tree (text runs included, so a broken binding authored on a <code>Run</code> is found like any other) and reports everything that is broken right now.</p>
<div class="shot"><img src="assets/img/docs/problems-scan.png" alt="The Problems pane after a scan: two binding errors, an app error and two duplicated resource keys, errors first"><span class="cap">One scan: a broken binding on a Run, another on a TextBlock, an app-published error and two duplicated resource keys.</span></div>
<p>The scan also flags <b>duplicated resource keys</b> — the same key defined again in an element, window or app dictionary. One definition silently shadows the other, so an edit to the loser changes nothing; the row names the scope whose definition wins.</p>
<h3>Step 3. Open a problem</h3>
<p>Click a row: the element (with a <b>reveal</b> link that selects it in the tree), the property, the reason, when it was seen, and the source object with inspect / observe / C# source. Binding problems unfold the <b>full binding walk</b> — every path step with its live source and value, the same view the Timeline shows for bound changes — so the step that breaks is visible, not guessed.</p>
<div class="shot"><img src="assets/img/docs/problems-detail.png" alt="A binding problem opened: element with a reveal link, property, reason, and the binding walk with the failing step"><span class="cap">The walk shows each step live: DataContext resolved fine — the path name is what is wrong.</span></div>
<p>A duplicated-resource problem lists every definition with its place — element scopes revealable in the tree — and links to the <a href="#resources">resolution explainer</a>.</p>
<p class="tip"><b>Tip.</b> <span class="kbd">Ctrl</span>+<span class="kbd">K</span> → "Scan bindings for problems" runs the scan from anywhere.</p>` },
      { id: 'a11y', t: 'Accessibility: the other tree', html: `<p>Your application has two trees. One is the tree you see; the other is the tree a screen reader walks — different membership, different nesting, different names. Every accessibility bug is a disagreement between the two, and until now you could not look at the second one from inside the process that builds it.</p>
<h3>Step 1. Switch the tree to what a screen reader sees</h3>
<p>The mode dropdown above the tree has a third entry: <b>Accessibility tree</b>. The tree rebuilds against the automation peers and gains two columns — the <b>announced name</b> and the <b>role</b> — so what each element will be called out as is readable in the same glance as its structure. The pane takes the room the two columns need while the mode is on, and hands it back on the way out. Every column edge is drawn — in the header and down the tree — and every one of them is a handle: the pointer anywhere over the header strip brightens them all, and dragging one sets that column's width out of the room the element names have. A width you set yourself is remembered across the mode.</p>
<p>What appears is the <b>control view</b>: the tree assistive technology actually navigates, not the raw peer tree the framework hands out. Every <code>ContentPresenter</code> and template part a screen reader steps over is gone. On the sample application that is 66 nodes instead of 228, and the difference is the whole point — a tree that looks suspiciously like the visual one is showing you the wrong thing.</p>
<p>It is still the same tree in every other respect: search, scoping, folding, the Properties pane, go-to-source and Ctrl+K all work, because selecting a peer selects the control that owns it.</p>
<div class="shot"><img src="assets/img/docs/a11y-tree.png" alt="The tree in accessibility mode, with Name and Role columns"><span class="cap">The control view of the sample application: the announced name and the role beside every node — 66 of them where the visual tree has 228.</span></div>
<h3>Step 2. What is wrong lands where everything wrong lands</h3>
<p>Accessibility findings are <a href="#problems">Problems</a> rows, next to the broken bindings and the shadowed resource keys — "what is wrong with my app" is one question and deserves one list. Press <b>Scan now</b> and the audit runs with the rest:</p>
<ul>
<li><b>Announced as nothing but its role.</b> A button, checkbox, text box or slider with no accessible name — a screen reader says "button" and stops. This is the one that makes an application unusable rather than awkward.</li>
<li><b>A label that labels nothing.</b> <code>LabeledBy</code> pointing at an element with no name of its own resolves to silence.</li>
<li><b>Focus you cannot see.</b> Reachable with Tab, but off screen.</li>
<li><b>Reachable by mouse only.</b> Focusable and enabled, but pressing Tab never gets there.</li>
<li><b>A keyboard trap.</b> A container focus can enter and not leave — a mouse user walks out of it, a keyboard user does not.</li>
<li><b>Duplicated automation ids, skipped heading levels, and text contrast below what WCAG asks at that size.</b></li>
</ul>
<div class="shot"><img src="assets/img/docs/a11y-problems.png" alt="Accessibility findings in the Problems pane"><span class="cap">Eight controls that answer to nothing but their role — four of them list items announced as the class name of the panel inside them — filed beside the broken bindings and the shadowed resource keys.</span></div>
<p>A finding you cannot act on is not a finding. A theme's own template parts are never asked for names — a slider's increase button arrives unnamed in every Avalonia application there is, and the slider is what wants a name. An id a peer invented from a markup name is not read as one somebody set, because every stamp of a control template carries the same part names.</p>
<div class="shot"><img src="assets/img/docs/a11y-finding.png" alt="One accessibility finding opened"><span class="cap">Opening a row: what a screen reader will say, and what the control is missing.</span></div>
<h3>Step 3. See where the keyboard goes</h3>
<p>Pressing Tab is the cheapest accessibility test there is and the one nobody runs, because finding out means pressing it thirty times and remembering what happened. Open the <b>overlays</b> menu in the toolbar and switch on <b>Tab order</b>: every keyboard stop is numbered over the running application, threaded in visiting order, with the wrap back to the start dashed and anything focusable-but-unreachable boxed in red.</p>
<div class="shot"><img src="assets/img/docs/a11y-overlays.png" alt="The overlays menu with Tab order switched on"><span class="cap">The overlays menu — and under the switch, what the walk found: ten stops.</span></div>
<p>The order is walked with <b>Avalonia's own tab navigator</b>, not a reimplementation of it — the value is agreeing with the framework exactly, template quirks and all. A list contributes one stop, not one per row, because that is what Tab does; the rows belong to the arrow keys.</p>
<div class="shot"><img src="assets/img/docs/a11y-taborder.png" alt="The tab-order overlay over the running application"><span class="cap">Ten stops threaded in visiting order. The thread crosses the window twice: this form does not read in the order it looks.</span></div>
<h3>Step 4. Contrast, measured rather than eyeballed</h3>
<p>Text contrast is computed the way WCAG 2.1 defines it: relative luminance, 4.5:1 for body text and 3:1 for large text, with the translucent layers behind the text composited first — a half-transparent panel over a dark window is a different colour than either. Gradients, images and tiles are not measured at all rather than measured badly: a gradient has as many contrast ratios as it has pixels, and reporting one of them as though it were the answer would be worse than staying quiet.</p>
<p class="tip"><b>Tip.</b> All of it reaches an agent with no new surface to learn: <code>get_tree</code> takes <code>mode: "accessibility"</code>, <code>get_problems</code> reports the audit as another category, and <code>get_tab_order</code> presses Tab through the window and says where focus actually went. See <a href="#mcptools">the tools</a>.</p>` },
      { id: 'conditions', t: 'It only looks right in your conditions', html: `<p>Everything DevTools has told you so far was measured in one place: your theme, your text size, your window width, your reading direction. That is one point in the space your application actually has to work across — and it is the one point where the bugs are not. The light-theme contrast failure, the label that clips when a reader turns text up, the row that falls off a narrow window: each is invisible from your chair and obvious from somebody else's.</p>
<p>The <b>Variants</b> tab moves your chair. Pick a property, pick a value, press <b>Add</b> — and the list you build is the run. Press <b>Check variants</b> and the application is read again at every value on it and put back exactly as it was found — and the list folds away, because building a run and reading one are two different afternoons. The list is remembered against <em>that application</em>, so tomorrow's run is the one you care about rather than the one it shipped with — and opening a different project does not hand you the last one's answers.</p>
<div class="shot"><img src="assets/img/docs/conditions-run.png" alt="The Variants tab before a run: an axis picker, a value picker and an Add button, above the list of variants to run"><span class="cap">Vary <b>Window size</b>, pick a value, press Add. Every name in the dropdown carries a line saying what that property varies and a few of the values it varies it at — three of them, so an axis with thirty languages answers the question instead of reciting a catalogue — and every property on the list wears a <b>?</b> carrying the same. The box beside the value picker takes the size that is not on the list, and what you have added sits under the axis it belongs to. Under the button is what a run will read.</span></div>
<h3>Exactly which views are checked</h3>
<p>An application has more views than are ever on screen at once, so it is worth being precise about which ones a run reads. It reads <b>every open window</b> of the application this DevTools session is attached to — the tab names them under the button — and inside those windows, <b>the controls that exist at the moment you press it</b>. That is the live visual tree, not your XAML: a view is read if it has been built, and not otherwise.</p>
<p>Which means these are <em>not</em> checked, and the report says nothing at all about them:</p>
<ul>
<li><b>A tab page you have not selected.</b> An unselected <b>TabItem</b>'s content is not in the tree yet — a run sees only the tab that happens to be open. This is the one that catches people out.</li>
<li><b>A page you have not navigated to</b>, and a window you have not opened.</li>
<li><b>A dialog, flyout or menu that is not showing.</b> An open popup lives in a top level of its own and is not read either.</li>
<li><b>Rows a virtualised list has not realised</b> — the ones scrolled out of view do not exist as controls.</li>
</ul>
<p>None of that is guessed at or reported as a pass: a view nobody looked at simply does not appear. Put it on screen and check again, and it is in the next report. This is why the line under the button names the windows it will read — what it lists is what you are getting an answer about.</p>
<p><b>And what is measured in them.</b> The text checks read every <b>TextBlock</b> and <b>TextBox</b> that carries text — that is what "over 46 pieces of text" counts in the banner — because the axes that ship change how text is sized, coloured and placed. The <a href="#a11y">accessibility</a> comparison runs over the whole tree, so a finding about focus or a missing name can be about any control, text or not.</p>
<p class="tip"><b>Tip.</b> For a tabbed or navigated application, check one screen at a time: open the view, press Check variants, fix what it found, then move to the next. A run is an answer about the screen in front of you, not about the application in the abstract.</p>
<table>
<tr><th>Axis</th><th>Values</th><th>What changes, and what it catches</th></tr>
<tr><td>Theme</td><td>Light, Dark</td><td>The variant your top levels are asked to draw in — where the text that disappears into its background in the theme nobody on the team runs has been waiting.</td></tr>
<tr><td>Text scale</td><td>125, 150, 200, 300%, or type one</td><td>Every font-size resource the theme hands out, scaled the way an operating system's accessibility setting delivers it. Labels that clip, rows that collide, and text that ignores the setting entirely.</td></tr>
<tr><td>Window size</td><td>Narrow 360 × 640 through 4K, or type 1024x768</td><td>The size of your windows. Content pushed off the edge with nothing to scroll it back, and the layout that only works at the size you built it at.</td></tr>
<tr><td>Text direction</td><td>Right to left, Left to right</td><td>Flow direction — the half of mirroring you do not get for free.</td></tr>
<tr><td>Language</td><td>Yours first, then two dozen more, or type any culture</td><td>The culture your strings are looked up in, and the right-to-left flip that comes with Arabic and Hebrew. Every box that was measured with the English string in it. Needs two lines from you — see below.</td></tr>
</table>
<h3>Only what got worse</h3>
<p>This is the part that makes the pane worth opening. An ellipsis is not a bug — if you set <b>TextTrimming</b> you asked for it. Small text is not a bug. So nothing is reported for being <em>true</em>; a finding is a <em>difference</em> from your application as it stands right now:</p>
<ul>
<li><b>Text cut off</b> — reads in full at the baseline, truncated here. Read off the text layout's own report of a line it had to collapse, not guessed from a width comparison.</li>
<li><b>Pushed outside the window</b> — on screen at the baseline, past the edge here, with nothing scrollable in between. Anything inside a scroll viewer is skipped, because content outside a viewport is what one is for.</li>
<li><b>Text too faint to read</b> — the contrast passes at the baseline and fails here, measured the way <a href="#a11y">the accessibility audit</a> measures it. The ratio is in the explanation rather than in the heading: a number is not a symptom, and a heading with a measurement in it makes every element a category of one.</li>
<li><b>Text that did not get bigger</b> — the reader turned text up and this did not move. Its size is written on the control itself or in a style rather than taken from the theme, so it stays that size whatever the reader sets. Reported once, carrying the count, the sizes, what the rest of the text went to, and how many more rows it speaks for: an application that pins font sizes pins most of them, and thirty-eight copies of one sentence is a wall rather than a report.</li>
</ul>
<div class="shot"><img src="assets/img/docs/conditions-report.png" alt="After a run: one line per property with its values marked, and the findings of the open one standing under its own row"><span class="cap">After the run the list is gone and the run stands in its place — and so do the run's own controls, because a report is a thing to read and the only way off the page is <b>← Back</b>. This is <b>By variant</b>, the first of three readings: one line per property, its values marked — <b>✓</b> clean, <b>!</b> worse but nothing lost, <b>✕</b> content lost, <b>–</b> never ran at all — with the key to those four printed under the rows rather than left to a hover. Press a mark and that value’s findings open <b>under its own row</b>, tied to it by a rule in the colour the chip is lit in; press it again and they fold away. Nothing heads them, because the property is on the row above and the value is in the chip: a heading would be the two words you just pressed, said again. The banner carries the count and the line under it says what the run read; the first line of the findings says what that property varies — the sentence that matters most for the axes your own application registers, where the name alone tells a reader nothing. Findings are gathered by kind rather than repeated per element: the heading names the symptom in ordinary words, the sentence under it says why that is a problem, and each row carries the control and a picture of it <b>as it was under the variant</b> — taken during the run, because a moment later the application is back to normal. Where the rows have numbers of their own — three labels failing contrast at three different ratios — that sentence stays on the <b>?</b> and on each row instead, because one element’s measurement is not a claim about the others.</span></div>
<p>Findings land in the <a href="#problems">Problems pane</a> under <b>Variants</b>, with the variant in the sentence, and click through to the element like every other row there.</p>
<h3>Three ways to read it</h3>
<p>One run, three readings, and none of them is a summary of the others. <b>By variant</b> is the shape of the run — the picture above — and answers which circumstance your application is worst in. <b>Table</b> is the shape of the work, and answers how much of it there is. <b>One at a time</b> is the shape of a single problem, and answers the one question the other two cannot: what it actually looked like. Whichever you leave it on is the one it opens on next time.</p>
<div class="shot"><img src="assets/img/docs/conditions-table.png" alt="The table reading: three columns — the variant, the problem, and the elements it happened to"><span class="cap"><b>Variant</b>, <b>problem</b>, <b>items</b>. The variant is printed where it changes and the kind of problem where it changes, so what you scan down the middle of the page is a list of distinct problems rather than the same sentence three times — one problem that three elements share is one row wearing <b>×3</b>, with the three of them in the column beside it. Two findings that merely share a heading — text too faint, at three different ratios — stay separate, because each keeps the measurement that is the whole of what it has to say. Press a heading and that problem opens on its own.</span></div>
<div class="shot"><img src="assets/img/docs/conditions-detail.png" alt="One problem at a time: a counter, two arrows, the sentence, and the screenshot filling the pane"><span class="cap">One problem, with <b>‹ 2 / 6 ›</b> over it: which of how many, the value it came from, the sentence, the element, and the picture. The picture fills the pane rather than sitting at life size — up to four times, in square pixels rather than smoothed, because half of these are four pixels of a clipped descender and a 90-pixel screenshot in the middle of an empty pane is a report with the evidence left out. <b>−</b> and <b>+</b> go closer, <b>Life size</b> goes back to what the user saw. The arrows stop at both ends rather than starting again, so you can tell when you have seen them all. The one kind of finding that is never photographed — text that kept its size while everything around it grew, which photographs as ordinary text — says so where the picture would be, rather than leaving a hole that reads as a photograph that failed.</span></div>
<h3>Out of the tab, as a document</h3>
<p>Most of the people who have to act on these findings cannot press the button: the reviewer on the pull request, the designer asked whether the Arabic layout is meant to look like that, the accessibility audit next quarter. <b>Save as PDF…</b> writes the whole run out for them — what was checked, what refused and why, every problem as a table, then each one again with its screenshot. The pictures are the point: they exist only while the variant is applied, so carrying them out is not a convenience but the only moment they can be carried.</p>
<p class="tip"><b>Tip.</b> The PDF costs the package nothing — it is written by hand out of what the framework already ships, so AvaDevTools still references nothing but Avalonia.</p>
<h3>Your app's languages</h3>
<p>Language is the axis that finds a bug on nearly every screen it is pointed at, and the one no tool can apply on its own: setting a culture is easy and changes nothing, because only your application knows how its strings are looked up. So you supply both halves — the cultures you ship, and the one call that makes your screens re-read — and the axis does the rest, including the right-to-left flip that comes with Arabic and Hebrew whether the app remembered it or not.</p>
<pre><code>var options = <span class="k">new</span> DevToolsOptions();
options.Languages.Add(<span class="s">"en-GB"</span>);
options.Languages.Add(<span class="s">"de-DE"</span>);
options.Languages.Add(<span class="s">"ar-SA"</span>);
options.ApplyLanguage = culture =&gt; Strings.Reload(culture);
<span class="k">this</span>.AttachAvaDevTools(options);</code></pre>
<p>Your languages come first in the picker, because they are the ones whose strings change; two dozen more follow — the ones that cost a layout something, from German compounds to right-to-left to Thai — and any culture at all can be typed. Declaring no languages leaves the axis off the tab. Declaring them without <b>ApplyLanguage</b> puts it there and makes it refuse, with a reason — the honest answer, and better than a clean pass in a language the screen never rendered.</p>
<h3>Axes of your own</h3>
<p>The axes that ship are the properties true of every Avalonia application. The ones your application actually breaks under are usually its own: the tenant whose brand colour lands on top of the background, the density a table stops being readable at, the hardware profile half your users are on. An axis is a property with values — name it, say in one sentence what varying it changes, list the values worth trying, and register it on <b>DevToolsOptions.ExtraAxes</b> before attaching. It appears in the tab with a picker of its own and answers to its axis name over MCP.</p>
<pre><code>sealed class TenantAxis : VariantAxis
{
    public override string Id =&gt; "tenant";
    public override string Name =&gt; "Tenant";
    public override string Varies =&gt; "whose branding this is painted in";

    public override IReadOnlyList&lt;VariantChoice&gt; Suggested { get; } = new[]
    {
        new VariantChoice("meridian", "Meridian", () =&gt; new Painted(Colors.Teal)),
        new VariantChoice("orbit", "Orbit", () =&gt; new Painted(Colors.Crimson)),
    };
}</code></pre>
<p>Each value builds a <b>Variant</b> — the thing that applies, confirms and puts back. Override <b>TypedHint</b> and <b>TryParse</b> and the axis takes values typed by hand too, which is how window size takes 1024x768 and text scale takes 175.</p>
<p>Two things the matrix asks of an implementation. Record the undo at the moment you make the change, never afterwards — the ledger is released in a <code>finally</code>, and a change with no undo written down is a change the developer keeps. And return <code>false</code> with a reason when the change cannot honestly be made, rather than reporting a pass you never measured. There is also <b>TryConfirm</b>, asked once the layout has caught up, for the case where setting a property succeeds and changes nothing — the difference between "nothing broke" and "nothing happened".</p>
<h3>Nothing is left behind</h3>
<p>Every change is recorded as it is made and released in a <code>finally</code> — the same restore-ledger discipline <a href="#hold">❄ Hold</a> has used since 12.1.0, and one restore failing does not strand the ones queued behind it. The self-tests assert the application is identical afterwards, down to the resource dictionary the text scale shadows.</p>
<p>A variant that cannot be applied honestly refuses and says why — an embedded top level has no window to resize, a window held at its minimum will not go narrower — because a column of zero findings reads exactly like a pass.</p>
<p class="tip">One axis at a time, not every combination: five axes with two values each is more passes to sit through than anybody does twice, and the bug that needs dark <em>and</em> right-to-left <em>and</em> 200% simultaneously is rarer than the patience to find it.</p>` },
      { id: 'palette', t: 'Ctrl+K: find anything', html: `<p>You rarely know the type or the name of the thing you are chasing — you know the words it shows on screen. Press <span class="kbd">Ctrl</span>+<span class="kbd">K</span> (or <span class="kbd">⌘</span>+<span class="kbd">K</span>) in DevTools: one search over everything, categorized as you type. Every row carries a colored type icon in the vocabulary the rest of DevTools already speaks — the tree's element glyphs, <code>◈</code> for resources, <code>◆</code> for properties, the menu icons for actions — so what a hit is reads before its text does.</p>
<h3>An empty query is the actions menu</h3>
<div class="shot"><img src="assets/img/docs/palette-actions.png" alt="Ctrl+K with an empty query: every DevTools action listed with its icon and a hint"><span class="cap">Every DevTools command in one list — the palette doubles as the discoverability menu.</span></div>
<h3>A word finds the thing showing it</h3>
<div class="shot"><img src="assets/img/docs/palette-find.png" alt="The query deploy finds the Deploy button itself, its label text and the other elements showing that word"><span class="cap">Type the words you see: "deploy" surfaces the Button itself, ahead of the label text deep in its template.</span></div>
<ul><li><b>Actions</b> — every DevTools command, each with its hotkey shown next to it. An empty query lists them all.</li>
<li><b>Elements</b> — the inspected tree searched by type, name, style class and <em>the text an element shows</em>. Text runs included, and a button is found by its label — the control itself, ahead of the text deep in its template. Enter selects the element in the tree.</li>
<li><b>Resources</b> — resource keys and values, wherever the dictionary lives: app, window, styles or an element deep in the tree. A value like <code>#5b8cff</code> finds its key even when a redefinition currently wins with another value. Enter opens the <a href="#resources">resource explainer</a>.</li>
<li><b>Properties of selection</b> — property names of the selected element, including rows collapsed behind "Show more". Enter jumps to the Properties tab with the filter set.</li></ul>
<p>Arrows move the selection, <span class="kbd">Enter</span> executes, <span class="kbd">Esc</span> closes.</p>` },
      { id: 'resources', t: 'Which resource won?', html: `<p>The same key defined in App.axaml, a window and a style means three candidates and one silent winner: you edit a resource and nothing changes, because another definition wins where you are looking. The resource explainer shows the whole chain for a key — shadowing made visible is the feature.</p>
<h3>Step 1. Find the key</h3>
<ol class="steps"><li>Press <span class="kbd">Ctrl</span>+<span class="kbd">K</span> and type the key — or the value: <code>#5b8cff</code> finds its key even when a redefinition currently wins with something else.</li>
<li>Pick the Resources entry — its subtitle already names the winning scope and counts the definitions.</li></ol>
<h3>Step 2. Read the chain</h3>
<div class="shot"><img src="assets/img/docs/resource-explainer.png" alt="The resolution explainer for AccentBrush: the window definition wins, the app one is struck through, the defining XAML shown below"><span class="cap">The window's definition wins where its scope applies; the shadowed App one is struck through — and the defining XAML is one click below, with Open in editor.</span></div>
<p>Every definition across app, windows, styles, theme variants and element dictionaries appears in resolution order — the winner marked <b>wins</b>, the shadowed ones struck through. A deeper scope wins for the elements inside it: the first definition shown wins where its scope applies; outer ones apply only where an inner scope does not reach. Each definition shows its scope, theme variant and formatted value; a definition living on a tree element carries a <b>show in tree</b> link. Click any definition and its own .axaml opens below — highlighted, with <b>Open in editor</b>.</p>
<h3>Step 3. Edit it live</h3>
<p>Edit the value box and it applies immediately: DynamicResource consumers update through Avalonia's own propagation; StaticResource references were resolved at load and keep the old value until restart — the card says so honestly. Duplicated keys are also flagged in <a href="#problems">Problems</a> after a Scan.</p>` },
      { id: 'inlines', t: 'Text runs in the tree', html: `<p>The colored word inside a TextBlock is a <code>Run</code> — and a Run is not a Visual, so classic inspectors cannot select it: you could reach the TextBlock but never the piece of text whose color you were chasing. Here, inlines are tree citizens.</p>
<div class="shot"><img src="assets/img/docs/inlines-tree.png" alt="Runs nested under their TextBlock in the element tree, one selected"><span class="cap">Runs are children of their TextBlock — authored in XAML or rebuilt from code — and select like any element.</span></div>
<ul><li>Runs and Spans appear as children of their TextBlock in both tree modes, nested exactly as authored.</li>
<li>Authored in XAML or built at runtime — <code>Inlines.Add(new Run(…))</code> lands in the same logical tree, so code-built and data-driven lines are listed too. The tree is a snapshot: press ↻ Refresh after rebuilding a line.</li>
<li>Select a run: full Properties with the usual editors and source badges — including the attached <code>TextElement.*</code> family (Foreground, FontWeight, …), where the local-versus-inherited flip is visible the moment the app sets or clears a value.</li>
<li><span class="kbd">Ctrl</span>+<span class="kbd">K</span> finds runs by their text — type the words you see.</li>
<li>Highlighting and screenshots anchor to the nearest visual ancestor, and the <a href="#problems">Problems scan</a> walks inline bindings too — a broken binding authored on a Run is found and revealed like any other.</li></ul>
<div class="shot"><img src="assets/img/docs/inlines-foreground.png" alt="The selected Run's TextElement.Foreground with a local-value badge"><span class="cap">The app set a local Foreground on this run — the ✏️ badge says local, not inherited from the TextBlock.</span></div>` },
      { id: 'applogs', t: 'App log feed', html: `<p>The Logs pane captures Avalonia's logger on its own. One public API feeds it the application's own events too:</p>
<pre><code>AvaDevTools.LogCapture.Publish(Avalonia.Logging.LogEventLevel.Error,
    <span class="s">"Deploy"</span>, <span class="s">"search-index build failed — container OOM (exit 137)"</span>);</code></pre>
<p>No logging framework required. Entries land in the Logs pane under the usual level / area / text filters, and errors also become <a href="#problems">Problems</a>. Optional arguments: a <code>source</code> object (gives the entry an inspect link) and an <code>exception</code> (appended readably). The buffer is global — events published before the DevTools window opens are waiting there when you press F12. Events below the capture level (Warning by default; <code>AVA_DEVTOOLS_LOG_LEVEL</code> lowers it) are dropped like any other log event.</p>
<div class="shot"><img src="assets/img/docs/applogs-feed.png" alt="The Logs pane with the app's own events: an error and two warnings with their areas"><span class="cap">Published events under the usual level / area / text filters — the error also became a Problem.</span></div>
<h3>Serilog</h3>
<p>A sink of about twenty lines forwards a Serilog pipeline — two enums are named LogEventLevel, hence the full names:</p>
<pre><code><span class="k">using</span> Serilog.Core;
<span class="k">using</span> Serilog.Events;

<span class="k">sealed class</span> AvaDevToolsSink : ILogEventSink
{
    <span class="k">public void</span> Emit(LogEvent e) =&gt;
        AvaDevTools.LogCapture.Publish(
            e.Level <span class="k">switch</span>
            {
                LogEventLevel.Verbose     =&gt; Avalonia.Logging.LogEventLevel.Verbose,
                LogEventLevel.Debug       =&gt; Avalonia.Logging.LogEventLevel.Debug,
                LogEventLevel.Information =&gt; Avalonia.Logging.LogEventLevel.Information,
                LogEventLevel.Warning     =&gt; Avalonia.Logging.LogEventLevel.Warning,
                _                         =&gt; Avalonia.Logging.LogEventLevel.Error,
            },
            area: e.Properties.TryGetValue(<span class="s">"SourceContext"</span>, <span class="k">out var</span> ctx)
                ? ctx.ToString().Trim(<span class="s">'"'</span>) : <span class="s">"App"</span>,
            message: e.RenderMessage(),
            exception: e.Exception);
}

<span class="c">// Log.Logger = new LoggerConfiguration()
//     .WriteTo.Sink(new AvaDevToolsSink()).CreateLogger();</span></code></pre>
<h3>Microsoft.Extensions.Logging</h3>
<p>A provider of about twenty lines does the same for <code>ILogger&lt;T&gt;</code>:</p>
<pre><code><span class="k">using</span> Microsoft.Extensions.Logging;

<span class="k">sealed class</span> AvaDevToolsLoggerProvider : ILoggerProvider
{
    <span class="k">public</span> ILogger CreateLogger(<span class="k">string</span> category) =&gt; <span class="k">new</span> DevToolsLogger(category);
    <span class="k">public void</span> Dispose() { }

    <span class="k">sealed class</span> DevToolsLogger(<span class="k">string</span> category) : ILogger
    {
        <span class="k">public</span> IDisposable? BeginScope&lt;TState&gt;(TState state) <span class="k">where</span> TState : <span class="k">notnull</span> =&gt; <span class="k">null</span>;
        <span class="k">public bool</span> IsEnabled(LogLevel level) =&gt; level &gt;= LogLevel.Warning;

        <span class="k">public void</span> Log&lt;TState&gt;(LogLevel level, EventId id, TState state,
            Exception? exception, Func&lt;TState, Exception?, <span class="k">string</span>&gt; formatter) =&gt;
            AvaDevTools.LogCapture.Publish(
                level &gt;= LogLevel.Error ? Avalonia.Logging.LogEventLevel.Error
                : level == LogLevel.Warning ? Avalonia.Logging.LogEventLevel.Warning
                : Avalonia.Logging.LogEventLevel.Information,
                category, formatter(state, exception), exception: exception);
    }
}

<span class="c">// builder.Logging.AddProvider(new AvaDevToolsLoggerProvider());</span></code></pre>
<p class="tip"><b>Tip.</b> Reference AvaDevTools Debug-only? Guard the adapter with <code>#if DEBUG</code> — the calls compile away in Release.</p>` },
      { id: 'hold', t: '❄ Hold the moment', html: `<p>Transient UI is the hardest thing to inspect: a flyout closes the instant DevTools takes focus, hover styling vanishes when the pointer leaves. <b>Hold the moment</b> freezes all of it, so you can explore an open menu or a hover state as calmly as any other UI.</p>
<h3>Step 1. Freeze the moment</h3>
<ol class="steps"><li>Put your app in the state you care about — open the menu, hover the control, let the tooltip show.</li>
<li>Press <span class="kbd">Shift</span>+<span class="kbd">F12</span> <em>in the app</em>.</li>
<li>A banner confirms the hold. DevTools opens for you if it wasn't open yet.</li></ol>
<div class="shot"><img src="assets/img/docs/hold-held.png" alt="The app with the ❄ Moment held banner and a menu frozen open"><span class="cap">The menu stays open while you work in DevTools — the banner reminds you a hold is active.</span></div>
<p>Behind the scenes, light dismiss is suppressed on every open popup — if app logic closes one anyway, the hold re-opens it — and the pseudo-classes of the chain under the pointer (<code>:pointerover</code>, <code>:pressed</code>, <code>:focus</code>, …) are re-asserted if the framework clears them.</p>
<h3>Step 2. Inspect the frozen scene</h3>
<p>The tree folds to the held scene: popup hosts, tooltip hosts and their owners, each marked with an icy ❄ badge and a dotted underline. Held popups are ordinary tree content — walk in, pick inside them, highlight and inspect.</p>
<div class="shot"><img src="assets/img/docs/hold-tree.png" alt="The element tree with ❄ badges on the held popup and its host"><span class="cap">The held popup and its host carry ❄ badges — press ↻ and walk in like anywhere else.</span></div>
<p class="tip"><b>Tip.</b> A hover-only hold selects the styled element under the pointer for you and opens the Styles tab on it.</p>
<h3>Step 3. Release</h3>
<p>Everything releases atomically — <span class="kbd">Esc</span> in the app, the ❄ toolbar toggle, or closing DevTools. Every forced value is restored from a ledger; a self-test asserts full restoration.</p>
<h3>Can't reach the gesture? The ❄ button counts down</h3>
<p>Clicking into DevTools already closed your app's popups — so the ❄ toolbar button can't freeze on the spot. Instead it opens a chooser: <b>5 s / 10 s / 30 s / custom</b>.</p>
<div class="shot"><img src="assets/img/docs/hold-chooser.png" alt="The ❄ button chooser with Unfreeze, presets and a custom countdown"><span class="cap">Pick a delay — custom times are remembered as one-click presets.</span></div>
<p>Focus returns to the app and a banner counts down while you set the scene — re-open the menu, hover the control — and the hold engages by itself. The gesture in the app stays the instant path.</p>
<div class="shot"><img src="assets/img/docs/hold-countdown.png" alt="The countdown banner over the live app: Freezing in 2 — set the scene"><span class="cap">"❄ Freezing in 2…" — set the scene; the hold engages when the countdown ends.</span></div>
<h3>Pin states</h3>
<p>The Styles tab's <b>📌 Pin states</b> panel forces pseudo-classes without flipping app logic: it scans the element's applied styles and offers exactly the states they react to — <code>:disabled</code>, <code>:focus</code>, plus whatever custom states the theme defines.</p>
<div class="shot"><img src="assets/img/docs/hold-pinstates.png" alt="The Pin states panel offering :pointerover, :pressed, :focus and other states"><span class="cap">Only the states the element actually reacts to are offered — ● marks the active ones.</span></div>
<p>Pinned elements get a 📌 on their tree line; pins share the ❄ restore ledger, so releasing restores everything.</p>` },
      { id: 'tree', t: 'Smart tree inspector', html: `<p>The tree panel is a read-only, code-editor-style view of your UI: elements render as syntax-colored pseudo-XAML lines (<code>&lt;Button x:Name="Save" Classes="primary"&gt;</code>) with fold chevrons, indent guides and a live <b>Size</b> column that flashes when an element changes. Two modes match Avalonia exactly: <b>Visual tree</b> (<code>GetVisualChildren</code>, default) and <b>Logical tree</b> (<code>GetLogicalChildren</code>). The whole tree follows the application live — see <a href="#livetree">Live tree</a>.</p>
<h3>Step 1. Pick an element</h3>
<ol class="steps"><li>Click <b>⌖</b> and pick in the app — or just hold <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span> over it.</li>
<li>The tree rebuilds into a compact view: the window, your user controls on the path, the control owning the picked template part, and the element itself.</li></ol>
<div class="shot"><img src="assets/img/docs/tree-compact.png" alt="A compact tree: MainWindow, a ⋯ 9 levels chip, the picked element"><span class="cap">Every run of wrappers folds into a <code>⋯ N levels</code> chip — a deep tree becomes a handful of lines.</span></div>
<h3>Step 2. Unfold exactly what you need</h3>
<p>A single click on a chip opens a picker listing the hidden elements in the same syntax-colored style — choose one and only it is revealed: <code>⋯ 7 levels</code> becomes <code>⋯ N</code> + element + <code>⋯ M</code>. A double click expands the whole chip.</p>
<div class="shot"><img src="assets/img/docs/tree-chip.png" alt="The chip picker listing the hidden wrapper elements"><span class="cap">Click a chip and pick one element from the hidden run — the rest stays folded.</span></div>
<p><b>Alt+↑/↓</b> steps to the visual parent or child, peeling exactly one hidden level (the selected line shows ▲▼ step buttons — an 👁 eye marks steps that reveal something hidden). <b>Delete</b> hides the selected element back into a chip; adjacent chips merge.</p>
<h3>Step 3. Shape the tree from the menu</h3>
<p>The context menu reads like a Word menu: a monochrome icon for every action, labels aligned by the icon gutter, shortcuts in a gesture column, and the bulky groups tucked into <b>Ancestors</b>, <b>Descendants</b>, <b>Element</b> and <b>Copy</b> submenus — ancestors first, matching the tree's up-then-down reading order.</p>
<div class="shot"><img src="assets/img/docs/tree-menu.png" alt="The tree context menu: Ancestors, Descendants, fold, hide, focus, scope and copy actions"><span class="cap">Everything for shaping the tree lives in one menu — show one or all levels, fold into ⋯, fold keeping your views, hide, focus, scope, copy.</span></div>
<h3>Focus &amp; Scope</h3>
<p><b>Focus</b> (F) folds everything off the path to the selected element; Esc restores the previous state. <b>Scope</b> (S) re-roots the tree at any element, with clickable breadcrumbs, a scope-up button and Esc to leave. Picking an element outside the scope leaves it automatically.</p>
<h3>Keyboard</h3>
<table><tr><th>Keys</th><th>Action</th></tr><tr><td><code>↑ ↓</code></td><td>move selection</td></tr><tr><td><code>← →</code></td><td>fold / unfold, go to parent / first child</td></tr><tr><td><code>Space</code></td><td>toggle fold</td></tr><tr><td><code>Enter</code></td><td>expand a chip · open Properties</td></tr><tr><td><code>Alt+↑ / Alt+↓</code></td><td>step to parent / child, revealing one hidden level</td></tr><tr><td><code>Delete</code></td><td>hide the element into a ⋯ chip</td></tr><tr><td><code>Ctrl+↑ / Ctrl+↓</code></td><td>structural parent / child (chooser when several)</td></tr><tr><td><code>Ctrl+← / Ctrl+→</code></td><td>previous / next sibling</td></tr><tr><td><code>Shift+→</code></td><td>show all levels</td></tr><tr><td><code>Shift+←</code></td><td>fold descendants into ⋯</td></tr><tr><td><code>Shift+↓</code></td><td>fold descendants, keep views</td></tr><tr><td><code>Shift+↑</code></td><td>collapse ancestors, keep views</td></tr><tr><td><code>Ctrl+Shift+↑</code></td><td>collapse ancestors — all</td></tr><tr><td><code>Ctrl+Shift+↓</code></td><td>collapse descendants, keep one level</td></tr><tr><td><code>F / S / Esc</code></td><td>focus / scope / exit</td></tr><tr><td><code>Ctrl+F, F3</code></td><td>search, next match</td></tr><tr><td><code>Ctrl+C / Ctrl+Shift+C / Ctrl+E</code></td><td>copy path / copy as XAML / open in editor</td></tr></table>` },
      { id: 'tracking', t: 'Value tracking & pinned properties', html: `<p>"Where did my DataContext break?" is normally an hour of clicking through elements. Value tracking answers it on one screen: color the whole tree by any property's value and see exactly where it changes.</p>
<h3>Step 1. Start tracking</h3>
<p>Hover any row in the Properties tab and two buttons appear: <b>⊙ track</b> and <b>📌 pin</b>. Click <b>⊙</b>.</p>
<div class="shot"><img src="assets/img/docs/track-buttons.png" alt="A property row on hover, showing the ⊙ track button next to the value"><span class="cap">The ⊙ track button appears when you hover a row — here on DataContext.</span></div>
<h3>Step 2. Read the colored tree</h3>
<p>Every element gets a gutter bar and an underline — <em>same value = same color</em>. Strings and value types compare by equality; reference values (view models!) by instance, labeled like <code>OrbitViewModel #1</code>. <code>null</code> and "no such property" get their own buckets. Folded <code>⋯</code> chips stack up to three colors of the values hidden inside them, so nothing can hide.</p>
<div class="shot"><img src="assets/img/docs/track-legend.png" alt="The tree colored by DataContext with the live legend counting each bucket"><span class="cap">The legend under the tree counts every bucket live.</span></div>
<p>Values changed in the running app — even off-screen or inside folded chips — re-classify within 250&nbsp;ms. (Plain CLR properties have no change notifications; they re-classify on ↻ Refresh.)</p>
<h3>Step 3. Fold to changes</h3>
<p><b>Fold to changes</b> (button in the legend) folds the tree to exactly the elements where the tracked value differs from its parent — the break points, on one screen. ✕ stops tracking.</p>
<div class="shot"><img src="assets/img/docs/track-fold.png" alt="The tree folded to the elements where the tracked DataContext changes"><span class="cap">Only the elements where the value changes stay visible — the lost-DataContext card stands out immediately.</span></div>
<h3>Pin the properties you watch</h3>
<p><b>📌 pin</b> keeps a property in a <b>Pinned</b> group at the top of the list; the rest collapses behind "Show more". Pins are per name (pin <code>Text</code> once — pinned for every element type), shared by all DevTools windows and persisted per user.</p>
<div class="shot"><img src="assets/img/docs/track-pinned.png" alt="The Pinned group at the top of the Properties list with Show 234 more properties below"><span class="cap">Your watched properties stay on top; the other 234 wait behind "Show more".</span></div>` },
      { id: 'layout', t: 'Layout: why this size?', html: `<p>An element is 349 pixels wide and nothing on screen says who decided that. The <b>Layout</b> tab shows the classic interactive box model — and then explains the size, step by step.</p>
<h3>Read the box model</h3>
<p>Margin / border / padding bands are editable per side and update live as the control re-layouts. Below them: size, min/max, desired size, bounds — and a 3×3 <b>alignment pad</b> that sets horizontal and vertical alignment with one click, with <b>Stretch H</b> / <b>Stretch V</b> toggling stretching per axis.</p>
<div class="shot"><img src="assets/img/docs/layout-box.png" alt="The interactive box model with editable margin, border and padding, the alignment pad and the size summary"><span class="cap">Edit any band or click the alignment pad — the running app follows immediately.</span></div>
<h3>The four steps of "Why this size?"</h3>
<p>Avalonia sizes an element in a fixed sequence, and the card narrates it: <b>1. The parent offered</b> — the constraint passed down (a vertical StackPanel offers unbounded height, a Grid cell its slot); <b>2. The element desired</b> — what it measured for its content; <b>3. Constraints applied</b> — Width/Height and Min/Max clamping the measurement; <b>4. Alignment placed it</b> — how Stretch, Center or an edge used the remaining space.</p>
<div class="shot"><img src="assets/img/docs/layout-card.png" alt="The Why this size? card narrating the four layout steps with a verdict per axis"><span class="cap">Each axis gets a verdict naming the decider — here, Stretch fills the parent's slot for width, content decides height.</span></div>
<p>The deciding property renders as a chip — click it to see <em>where that value is set</em>, the same provenance card the Properties tab shows. When the parent decided, its name links straight into the tree.</p>
<p class="tip"><b>Tip.</b> The classic traps get a callout: Stretch inside an Auto row, a Canvas ignoring alignment, the StackPanel stacking axis.</p>
<h3>Alignment pad</h3>
<p>The 3×3 pad in the box model view sets alignment with one click; <b>Stretch H</b> / <b>Stretch V</b> toggle stretching per axis. Changes apply to the running app immediately — combined with the explainer card, you see the size react and the verdict update in place.</p>` },
      { id: 'inspector', t: 'Inspect any value', html: `<p>A view model in the Properties panel is normally just a type name. The instance inspector opens it up — and the same card serves the whole tool: every <b>reference value</b> in Properties shows a 🔍 in its value column, and every instance mentioned on the Timeline (event args, old/new values, binding step sources, view models) opens the same way.</p>
<h3>Step 1. Drill into a value</h3>
<p>Click the 🔍 and the card lists <b>properties and fields</b> read live via reflection (throwing getters show as ⚠), under the type's name and full name. Nested objects and collections drill deeper — cards stack as flyouts, so the way back stays open.</p>
<div class="shot"><img src="assets/img/story/e03.png" alt="The DataContext row drilled into a live DeploymentViewModel card"><span class="cap">The DataContext opens as a live card — nested objects and collections keep drilling.</span></div>
<p>From any card, <b>👁 observe</b> puts a view model on the Timeline's watchlist, and <b>C# source</b> jumps to the type's declaration in your editor.</p>
<h3>Step 2. Search and pin what matters</h3>
<ul><li><b>Search</b> — a filter box appears on cards with more than ten members and matches member names <em>and</em> value text.</li>
<li><b>Show more</b> — long member lists collapse behind a "show N more" link instead of a wall of rows.</li>
<li><b>Pins per type</b> — hover a row and pin it: a type with pins opens showing <em>just the pinned members</em>, the rest behind "show all N". Pins are per concrete type and last for the app's session.</li></ul>
<div class="shot"><img src="assets/img/story/e04.png" alt="A reopened card showing only the three pinned members with show-all links"><span class="cap">A type with pins opens showing just those — the rest is one click away.</span></div>
<h3>Safe by design</h3>
<p>Values are read when the card opens and instances are held weakly — inspecting never keeps your objects alive.</p>` },
      { id: 'timeline', t: 'Timeline', html: `<p>The <b>Timeline</b> tab interleaves routed events, property changes, view-model notifies, focus changes and binding errors in one chronological feed — so "the slider moved, then the VM notified, then the binding wrote the value" reads as three adjacent rows, not three separate tools.</p>
<h3>Step 1. Build a watchlist</h3>
<p>Watch an element to capture its property changes and routed events from its subtree. Focus and binding diagnostics can appear without a watchlist.</p>
<ol class="steps"><li>Right-click a tree element → <b>Observe in Timeline</b> (or <b>Observe DataContext</b>).</li>
<li>Choose <b>＋ whole app</b> or <b>＋ whole window</b> to widen the scope.</li>
<li>Or 👁 a view model from any inspector card.</li></ol>
<h3>Step 2. Read the feed</h3>
<div class="shot"><img src="assets/img/docs/tl-feed.png" alt="Read the bars"><span class="cap">Each bar counts matching rows in one interval. Its colored segments match the Origin badges. Hover over a bar for counts by origin.</span></div>
<h4>Choose what to record</h4>
<p>Observe a control, then open Capture events. Common selects frequent actions. All includes high-volume input such as pointer moves. Reopen the picker after a new control registers events.</p>
<p><b>UI</b> identifies built-in Avalonia elements. <b>App</b> marks types in the application assembly and <b>Custom</b> marks separate control libraries. <b>VM</b> identifies property notifications, <b>System</b> covers focus, binding diagnostics and performance, and <b>Agent</b> marks injected input. A button stays UI even when an app handler runs.</p>
<h4>Find an event</h4>
<p>Under <b>All activity</b>, choose <b>Events only</b>, <b>Handled events</b>, <b>Unhandled events</b> or individual types. Each search word must match somewhere in the row. Try <b>UI click</b>, <b>VM throttle</b> or a handler name. Search includes route elements, argument types and recorded call stacks. Press Escape in the search box to clear the text.</p>
<p>Click one bar or drag in either direction. The selected times stay fixed as new rows arrive. <b>Clear range</b> removes the time filter. <b>Reset</b> clears all display filters without changing capture. Hover over an icon for its meaning.</p>
<div class="shot"><img src="assets/img/docs/tl-range.png" alt="Isolate the first burst"><span class="cap">Drag across the first group of bars. Four rows remain, including a binding warning and a click. Clear range keeps your search and activity filters.</span></div>
<ul><li><b>⚡ Events</b> — routed events chosen from the registry (the Common preset enables automatically) whose source lies inside an observed element's subtree.</li>
<li><b>◆ Property changes</b> — styled, attached and direct property changes of the observed elements: old → new, priority, and a <em>⇠ binding</em> mark when a binding produced the value. Noisy properties (Bounds, IsPointerOver, …) stay hidden unless "Noisy" is on.</li>
<li><b>↻ Notifies</b> — <code>INotifyPropertyChanged</code> from observed view models, with the fresh value.</li>
<li><b>◉ Focus</b> — every focus change in the app, captured with no watchlist needed: what had focus, what got it.</li>
<li><b>⚠ Binding errors</b> — straight from Avalonia's logger.</li></ul>
<p>When a VM notify produces a bound update, the property row is stamped with its cause: <em>↞ TelemetryViewModel.Throttle</em>.</p>
<h3>Step 3. Open the details</h3>
<p>Click any row. Events show the route direction, the source and the visual chain the event routed through — every element clickable. Property changes show kind, priority, the metadata default and, for bound properties, the <b>full binding</b>: every path step with its live source and value, converter with parameter, fallback and string format — re-read live each time the pane opens; MultiBindings unfold recursively.</p>
<div class="shot"><img src="assets/img/docs/tl-binding.png" alt="The details pane of a bound property change: old and new values, the cause, and the binding walk-through"><span class="cap">A bound change carries its cause and the whole binding — every step with its live source and value.</span></div>
<p><b>🔍 opens the instance inspector</b> for any instance on the timeline — event args, old/new values, step sources, converters, view models: see <a href="#inspector">Inspect any value</a>. Mentioned objects are held weakly — the timeline never keeps your objects alive.</p>
<h3>Who handled it?</h3>
<p>When the route was captured hop by hop, event details show it as it actually ran: every participating element in visit order, the handlers subscribed at each hop listed by name — <code>MainWindow.OnSave</code> — each with a go-to-source link to the declaring class. A plain <code>Click=</code> method that never sets <code>Handled</code> is named all the same; the hop that did set <code>Handled</code> is flagged with ⚑.</p>
<div class="shot"><img src="assets/img/docs/route-handlers.png" alt="Event details for a click: the route with every element visited and the handler MainWindow.OnDeployClick named with its file and line"><span class="cap">The route as it ran: the Deploy button's hop runs MainWindow.OnDeployClick — the file:line link lands on the method.</span></div>
<h3>The focus story</h3>
<p>Focus changes are always captured — no watchlist needed. ◉ rows show what had focus and what got it, interleaved with the clicks and events that caused the move.</p>
<div class="shot"><img src="assets/img/docs/tl-focus.png" alt="Focus rows on the timeline interleaved with GotFocus and LostFocus events and a Button.Click"><span class="cap">Focus (none) → Slider → Button — with the click that moved it right in between.</span></div>
<p>The status bar always names the focused element (click selects it in the tree), and a <b>follow</b> toggle keeps the tree on it with a ring in the app.</p>
<div class="shot"><img src="assets/img/docs/tl-status.png" alt="The status bar naming the focused element with the follow toggle"><span class="cap">The status bar always answers "who has focus right now?"</span></div>
<p>Pause stops capture, lanes and text filter the feed, entries are capped and batch-rendered, and quiet stretches show as <code>⋯ +N s</code> markers.</p>` },
      { id: 'cause', t: 'Cause capture: who changed this', html: `<p>A value is wrong and the question is never "what is it" — it is <em>who set it</em>. The classic answer is a breakpoint per hit: stop, read the stack, continue, stop again. <b>Cause</b> on the Timeline toolbar records the call stack behind every row the watchlist admits — property changes, view-model notifies and routed events — on the thread that caused them. Reproduce once, then read every culprit in order.</p>
<h3>Step 1. Arm it, then reproduce</h3>
<ol class="steps"><li>Put the element on the watchlist (see <a href="#timeline">Timeline</a>).</li>
<li>Leave <b>Cause</b> on — it is a toolbar toggle, and <span class="kbd">Ctrl</span>+<span class="kbd">K</span> carries it too, because a checkbox on one tab's toolbar is not findable.</li>
<li>Do the thing once. Nothing stops, nothing pauses; the app runs at speed.</li></ol>
<h3>Step 2. Read the culprit off the row</h3>
<p>Each row names the application method that caused it inline — <code>MainWindow.OnDeployClick</code> — so a feed of twenty changes is a list of twenty answers, not twenty more questions.</p>
<h3>Step 3. Open the stack</h3>
<p>The detail card lists the stack with a go-to-source link per frame. Only <em>your</em> frames are named: DevTools' own plumbing is dropped by assembly and by namespace (so a source-vendored copy hides itself without hiding the host), and framework runs between two application frames collapse into a count — <code>⋯ 26 framework frames</code> — so the budget is spent on the code you wrote. A change with no application code on the stack says exactly that, rather than showing you a wall of framework.</p>
<div class="shot"><img src="assets/img/docs/cause-stack.png" alt="A change detail card with the cause stack: MainWindow.OnDeployClick, 26 framework frames, Program.Main"><span class="cap">One click on the app’s own button: the row names the handler, the card holds the whole stack — one link per frame.</span></div>
<p class="tip">File and line are not resolved while capturing — reading PDBs on the mutating thread would cost orders of magnitude more than the stack walk itself. The card resolves them when you open it.</p>
<h3>Break next: the escalation, when you want locals</h3>
<p>Reading the stack answers "who changed this" for every hit at once. Landing in the IDE on the live stack answers it <em>with locals</em>. <b>Break next</b> sits beside Cause and arms for exactly one change, then disarms itself before breaking — continuing does not stop again, and a detached debugger cannot leave a booby trap behind. The armed state is coloured, because this one freezes the application on purpose.</p>
<p class="tip">With no debugger attached the button is disabled and says why. <code>Debugger.Break()</code> without one raises an unhandled breakpoint that kills the process on Unix — the opposite of a debugging aid.</p>` },
      { id: 'perf', t: 'Perf lane', html: `<p>A stall is unreadable as a number floating over the application and obvious next to the notify that fired just before it. The <b>Perf</b> toggle meters the running app and files the slow ones into the same chronological feed as events, changes and notifies. That placement is the feature.</p>
<h3>What it meters</h3>
<ul><li><b>Frame cadence</b> — how long the compositor actually took between frames, off the public request-animation-frame loop.</li>
<li><b>Layout passes</b> — how long a measure/arrange pass took, and what it was for.</li></ul>
<p>Slow entries land in the feed with their duration; the sparkline in the toolbar keeps the recent shape. The classic graph overlays are still there, for when a picture over the window is what you want.</p>
<div class="shot"><img src="assets/img/docs/perf-lane.png" alt="The perf lane: a 38.7 ms layout pass and a 363.6 ms frame filed right after the click that caused them"><span class="cap">The meter running — slow layout passes and a slow frame land in the same feed, right after the click that caused them.</span></div>
<h3>What "slow" means here</h3>
<p>Slow is measured against the budget the display is actually keeping — the <em>median</em> of recent intervals, never a mean, so one 300 ms stall cannot redefine normal. The sparkline is pinned to three fixed budgets for the same reason: a calm application should look calm, not auto-scaled into drama.</p>
<p class="tip">Arming the meter keeps the render loop ticking, so a fully idle application will not idle quite as deeply. That is on the tooltip rather than buried: measuring costs something, and pretending otherwise would make the numbers a lie.</p>` },
      { id: 'session', t: 'Keep the repro: record, check, replay', html: `<p>A bug six steps deep is reproducible for exactly as long as you keep performing the six steps. The <b>Session</b> tab writes them down instead — everything the application receives, yours and an agent's alike — freezes what should be true while it still is, and replays the lot later: in the window, or on a build machine with nobody watching.</p>
<h3>Step 1. Record</h3>
<ol class="steps"><li>Open the <b>Session</b> tab and press <b>⏺ Record</b>.</li>
<li>Use the application. Clicks, drags, scrolls, keys, typed text and focus changes join the list as they happen, each with the second it arrived.</li>
<li>Press <b>■ Stop</b>.</li></ol>
<p>A step names its element the way you named it: <code>x:Name</code> first, then the type plus the text it shows, then the path — all of them kept, so a replay can say which one it matched on. A press also keeps <em>where</em> inside the element it landed: on a button that is a detail, on a slider it is the whole gesture.</p>
<div class="shot"><img src="assets/img/docs/session-record.png" alt="The Session tab filling up while the application is used"><span class="cap">Recording. What the application received, in order, with the moment each one arrived.</span></div>
<h3>Step 2. Freeze what should be true</h3>
<ol class="steps"><li>While recording, select an element in the tree.</li>
<li>Press <b>✓ Check…</b> — the menu is built out of that element right now: it exists, it is gone, or one property holds the value it holds at this moment.</li>
<li>Pick one and it goes into the session as a step.</li></ol>
<p>Two checks are added without being asked for, because their absence is what people forget: nothing new in <a href="#problems">Problems</a>, and no new binding error.</p>
<div class="shot"><img src="assets/img/docs/session-replay.png" alt="A replayed session with every step green"><span class="cap">A replay that passed: three actions, the check written while the value was on screen, and the two that come for free.</span></div>
<h3>Step 3. Replay</h3>
<ol class="steps"><li>Press <b>▶ Replay</b> and choose the pace: flat out, at the speed it was recorded, four times that, or one step per press of <b>Next</b>.</li>
<li>Every step goes in as real input, by the same path an agent's click takes — so a step is refused for the same honest reasons: covered, disabled, gone.</li>
<li>At the first divergence the run stops, names the step and the reason, writes a screenshot of the moment beside the session file, and selects the failed element in the tree.</li></ol>
<div class="shot"><img src="assets/img/docs/session-diverged.png" alt="A replay stopped at the first divergence, with the reason"><span class="cap">The application moved between the recording and now: the button is disabled, so the click is refused instead of being reported as done.</span></div>
<h3>Step 4. Keep it, and run it in CI</h3>
<p>Save writes the session as JSON at the path in the box — a file that belongs in the repository beside the bug it reproduces. Open loads one back.</p>
<p>On a build machine, hand it to the application on start:</p>
<pre><code>AVA_DEVTOOLS_REPLAY=repro/deploy-stays-disabled.json ./MyApp</code></pre>
<p>It replays once the application is up, prints a PASS/FAIL line per step — the same lines the self-tests print — and exits 0 when everything replayed, 1 at a divergence, 2 when the file itself was the problem. No test project in between.</p>
<h3>Over MCP</h3>
<p>An agent builds the same artefact with <code>record_session</code>, <code>check_that</code> and <code>replay_session</code>: record while it works, state its expectations as it goes, and leave behind a file a person can run. <code>replay_session</code> acts on the application, so it waits on <a href="#mcpinput">the input permission</a> like the rest.</p>
<p class="tip">Text typed into a masked box records <em>that</em> text was typed and never what it was — and replay refuses that step rather than sending something wrong.</p>` },
      { id: 'property-editors', t: "Property editors", html: `<h3>Colors and gradients</h3><p>Click anywhere in a color rectangle to open its editor. Solid colors show a contrasting black or white hex label; gradients show the color preview without a long hex list. The checkerboard shows transparency.</p><p>For linear gradients, drag S and E to place the endpoints, drag the rotation handle to rotate the direction, and move color stops along the line. Start and End have separate X/Y percentage fields in the right panel. S is position 0 and E is position 1; color stops can sit between them. Copy XAML below the canvas copies the current brush, including its coordinates, stops and spread. The canvas stays anchored when stops are added. Radial brushes have Center, Origin and Radius X/Y controls; conic brushes have Center and Angle.</p><h3>Binding flow</h3><p>Click anywhere in a bound-value field. Use the in-field ⊙ picker or Ctrl+Space to search properties; typing also offers completion. Rows show the property name, current value and type. Source headers show the class and runtime identity hash, with a magnifier to inspect the instance.</p><p>The diagram follows values through Convert, Target null, String format and Fallback to the component property. Lines animate in the selected direction; failures turn the path red and show the error. TwoWay has a separate ConvertBack path. Edit the existing component value and press Enter or Test to run a return update, including OneWayToSource. A pending return-flow experiment is applied before testing.</p><p>Converter values come from actual evaluations. Capture values applies the experiment and records a conversion when needed; animation never invokes converters. Unapplied changes are marked Preview. Apply binding installs the experiment; Reset original restores the original binding. The component node already shows the result. With a converter selected, scroll below the flow to edit Converter parameter.</p><div class="shot"><img src="assets/img/story/editors-binding.png" alt="A TwoWay binding flow with observed converter values"><span class="cap">Edit the component value to test the return path.</span></div><h3>MultiBinding</h3><p>Bindings sharing the same source instance are grouped under one class, identity hash and inspector link. Different instances stay separate even when their values compare equal. Indexed inputs preserve the original child order. The parent converter has multiple inputs and one Out value; collections remain a single output value and long outputs wrap.</p><p>The parent picker only accepts IMultiValueConverter; a simple child binding uses IValueConverter. Both discover application implementations, resource instances and standard Avalonia converters. Types requiring constructor arguments need an existing instance. Select a converter with ⊙ or Ctrl+Space and filter by name. Identity passes the current value through without a converter. Without a parent converter, String format can use the indexed inputs; with a converter, formatting applies to its single result.</p><div class="shot"><img src="assets/img/story/editors-multibinding.png" alt="MultiBinding with two indexed inputs and a single joined output"><span class="cap">JoinTextConverter combines ReleaseName and Version into one value.</span></div><p>Select a child row to open its compact flow diagram above the source rectangle. Its destination is the parent converter’s input index and value. Edit that child’s path, converter, converter parameter, null handling, format and fallback independently. Close keeps the draft; Apply binding in the parent applies all child edits together. Add or remove children as needed. Nested MultiBinding is supported.</p><div class="shot"><img src="assets/img/story/editors-binding-input.png" alt="A compact child-binding flow ending at a converter input"><span class="cap">Each child has its own conversion and fallback stages.</span></div><h3>Property source links</h3><p>The Source popup locates the property’s own XAML attribute or property element and highlights its declaration. This includes MultiBinding definitions. The shared blue Open in editor button opens that file and line. Source files must be available locally. Recognizable runtime assignments have a Code candidate link; a runtime value does not retain its assignment call site. Instance inspectors use the same button for available C# source.</p><div class="shot"><img src="assets/img/story/editors-binding-source.png" alt="The source popup highlighting the MultiBinding XAML declaration"><span class="cap">Open the property definition at its exact XAML line.</span></div><h3>Thickness and preview</h3><p>Thickness fields surround a content rectangle. Enter commits the current side and selects the next input. Desktop display preview starts hidden and can be enabled with its preview button; phone previews start visible.</p><p>Binding experiments run in the current process. Unsupported expressions and direct-property bindings remain read-only. MultiBinding supports OneWay and OneTime. Closing DevTools restores original bindings.</p>` },
      { id: 'tabs', t: 'Tabs', html: `<h3>Properties</h3>
<ul><li><a href="#property-editors">Property editors</a>: Color previews, gradient geometry and Copy XAML, binding experiments, and four-sided Thickness editing. Grouped MultiBinding inputs, per-child flow diagrams, interface-specific converter pickers, and XAML property-definition links.</li>
<li>Styled, direct, attached (grouped under 📎 owners) and plain CLR properties.</li>
<li>Hover a row for <b>⊙ track</b> and <b>📌 pin</b> — see <a href="#tracking">Value tracking &amp; pinned properties</a>.</li>
<li>Typed editors: checkboxes, enum dropdowns, flat segmented switches, color swatches with a live picker, monospace text (Enter commits, Escape reverts). Gradient brushes open a <b>gradient editor</b> — color stops, geometry, spread mode, live preview.</li>
<li>Reference values show a 🔍 — the value opens in the <a href="#inspector">instance inspector</a>.</li>
<li><strong>Source column</strong>: ∅ default · ✏️ set locally · 🎨 style · ⧉ template · ⇡ inherited. Click a badge to see <em>where and how</em> the value is set — including the style's setter, its file:line and a highlighted XAML snippet; for bindings, the binding markup and a jump to the view-model member.</li>
<li>Click a property name for metadata (declared by, default value, inherits), copy name/value, and the declaration in your code.</li>
<li>Columns are resizable — drag between the header cells.</li></ul>
<div class="shot"><img src="assets/img/docs/props-source.png" alt="The provenance popover of a style-sourced Background: the style, its setter and priority"><span class="cap">Click a source badge and the popover names the style, the setter and where it lives.</span></div>
<h3>Layout</h3><ul><li>Interactive box model, the 3×3 alignment pad and the "Why this size?" explainer — see <a href="#layout">Layout: why this size?</a>.</li></ul>
<h3>Styles</h3><ul><li>All applied value frames — control theme, styles with selectors, template and local values — with setters, priority and active state.</li>
<li>The header shows the element's full selector (<code>Type#name.classes</code>, with the <code>/template/</code> chain) and a copy button; a setter filter narrows the frames to matching setters and expands the survivors.</li>
<li>Edits apply as live local overrides (browser-devtools semantics); local values have a ✕ clear button.</li>
<li><b>📌 Pin states</b> — force <code>:disabled</code>, <code>:focus</code> or any custom pseudo-class the element's styles react to, without flipping app logic. See <a href="#hold">❄ Hold the moment</a>.</li>
<li>file:line links for the element and each style; ⟨⟩/▤/{} chips open code previews.</li></ul>
<h3>3D</h3><ul><li>Exploded 3D view textured from a live snapshot. Drag to orbit, wheel to zoom, click a card to select in the tree.</li>
<li>Granularity: <em>Visual · merged</em> (wrappers collapsed), <em>Visual · all</em>, or <em>Logical</em>. "Reset view" restores the camera.</li><li><b>Own paint</b> textures every card with only the pixels no card in front of it covers, so a parent stops repeating the picture of its children; <b>Depth</b> spreads the stack, <b>Opacity</b> fades the far end of it.</li></ul>
<div class="shot"><img src="assets/img/docs/view-3d.png" alt="The exploded 3D view of the window's visual layers"><span class="cap">158 layers of the live window, orbitable — click any card to select it in the tree.</span></div>
<h3>Timeline</h3><ul><li>Search across sources and handlers, then drag over the color-coded chart to inspect the events behind a spike.</li><li>Events, property changes, VM notifies, focus changes and binding errors in one feed, scoped to a watchlist — with cause links, a binding walk-through and the instance inspector. See <a href="#timeline">Timeline</a>.</li>
<li>The violet <b>⌁ Input</b> lane carries what an agent did to the application — every click, key and drag it injected, above the changes they caused. See <a href="#mcpinput">Input over MCP: click, type, drag</a>.</li></ul>
<h3>Problems</h3><ul><li>Only what is broken — binding failures, error logs — errors before warnings, each with a plain reason, a reveal-in-tree link and the full binding walk. Scan now catches bindings that failed before DevTools opened. See <a href="#problems">Problems pane</a>.</li></ul>
<h3>MCP Server</h3><ul><li>There while the endpoint is listening, gone when it is not: what is listening, on which port and under which name, the one line that registers this application with your agent, and every tool with the number of calls an agent has made to it — failures counted apart. Every tool that writes to the application — the ones that click and type, the ones that freeze, the one that varies the circumstances — is marked <b>⌁</b> in that list, so what an agent could have done to it is readable without knowing the names by heart. The switch, the port and the three permissions are on the ⚙ card's MCP page. See <a href="#mcp">Let an agent look</a>.</li></ul>
<h3>Logs</h3><ul><li>Timestamps, severity and area align across rows. Long messages wrap under their first line. Lower the capture level before reproducing a problem to see less severe messages.</li><li>Live Avalonia logger output with Pause, level, area and text filters. Captures at Warning by default. Entries produced by the DevTools UI itself are dropped and appends are batched — verbose logging can't freeze the tool.</li>
<li><code>LogCapture.Publish</code> feeds the pane the application's own events — see <a href="#applogs">App log feed</a>.</li></ul>
<h3>Session</h3><ul><li>Record what the application receives, freeze what should be true while it still is, and replay it — in the window at four paces, or headless on a build machine. The first divergence stops the run with the reason, a screenshot and the element selected in the tree. See <a href="#session">Keep the repro: record, check, replay</a>.</li></ul>
<h3>Variants</h3><ul><li>Pick a property, pick a value, press Add — theme, text scale, window size, text direction, language — then press <b>Check variants</b> and the application is read again at every value on the list, reporting only what got worse and putting everything back. Every axis says what it varies and names a few of its values; the list is remembered against that application, and an application can register axes of its own.</li><li>Read the result three ways — by variant, as a table of variant, problem and the elements it happened to, or one problem at a time with its screenshot filling the pane — and <b>Save as PDF</b> takes the whole run out of the tab, pictures and all. Findings join the Problems pane under <b>Variants</b>. See <a href="#conditions">It only looks right in your conditions</a>.</li></ul>` },
      { id: 'capture', t: 'Screenshots & bug reports', html: `<p>"Can you send me a screenshot and the XAML path?" is one click here — the element, its bounds and the properties that differ from defaults travel together with the picture.</p>
<h3>Step 1. Choose what to copy</h3>
<p>The <b>📷 toolbar button</b> is a two-click chooser — <em>Copy screenshot</em> or <em>Copy report (screenshot + XAML)</em> — capturing the selected element or the whole window. The same actions live in the tree context menu under <b>Copy ▸</b>: <b>Path</b> (<span class="kbd">Ctrl+C</span>), <b>As XAML</b> (<span class="kbd">Ctrl+Shift+C</span>), <b>Screenshot</b> and <b>As bug report</b>.</p>
<div class="shot"><img src="assets/img/docs/capture-chooser.png" alt="The 📷 chooser: Copy screenshot, or Copy report — screenshot + XAML"><span class="cap">Two clicks: the picture alone, or the picture with a readable report.</span></div>
<h3>Step 2. Paste it anywhere</h3>
<p><b>Copy as bug report</b> puts a DPI-correct PNG of the element <em>plus</em> a readable report — the pseudo-XAML path, bounds, and the properties that differ from their defaults — on the clipboard in three flavors at once: rich targets like an email compose window paste the screenshot <em>with</em> the details under it, image-only targets get the PNG, plain-text targets the markdown. Paste into an issue and it reads like a report, not a riddle.</p>
<p class="tip"><b>Tip.</b> Combined with <a href="#hold">❄ Hold</a>, popup and hover states are capturable too.</p>` },
      { id: 'source', t: 'Go to source in your IDE', html: `<p>The shared blue Open in editor button is used in source popups and instance inspectors. A property source popup recognizes both attributes and property elements, including MultiBinding, and highlights the declaration line. Runtime assignments offer a Code candidate only when a matching assignment can be identified; runtime values do not retain a call site. See <a href="#property-editors">Property editors</a>.</p><p>Everything in DevTools that names code links to it: source badges in Properties, styles and their setters, binding paths, timeline handlers, problem rows. Click a file:line link and the file opens in your own IDE at that line — Rider, VS Code and Visual Studio are found automatically, on Windows, macOS and Linux.</p>
<h3>How the IDE is picked</h3>
<ol class="steps"><li>An <code>AVA_DEVTOOLS_EDITOR</code> command template, if set, always wins.</li>
<li>Then a choice remembered from the chooser.</li>
<li>Then the IDE that launched your app — run from Rider, click a link, and the file lands in that same Rider window without a single question.</li>
<li>Then the IDE that is already running, or the only one installed.</li>
<li>Only when it is genuinely ambiguous does the chooser appear.</li></ol>
<pre><code>AVA_DEVTOOLS_EDITOR=<span class="s">"code --goto {file}:{line}"</span></code></pre>
<h3>Several IDEs? Choose once</h3>
<div class="shot"><img src="assets/img/docs/editor-chooser.png" alt="The chooser at a clicked link: detected IDEs with versions, running ones marked, Remember my choice pre-checked"><span class="cap">Every detected IDE with its version, ◉ running marked — the choice is remembered, and Shift+click brings the chooser back.</span></div>
<p>Each detected IDE is a row — version shown, <b>◉ running</b> marked — plus the system default. <b>Remember my choice</b> is pre-checked, so the next link opens with no questions. <span class="kbd">Shift</span>+click any editor link to reopen the chooser at any time, remembered choice or not.</p>
<h3>Running IDEs are reused, never duplicated</h3>
<p>An IDE that is already open receives the file in its window — a second instance is never started. Rider's and VS Code's own goto commands route the file to the window whose project contains it, so with project A and project B open side by side, a link from the app you are debugging lands in the right one. Visual Studio runs one process per solution — DevTools asks each running instance which solution contains the file and routes there, preferring the instance that is debugging your app. And a link clicked twice while an IDE is still starting opens one instance, not two.</p>
<h3>Where locations come from</h3>
<p>XAML locations come from the compiler's <code>AvaloniaXamlCreateSourceInfo</code>, which Avalonia 12 enables automatically in Debug builds. C# types — view models, event handlers — are located by searching your solution tree; set <code>AVA_DEVTOOLS_SRC_ROOT</code> when auto-detection needs help. Compiled Fluent theme styles have no source on disk — the popover shows reflection details and a "View theme XAML on GitHub" link matched to your Avalonia version.</p>` },
      { id: 'mcp', t: 'Let an agent look (MCP)', html: `<p>The interesting application is the one that is <em>already running</em>, with the state that went wrong still on screen. DevTools can hand that application to a coding agent: a <a href="https://modelcontextprotocol.io">Model Context Protocol</a> endpoint, in-process, on loopback, off unless you ask for it — <b>read-only</b> as it stands, with clicking and typing behind <a href="#mcpinput">a second switch</a> you turn on yourself.</p>
<p>In-process is the whole point. An out-of-process inspector can only ask the application to describe itself over a protocol; this one <em>is</em> the application, so the same call that lists a control can render it, read the priority that set its width and quote the binding error it logged — with no serialization boundary in between. Every tab in this documentation is a view over an engine that never needed a window, and the agent calls those engines directly. It reads the same answers you do.</p>
<h3>Step 1. Turn it on</h3>
<p>Open DevTools, open the ⚙ card and go to its <b>MCP</b> page: one switch starts and stops the endpoint, a box beside it sets the port. While it is on, an <b>MCP Server</b> tab is there, and the line at the top of it says what is listening — <code>● MyApp-avadevtools — listening on http://127.0.0.1:5171/</code>. The choice is saved for this machine and applies on the next run.</p>
<p>To have it up before the window is even opened:</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });</code></pre>
<p>or, without touching the code, run the application with <code>AVA_DEVTOOLS_MCP=1</code>. It prints where it is, once:</p>
<pre><code>MCP server MyApp-avadevtools (read-only) listening on http://127.0.0.1:5171/</code></pre>
<p><code>McpPort</code> or <code>AVA_DEVTOOLS_MCP_PORT</code> moves the port. A saved choice outranks both: a port you closed in the tab stays closed, whatever the launcher says. Nothing here runs, allocates or listens while the feature is off — that is the entire cost when unused.</p>
<h3>Step 2. Point a client at it</h3>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p>The key is yours to choose; the server introduces itself as <code>&lt;assembly name&gt;-avadevtools</code>. Two applications open at once, each on its own port, stay apart in the agent's tool list.</p>
<p>Transport is Streamable HTTP rather than stdio, deliberately: stdio would require the client to have launched the application, and the application worth inspecting is the one you started yourself and just broke. Any MCP client that speaks HTTP works; the server answers <code>initialize</code> in whatever protocol dialect the client opened with, so a client pinned to an older spec is not turned away over a version string.</p>
<p>Nothing needs an agent to try it — the endpoint is plain JSON-RPC over POST:</p>
<pre><code>curl -s http://127.0.0.1:5171/ -H <span class="s">'Content-Type: application/json'</span> \
  -d <span class="s">'{"jsonrpc":"2.0","id":1,"method":"tools/call",
       "params":{"name":"list_windows","arguments":{}}}'</span></code></pre>
<h3>Step 3. Read the answers</h3>
<p>Every reply is text shaped for a reader that pays by the token: the tree is indented lines rather than nested JSON, values are truncated, and every line starts with the element id the next call will use.</p>
<pre><code>#1 MainWindow <span class="s">"Orbit — deployment console"</span> 1080x600  [main]
#5 Button #DeployButton .primary 349x34
#11 Run #StatusRun  <span class="s">"idle"</span></code></pre>
<ul><li><b>Ids are handed out weakly.</b> A debugging tool must never be the reason a control stays alive; an id whose element is gone says so instead of answering about a corpse.</li>
<li><b>Everything runs on the UI thread.</b> The tree is not thread-safe and a racing tool would report states that never existed.</li>
<li><b>A busy application says so.</b> If the UI thread does not answer within a minute — a modal dialog is up, or a debugger has it stopped — the call comes back saying exactly that, instead of leaving the agent on a dead socket.</li></ul>
<h3>What it may and may not do</h3>
<ul><li><b>Loopback only</b>, and not as a configuration knob: the day this binds to 0.0.0.0 is the day a debugging aid becomes a way to read someone's screen from the next desk. The <code>Origin</code> header is checked too, so a page in a browser cannot reach it through DNS rebinding.</li>
<li><b>Eighteen of the twenty-nine tools are pure reads.</b> They inject no input, write no application property and run no handler. Nothing about them needs a confirmation flow, because there is nothing to confirm.</li>
<li><b>Two tools freeze transient state, and need a second opt-in.</b> <code>hold</code> and <code>pin_class</code> hold popups open and force pseudo-classes — the only way something with no pointer can look at a hover state. They are off unless the <b>Allow freezing</b> checkbox on the ⚙ card's MCP page — <code>McpAllowHold</code>, or <code>AVA_DEVTOOLS_MCP_HOLD=1</code> — says otherwise, they change transient UI state and nothing else, every hold carries a deadline that releases it, the application shows a banner while one lasts, and <span class="kbd">Esc</span> in the application releases it too.</li>
<li><b>One tool reads the application under other variants, and waits on a permission of its own.</b> <code>run_variants</code> writes the application’s own properties while it looks — the theme variant, the font sizes the theme hands out, a window’s size, the flow direction, the thread's culture — so your handlers run, and puts every one of them back in a <code>finally</code>, including when a check throws. No input is injected and nothing is pressed, which is why it waits on neither the freeze switch nor the input one but on <b>Allow other variants</b> — <code>McpAllowVariants</code>, or <code>AVA_DEVTOOLS_MCP_VARIANTS=1</code>. What it finds is filed into the developer’s Problems pane as it runs; see <a href="#conditions">It only looks right in your conditions</a>.</li>
<li><b>Eight tools act on the application, behind a switch of their own.</b> <code>click</code>, <code>hover</code>, <code>drag</code>, <code>scroll</code>, <code>press_key</code>, <code>type_text</code> and <code>focus_element</code> run your handlers, which can do whatever your application can do, and <code>replay_session</code> runs a whole recorded session of them — so they wait on their own permission, not on the freeze one. Off unless you say otherwise; see <a href="#mcpinput">Input over MCP: click, type, drag</a>.</li>
<li><b>It releases what it took.</b> An agent's hold auto-releases only what the agent engaged: press <span class="kbd">Shift</span>+<span class="kbd">F12</span> yourself afterwards and the deadline will not take your hold away.</li></ul>
<p class="tip">Ship it Debug-only, like the rest of DevTools. The endpoint is off by default in every build, but an application that never attaches DevTools in Release cannot serve one by accident.</p>` },
      { id: 'mcpconnect', t: 'Connect it to Claude Code or Codex', html: `<p>The endpoint exists only while your application runs, so the order never changes: start the app, turn the server on, point the agent at it. The name it registers under is <code>&lt;assembly name&gt;-avadevtools</code> — that is what you will see in the client's own list.</p>
<h3>Step 1. Start the application with the server on</h3>
<ol class="steps"><li>Run your app and press <span class="kbd">F12</span>.</li>
<li>Open the ⚙ card's <b>MCP</b> page and tick <b>Serve MCP on loopback</b>.</li>
<li>Copy the block under <em>Point your agent at it</em> — it already carries the right name and port.</li></ol>
<div class="shot"><img src="assets/img/docs/mcp-settings.png" alt="The settings card MCP page: the switch, the port and the three permissions, with the line below saying what is listening"><span class="cap">⚙ → MCP: everything you set, and nothing else — the switch, the port, the freeze, variants and input permissions, and a line saying what came of them.</span></div>
<div class="shot"><img src="assets/img/docs/mcp-tab.png" alt="The MCP Server tab: what is listening, and every tool with the number of calls made to it"><span class="cap">The tab, which is there only while the endpoint is: twenty-nine tools, and what an agent has actually asked of each. A dash is a tool it has never touched; an amber number had failures in it; the ⌁ ones write to the application, and an unmarked name only ever reads.</span></div>
<h3>Step 2a. Claude Code</h3>
<pre><code>claude mcp add --transport http myapp-avadevtools http://127.0.0.1:5171/</code></pre>
<p>The scope decides who gets it. <code>--scope local</code> (the default) is this project, for you; <code>--scope project</code> writes a <code>.mcp.json</code> in the repository root so everyone working on the application gets the same entry; <code>--scope user</code> is every project on your machine. What it writes is the same JSON the tab shows:</p>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p><code>claude mcp list</code> says whether it connected; <code>/mcp</code> inside a session lists the tools it found. Then ask in plain words — <em>which element shows the text "Deploy", and why is it that wide?</em> — and it will reach for <code>find_elements</code> and <code>explain_layout</code> against the window in front of you.</p>
<h3>Step 2b. Codex</h3>
<p>The ⚙ card hands you a line for Codex too — it bridges the endpoint through <code>mcp-remote</code>, which is what a stdio client needs:</p>
<pre><code>codex mcp add myapp-avadevtools -- npx -y mcp-remote http://127.0.0.1:5171/</code></pre>
<p>Or write it into <code>~/.codex/config.toml</code> yourself:</p>
<pre><code>[mcp_servers.myapp-avadevtools]
url = <span class="s">"http://127.0.0.1:5171/"</span></code></pre>
<p>A build of the CLI that only speaks stdio needs a bridge — <code>mcp-remote</code> turns this endpoint into a stdio server, and the same trick works for any stdio-only client:</p>
<pre><code>[mcp_servers.myapp-avadevtools]
command = <span class="s">"npx"</span>
args = [<span class="s">"-y"</span>, <span class="s">"mcp-remote"</span>, <span class="s">"http://127.0.0.1:5171/"</span>]</code></pre>
<h3>Step 3. Check it from the application's side</h3>
<p>The <b>MCP Server</b> tab counts what it has answered — <code>7 call(s) served · last: get_tree 3s ago</code> — and counts it per tool as well, which is how you see what an agent actually uses and what it never touches. If the client reports a connection and the total stays empty, it is talking to a different application — check the port on both ends.</p>
<h3>Two applications at once</h3>
<p>Give the second one its own port (the <b>Port</b> box on the ⚙ card's MCP page, <code>McpPort</code>, or <code>AVA_DEVTOOLS_MCP_PORT</code>) and add it as a second entry. Their names differ already, so the agent's tool list stays readable.</p>
<p class="tip">A client that started before your application usually shows no tools until it reconnects — <code>/mcp</code> in Claude Code, a new session in Codex. That is a reconnect, not a config problem.</p>` },
      { id: 'mcpmobile', t: 'On iOS and Android', html: `<p>The endpoint runs inside your application, so it runs wherever the application does — on an iPhone or an Android phone too. Every tool answers against the view the app is showing: the tree, properties, problems, the timeline, screenshots, recording and replay, variants. There is no DevTools window on the phone itself: the agent looks through the endpoint, and you look through a desktop window — see <a href="#phone">DevTools for your phone app</a>.</p>
<h3>Step 1. Turn it on in code</h3>
<p>A phone app is not started from a shell, so options in code are the dependable switch. Attach before you set the main view, as you would on the desktop:</p>
<pre><code>#if DEBUG
this.AttachAvaDevTools(new DevToolsOptions { McpServer = true, McpAllowInput = true });
#endif</code></pre>
<h3>Step 2. Reach it from your computer</h3>
<p><b>iOS simulator.</b> The simulator shares the Mac's network, so <code>http://127.0.0.1:5171/</code> works as it is. Environment variables reach a simulator app with the <code>SIMCTL_CHILD_</code> prefix, if you prefer them to code:</p>
<pre><code>SIMCTL_CHILD_AVA_DEVTOOLS_MCP=1 xcrun simctl launch booted com.example.myapp</code></pre>
<p><b>iPhone connected by USB.</b> The app listens on the phone's own loopback, so forward the port over USB. <code>iproxy</code> from libimobiledevice does that:</p>
<pre><code>iproxy 5171:5171</code></pre>
<p><b>Android emulator or device.</b> Forward the port once per connection:</p>
<pre><code>adb forward tcp:5171 tcp:5171</code></pre>
<p>Then register the endpoint as in <a href="#mcpconnect">Connect it to Claude Code or Codex</a>. The server is named after your app's assembly, as on the desktop.</p>
<h3>What changes on a touch screen</h3>
<ul>
<li><b>click</b> taps, <b>drag</b> moves a finger and <b>scroll</b> pans, so gestures reach your controls the way a thumb does.</li>
<li><b>hover</b> is refused, because a finger does not hover. <b>pin_class</b> with <code>:pointerover</code> still shows the hover styling.</li>
<li><b>F12</b> and <b>Shift+F12</b> open nothing — there is no window on a phone, so the keys stay your app's.</li>
<li><b>list_windows</b> lists the view's root and what it holds.</li>
<li>The <b>Window size</b> axis refuses: the operating system sets a phone view's size. The other axes run.</li>
</ul>
<p class="tip">On Android, environment variables go through <code>debug.mono.env</code>, which holds at most 91 characters — three switches, not four. Use options in code when you need more.</p>` },
      { id: 'phone', t: 'DevTools for your phone app', html: `<p>Desktop display previews are opt-in through the preview toggle; phone previews are on by default.</p><p>Open DevTools on your computer and point it at an app running on an iPhone, an Android phone or a simulator. It is the window you use on the desktop, and every tab works: tree, properties, styles, layout, 3D, timeline, problems, logs, session and variants.</p>
<h3>Step 1. Turn on the endpoint in the app</h3>
<p>The phone app serves its data through the same loopback endpoint an <a href="#mcpmobile">agent</a> uses:</p>
<pre><code>#if DEBUG
<span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });
#endif</code></pre>
<h3>Step 2. Connect</h3>
<p>Start any desktop app that attaches DevTools, open DevTools and press <b>Connect</b>, the phone button in the toolbar. The list shows every app that answers, by its own name: on the iOS simulator, on an iPhone connected by USB, on an Android emulator or device. Choose one and a DevTools window opens on it. No port forwarding is needed — Connect talks to usbmuxd and adb itself.</p>
<p class="tip">Keep the app in the foreground and the phone unlocked. iOS suspends an app in the background, and a suspended app drops out of the list until it is open again.</p>
<h3>Display preview</h3>
<p>A window connected to a phone shows the phone's screen to the left of the tree. Click anything on it to select that element — the click only selects and never reaches the app. The selection is outlined, the element under the pointer is traced, and the picture refreshes about once a second. The screen button in the toolbar hides and shows the preview; drag its edge to resize it.</p>
<p>To select with a finger instead, press <b>Pick</b> and tap the phone. The window selects what you tapped, and the phone draws the highlight.</p>
<div class="shot"><img src="assets/img/docs/phone-preview.png" alt="The Orbit console on an iPhone, shown in the display preview beside the tree, with the Deploy button's text selected"><span class="cap">A click on the preview selected the button's text: outlined on the picture, selected in the tree.</span></div>
<p>A window connected to a desktop app has no preview: that app's own window is already on your screen.</p>
<h3>Changing the app</h3>
<p>Reading needs nothing more. Changing the app from the window needs the switch an agent needs for the same thing:</p>
<table>
<tr><th>To</th><th>Option</th><th>Or run with</th></tr>
<tr><td>Edit values, run element actions, replay a session</td><td><code>McpAllowInput</code></td><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td></tr>
<tr><td>❄ Hold and pinned states</td><td><code>McpAllowHold</code></td><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td></tr>
<tr><td>Run variants</td><td><code>McpAllowVariants</code></td><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td></tr>
</table>
<p>With a switch off, the pane says it is read-only and names the switch. If the app runs an older or newer AvaDevTools than the window, Connect says which package to update.</p>` },
      { id: 'mcptools', t: 'The twenty-nine tools', html: `<p>Twenty-nine tools, each one a thin line of plumbing over an engine a tab already uses — the rule the code holds itself to is that MCP owns no inspection logic of its own. Anything in the MCP layer that recomputes what a tab computes is a bug, because that is exactly how two answers to the same question start to drift apart.</p>
<p>Eighteen only look. Two freeze transient state and wait on the freeze permission. One reads the application under other variants and waits on a permission of its own. Eight act on the application and wait on <a href="#mcpinput">the input permission</a> — the seven that inject input, and the one that replays a whole session of it.</p>
<h3>Finding your way around</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>list_windows</code></td><td>Which windows are open, with the id that roots each tree. Start here.</td><td>—</td></tr>
<tr><td><code>get_tree</code></td><td>The tree as indented lines — text inlines and open popups included, template internals folded into a placeholder until asked for.</td><td><code>elementId</code>, <code>depth</code> (3, max 12), <code>mode</code>: important / logical / visual / accessibility</td></tr>
<tr><td><code>find_elements</code></td><td>Elements by type, <code>x:Name</code>, <code>.class</code> or the text they show — the same matcher as <span class="kbd">Ctrl</span>+<span class="kbd">F</span> in the tree.</td><td><code>query</code>, <code>limit</code></td></tr>
</table>
<h3>Reading one element</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>get_element</code></td><td>Type, name, classes, bounds, the properties that are actually set with the priority that set them, attached properties, the data context, and the XAML line it was declared on.</td><td><code>elementId</code>, <code>allProperties</code></td></tr>
<tr><td><code>explain_layout</code></td><td>Why it is that size: what the parent offered, what the element asked for, what clamped it, what alignment did with the remainder.</td><td><code>elementId</code></td></tr>
<tr><td><code>get_styles</code></td><td>Every style, template and local value contributing to it, in priority order, each marked active or not.</td><td><code>elementId</code>, <code>property</code></td></tr>
<tr><td><code>get_resources</code></td><td>Every definition of a key visible from an element, in resolution order, winner marked and shadowed ones listed.</td><td><code>key</code>, <code>elementId</code>, <code>limit</code></td></tr>
<tr><td><code>inspect_object</code></td><td>What hangs off the element: its data context, that view model's collections, the objects inside them. Every member that has an inside comes back with the path to reach it.</td><td><code>elementId</code>, <code>path</code>, <code>fields</code></td></tr>
</table>
<p class="tip"><code>get_element</code> is a read by default. <code>allProperties</code> also collects the type's public CLR properties, and reading one means calling the application's own getter — so it is asked for explicitly rather than done behind your back. <code>inspect_object</code> calls getters by design; one that throws is reported, not hidden.</p>
<h3>Asking what is wrong</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>get_problems</code></td><td>Failed bindings, duplicated resource keys and accessibility findings, with element, property, a plain reason and a count. Problems logged before the agent connected are included.</td><td><code>scan</code>, <code>limit</code></td></tr>
<tr><td><code>get_tab_order</code></td><td>Where the keyboard goes: every stop in the order Tab visits them, whether it wraps, what it never reaches and what it cannot leave.</td><td><code>elementId</code></td></tr>
<tr><td><code>get_logs</code></td><td>Recent Avalonia log entries, binding errors among them — where a silent UI failure usually explains itself.</td><td><code>limit</code>, <code>minLevel</code></td></tr>
</table>
<p><code>get_tab_order</code> is the other one an agent cannot approximate: it has no fingers, and the order is not in the tree — it is the framework's, computed from navigation modes and tab indices scattered across templates. The tool presses Tab through the window with Avalonia's own navigator and reports where focus actually went.</p>
<p><code>scan: true</code> is the one an agent cannot approximate any other way: it sweeps every live binding in the tree and reports what is broken <em>right now</em>, including the bindings that failed at startup before anything was watching and the ones that have not been exercised yet.</p>
<h3>Asking what happened</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>watch_element</code></td><td>Starts recording: an element's property changes, the routed events in its subtree, its view model's notifies, and the call stack behind each one. Omit the element to record routed events across every window instead.</td><td><code>elementId</code>, <code>stop</code>, <code>cause</code>, <code>events</code>, <code>dataContext</code>, <code>noisy</code></td></tr>
<tr><td><code>get_timeline</code></td><td>What has happened since, in order — property changes, events, notifies, focus moves, binding errors, slow frames — each with the stack that caused it.</td><td><code>elementId</code>, <code>lanes</code>, <code>limit</code>, <code>sinceSequence</code></td></tr>
</table>
<p>Nothing is recorded retroactively: watch, exercise the application, then read. The capture is MCP's own, not the Timeline tab's — an agent's watch must not blink out because a DevTools window was closed, nor mean something different depending on whether one is open. <a href="#cause">Cause capture</a> defaults <em>on</em> here, since an agent has no debugger to fall back on. Poll with the sequence number the last reply printed and you get only what is new.</p>
<h3>Seeing it</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>screenshot</code></td><td>A PNG of one element or a whole window — what the user is actually looking at.</td><td><code>elementId</code></td></tr>
<tr><td><code>list_popups</code></td><td>Every popup, flyout, menu and tooltip open right now, with the ids of their contents, and whether a hold is keeping them there.</td><td>—</td></tr>
<tr><td><code>hold</code></td><td>Freezes a window's transient UI so it can be examined: popups and tooltips stay open, hover styling stays pinned. Needs the hold opt-in; auto-releases.</td><td><code>elementId</code>, <code>stop</code>, <code>seconds</code> (120, max 900)</td></tr>
<tr><td><code>pin_class</code></td><td>Forces a pseudo-class — <code>:pointerover</code>, <code>:pressed</code>, <code>:checked</code>, <code>:disabled</code> — so that state's styling can be read and screenshotted. Needs the hold opt-in.</td><td><code>elementId</code>, <code>pseudoClass</code>, <code>pin</code></td></tr>
</table>
<p>Transient UI is invisible to a tree dump taken a moment later, and an agent has no pointer to hold a menu open with. These three are how it looks at the part of the interface that only exists while someone is interacting with it.</p>
<h3>Acting on it</h3>
<p>These seven need the input opt-in, and each one goes in as real platform input — see <a href="#mcpinput">Input over MCP: click, type, drag</a> for what that means and what it refuses to do.</p>
<table>
<tr><th>Tool</th><th>Does</th><th>Arguments</th></tr>
<tr><td><code>click</code></td><td>Clicks an element where a person would click it, and reports what the application did about it.</td><td><code>elementId</code>, <code>button</code>, <code>count</code>, <code>modifiers</code>, <code>x</code>, <code>y</code></td></tr>
<tr><td><code>hover</code></td><td>Moves the pointer onto an element and leaves it there — the app's own hover handlers run, so a tooltip appears on its own delay.</td><td><code>elementId</code>, <code>x</code>, <code>y</code></td></tr>
<tr><td><code>drag</code></td><td>Press, move, release — a slider thumb, a splitter, a reorderable row. Delivered with intermediate moves, because controls that track movement ignore a single jump.</td><td><code>elementId</code>, <code>toElementId</code>, <code>dx</code>, <code>dy</code>, <code>modifiers</code></td></tr>
<tr><td><code>scroll</code></td><td>Turns the wheel over an element, and says whether the offset actually moved.</td><td><code>elementId</code>, <code>lines</code>, <code>horizontal</code>, <code>modifiers</code></td></tr>
<tr><td><code>press_key</code></td><td>A key or a chord — Enter, Escape, Tab, Ctrl+A. Key bindings, access keys and tunnelled handlers all see it.</td><td><code>keys</code>, <code>elementId</code>, <code>repeat</code></td></tr>
<tr><td><code>type_text</code></td><td>Types a string as text input, the same event an IME or a paste produces.</td><td><code>text</code>, <code>elementId</code></td></tr>
<tr><td><code>focus_element</code></td><td>Gives keyboard focus without clicking — the way Tab would, without walking there.</td><td><code>elementId</code></td></tr>
</table>
<h3>Waiting for the result</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>wait_for</code></td><td>Waits until something appears or disappears, then answers. Pure observation — no opt-in, and it changes nothing.</td><td><code>query</code>, <code>elementId</code>, <code>gone</code>, <code>timeoutMs</code> (5000, max 30000)</td></tr>
</table>
<p>A click that opens a dialog, starts a load or clears a list finishes some time after the call that caused it. <code>wait_for</code> is how that loop closes — polling <code>get_tree</code> in a loop is slower, costs more tokens and still cannot tell you <em>when</em> it arrived.</p>
<h3>Keeping the repro</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>record_session</code></td><td>Starts writing down everything the application receives — the agent's own calls, and a developer's clicks in the window beside it. Stop it and the session comes back as steps, written to a path when one is given. Watching only: it needs no permission.</td><td><code>stop</code>, <code>name</code>, <code>path</code></td></tr>
<tr><td><code>check_that</code></td><td>States something that should be true, into the recording that is running. With no expected value it freezes what the property says right now.</td><td><code>elementId</code>, <code>check</code>, <code>property</code>, <code>expect</code></td></tr>
<tr><td><code>replay_session</code></td><td>Runs a recorded session against the application again and reports the first step that diverged, with the reason. Acts, so it waits on the input permission.</td><td><code>path</code>, <code>json</code></td></tr>
</table>
<p>The three together are how an agent leaves behind something a person can run — see <a href="#session">Keep the repro: record, check, replay</a>.</p>
<h3>Reading it under other variants</h3>
<table>
<tr><th>Tool</th><th>Answers</th><th>Arguments</th></tr>
<tr><td><code>run_variants</code></td><td>Reads the application again at one value of one property — or at one value of every property, if you name none — and reports only what got worse. Writes the application's own properties while it looks and puts every one back, so it waits on a permission of its own — no input is injected and nothing is pressed. An axis nobody has is answered with the list of axes and the values each offers.</td><td><code>axis</code>: theme / text / size / direction / language, or one this app registered. <code>values</code>: ["200"], ["1024x768"], ["de-DE"]</td></tr>
</table>
<p>One call covers the questions a screenshot cannot answer — see <a href="#conditions">It only looks right in your conditions</a>. What it finds is filed into the developer's Problems pane at the same time: an agent's run is not a private conversation about somebody's application.</p>` },
      { id: 'mcpinput', t: 'Input over MCP: click, type, drag', html: `<p>Reading answers <em>why is it that wide</em> and <em>what is broken</em>. It never answers <em>does the button work</em>. For that the button has to be pressed — so, behind a switch of its own, an agent can press it: seven tools that click, hover, drag, scroll, press keys, type text and move focus.</p>
<h3>It is real input, not a shortcut</h3>
<p>Nothing here raises an event at a control. Each action is built as a raw platform event and pushed through Avalonia's own input manager — the same door the macOS, X11 and Windows backends push through. Hit testing decides what is hit, the click count comes from real timestamps, pointer capture and pointer-over behave as they do for a person, and your handlers run because they were <em>reached</em>, not because they were called.</p>
<p>That is the whole reason to trust the answer. An agent that raises <code>Click</code> on a button has proved nothing about whether a user could have clicked it — the button may be under a dialog, disabled, or three pixels tall. Going in through the front door means the framework, not the tool, decides what happens.</p>
<h3>Turn it on separately</h3>
<p>It is opted into apart from the server and apart from the freeze permission, because the failure modes differ in kind: a hold puts itself back, a click runs your code. Tick <b>Allow input (click, type, keys)</b> on the ⚙ card's MCP page — it takes effect on the next call, not the next run, so un-ticking it stops an agent mid-session. Or start that way:</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span>, McpAllowInput = <span class="k">true</span> });</code></pre>
<p>or run with <code>AVA_DEVTOOLS_MCP_INPUT=1</code>. The line it prints says which half is open:</p>
<pre><code>MCP server MyApp-avadevtools (input allowed) listening on http://127.0.0.1:5199/</code></pre>
<p>With it off, the acting tools are still listed — an agent should know what it could ask for — and each one answers by saying how to enable it. Everything that only looks keeps working.</p>
<h3>The reply is the application's verdict</h3>
<p>An action that reported only "clicked" would be worth little. Each one reports what the application did about it — whether anything handled it, where focus went, what opened or closed, what text changed, whether the scroll offset moved:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  Clicked #2 Button #DeployButton at (871, 398). The application handled it.
  Focus moved from nothing to #2 Button #DeployButton.

<span class="k">wait_for</span> {<span class="s">"query"</span>: <span class="s">"deploying"</span>}

  There after 1 ms.
  #9 Run #StatusRun  <span class="s">"deploying 65%"</span></code></pre>
<p>"Nothing handled it" is an answer too, and a different one from "it did not arrive":</p>
<pre><code><span class="k">press_key</span> {<span class="s">"keys"</span>: <span class="s">"Ctrl+A"</span>}

  Pressed Ctrl+A, with focus on #10 TextBox #BuildFilter "orbit".
  Nothing in the application handled it — the input was delivered and no
  handler took it, which is a real answer: the control may have no handler
  for this.</code></pre>
<h3>It refuses rather than pretending</h3>
<p>The dangerous reply is a cheerful "clicked" for a click that did nothing. Every case that cannot honestly happen is refused, in its own words, as an error:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  #2 Button #DeployButton is at (871, 396), but what is on top there is
  #14 LightDismissOverlayLayer. A click would go to that, not to this.
  Something is covering the element — a dialog, a flyout, an overlay.</code></pre>
<p>The same for an element that is disabled, invisible, zero-sized, scrolled out of view, or not a rectangle at all:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 9}

  #9 Run #StatusRun is a text inline: it has no rectangle of its own to
  click. The element that renders it is #4 TextBlock.</code></pre>
<p>And input that would quietly mean something else is refused before it is sent — a newline is a key, not text, and typing it as text inserts a control character that only some controls accept:</p>
<pre><code><span class="k">type_text</span> {<span class="s">"elementId"</span>: 10, <span class="s">"text"</span>: <span class="s">"a\\nb"</span>}

  That string contains a newline or a tab. Those are keys, not text: type
  the line, then press_key Enter (or Tab).</code></pre>
<h3>Everything it did is on the Timeline</h3>
<p>Injected input goes into a lane of its own, <b>⌁ Input</b>, with the point it landed on and the element hit testing actually found — which is usually a child of the one that was named, and worth seeing:</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"lanes"</span>: [<span class="s">"input"</span>]}

  1  15:02:54.246 input  ⌁ click #2 Button #DeployButton
                           agent click at (871, 398) · hit #3 TextBlock "Deploy to production"
  3  15:03:11.706 input  ⌁ type "orbit"
                           agent typed 5 character(s) into #10 TextBox #BuildFilter
  4  15:03:11.732 input  ⌁ key Ctrl+A
                           agent pressed Ctrl+A · focus was #10 TextBox #BuildFilter
 14  15:04:04.093 input  ⌁ drag #17 Slider #Throttle
                           agent drag at (485, 200) → (565, 200) · hit #24 Border #TrackBackground</code></pre>
<p>The same rows appear in the <a href="#timeline">Timeline tab</a> in front of you, not only in the agent's own capture. That is the point: when an agent is working on the application you are watching, its click has to appear <em>above</em> the property changes it caused, or events seem to come from nowhere. The lane has its own toggle, so it is also easy to take back out.</p>
<p>While an action happens, a violet marker sits over the application saying what was done to what. It is not hit-testable, it fades after a couple of seconds, and it is hidden while a screenshot renders — an agent looking at your window should photograph your application, not our overlay.</p>
<h3>What it will not touch</h3>
<ul><li><b>The DevTools window is never a target.</b> Asked to click something inside it, the tool says so and does nothing. A tool that can drive its own controls can turn its own switches off.</li>
<li><b>The operating system's pointer does not move.</b> Events are delivered into the application, not onto the desktop — so anything the OS owns rather than your application (a native file dialog, the macOS menu bar, dragging to another application) is outside what this reaches.</li>
<li><b>Nothing is retried and nothing is guessed.</b> One call is one action; if it could not happen it is reported, not approximated with something adjacent.</li>
<li><b>One action at a time.</b> Calls an agent sends in parallel wait their turn, so a tap never lands in the middle of a drag and each reply describes its own action.</li></ul>
<p class="tip"><b>Tip.</b> <code>hover</code> and <code>pin_class</code> are not the same tool. <code>pin_class</code> forces the styling so a hover state can be read with nothing happening; <code>hover</code> is the real pointer, so the control's own handlers run and a tooltip appears on its own delay. Use the first to look, the second to test.</p>` },
      { id: 'mcpcases', t: 'MCP: five real cases', html: `<p>Four sessions against the sample application, verbatim. Every reply below is what the tool actually printed — the point is not that the tools exist, it is how few calls a real question takes.</p>
<h3>Case 1. The approver line is empty</h3>
<p>A release card renders <code>status idle · window Fri 16:00 UTC · approver</code> — and then nothing. No exception, no red, nothing in the log, because a binding that resolves to nothing is not an error the application ever hears about.</p>
<pre><code><span class="k">get_problems</span> {<span class="s">"scan"</span>: <span class="k">true</span>}

  Scanned 266 elements, 455 bindings.
  ERROR Binding  Run #2.Text
        'Aprover' resolves to nothing — the binding never produces a value
  ERROR Binding  TextBlock "LatencyReadout" #3.Text
        'LatencyTxt' resolves to nothing — the binding never produces a value</code></pre>
<p>The scan found it on a <code>Run</code> — a piece of text inside a TextBlock, which is not a Visual and which classic inspectors cannot select at all. Now ask the object on the other side of the binding what it actually offers:</p>
<pre><code><span class="k">inspect_object</span> {<span class="s">"elementId"</span>: 2, <span class="s">"path"</span>: <span class="s">"DataContext"</span>}

  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus
  properties:
    Approver = on-call: mira
    DeployWindow = Fri 16:00 UTC</code></pre>
<p>The view model says <code>Approver</code>; the XAML said <code>Aprover</code>. One more call turns that into an edit:</p>
<pre><code><span class="k">get_element</span> {<span class="s">"elementId"</span>: 2}

  #2 Run
  parent: #9 TextBlock "DeployStatus"
  data context: AvaDevTools.Demo.MainWindow+ReleaseStatus
  declared at: MainWindow.axaml:309</code></pre>
<p>Three calls: the defect, its cause, and the line to fix. Nothing was typed into the application and nothing was guessed.</p>
<h3>Case 2. Who wrote this text?</h3>
<p>A status flips to <code>shipped</code> and nobody admits to setting it. With no debugger to attach, the agent watches and then asks:</p>
<pre><code><span class="k">watch_element</span> {<span class="s">"elementId"</span>: 11}

  Watching #11 Run "StatusRun".
  Recording: property changes on it, routed events in its subtree, and the call
  stack behind each one.
  Nothing is recorded retroactively — exercise the app, then call get_timeline.</code></pre>
<p>Then the application is used normally — a human clicks Deploy, or the test suite does — and:</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"elementId"</span>: 11}

  11  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main
  12  property Run "StatusRun"  Foreground  #ff7c90be → #ff4dd8ff  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main</code></pre>
<p>The method that did it, by name, for every change at once — and the priority that wrote each value, so "a style did it" and "code did it" are never confused. Reading the same feed filtered to the parent TextBlock shows the same two rows: inlines belong to the element the tree shows them under.</p>
<h3>Case 3. Why is it this colour?</h3>
<p>Two questions hide inside "why is it this colour" — which setter wins, and which definition of the key the winner resolved to. One call each:</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 10, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  #10 Button #DeployButton .primary 349x34
  ● Theme  [Style]  Button
      Background = DynamicResource ButtonBackground
  ● Style  [StyleTrigger]  MainWindow.axaml:23
      Background = Linear gradient, 2 stops: #ff6fa0ff → #ff3d6de8</code></pre>
<pre><code><span class="k">get_resources</span> {<span class="s">"key"</span>: <span class="s">"AccentBrush"</span>, <span class="s">"elementId"</span>: 10}

  ★ AccentBrush = #ff4dd8ff   in MainWindow
    AccentBrush = #ff5b8cff   in App   — shadowed</code></pre>
<p>The window's definition wins where its scope applies and the App-level one is shadowed — which is why editing App.axaml changed nothing. <code>get_problems</code> flags that duplication on its own, without being asked about the key at all.</p>
<h3>Case 4. What does the hover state do — with no pointer?</h3>
<p>An agent cannot hover. It can force the state instead. Before pinning, the theme's hover setter is present but idle:</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ○ Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter   (not active right now)
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<pre><code><span class="k">pin_class</span> {<span class="s">"elementId"</span>: 18, <span class="s">"pseudoClass"</span>: <span class="s">":pointerover"</span>}

  #18 now holds :pointerover. It renders as if the pointer were there —
  screenshot it, then unpin. Puts itself back in 120s if you do not.</code></pre>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ● Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<p>Same row, now active — and a <code>screenshot</code> taken while the class is pinned captures the element with that state applied. The setter lives on the template's ContentPresenter, not on the Button, which is exactly the sort of thing that is obvious once seen and unguessable before.</p>
<h3>Case 5. The menu that closes when you look at it</h3>
<p>A flyout is open and misaligned. Dump the tree and it is gone — the act of doing anything else dismissed it.</p>
<pre><code><span class="k">list_popups</span> {}

  popup   #13  content #14 MenuFlyoutPresenter  in MainWindow

<span class="k">hold</span> {<span class="s">"seconds"</span>: 300}

  Holding MainWindow. 1 popup(s) and 0 tooltip(s) are held open, with the hover
  chain that produced them. Auto-releases in 300s — call hold again to extend,
  hold with stop to end it now. The app shows a banner while this lasts, and Esc
  in the app releases it too.

<span class="k">get_tree</span> {<span class="s">"elementId"</span>: 14, <span class="s">"depth"</span>: 3}

  #14 MenuFlyoutPresenter 192x119
    #15 Border #LayoutRoot 192x119
      #16 ScrollViewer 190x117
        #17 DockPanel 190x117</code></pre>
<p>Now the popup is an ordinary part of the tree: measurable, explainable with <code>explain_layout</code>, screenshottable. <code>hold</code> with <code>stop</code> gives it back, and if the agent forgets, the deadline does.</p>` },
      { id: 'options', t: 'Options', html: `<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions
{
    Gesture              = <span class="k">new</span> KeyGesture(Key.F11),                     <span class="c">// default: F12</span>
    HoldGesture          = <span class="k">new</span> KeyGesture(Key.F11, KeyModifiers.Shift), <span class="c">// ❄ hold — default: Shift+F12</span>
    HoldCountdownSeconds = 5,                                  <span class="c">// ❄ button countdown — default: 3</span>
    LiveTree             = <span class="k">false</span>,                              <span class="c">// snapshot + ↻ instead of the live tree — default: true</span>
    ClassicPerWindowMode = <span class="k">true</span>,                               <span class="c">// one DevTools per window — default: false (one per application)</span>
    WindowSize           = <span class="k">new</span> Size(1280, 760),
    StayOnTop            = <span class="k">false</span>,                              <span class="c">// default: true</span>

    McpServer            = <span class="k">true</span>,                               <span class="c">// serve the read-only MCP endpoint — default: false</span>
    McpPort              = 5171,                               <span class="c">// on 127.0.0.1 only — default: 5171</span>
    McpAllowHold         = <span class="k">true</span>,                               <span class="c">// let an agent freeze popups / pin :pointerover — default: false</span>
    McpAllowInput        = <span class="k">true</span>,                               <span class="c">// let an agent click, type and drag — default: false</span>
    McpAllowVariants     = <span class="k">true</span>,                             <span class="c">// let an agent read it under other variants — default: false</span>
});</code></pre>
<p>Use the Timeline toolbar to choose events and filter rows. These settings require no startup options.</p>
<p>The five <code>Mcp*</code> options are described in <a href="#mcp">Let an agent look (MCP)</a> and <a href="#mcpinput">Input over MCP: click, type, drag</a> and <a href="#conditions">It only looks right in your conditions</a>. Everything else is off or absent unless asked for, and the settings a user saves in the <a href="#settings">⚙ card</a> win over what the code passes here.</p>` },
      { id: 'env', t: 'Environment variables', html: `<table>
<tr><th>Variable</th><th>Meaning</th></tr>
<tr><td><code>AVA_DEVTOOLS_AUTO_OPEN=1</code></td><td>Open DevTools automatically when a window loads.</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=3D</code></td><td>Preselect a tab (any tab header) on open.</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=Timeline</code></td><td>Open directly on the Timeline tab.</td></tr>
<tr><td><code>AVA_DEVTOOLS_EDITOR</code></td><td>Editor command template with <code>{file}</code> / <code>{line}</code> — overrides IDE detection.</td></tr>
<tr><td><code>AVA_DEVTOOLS_SRC_ROOT</code></td><td>Source root for resolving files when auto-detection fails.</td></tr>
<tr><td><code>AVA_DEVTOOLS_LOG_LEVEL=Verbose</code></td><td>Initial log capture level.</td></tr>
<tr><td><code>AVA_DEVTOOLS_UPDATE_CHECK=0</code></td><td>Disable the once-a-day new-version check.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP=1</code></td><td>Serve the read-only <a href="#mcp">MCP endpoint</a> on 127.0.0.1.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_PORT=5171</code></td><td>Port for it. Default 5171.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td><td>Also allow <code>hold</code> and <code>pin_class</code> — the two tools that freeze transient state.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td><td>Also allow the seven tools that <a href="#mcpinput">act on the application</a> — click, hover, drag, scroll, keys, typed text, focus.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td><td>Also allow <code>run_variants</code> — reading the application <a href="#conditions">under other variants</a> and putting it back.</td></tr>
<tr><td><code>AVA_DEVTOOLS_REPLAY=repro.json</code></td><td>Replay that <a href="#session">session</a> on start, print a PASS/FAIL line per step and exit with the answer.</td></tr>
</table>
<p class="tip">The five <code>MCP</code> variables are a starting state, not the last word: the switches on the <a href="#settings">⚙ card</a>'s MCP page are saved per machine and win over them. A port you closed in the tool stays closed on the next run, whatever the launcher exports.</p>` },
      { id: 'limits', t: 'Limitations', html: `<ul>
<li>Timeline shows up to 2,000 matching rows. Older rows can expire during capture. The picker lists registered Avalonia routed events, not arbitrary CLR events. Controls with the same owner and event name share a picker entry.</li>
<li>Binding experiments run in the current process; unsupported expressions and direct-property bindings remain read-only. MultiBinding supports OneWay and OneTime. Source links require available source files; runtime assignment links are best-effort candidates. See <a href="#property-editors">Property editors</a>.</li>
<li>The DevTools window runs on the desktop. A phone app is inspected from a desktop window over <a href="#phone">Connect</a>, and by an agent over the <a href="#mcpmobile">MCP endpoint</a>; browser targets are not supported.</li>
<li>DevTools brings its own theme — the application's theme, or its absence, does not matter.</li>
<li>With <code>LiveTree = false</code> the tree is a snapshot again — use ↻ Refresh after structural changes (property values update live either way).</li>
<li>Screenshots and bug reports double-scale the <em>contents</em> of box-shadowed borders on HiDPI displays — a render-layer quirk of Avalonia 12. Capturing the element rather than the whole window usually sidesteps it.</li>
<li>The MCP endpoint binds to 127.0.0.1 only. That is deliberate and not configurable.</li>
<li>Injected input reaches your application, not the desktop: the OS pointer never moves, so native file dialogs, the macOS menu bar and drag-and-drop to another application are out of its reach. See <a href="#mcpinput">Input over MCP: click, type, drag</a>.</li><li>A recording keeps that text was typed into a masked box, never what was typed — replay refuses such a step rather than sending something wrong. See <a href="#session">Keep the repro</a>.</li>
<li>The <a href="#conditions">text-scale axis</a> moves what the theme sizes, so text with its size written on the element or its style does not move — that is reported as a finding rather than worked around. Its checks read text, so a control whose problem is not textual is outside what one run can see.</li></ul>` },
      { id: 'feedback', t: 'Feedback', html: `<p>The <b>Feedback</b> button in the toolbar's top-right corner opens the AvaDevTools issue tracker — report a bug or ask for a feature in one click. The same action lives in <span class="kbd">Ctrl</span>+<span class="kbd">K</span> as "Send feedback".</p>
<p>Prefer chat? The <a href="https://t.me/avadevtools">Telegram channel</a> takes questions and quick help.</p>` },
      { id: 'updates', t: 'Update notifications', html: `<p>The toolbar always shows the version you are running, dimmed, next to <b>Feedback</b>. New AvaDevTools versions bring new panes and fixes, but a NuGet dependency never announces them on its own — so when a newer version is published, that same label turns blue and grows an <b>↑</b>.</p>
<p>Click it (or just hover) to see what to do: the version to update to, a copyable <code>dotnet add package</code> command, the release notes, and a link to the <a href="releases.html">releases page</a>.</p>
<div class="shot"><img src="assets/img/docs/update-badge.png" alt="The lit version label with its hint card open"><span class="cap">The label still names the version you run; the card names the one that is out — release notes load together with the check, so reading them costs no extra click.</span></div>
<p>The check asks the site for a small manifest at most once a day and remembers the answer between runs, so the arrow can appear even when you start offline. If the site is unreachable or the answer does not parse, nothing happens — the label stays a plain version number. Set <code>AVA_DEVTOOLS_UPDATE_CHECK=0</code> to turn the check off entirely.</p>` },
    ],
  },
  rel: {
    title: 'Releases — AvaDevTools', h: 'Releases',
    lead: 'Every version with notes and downloadable packages. Also on <a href="https://github.com/pavel-zheltiakov/AvaDevTools/releases">GitHub Releases</a> and <a href="https://www.nuget.org/packages/AvaDevTools">NuGet</a>.',
    loading: 'Loading release history…', none: 'No releases yet — the first one is coming soon.',
    view: 'View on GitHub', fail: 'Could not load the release list — see', locale: 'en-US',
  },
},

uk: {
  title: 'AvaDevTools — безкоштовні DevTools для Avalonia 12',
  descr: 'Безкоштовні інструменти розробника для Avalonia 12: інспектор дерева, живе редагування властивостей, стилі, 3D-вигляд, таймлайн подій, логи та перехід до коду. Натисніть F12.',
  nav: { docs: 'Документація', releases: 'Релізи', feedback: 'Фідбек' },
  fb: { issues: 'Повідомити про ваду або запропонувати функцію', tg: 'Новини, запитання, швидка допомога' },
  hero: {
    title: 'DevTools для <em>Avalonia 12</em>.<br>Безкоштовно. In-process. Одна клавіша.',
    tag: 'Вбудованих інструментів F12 в Avalonia 12 більше немає. AvaDevTools повертає їх — інспектор, живі редактори, стилі, 3D-вигляд, таймлайн, логи, панель Problems і пошук Ctrl+K — одним безкоштовним NuGet-пакетом.',
    get: 'Почати', stories: 'Подивитися в дії', copy: 'копіювати',
  },
  video: { h: 'Подивіться в дії', sub: 'Реальний робочий процес: вибір, редагування, трасування, події — п’ятдесят секунд від F12 до виправлення.' },
  wn: { h: "Що нового у 12.1.12", docs: 'Документація →', notes: 'Історія версій →' },
  video2: { h: 'Розумне дерево за 40 секунд', sub: 'Вибір елемента, розкриття прихованих рівнів по одному, точне відкриття згорток, приховування зайвого, scope і пошук — один безперервний сценарій.' },
  video3: { h: 'Трекінг значень за 45 секунд', sub: 'Відстежуйте одну властивість по всьому дереву: кольори за значенням, жива легенда, згортання до змін і закріплені рядки — один безперервний сценарій.' },
  stories: {
    h: 'Історії', wn: 'activity',
    lead: 'Кожна велика можливість — покрокова історія: гортайте, і кожна дія розгортається саме так, як на екрані — у вашому темпі, без перемотування.',
    list: [
      {
        "key": "activity",
        "groups": ["Нові можливості", "Покращення", "Виправлення"],
        "close": "Закрити",
        "h": "Дослідіть сплеск активності",
        "sub": "Знайдіть сплеск на таймлайні та простежте шлях окремої події в застосунку.",
        "steps": [
          {
            "t": "Дослідіть сплеск активності",
            "d": "Знайдіть сплеск на таймлайні та простежте шлях окремої події в застосунку.",
            "newsTitle": "Що нового у 12.1.12",
            "news": [
              {
                "k": "Активність у часі",
                "d": "Натисніть стовпчик або виділіть часовий діапазон на графіку."
              },
              {
                "k": "Кольори джерел",
                "d": "Перегляньте кількість записів від кожного джерела в стовпчику чи діапазоні."
              },
              {
                "k": "Пошук на таймлайні",
                "d": "Поєднуйте слова з назв подій, джерел, маршрутів, обробників і стеків викликів."
              },
              {
                "k": "Фільтри активності",
                "d": "Покажіть оброблені або необроблені події чи виберіть типи записів."
              },
              {
                "k": "Запис подій",
                "d": "Вибирайте Common, All або None для зареєстрованих маршрутизованих подій."
              },
              {
                "k": "Деталі події",
                "d": "Наведіть вказівник на символ для пояснення або відкрийте рядок, щоб побачити місце обробки."
              },
              {
                "k": "Журнали",
                "d": "Час, рівень і категорія вирівняні за стовпцями, а довгі повідомлення переносяться."
              },
              {
                "k": "Пізня реєстрація",
                "d": "Повторне відкриття списку показує події, зареєстровані після запуску DevTools."
              },
              {
                "k": "Вкладені події",
                "d": "Подія всередині обробника зберігає маршрут зовнішньої події."
              },
              {
                "k": "Напрямок маршруту",
                "d": "Прямі й тунельні події тепер мають правильні позначки."
              }
            ]
          },
          {
            "img": "story/u06.png",
            "t": "Оберіть події для запису",
            "d": "Додайте елемент до спостереження й відкрийте Capture events. Common вибирає типові дії. All охоплює й часті події, зокрема рух вказівника. Після реєстрації нових подій відкрийте список ще раз."
          },
          {
            "img": "story/u02.png",
            "t": "Як читати графік",
            "d": "Висота стовпчика показує кількість записів за інтервал після фільтрації. Кольори сегментів відповідають позначкам Origin. Наведіть вказівник, щоб побачити кількість за джерелами."
          },
          {
            "img": "story/u07.png",
            "t": "Виділіть перший сплеск",
            "d": "Протягніть вказівник по першій групі стовпчиків. Залишаться чотири рядки, зокрема попередження прив’язки та клік. Clear range зберігає пошук і фільтри активності."
          },
          {
            "img": "story/u05.png",
            "t": "Простежте клік",
            "d": "Відкрийте Button.Click, щоб побачити джерело, маршрут і обробники. Позначка вказує, де подія отримала стан Handled."
          }
        ]
      },
      { key: 'editors', h: "Редактори властивостей", sub: "Бачте значення, змінюйте градієнт і перевіряйте прив’язку.",
        steps: [
          { t: "Редактори властивостей", d: "Бачте значення, змінюйте градієнт і перевіряйте прив’язку.", newsTitle: "Що нового у 12.1.11", news: [{"k":"Перегляд кольорів","d":"суцільні кольори й градієнти показано на шаховому тлі прозорості, з контрастним hex для суцільних кольорів."},{"k":"Редактор градієнта","d":"перетягуйте кінці й стопи лінійного градієнта, обертайте напрямок, редагуйте геометрію пензля та копіюйте XAML."},{"k":"Редактор прив’язок","d":"стежте за живими значеннями на діаграмі з доповненням властивостей, конвертерами, помилками й перевіркою зворотного потоку."},{"k":"MultiBinding","d":"групуйте входи за екземпляром джерела й відкривайте окрему діаграму кожної прив’язки з власним конвертером, форматом, null і fallback."},{"k":"Вибір конвертера","d":"вибирайте конвертери застосунку, ресурсів і Avalonia відповідно до інтерфейсу для одного або кількох значень."},{"k":"Редактор Thickness","d":"редагуйте чотири сторони навколо прямокутника вмісту; Enter переходить до наступного поля."},{"k":"Посилання на джерело","d":"відкривайте XAML-атрибути, елементи властивостей і розпізнані присвоєння в коді спільною синьою кнопкою редактора."},{"k":"Перегляд десктопа","d":"спочатку прихований до вибору; перегляд телефона залишається видимим за замовчуванням."},{"k":"Позначки прив’язок","d":"прямі XAML-значення більше не позначаються прив’язками, а тимчасові зміни прив’язок — анімаціями."},{"k":"Експерименти з прив’язками","d":"захищайте джерело початкової прив’язки від значень експерименту та відновлюйте зворотні оновлення після скидання."},{"k":"Виявлення попапів","d":"знаходьте вже відкриті попапи у версіях Avalonia, що надають їхні списки."}] },
          { img: 'story/editors-gradient.png', t: "Полотно градієнта", d: "Перетягуйте S та E на полотні градієнта, обертайте напрямок круглою ручкою та пересувайте зупинки вздовж лінії. Start і End мають окремі поля X та Y у відсотках. Колір зупинки відкриває стандартну палітру; Copy XAML експортує поточний пензель." },
          { t: "Перегляд кольорів", d: "Натисніть будь-де на кольоровому прямокутнику, щоб відкрити редактор. Суцільний колір має контрастне hex-значення; градієнт не перевантажує рядок текстом. Шахове тло показує прозорість." },
          { img: 'story/editors-binding.png', t: "Потік прив’язки", d: "Натисніть будь-де в полі прив’язаного значення. Виберіть властивість через ⊙ або Ctrl+Space: доповнення показує назви, поточні значення й типи. Заголовок джерела містить клас, хеш екземпляра та інспектор. Анімовані лінії показують напрямок. Для TwoWay або OneWayToSource змініть значення компонента й натисніть Enter чи Test; ConvertBack показує власні вхід і вихід. Анімація не викликає конвертери." },
          { img: 'story/editors-multibinding.png', t: "MultiBinding: кілька входів, один вихід", d: "Дочірні прив’язки зі спільним екземпляром джерела згруповано під одним класом і хешем. Індекси зберігають початковий порядок. Конвертер MultiBinding має один Out із перенесенням довгого тексту. Його селектор показує реалізації IMultiValueConverter із застосунку, ресурсів та Avalonia окремо від конвертерів одного значення." },
          { img: 'story/editors-binding-input.png', t: "Окрема діаграма дочірньої прив’язки", d: "Виберіть вирівняний ліворуч рядок, щоб відкрити компактну спливну діаграму над прямокутником джерела. Її ціль — індекс і значення входу конвертера. Редагуйте шлях, IValueConverter, формат, null і fallback цієї прив’язки. Close зберігає чернетку; Apply binding у батьківському редакторі застосовує весь MultiBinding, Reset original відновлює його. Підтримуються додавання, видалення та вкладені MultiBinding." },
          { img: 'story/editors-binding-source.png', t: "Відкрити визначення властивості", d: "Попап Source знаходить власний XAML-атрибут або елемент властивості, зокрема MultiBinding. Спільна синя кнопка зовнішнього посилання відкриває виділений рядок у редакторі. Розпізнані присвоєння під час виконання мають посилання Code candidate: значення не зберігає місця виклику присвоєння. Інспектори джерел і конвертерів використовують ту саму кнопку." },
        ] },
      { key: 'phone', h: '📱 DevTools для застосунку на телефоні', sub: 'Вікно, яким ви користуєтеся на десктопі, спрямоване на застосунок на телефоні, — з екраном телефона поруч із деревом, за клік від будь-якого елемента.',
        steps: [
          { t: '📱 DevTools для застосунку на телефоні',
            d: '12.1.9 дав агентові всі інструменти для застосунку на iPhone чи Android — а вам не дав нічого, на що подивитися. Дерево, властивості й знімки існували на телефоні й доходили до вас лише прозою.',
            d2: 'Тож вікно йде до телефона. Бібліотека, що вже є у вашому застосунку, відповідає даними, а вікно DevTools на комп\u2019ютері їх малює: усі вкладки, як на десктопі, і екран телефона поруч із деревом.',
            newsTitle: 'Нове у 12.1.10',
            news: [
              { k: 'DevTools для застосунку на телефоні', d: 'повне вікно для застосунку на iPhone, Android-телефоні чи в симуляторі; Connect його знаходить, а клік по перегляду екрана виділяє.' },
            ] },
          { img: 'story/p02.png', t: 'Connect — і вікно вже телефонне', d: 'Натисніть <b>Connect</b> у DevTools на комп\u2019ютері. Він покаже кожен застосунок, що відповідає, під власною назвою — у симуляторі, на iPhone через кабель, на Android-телефоні — без жодної переадресації портів. Оберіть один, і для нього відкриється вікно DevTools з екраном телефона поруч із деревом.' },
          { img: 'story/p03.png', t: 'Клацайте екран, а не телефон', d: '<b>Попередній перегляд екрана</b> — це екран телефона, що оновлюється приблизно раз на секунду. Клацніть будь-що на ньому, і цей елемент буде виділено й обведено — клік лише виділяє й ніколи не доходить до застосунку. Телефон може лишатися на кабелі; <b>Pick</b> і далі приймає дотик, коли телефон у руці.' },
          { img: 'story/p04.png', t: 'Усі вкладки, як на десктопі', d: 'Це те саме вікно, а не другий переглядач, що з часом розійдеться з першим: властивості з пріоритетами й джерелами, стилі, історія розміру, проблеми, таймлайн, логи, сесії та варіанти — відповідають рушії всередині застосунку, а малює вікно, яке ви вже знаєте.' },
          { img: 'story/p05.png', t: 'Навіть 3D', d: 'Екран телефона, розкладений на шари: обертайте його й клацайте шар, щоб виділити. Редагування значень, \u2744 Hold і варіанти теж працюють через з\u2019єднання — за тими самими перемикачами, що потрібні агентові.' },
        ] },
      { key: 'mobile', h: '📱 За межами десктопа', sub: 'Ваш застосунок на телефоні — через MCP: кожен інструмент відповідає про те подання, яке на екрані, а інструменти, що діють, користуються пальцем.',
        steps: [
          { t: '📱 За межами десктопа',
            d: 'Застосунок на телефоні ніколи не мав інспектора. На телефоні немає F12 і немає місця для другого вікна, а агент, якого просять виправити екран телефона, міг прочитати XAML, але не екран, що з нього вийшов.',
            d2: 'Тож інструмент іде туди, куди йде застосунок. MCP-ендпойнт працює всередині вашого застосунку, тому на iPhone чи Android-телефоні кожен інструмент відповідає про те подання, яке показано на екрані, \u2014 дерево, проблеми, знімки екрана, запис і відтворення, \u2014 а інструменти, що діють, користуються пальцем.',
            newsTitle: 'Нове у 12.1.9',
            news: [
              { k: 'MCP на iOS та Android', d: 'кожен інструмент — для застосунку на телефоні; клік — це дотик, перетягування й прокручування ведуть пальцем.' },
            ] },
          { t: 'Один переадресований порт — і інструменти на місці', d: 'Під\u2019єднайте DevTools з увімкненим сервером, запустіть застосунок і дістаньтеся до нього з комп\u2019ютера: симулятор iOS ділить loopback із Mac, iPhone на кабелі потребує <b>iproxy</b>, Android-телефон — <b>adb forward</b>. Сервер названо за вашим застосунком, як і на десктопі, а подання, яке показує телефон, — вершина дерева.',
        code: [
          '$ iproxy 5171:5171',
          '',
          '$ list_windows',
          '  #1 EmbeddableControlRoot 430x932 holding MainView',
          '',
          '$ find_elements  {"query": "TabItem", "limit": 3}',
          '  #6 TabItem 242x48',
          '  #7 TabItem 217x48',
          '  #8 TabItem 190x48',
        ] },
          { t: 'Клік — це дотик', d: 'На сенсорному екрані жодна дія користувача не приходить як миша, тож і дія агента теж. <b>click</b> ставить палець і піднімає його, <b>drag</b> і <b>scroll</b> ведуть ним у темпі руки, і розпізнавачі жестів бачать те саме, що й від великого пальця. Відповідь, як і раніше, — вердикт застосунку: чи щось це обробило і куди перейшов фокус.',
        code: [
          '$ click  {"elementId": 6}',
          '  Tapped #6 TabItem at (141, 649).',
          '  The application handled it.',
          '  Focus moved from nothing to #6 TabItem.',
        ] },
          { t: 'А чого на телефоні немає, про те інструмент і каже', d: 'Палець не зависає над елементом, а подання на телефоні не має власного розміру, який можна задати. Замість відповіді про стан, якого жоден користувач не досягне, інструмент відмовляє, пояснює чому і вказує на те, що працює. F12 лишається вашому застосунку: вікна, яке можна відкрити, немає.',
        code: [
          '$ hover  {"elementId": 6}',
          '  This is a touch screen, and a finger does not hover: it is',
          '  over something only while it presses it, so nothing a user',
          '  does leaves the pointer over an element. pin_class with',
          '  :pointerover shows the hover styling if that is what you',
          '  need to see, and click taps.',
          '',
          '$ run_variants  {"axis": "Window size", "values": ["360x640"]}',
          '  Window size \u00b7 360 \u00d7 640  \u2014 not run: nothing here is a',
          '  window \u2014 on a phone the operating system sets the view\u2019s',
          '  size, so there is no size of its own to set',
        ] },
        ] },
      { key: 'conditions', h: '◐ Воно виглядає правильно лише у ваших умовах', sub: 'Ваша тема, ваш розмір тексту, ваша ширина вікна. Прочитайте його знову в чужих — і почуйте лише те, що стало гірше.',
        steps: [
          { t: '◐ Воно виглядає правильно лише у ваших умовах',
            d: 'Усе, що DevTools казав вам досі, було виміряне в одному місці: ваша тема, ваш розмір тексту, ваша ширина вікна, ваш напрямок читання. Це одна точка простору, в якому має працювати ваш застосунок, — і саме в ній багів немає.',
            d2: 'Тож вкладка пересуває ваше крісло. Оберіть властивість, оберіть значення, натисніть Add — тема, масштаб тексту, розмір вікна, напрямок тексту, мова, і скільки завгодно осей, які зареєструє ваш застосунок — по одній за раз, кожна застосована до справжнього застосунку і знята з нього — зі звітом лише про те, що стало <i>гірше</i>, бо інструмент, який перелічує те, що завжди було правдою, — це інструмент, який гортають далі.',
            newsTitle: 'Нове у 12.1.8',
            news: [
              { k: 'Вкладка Variants', d: 'інша тема, розмір тексту, розмір вікна, напрямок, мова \u2014 або ваша власна вісь. Лише те, що стало гірше, у трьох способах прочитання і збережене в PDF.' },
            ] },
          { img: 'story/c02.png', t: 'Вісь, значення, Add', d: 'На екрані — властивість, а не значення: <b>Theme</b>, <b>Text scale</b>, <b>Window size</b>, <b>Text direction</b>, <b>Language</b>, кожна з реченням про те, що саме змінюється, і зі списком значень, які варто спробувати. Оберіть одне, натисніть Add — і воно приєднається до запуску; наберіть те, якого немає в списку, — приєднається так само, тож розмір вікна — це 1024x768 або та панель, на якій ви справді працюєте. Кожна назва у випадному списку несе рядок про те, що ця властивість змінює, і три значення, на яких вона це робить, а кожен рядок списку носить <b>?</b> із тим самим \u2014 і найпотрібніше це для осей, які реєструє ваш власний застосунок: назва на кшталт <b>Console profile</b> сама по собі не каже читачеві нічого. Заповнювати нічого не треба: вкладка відкривається з одним значенням на кожній осі, бо цінність у тому, щоб натиснути кнопку. Зібране запам&#39;ятовується саме для цього застосунку, тож інший проєкт не підсуне вам відповіді попереднього. Кожен варіант — оборотна зміна обставин, а не застосунку: варіант, у якому вікна просять себе намалювати, розміри шрифтів, які видає тема, розмір вікна, напрямок тексту, культура, в якій шукаються рядки.' },
          { img: 'story/c04.png', t: 'Лише те, що стало гірше', d: 'Шість проблем на чотирьох варіантах — а список, який їх замовив, згорнувся: читати запуск і збирати його — це різні заняття. Під кнопками вкладка каже, що саме читає запуск: вікно, до якого вона приєднана, і в ньому те, що було на екрані в мить натискання Run. На його місці стоять ті самі рядки, але з позначками: світла тема і справа-наліво повернулися чистими й кажуть про це галочкою, на 200% стало гірше, але жодного слова не втрачено, а 360 px — це хрестик. Галочка і є цілим звітом для значення, яке пройшло чисто; варіант, який не запускався, позначено інакше — саме цю різницю вкладка й береже. Натисніть позначку — і під нею відкриються знахідки, згруповані за видом, а не повторені під кожним елементом: два підписи обрізано, три заголовки виштовхнуто за край, і нічим прокрутити їх назад. У кожної є зображення того контрола таким, яким він був під варіантом (знімок робиться під час запуску, бо за мить застосунок уже повернуто), а там, де підпис стиснуло до половини пікселя, — зображення місця, де він мав бути.' },
          { img: 'story/c06.png', t: 'Той самий запуск, згрупований', d: 'Один запуск, три способи прочитання, і жоден із них не є переказом інших. Це <b>таблиця</b>: варіант, проблема і елементи, з якими вона сталася. Варіант друкується там, де він змінюється, і вид проблеми \u2014 там, де змінюється він, тож посередині сторінки ви проглядаєте список різних проблем, а не той самий абзац тричі: одна проблема, спільна для трьох елементів, \u2014 це один рядок із <b>\u00d73</b>, а всі три стоять у колонці поруч. І зверніть увагу, чого тут <i>немає</i>: ані Check variants, ані списку, ані рядка про те, що читатиме наступний запуск. Звіт \u2014 це те, що читають, і єдиний вихід зі сторінки \u2014 <b>\u2190 Back</b>.' },
          { img: 'story/c07.png', t: 'По одній за раз, у розмірі, в якому це сталося', d: 'Саме заради цього способу й робилися зображення. Згори <b>\u2039 2 / 6 \u203a</b>: котра з якої кількості, значення, з якого вона взялася, речення, елемент \u2014 і знімок, що заповнює панель, а не сидить у натуральну величину: до чотирьох разів, квадратними пікселями, а не згладжено. Половина цих випадків \u2014 чотири пікселі обрізаного хвостика літери, а 90-піксельний знімок посеред порожньої панелі \u2014 це звіт без доказів. Стрілки зупиняються на обох кінцях, а не починають спочатку, тож видно, коли ви побачили все. А <b>Save as PDF</b> виносить увесь запуск за межі вкладки \u2014 що перевірено, що відмовилося і чому, кожна проблема таблицею, а тоді кожна ще раз зі своїм зображенням \u2014 для рецензента в pull request і дизайнера, який має погодитися, що верстка неправильна: ані той, ані інший кнопки натиснути не можуть.' },
          { img: 'story/c05.png', t: 'У панелі, яку ви й так тримаєте відкритою', d: 'Баг, знайдений під варіантом, — не інший вид бага, це баг, знайдений там, де ви не стояли. Знахідки потрапляють у Problems під <b>Variants</b>, з варіантом, вписаним у речення, впорядковані разом з усім іншим, що не так із застосунком, і клікаються до елемента, як і кожен інший рядок там. Полагодьте одну й запустіть знову: рядки, яких запуск більше не знаходить, ідуть разом із ним.' },
          { t: 'А застосунок — рівно там, де ви його лишили',
            d: 'Кожна зміна записується в момент, коли її роблять, і звільняється у finally — дисципліна реєстру відновлення, якою ❄ Hold користується з 12.1.0, — і збій одного відновлення не лишає покинутими ті, що за ним у черзі. Самотести стверджують, що застосунок після цього ідентичний, аж до словника ресурсів, який затінює масштаб тексту. Агент отримує той самий запуск за власним дозволом: він пише властивості вашого застосунку, тож ваші обробники виконуються, і він нічого не натискає.',
            code: [
              '$ run_variants  {\"axis\": \"size\", \"values\": [\"360x640\", \"1024x768\"]}',
              '  Window size · 360 × 640   — 5 findings',
              '      error #2 TextBlock “RECENT BUILDS”  text is cut off here',
              '            and reads in full at the baseline',
              '  Window size · 1024 × 768  — nothing changed for the worse',
            ] },
        ] },
      { key: 'repro', h: '⏺ Збережи відтворення', sub: 'Запиши, що ти робив, заморозь те, що має бути правдою, і відтвори це пізніше — у вікні або на білд-машині, де ніхто не дивиться.',
        steps: [
          { t: '⏺ Збережи відтворення',
            d: 'Ваду на шість кроків углиб можна відтворити рівно доти, доки хтось виконує ті шість кроків. Передана колезі, вона стає абзацом інструкцій; передана CI — не стає нічим.',
            d2: 'Тож артефактом стає сама сесія. Усе, що отримує застосунок, записується просто під час роботи — і ваше, і агентове — звіряється з тим, що ви назвали правильним, і пізніше відтворюється тим самим справжнім введенням.',
            newsTitle: 'Нове у 12.1.7',
            news: [
              { k: 'Вкладка Session', d: 'записує ваші кліки й набирання, потім відтворює їх' },
              { k: 'Перевірки', d: 'позначте, що має бути правдою, поки записуєте' },
              { k: 'Відтворення в CI', d: 'білд-машина запускає сесію і падає, коли падає застосунок' },
              { k: 'Агенти теж', d: 'запис і відтворення через MCP' },
              { k: 'Полагоджено 3D-вигляд', d: 'шари стояли не там, текст читався дзеркально' },
            ] },
          { img: 'story/r02.png', t: 'Вона записує себе, поки ви працюєте', d: 'Нічого не налаштовували і жодного селектора не писали руками. У списку — те, що застосунок справді отримав: клік по кнопці розгортання, перетягування тротлу, слово, введене у фільтр — кожен крок названий так, як ви назвали контрол, із секундою, коли він прийшов. Дії агента лягають у той самий список: із 12.1.6 обидва приходять як те саме платформне введення, тож сесії байдуже, чия це була рука.' },
          { img: 'story/r03.png', t: 'Перевірка — це заморожений факт', d: 'Запис без очікування — це макрос: він доводить, що кроки виконались, а не що вони спрацювали. Виберіть елемент, натисніть ✓ — і меню будується з цього елемента таким, яким він є зараз: кожен рядок уже несе значення, яке він стверджуватиме. Ви обираєте, що важливо; значення читається за вас, поки воно ще на екрані — єдина мить, коли воно не може бути хибним.' },
          { img: 'story/r04.png', t: 'Відтворення: те саме введення, у тому самому порядку', d: 'Шість кроків, зелено. Три дії зайшли справжнім платформним введенням тим шляхом, який збудувала 12.1.6, перевірка перечитала властивість тим самим форматером, крізь який дивиться панель Properties, а два останні — нічого нового в Problems і жодної нової помилки прив’язки — додались без прохання. Темп: наввипередки, як записувалось, учетверо швидше або по кроку на натиск Next.' },
          { img: 'story/r05.png', t: 'А коли розходиться — каже чому', d: 'Хтось вимкнув кнопку між записом і зараз. Відтворення не звітує про клік, якого не робило: воно спиняється на кроці 1 з 6, називає причину словами застосунку, пише знімок тієї миті поруч із файлом сесії й вибирає елемент у дереві. Стан, що впав, ще на екрані — і саме заради цього відтворюють у вікні, а не в CI.' },
          { t: 'Той самий файл, на білд-машині', d: 'Сесія — це JSON за шляхом, який ви обрали, і його місце в репозиторії поруч із вадою, яку він відтворює. На білд-машині застосунок відтворює її на старті й виходить із відповіддю — 0 відтворено, 1 розійшлось, 2 проблема в самому файлі — друкуючи ті самі рядки PASS/FAIL, які самотести друкують із 12.1.0. Крок CI, що шукає FAIL, не мусить вчити нічого нового.',
            code: [
              '$ AVA_DEVTOOLS_REPLAY=repro/filter-loses-its-text.json ./MyApp',
              '  REPLAY PASS 1. click Button #DeployButton',
              '  REPLAY PASS 2. drag Slider #Throttle by 60, 0',
              '  REPLAY FAIL 3. ✓ TextBox #BuildFilter.Text is orbit',
              '  REPLAY      Text is , and the session expected orbit.',
              '  REPLAY 2 pass, 1 fail  (filter-loses-its-text.json)',
            ] },
        ] },
      { key: 'input', h: '⌁ Ввід через MCP', sub: 'Агент може клікати, вводити текст і перетягувати у вашому застосунку — справжній ввід платформи, за власним перемикачем, і все зроблене видно на Timeline.',
        steps: [
          { t: '⌁ Ввід через MCP',
            d: 'Агент міг прочитати будь-який наслідок дії — і не міг виконати жодної. Він бачив, що флайаут відкритий, але не міг його відкрити; читав повідомлення про помилку валідації, але не міг надрукувати значення, яке її спричиняє.',
            d2: 'Тепер він може діяти: сім інструментів, які клікають, наводять, тягнуть, крутять колесо, тиснуть клавіші, друкують текст і переносять фокус — справжній ввід платформи, за власним дозволом, і кожна дія лягає і у ваш Timeline, і в його власний.',
            newsTitle: 'Нове у 12.1.6',
            news: [
              { k: 'Вісім нових інструментів, 25 разом', d: 'клік, наведення, перетягування, прокрутка, клавіші, текст, фокус, очікування' },
              { k: 'Справжній ввід, а не імітація', d: 'ваші обробники працюють як для людини' },
              { k: 'Доріжка вводу на Timeline', d: 'кожна дія — над тим, що вона спричинила' },
              { k: 'Маркер над застосунком', d: 'плашка з назвою того, що відбувається' },
              { k: 'Жодного вдаваного успіху', d: 'неможливу дію відхиляють, назвавши причину' },
            ] },
          { img: 'story/i02.png', t: 'Це ваш застосунок, і його клікають', d: 'Жодної події не було підкинуто кнопці. Дія пішла сирою подією платформи через власний input manager Avalonia — тими самими дверима, якими заходить операційна система, — тож ціль знайшов hit testing, обробник спрацював тому, що до нього дійшли, і деплой справді пішов. Фіолетова пігулка — це інструмент, який каже про це вголос: застосунок, що рухається сам, — це полювання на баг, а той, що називає гостя, — це сеанс.' },
          { img: 'story/i03.png', t: 'Клік — над усім, що він спричинив', d: 'Фокус, натиснення, текст статусу з idle у deploying 65% з MainWindow.OnDeployClick позаду, далі сам Button.Click — усе під одним рядком, який їх пояснює. Набраний текст і акорд клавіш лягають у ту саму доріжку миттю пізніше. Це ваша стрічка, а не лише агентова: коли застосунком керує щось іще, його дії мають стояти над своїми наслідками.' },
          { img: 'story/i04.png', t: 'Він чекав, поки ви дозволите', d: 'Сервер — один перемикач, ввід — інший. Галочка «Allow input» вмикає сім із двадцяти п’яти інструментів; вона діє з наступного виклику, а не з наступного запуску, тож знята галочка зупиняє агента посеред сеансу, і рядок під нею перестає казати read-only тієї ж миті. Клік запускає ваші обробники, а вони можуть усе, що може ваш застосунок.' },
          { img: 'story/i05.png', t: 'Які інструменти діють — і що в них уже просили', d: 'Вкладка позначає діючі інструменти знаком ⌁ у тому ж кольорі, що й Timeline, і рахує виклики до кожного. Шістнадцять лише дивляться; два заморожують тимчасовий стан; сім діють. Лічильники — це те, чим ви потім дізнаєтеся, що саме агент зробив, а рядок статусу каже, що ввід дозволено, доки він дозволений.' },
          { t: 'Відповідь — це вердикт застосунку', d: 'Дія, яка звітувала б лише «клікнув», мало чого варта. Кожна каже, що застосунок із цим зробив: чи хтось це обробив, куди пішов фокус, що відкрилося чи закрилося, який текст змінився. А wait_for — це те, чим агент дізнається, що застосунок уже відреагував, замість спати й сподіватися.',
            code: [
              '$ click  {"elementId": 2}',
              '  Clicked #2 Button #DeployButton at (871, 398). The application handled it.',
              '  Focus moved from nothing to #2 Button #DeployButton.',
              '',
              '$ wait_for  {"query": "deploying"}',
              '  There after 1 ms.',
              '  #9 Run #StatusRun  "deploying 65%"',
            ] },
          { t: 'Він відмовляє, а не вдає', d: 'Небезпечна відповідь — бадьоре «клікнув» на клік, який нічого не зробив. Ціль перекрита, вимкнена, невидима, нульового розміру або взагалі не прямокутник — відмова своїми словами. Так само і ввід, який тихцем означав би щось інше.',
            code: [
              '$ click  {"elementId": 2}',
              '  #2 Button #DeployButton is at (871, 396), but what is on top there is',
              '  #14 LightDismissOverlayLayer. A click would go to that, not to this.',
              '',
              '$ type_text  {"elementId": 10, "text": "a\\nb"}',
              '  That string contains a newline or a tab. Those are keys, not text: type',
              '  the line, then press_key Enter (or Tab).',
            ] },
        ] },
      { key: 'a11y', h: '🩻 Інше дерево', sub: 'Дерево, яким ходить скрінрідер, аудит, що читає його за вас, і кожна клавіатурна зупинка, пронумерована просто над застосунком.',
        steps: [
          { t: '🩻 Інше дерево',
            d: 'У вашого застосунку два дерева. Одне — те, яке ви бачите; друге — те, яким ходить скрінрідер: інший склад, інша вкладеність, інші назви.',
            d2: 'Кожен баг доступності — це розбіжність між ними, і досі на друге не було як подивитися зсередини процесу, який його будує.',
            newsTitle: 'Нове у 12.1.5',
            news: [
              { k: 'Дерево доступності', d: 'третій режим поруч із візуальним і логічним, з озвучуваною назвою та роллю в колонках' },
              { k: 'Оверлей порядку Tab', d: 'кожну клавіатурну зупинку пронумеровано над робочим застосунком, усе, куди Tab не потрапляє, обведено червоним' },
              { k: 'Знахідки в Problems', d: 'контроли, що озвучуються лише роллю, клавіатурні пастки, контраст за WCAG 2.1' },
              { k: 'Доступність через MCP', d: 'get_tab_order, новий режим у get_tree, нова категорія в get_problems' },
              { k: 'MCP', d: 'налаштування в одному місці, а вкладка рахує виклики до кожного інструмента' },
              { k: 'Покращення інтерфейсу', d: 'колонки дерева тягнуться, кожну межу видно, довгі рядки Problems згортаються в трикрапку' },
            ] },
          { img: 'story/y02.png', t: 'Перемкніть дерево на те, що бачить скрінрідер', d: 'У випадайці режимів є третій пункт. Дерево перебудовується на автоматизаційних peer’ах і отримує дві колонки — озвучувану назву й роль — тож те, як елемент назвуть уголос, читається тим самим поглядом, що й структура. Це control view, а не сирий peer-tree: 66 вузлів там, де у візуальному дереві 228, і саме ця різниця — суть.' },
          { img: 'story/y03.png', t: 'Озвучується лише роллю', d: 'Натисніть Scan now — і аудит проходить разом з рештою. Чотири контроли тут відгукуються на «edit», «combobox», «slider» і «button» — тип, ніколи призначення. Відкритий рядок каже, що саме буде озвучено і чого контролю бракує, поруч зі зламаними прив’язками і затіненими ключами ресурсів.' },
          { img: 'story/y04.png', t: 'Подивіться, куди йде клавіатура', d: 'Натиснути Tab — найдешевший тест доступності, і його ніхто не робить, бо дізнатися означає натиснути тридцять разів і все запам’ятати. Увімкніть оверлей — і кожну зупинку пронумеровано просто над застосунком, з’єднано в порядку відвідування, поворот на початок — пунктиром. Нитка, що двічі перетинає вікно, і є знахідкою: ця форма читається не в тому порядку, в якому виглядає.' },
          { t: 'У агента немає пальців', d: 'Тому він питає. Обхід — власний обхід фреймворку, тож агент отримує той порядок, яким Tab іде насправді, а аудит тим самим подихом каже, яка з цих зупинок не озвучиться ніяк. Зупинці 8 нічим себе назвати.',
            code: [
              '$ get_tab_order  {}',
              '  10 tab stops, cycling',
              '',
              '   1  #7 Button  eu-central ▾',
              '   2  #8 CheckBox  auto',
              '   3  #9 Button  Scale up',
              '   4  #10 Button  Scale down',
              '   5  #4 ToggleSwitch  ToggleSwitch "AutoScale"',
              '   ⋯',
              '   8  #1 TextBox  TextBox',
              '',
              '$ get_problems  {"scan": true}',
              '  ERROR Accessibility  TextBox #1',
              '        an Edit with no accessible name — a screen reader',
              '        announces it as "edit" and nothing else',
            ] },
        ] },
      { key: 'agent', h: '🤖 Застосунок відповідає сам за себе', sub: 'Стек за кожною зміною, повільні кадри поруч із ним — і MCP-ендпойнт лише для читання, що віддає весь інструмент кодовому агенту.',
        steps: [
          { t: '🤖 Застосунок відповідає сам за себе',
            d: 'Неправильне значення каже, яке воно, і ніколи — хто його встановив. А агент, якого ви попросили це виправити, читає вихідний код заради стану, який існує лише під час роботи застосунку.',
            d2: 'Тепер одне відтворення записує стек за кожною зміною, повільні кадри лягають поруч із тим, що робив застосунок, а кодовий агент може викликати ті самі рушії, якими користуються вкладки — лише на читання, через loopback.',
            newsTitle: 'Нове у 12.1.4',
            news: [
              { k: 'MCP-ендпойнт', d: 'лише для читання, на loopback — двадцять п’ять інструментів віддають агенту дерево, властивості, стилі, лейаут, ресурси, проблеми, таймлайн, логи та знімки, а з вашого дозволу — ще й кліки й друкування' },
              { k: 'Вкладка й сторінка налаштувань', d: 'увімкнути ендпойнт, задати порт і побачити, що агент уже запитував' },
              { k: 'Один рядок, щоб зареєструвати', d: 'картка ⚙ дає команду claude mcp add чи codex mcp add — уже з іменем і портом цього застосунку' },
              { k: 'Захоплення причини', d: 'стек викликів за кожною записаною зміною, тож одне відтворення відповідає «хто це змінив» одразу для всіх влучань' },
              { k: 'Break next', d: 'зводить дебагер рівно на одну зміну — коли потрібен живий стек із локальними змінними' },
              { k: 'Смуга Perf', d: 'повільні кадри та проходи layout лягають у таймлайн поруч із тим, що робив застосунок' },
              { k: 'Прогулянка по вьюмоделі', d: 'inspect_object йде за DataContext у його колекції та в об’єкти всередині них' },
              { k: 'Дотягнутися до тимчасового UI', d: 'агент може перелічити відкрите, заморозити його і примусити :pointerover там, де вказівника немає' },
            ] },
          { img: 'story/a02.png', t: 'Кожен рядок називає винуватця', d: 'Увімкніть Cause і відтворіть один раз. Кожен рядок несе перший із ваших власних кадрів прямо в собі — MainWindow.OnDeployClick — тож стрічка з двадцяти змін є двадцятьма відповідями, а не двадцятьма новими питаннями. Ніщо не зупиняється й не паузиться: застосунок працює на повній швидкості.' },
          { img: 'story/a03.png', t: 'Розгорніть весь стек', d: 'Картка деталей показує стек від найглибшого кадру, і кожен кадр — посилання у ваш редактор. Названо лише ваші кадри — прогони фреймворка між ними згортаються в «⋯ 26 framework frames», а власну механіку DevTools відкидає повністю.' },
          { img: 'story/a04.png', t: 'Повільні кадри поруч із причиною', d: 'Perf міряє застосунок на ходу і кладе повільне в ту саму стрічку: прохід layout на 38.7 мс і кадр на 363.6 мс — одразу після кліку. Повільне міряється проти бюджету, який дисплей справді витримує — медіани нещодавніх кадрів, тож одна затримка не перевизначить норми.' },
          { t: 'Три виклики — і агент має рядок', d: 'У XAML написано Aprover, а в’юмодель пропонує Approver. Скан, який знаходить біндінги, що ще не спрацювали, прогулянка в DataContext і місце оголошення — і агент знає рядок для правки, без дебагера і не ввівши нічого у ваш застосунок.',
            code: [
              '$ get_problems  {"scan": true}',
              '  Scanned 266 elements, 455 bindings.',
              '  ERROR Binding  Run #2.Text',
              "        'Aprover' resolves to nothing — the binding never produces a value",
              '',
              '$ inspect_object  {"elementId": 2, "path": "DataContext"}',
              '  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus',
              '  properties:',
              '    Approver = on-call: mira',
              '',
              '$ get_element  {"elementId": 2}',
              '  declared at: MainWindow.axaml:309',
            ] },
          { t: 'Відповіді, яких більше ніхто не дасть', d: 'Хто це змінив — і як виглядає hover для того, хто не має вказівника. Шістнадцять із двадцяти п’яти інструментів лише читають. Замороження попапів вимагає окремого дозволу і все повертає; кліки й друкування — власного, і кожну інжектовану дію позначено на таймлайні.',
            code: [
              '$ get_timeline  {"elementId": 11}',
              '  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11',
              '       stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main',
              '',
              '$ pin_class  {"elementId": 24, "pseudoClass": ":pointerover"}',
              '  #24 now holds :pointerover. It renders as if the pointer were there —',
              '  screenshot it, then unpin. Puts itself back in 120s if you do not.',
            ] },
        ] },
      { key: 'live', h: '⚡ Дерево показує «зараз»', sub: 'Живе дерево всіх вікон застосунку — зміни з’являються щойно стаються, інструмент має власну тему, а жести перепризначаються у картці налаштувань.',
        steps: [
          { t: '⚡ Дерево показує «зараз»',
            d: 'Дерево було знімком: відкрили діалог, розгорнули флаяут, додали рядок — а воно показувало світ таким, яким той був на момент останнього Refresh.',
            d2: 'Дерево показує «зараз»: воно живе разом із застосунком, усі вікна живуть в одному DevTools із коренем-застосунком, інструмент має власну тему, а жести перепризначаються у картці налаштувань.',
            newsTitle: 'Нове у 12.1.3',
            news: [
              { k: 'Живе дерево', d: 'що йде за застосунком — діалоги, флаяути й нові рядки з’являються щойно стаються' },
              { k: 'Кнопка паузи', d: 'ставить зміни в чергу за крапкою замість того, щоб рухати дерево під вказівником' },
              { k: 'Один DevTools на всі вікна', d: 'із коренем-застосунком, діалоги включно' },
              { k: 'Власна тема', d: 'тож інструмент виглядає як слід із будь-якою темою застосунку чи без неї' },
              { k: 'Перепризначувані жести', d: 'у картці налаштувань — просто натисніть нові клавіші для відкриття, hold і hover-inspect' },
              { k: 'Версія на панелі', d: 'синіє і отримує ↑, коли вийшла новіша — клацніть, щоб побачити нотатки' },
            ] },
          { img: 'story/l02.png', t: 'Зміни з’являються щойно стаються', d: 'Додайте рядок, відкрийте флаяут, приберіть контрол — дерево вплітає зміну за чверть секунди, і новий рядок спалахує, як завжди спалахували живі розміри. Розгортання, згортки, scope і виділення переживають кожне оновлення.' },
          { img: 'story/l03.png', t: 'Пауза, коли треба читати', d: 'Кнопка-пульс поруч із Refresh ставить живі оновлення на паузу; зміни стають у чергу за крапкою замість того, щоб рухати дерево під вказівником. Продовження застосовує чергу одразу — а Refresh працює в обох станах.' },
          { img: 'story/l04.png', t: 'Усі вікна — один DevTools', d: 'Корінь дерева — застосунок: кожне вікно є вузлом верхнього рівня, діалоги включно, і вони з’являються та зникають наживо. F12 у будь-якому вікні фокусує той самий DevTools і виділяє це вікно.' },
          { img: 'story/l05.png', t: 'Scope на одне вікно', d: 'Scope на вікно віддає йому все дерево, з хлібними крихтами назад до застосунку. Timeline, Problems і пошук у будь-якому разі охоплюють усі вікна.' },
          { img: 'story/l06.png', t: 'Зробіть інструмент своїм', d: 'Картка налаштувань перепризначає жести відкриття і hold простим натисканням нових клавіш, перемикає hover-inspect на Alt, коли Ctrl+Shift конфліктує з застосунком, і керує зворотним відліком, stay-on-top, живим деревом та перевіркою оновлень. А ще DevTools тепер має власну тему — і виглядає як слід із будь-якою темою застосунку чи без неї.' },
        ] },
      { key: 'find', h: '🔎 Знайти все', sub: 'Що зламалося, елемент із цими словами, який ресурс переміг, хто обробив подію — знайдено в одному місці.',
        steps: [
          { t: '🔎 Знайти все',
            d: 'Ваш застосунок знає, що не так — впалий біндінг, затінений ресурс, обробник, що проковтнув клік. Докази ж були розкидані по логах, словниках і коду.',
            d2: 'Знайти все: панель Problems збирає зламане, Ctrl+K знаходить будь-що за словами на екрані, ресурси пояснюють себе, події називають обробник, а посилання file:line відкривають ваш власний IDE.',
            newsTitle: 'Нове у 12.1.2',
            news: [
              { k: 'Панель Problems', d: 'збирає помилки біндінгів, помилки застосунку та дубльовані ключі ресурсів — кожну зі зрозумілою причиною' },
              { k: 'Пошук Ctrl+K', d: 'по діях, елементах, ресурсах і властивостях — наберіть слова, які бачите на екрані' },
              { k: 'Резолюція ресурсів', d: 'показує кожне визначення ключа в порядку резолюції, переможець позначений' },
              { k: 'Обробники на ім’я', d: 'у маршруті події — MainWindow.OnDeployClick, із посиланням на код' },
              { k: 'Посилання file:line', d: 'відкривають ваш власний IDE — знайдений під платформу, працюючі вікна використовуються повторно' },
            ] },
          { img: 'story/f02.png', t: 'Усе зламане — одним списком', d: 'Панель Problems збирає помилки біндінгів, помилки застосунку та дубльовані ключі ресурсів — помилки першими, кожна зі зрозумілою причиною. Scan now перевіряє кожен живий біндінг і ловить те, що впало до відкриття DevTools.' },
          { img: 'story/f03.png', t: 'Ctrl+K знаходить будь-що', d: 'Один пошук по діях, елементах, ресурсах і властивостях — з категоріями в міру набору. Наберіть слова з екрана й знайдіть те, що їх показує; порожній запит показує всі дії.' },
          { img: 'story/f04.png', t: 'Який ресурс переміг?', d: 'Кожне визначення ключа в порядку резолюції — переможець позначений, затінені закреслено, означальний XAML на один клік нижче. Редагування застосовуються наживо.' },
          { img: 'story/f05.png', t: 'Хто обробив подію?', d: 'Деталі події відтворюють маршрут таким, яким він пройшов: кожен відвіданий елемент, обробники на ім’я — MainWindow.OnDeployClick — кожен із посиланням на код, а хоп, що встановив Handled, позначено ⚑.' },
          { img: 'story/f06.png', t: 'Посилання відкривають ваш IDE', d: 'Rider, VS Code і Visual Studio знаходяться на Windows, macOS і Linux; IDE, що запустив застосунок, відкривається без питань, працюючі вікна використовуються повторно, а вибір запам’ятовується — Shift+клік повертає його.' },
        ] },
      { key: 'explain', h: '🔍 Explain everything', sub: 'Чому такий розмір, що всередині значення, хто перемістив фокус, як виглядає градієнт — відповіді на місці.',
        steps: [
          { t: '🔍 Explain everything',
            d: 'DevTools показують кожне значення. Але чому воно саме таке — ширина, стрибок фокуса, вміст DataContext — досі доводилося з’ясовувати самотужки.',
            d2: 'Explain everything: вкладка Layout пояснює, як елемент отримав свій розмір, будь-яке значення відкривається в інспекторі, зміни фокуса лягають на таймлайн, а градієнтні пензлі отримали візуальний редактор.',
            newsTitle: 'Нове у 12.1.1',
            news: [
              { k: 'Вкладка Layout', d: 'відновлює, як елемент отримав свій розмір — аж до властивості, що це вирішила' },
              { k: 'Інспектор значень', d: 'на кожному посилальному значенні — властивості й поля наживо, вкладені об’єкти включно' },
              { k: 'Пошук і закріплення', d: 'усередині великих об’єктів: тип відкривається лише з потрібними членами' },
              { k: 'Фокус на таймлайні', d: 'поруч із подіями, що його спричинили, а сфокусований елемент завжди названо' },
              { k: 'Редактор градієнтів', d: 'колірні стопи, зсуви, геометрія і режим spread — із живим прев’ю' },
            ] },
          { img: 'story/e02.png', t: 'Чому такий розмір?', d: 'Вкладка Layout відновлює рішення: що запропонував батько, що попросив елемент, яке обмеження вирішило і що вирівнювання зробило з рештою місця. Вирішальна властивість веде просто туди, де її задано, а панель 3×3 редагує вирівнювання одним кліком.' },
          { img: 'story/e03.png', t: 'Інспектуйте будь-яке значення', d: 'Кожне посилальне значення у Properties має 🔍 — DataContext відкривається живою карткою: властивості й поля, вкладені об’єкти для заглиблення, 👁 спостереження на таймлайні, перехід до C#-коду.' },
          { img: 'story/e04.png', t: 'Шукайте і закріплюйте потрібне', d: 'Великі об’єкти залишаються керованими: шукайте члени за іменем чи значенням, закріплюйте важливі — тип відкриється лише з ними, решта за «show all».' },
          { img: 'story/e05.png', t: 'Історія фокуса', d: 'Зміни фокуса лягають на таймлайн поруч із подіями, що їх спричинили, а статусний рядок завжди називає сфокусований елемент — увімкніть follow, і дерево слідкуватиме наживо.' },
          { img: 'story/e06.png', t: 'Редагуйте градієнти візуально', d: 'Градієнтні пензлі відкривають справжній редактор: колірні стопи з пікером, зсуви, геометрія, режим spread — із живим прев’ю, що застосовується одразу.' },
        ] },
      { key: 'hold', h: '❄ Hold the moment', sub: 'Попапи, флаяути, тултіпи та hover-стилі — заморожені на льоту одним жестом і досліджувані як звичайний UI.',
        steps: [
          { t: '❄ Hold the moment',
            d: 'Тултіпи, флаяути та hover-стилі живуть, лише поки їх тримає курсор — щойно ви тягнетеся до інспектора, те, за чим ви полювали, закривається саме.',
            d2: 'Заморозьте попапи, флаяути, тултіпи та hover-стилі одним жестом — натисніть Shift+F12, поки застосунок показує потрібний момент — і досліджуйте заморожену сцену як будь-що інше. Плюс панель закріплення станів, копіювання баг-репорту та меню в стилі Office.',
            newsTitle: 'Нове з Hold',
            news: [
              { k: 'Один жест заморозки', d: 'Shift+F12 утримує попапи, флаяути, тултіпи та hover-стилі точно такими, як вони є' },
              { k: 'Заморожена сцена', d: 'якою можна ходити: попап тепер звичайний UI — виділяйте, читайте властивості, межі та стилі' },
              { k: 'Панель закріплення станів', d: 'вмикає :pointerover, :pressed, :focus чи будь-який власний псевдоклас' },
              { k: 'Копіювання баг-репорту', d: 'DPI-коректний скриншот або псевдо-XAML шлях, межі та всі недефолтні властивості' },
              { k: 'Чисте зняття', d: 'Esc повертає все точно як було, а власні відліки запам’ятовуються' },
            ] },
          { img: 'story/h02.png', t: 'Заморозьте на льоту', d: 'Озбройте відлік кнопкою ❄ — або натисніть Shift+F12 просто в застосунку — і підготуйте сцену, поки таймер спливає над вікном. На нулі відкритий флаяут перестає слухатись фокуса: він залишається точно як був, а все, що утримує заморозка, отримує в дереві значок ❄.' },
          { img: 'story/h03.png', t: 'Увійдіть у заморожену сцену', d: 'Попап тепер — звичайний UI: виберіть пункт меню, читайте його властивості, межі та стилі — ніщо не закривається, поки діє hold.' },
          { img: 'story/h04.png', t: 'Закріпіть потрібні стани', d: 'У вкладці Styles з’являється панель закріплення станів: увімкніть :pointerover, :pressed, :focus чи будь-який власний псевдоклас — застосунок рендерить його, ніби миша досі там.' },
          { img: 'story/h05.png', t: 'Скопіюйте баг-репорт', d: '📷 кладе в буфер DPI-коректний скриншот — або повний звіт: псевдо-XAML шлях, межі та всі змінені властивості, готові до вставки в issue.' },
          { img: 'story/h06.png', t: 'Відпустіть, коли готово', d: 'Esc у застосунку — або Unfreeze у меню ❄ — повертає все точно як було. Власні інтервали відліку запам’ятовуються.' },
        ] },
      { key: 'tree', h: 'Розумне дерево', sub: 'Вибір елемента, розкриття прихованих рівнів по одному, точне відкриття згорток, приховування зайвого, scope і пошук — один безперервний сценарій.',
        steps: [
          { img: 'story/s01.png', t: 'Вибір — дерево стискається', d: 'Натисніть ⌖ Pick element і клацніть будь-що в застосунку. Дерево згортається до вікна, ваших view та цілі — обгортки складаються в чипи «⋯ N levels».' },
          { img: 'story/s02.png', t: 'Крок за кроком', d: 'Alt+↑ відкриває рівно один прихований рівень за раз.' },
          { img: 'story/s03.png', t: 'Клацніть згортку…', d: 'Зʼявляється список прихованих елементів — у стилі самого дерева.' },
          { img: 'story/s04.png', t: '…і зʼявляється лише він', d: 'Чип розділяється: «⋯ N levels» + елемент + «⋯ M levels».' },
          { img: 'story/s05.png', t: 'Ховайте зайве', d: 'Delete — елемент повертається у свій чип.' },
          { img: 'story/s06.png', t: 'Меню у стилі Office', d: 'Підменю Ancestors, Descendants, Element і Copy — іконка та шорткат для кожної дії; предки першими, як і читається дерево.' },
          { img: 'story/s07.png', t: 'Згорнути предків', d: 'Shift+↑ лишає ваші view, ховає обгортки.' },
          { img: 'story/s08.png', t: 'Scope', d: 'Будь-який елемент стає коренем, хлібні крихти ведуть назад. Esc — вихід.' },
          { img: 'story/s09.png', t: 'Пошук', d: 'За типом, іменем або класом стилю — F3 циклює збіги.' },
          { img: 'story/s10.png', t: 'Живі розміри', d: 'Колонка розмірів спалахує, щойно застосунок змінюється.' },
        ] },
      { key: 'track', h: 'Трекінг значень', sub: 'Відстежуйте одну властивість по всьому дереву: кольори за значенням, жива легенда, згортання до змін і закріплені рядки — один безперервний сценарій.',
        steps: [
          { img: 'story/t01.png', t: 'Дві приховані кнопки на кожному рядку', d: 'Наведіть курсор на будь-який рядок Properties: ⊙ track відстежує значення по дереву, 📌 pin тримає рядок згори.' },
          { img: 'story/t02.png', t: 'Один клік — дерево у кольорах значень', d: 'Відстежуйте DataContext: MainViewModel скрізь, де він успадковується, острівець OrbitViewModel, null у власній групі.' },
          { img: 'story/t03.png', t: 'Легенда, що рахує все', d: 'Кожне значення в дереві з живим лічильником — а інстанси отримують номери: «OrbitViewModel #1».' },
          { img: 'story/t04.png', t: 'Значення змінюються — кольори слідують', d: 'Другий OrbitViewModel, призначений у запущеному застосунку: той самий тип, власний колір — #2. Перекласифікація за 250 мс, навіть у згорнутих чипах.' },
          { img: 'story/t05.png', t: 'Згорнути до змін', d: 'Один клік лишає тільки елементи, де значення відрізняється від батьківського — кожна межа DataContext на одному екрані.' },
          { img: 'story/t06.png', t: 'Закріпіть те, що пильнуєте', d: '📌 піднімає ваші властивості на початок списку; решта чекає за «Show more».' },
        ] },
      { key: 'timeline', h: 'Один таймлайн: події, властивості, в’ю-моделі', sub: 'Позначте те, що вас цікавить — усе, що з ним відбувається, лягає в одну хронологічну стрічку: причина і наслідок поруч.',
        steps: [
          { img: 'story/u01.png', t: 'Нічого не записується без вашої згоди', d: 'Позначте слайдер, кнопку та в’ю-модель — чипи списку спостереження показують, що саме бачить таймлайн.' },
          { img: 'story/u02.png', t: 'Чотири доріжки, одна хронологічна стрічка', d: '⚡ routed-події, ◆ зміни властивостей, ↻ сповіщення в’ю-моделей і ⚠ помилки біндінгів впереміш — тихі проміжки стають маркерами «⋯ +1.2 s».' },
          { img: 'story/u03.png', t: 'Зміна з біндінгу відкриває весь біндінг', d: 'Старе → нове, пріоритет, дефолт із метаданих — і прохід виразу: кожен крок шляху з живим джерелом і значенням. Посилання ↞ називає сповіщення-причину.' },
          { img: 'story/u04.png', t: 'Будь-який інстанс — під лупою', d: '🔍 відкриває рефлексійну картку: властивості й поля читаються наживо. 👁 додає в’ю-модель до списку спостереження звідусіль.' },
          { img: 'story/u05.png', t: 'Події несуть свій маршрут', d: 'Напрямок, джерело, аргументи — і візуальний ланцюжок, яким подія спливала; кожен елемент клікабельний.' },
          { img: 'story/u06.png', t: 'Події обираєте ви', d: 'Повний реєстр routed-подій із фільтром і пресетом Common — запис лише в піддеревах позначених елементів.' },
        ] },
    ],
  },
  tour: [
    { img: 'tab-properties.png', t: 'Інспектуйте та редагуйте все — наживо',
      lead: 'Кожна властивість вибраного елемента з типізованими редакторами та повним походженням значень.',
      pts: ['Згруповані attached-властивості, змінна ширина колонок, миттєвий фільтр',
            'Зразки кольору з пікером, сегментні перемикачі enum, чекбокси',
            'Значки джерела: ✏️ вручну · 🎨 стиль · ⇡ успадковано — клік показує, де і як',
            'Локально задані значення підсвічено — перевизначення видно одразу'] },
    { img: 'tab-styles.png', t: 'Стилі з переходом до коду',
      lead: 'Повний каскад елемента: тема, стилі з селекторами, шаблон і локальні значення.',
      pts: ['Редагуйте сеттери як живі локальні перевизначення',
            'Посилання file:line з підсвіченими фрагментами XAML',
            'Біндінги простежуються до члена в’ю-моделі — один клік до редактора'] },
    { img: 'tab-3d.png', t: 'Ваш UI у 3D',
      lead: 'Вікно, розкладене на текстуровані шари з живого знімка.',
      pts: ['Тягніть для обертання, колесо — масштаб, клік — вибір у дереві',
            'Деталізація: Visual · merged, Visual · all або Logical',
            'Зайві оверлеї та сюрпризи z-order видно миттєво'] },
    { img: 'tab-layout.png', t: 'Боксова модель як у браузері',
      lead: 'Margin, border і padding як інтерактивні зони — редагуйте будь-яку сторону на місці.',
      pts: ['Розміри, min/max, desired, bounds та вирівнювання перед очима',
            'Зміни застосовуються до запущеного застосунку одразу'] },
  ],
  feat: {
    h: 'Усе, що очікуєш від DevTools', sub: 'Підключіть один раз і натискайте F12 у будь-якому вікні.',
    cards: [
      { i: '📱', t: 'DevTools для застосунку на телефоні', d: 'Натисніть Connect — і вікно DevTools відкриється для застосунку на iPhone, Android-телефоні чи в симуляторі: усі вкладки, без переадресації портів, і попередній перегляд екрана телефона, що виділяє все, по чому ви клацнете.' },
      { i: '◐', t: 'Воно виглядає правильно лише у ваших умовах', d: 'Оберіть властивість, оберіть значення, натисніть Add — тема, масштаб тексту, розмір вікна, напрямок тексту, мова — і прочитайте застосунок знову на кожному значенні зі списку, чуючи лише те, що стало гірше: обрізаний текст, вміст, виштовхнутий за межі вікна, втрачений контраст, текст, який не побільшав, коли читач збільшив шрифт. Пресети від телефонної колонки до 4K — або наберіть той розмір, на якому ви справді працюєте. Застосунок може зареєструвати власні осі. Усе повертається рівно таким, яким його знайшли.' },
      { i: '⏺', t: 'Збережи відтворення', d: 'Запишіть, що отримує застосунок — ваше й агентове однаково — заморозьте те, що має бути правдою, поки воно нею є, і відтворіть пізніше: у вікні в будь-якому темпі або на білд-сервері, де воно виходить з ненульовим кодом на першому розходженні.' },
      { i: '🌳', t: 'Живе розумне дерево', d: 'Дерево, що читається як XAML і живе разом із застосунком: структурні зміни вплітаються щойно стаються і спалахують, а кнопка паузи дає спокійно читати. Підсвічування синтаксису, згортання як у редакторі, компактний вигляд після вибору, hide, focus, scope і пошук.' },
      { i: '🪟', t: 'Усі вікна — один DevTools', d: 'Корінь дерева — застосунок: кожне вікно є вузлом верхнього рівня і з’являється та зникає наживо. F12 будь-де фокусує той самий DevTools; scope віддає одному вікну все дерево.' },
      { i: '🎯', t: 'Трекінг значень', d: 'Відстежуйте будь-яку властивість по всьому дереву: однакове значення = однаковий колір, null у власній групі, жива легенда з лічильниками — а «Fold to changes» показує всі межі одразу.' },
      { i: '❄', t: 'Hold the moment', d: 'Shift+F12 заморожує те, що застосунок показує просто зараз — відкриті попапи, флаяути, тултіпи, hover-стилі. Досліджуйте заморожену сцену як звичайний UI; Esc відновлює все точно як було. Панель pin states вмикає :focus, :disabled чи будь-який кастомний псевдоклас на вимогу.' },
      { i: '⚠️', t: 'Панель Problems', d: 'Лише зламане — насамперед помилки біндінгів — помилки перед попередженнями, кожна зі зрозумілою причиною, посиланням reveal і повним розбором біндінгу. Scan now ловить помилки, що сталися до відкриття DevTools.' },
      { i: '🩻', t: 'Інше дерево', d: 'Те, чим ходить скрінрідер, поруч із тим, що бачите ви: роль, озвучувана назва і патерни для кожного елемента. Оверлей порядку Tab нумерує кожну клавіатурну зупинку просто над застосунком, контраст міряється так, як його визначає WCAG, а безіменні контроли, клавіатурні пастки й недосяжні зупинки фокуса потрапляють у Problems разом з усім іншим.' },
      { i: '⌨️', t: 'Ctrl+K: знайти будь-що', d: 'Один пошук по діях, елементах, ресурсах і властивостях — наберіть слова з екрана й знайдіть те, що їх показує.' },
      { i: '🏆', t: 'Який ресурс переміг?', d: 'Кожне визначення ключа в порядку резолюції — переможець позначений, затінені закреслено, живі редагування та код за один клік.' },
      { i: '📷', t: 'Копія як баг-репорт', d: 'Один клік кладе в буфер DPI-коректний скриншот плюс читабельний звіт — псевдо-XAML шлях, bounds, властивості з нетиповими значеннями. Rich-цілі вставляють обидва, графічні — PNG, текстові — markdown.' },
      { i: '🔍', t: 'Інспекція будь-якого значення', d: 'Будь-який об’єкт із панелі Properties відкривається в живій картці інспектора: вкладені значення розкриваються глибше, члени шукаються за іменем чи значенням, закріплення діють на тип, 👁 — на таймлайн, C# source — у редактор.' },
      { i: '📏', t: 'Чому такий розмір?', d: 'Вкладка Layout відновлює, як елемент отримав розмір — що запропонував батько, що він попросив, яке обмеження вирішило, що зробило вирівнювання — з переходом туди, де задано вирішальне значення.' },
      { i: '✏️', t: 'Живе редагування властивостей', d: 'Редагуйте кольори, градієнти, Thickness і живі прив’язки. Стежте за значеннями конвертерів на діаграмі, перевіряйте груповані входи MultiBinding і відкривайте визначення без перезбирання.' },
      { i: '📌', t: 'Закріплені властивості', d: 'Закріпіть властивості, які справді пильнуєте — вони підіймаються у групу вгорі списку; решта чекає за «Show more». Зберігається для користувача.' },
      { i: '🎨', t: 'Палітра кольорів', d: 'Кожен Color і пензель має зразок кольору з повноцінним колірним пікером. Градієнтні пензлі мають візуальний редактор — стопи, геометрія, spread, живе прев’ю. Зміни застосовуються наживо.' },
      { i: '📐', t: 'Боксова модель', d: 'Інтерактивні зони margin / border / padding із редагуванням кожної сторони, а також розміри, обмеження та вирівнювання.' },
      { i: '🧩', t: 'Стилі та фрейми значень', d: 'Усі застосовані стилі, тема і локальні значення з сеттерами, пріоритетом та станом активності. Редагування — як живі локальні перевизначення.' },
      { i: '🧊', t: '3D-вигляд шарами', d: 'Ваше вікно як текстуровані шари у 3D — обертайте, масштабуйте, клікайте для вибору. Візуальне, згорнуте або логічне дерево.' },
      { i: '🔗', t: 'Перехід до коду', d: 'file:line для елементів, стилів, біндінгів і в’ю-моделей. Підсвічені фрагменти XAML/C# — а посилання відкривають ваш власний IDE: Rider, VS Code чи Visual Studio, на будь-якій ОС.' },
      { i: '⏱', t: 'Таймлайн', d: "Знайдіть джерело чи обробник і виділіть діапазон на кольоровому графіку, щоб побачити події під час сплеску." },
    { i: '🕰', t: 'Захоплення причини', d: 'Кожна записана зміна несе стек викликів, що її спричинив, обрізаний до ваших власних кадрів. Відтворіть один раз і прочитайте всіх винуватців по черзі, кожен кадр веде до джерела — без брейкпойнта на кожне влучання. Break next ескалює до дебагера рівно на одну зміну.' },
    { i: '📈', t: 'Смуга Perf', d: 'Повільні кадри й проходи layout потрапляють у ту саму стрічку, що й усе інше, тож затримку видно поруч із тим, що робив застосунок. Повільне міряється проти бюджету, який ваш дисплей насправді витримує, а не проти середнього.' },
    { i: '🤖', t: 'Дати агентові подивитись (MCP)', d: 'Ендпойнт Model Context Protocol на локальному інтерфейсі, вимкнений, доки не попросять, і лише для читання, доки ви не скажете інакше: двадцять дев’ять інструментів дають агентові дерево, властивості, стилі, layout, ресурси, проблеми, таймлайн, логи і скріншоти запущеного застосунку — а за окремим перемикачем ще й змогу клікати та друкувати в ньому.' },
      { i: '📜', t: 'Перегляд логів', d: 'Помилки біндінгів, layout і система властивостей — навіть без LogToTrace(). З фільтрами, батчингом і захистом від зациклення.' },
      { i: '📊', t: 'Оверлеї рендерера', d: 'Лічильник FPS, графіки часу layout/render та підсвічування dirty-rect — одним перемикачем.' },
      { i: '🕵️', t: 'Джерело кожного значення', d: 'Одразу видно: значення типове, задане вручну, зі стилю, шаблону чи успадковане — з переходом до предка або точного місця в XAML.' },
      { i: '🌒', t: 'Темна тема в стилі IDE', d: 'Компактні елементи в дусі Rider/Unity, лише у вікні інструментів — із власною вбудованою темою, тож DevTools однаково виглядає з Fluent, Simple, сторонньою темою чи без жодної. Тема вашого застосунку не змінюється.' },
      { i: '⚙️', t: 'Налаштування і свої жести', d: 'Перепризначайте жести відкриття та hold простим натисканням нових клавіш, перемикайте hover-inspect на Alt або вимикайте, керуйте зворотним відліком, stay-on-top, живим деревом і перевіркою оновлень — усе зберігається на цій машині.' },
    ],
  },
  quick: { h: 'Швидкий старт', sub: 'Два рядки в App.axaml.cs — лише в Debug, у Release нічого не потрапляє.' },
  footer: { home: 'Головна', docs: 'Документація' },
  docs: {
    title: 'Документація — AvaDevTools', h: 'Документація',
    lead: 'Безкоштовні in-process DevTools для Avalonia 12 — безкоштовний аналог класичних інструментів F12.',
    contents: 'Зміст',
    groups: [
      { t: 'Початок роботи', ids: ['install', 'quickstart'] },
      { t: 'Можливості', ids: ['livetree', 'windows', 'phone', 'settings', 'problems', 'a11y', 'conditions', 'palette', 'resources', 'inlines', 'applogs', 'hold', 'tree', 'tracking', 'layout', 'inspector', 'timeline', 'cause', 'perf', 'session', 'tabs', 'capture', 'source'] },
      { t: 'Агенти (MCP)', ids: ['mcp', 'mcpconnect', 'mcpmobile', 'mcptools', 'mcpinput', 'mcpcases'] },
      { t: 'Довідник', ids: ['options', 'env', 'limits', 'feedback', 'updates'] },
    ],
    sections: [
      { id: 'install', t: 'Встановлення', html: `<pre><code>dotnet add package AvaDevTools</code></pre>
<p>Пакет націлений на <code>net8.0</code> і працює з Avalonia <strong>12.x</strong>. За бажанням підключайте лише в Debug:</p>
<pre><code>&lt;PackageReference Include=<span class="s">"AvaDevTools"</span> Condition=<span class="s">"'$(Configuration)' == 'Debug'"</span> /&gt;</code></pre>` },
      { id: 'quickstart', t: 'Швидкий старт', html: `<pre><code><span class="k">using</span> AvaDevTools;

<span class="k">public override void</span> Initialize()
{
    AvaloniaXamlLoader.Load(<span class="k">this</span>);
<span class="c">#if DEBUG</span>
    <span class="k">this</span>.AttachAvaDevTools();
<span class="c">#endif</span>
}</code></pre>
<p>Або для одного вікна: <code>myWindow.AttachAvaDevTools()</code>. Натисніть <span class="kbd">F12</span> у будь-якому вікні — на десктопі всі вікна ділять один DevTools із коренем-застосунком (див. <a href="#windows">Усі вікна — один DevTools</a>). Вікно DevTools за замовчуванням поверх інших (перемикач 📌 на панелі).</p>
<p>Утримуйте <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span> над застосунком, щоб інспектувати елемент під курсором — як у класичних DevTools.</p>
<p>Натисніть <span class="kbd">Shift</span>+<span class="kbd">F12</span>, поки застосунок показує перехідний стан — відкритий флаяут, тултіп, hover-стиль — щоб заморозити його й дослідити без поспіху: див. <a href="#hold">❄ Hold the moment</a>.</p>
<p>Усередині DevTools <span class="kbd">Ctrl</span>+<span class="kbd">K</span> шукає по всьому одразу — дії, елементи за текстом на екрані, ресурси, властивості: див. <a href="#palette">Ctrl+K: знайти будь-що</a>.</p>` },
      { id: 'livetree', t: 'Живе дерево', html: `<p>Дерево саме тримає себе в актуальному стані. Елементи, що з’являються і зникають, вплітаються та випадають щойно це стається — пакетами чотири рази на секунду — і свіжі рядки спалахують так само, як завжди спалахувала жива колонка <b>Size</b>. Розгортання, згортки, scope, focus і виділення переживають кожне оновлення.</p>
<h3>Крок 1. Побачте, як зміна прилітає</h3>
<ol class="steps"><li>Розгорніть ту частину дерева, з якою працюєте.</li>
<li>Змусьте застосунок змінитися — відкрийте флаяут, додайте рядок списку, приберіть контрол.</li>
<li>Зміна вплітається за чверть секунди; новий рядок спалахує і згасає.</li></ol>
<p class="tip">Зміні, якій нема куди приземлитися — щось рухається під згорнутим елементом або всередині згортки — спалахує найближчий <i>видимий</i> рядок, тож тихе дерево завжди означає тихий застосунок.</p>
<div class="shot"><img src="assets/img/docs/live-splice.png" alt="Щойно доданий елемент спалахує в живому дереві"><span class="cap">Новий елемент одразу після вплітання — спалах згасає впродовж секунди.</span></div>
<h3>Крок 2. Пауза, поки читаєте</h3>
<p>Кнопка-пульс поруч із ↻ ставить живі оновлення на паузу. Зміни стають у чергу замість того, щоб рухати дерево під вказівником — крапка на кнопці показує, що щось чекає. Продовження застосовує чергу одразу, а ↻ оновлює вручну в будь-якому стані.</p>
<p class="tip">Дуже великі дерева ставлять себе на паузу самі, коли спостереження коштувало б надто дорого — тултіп пульса пояснює, а ↻ працює завжди.</p>
<h3>Крок 3. Вимкніть, якщо любите знімки</h3>
<p>Задайте <code>LiveTree = false</code> в опціях — або перемкніть <b>Live tree</b> у <a href="#settings">картці налаштувань</a> — і дерево поводиться точно як раніше: знімок, який оновлює ↻.</p>` },
      { id: 'windows', t: 'Усі вікна — один DevTools', html: `<p>На десктопі корінь дерева — застосунок: його корінь — об’єкт App, а кожне вікно є вузлом верхнього рівня — включно з діалогами, відкритими пізніше, які з’являються і зникають наживо. Один DevTools обслуговує їх усі.</p>
<h3>Крок 1. Натисніть F12 будь-де</h3>
<ol class="steps"><li>Натисніть <span class="kbd">F12</span> у будь-якому вікні застосунку.</li>
<li>Відкриється чи вийде на передній план той самий DevTools із виділеним вузлом цього вікна.</li></ol>
<div class="shot"><img src="assets/img/docs/windows-tree.png" alt="Дерево з коренем-застосунком і двома вікнами як вузлами верхнього рівня"><span class="cap">Корінь App із двома вікнами — друге з’явилося наживо тієї ж миті, коли відкрилося.</span></div>
<h3>Крок 2. Зосередьтеся на одному вікні</h3>
<p>Зробіть scope на вікно (<span class="kbd">S</span> на його рядку або контекстне меню) — і воно стане всім деревом, із хлібними крихтами назад до застосунку. Timeline, Problems, Ctrl+K і пояснення ресурсів у будь-якому разі охоплюють усі вікна; 3D-вигляд рендерить вікно виділеного елемента.</p>
<p class="tip">Хочете стару поведінку? <code>ClassicPerWindowMode = true</code> знову дає кожному вікну власний DevTools; вбудовані (невіконні) хости завжди мають власний.</p>` },
      { id: 'settings', t: 'Налаштування', html: `<p>Кнопка ⚙ праворуч на панелі інструментів відкриває картку налаштувань: <b>General</b> — жести й поведінка самого інструмента, <b>MCP</b> — ендпойнт, до якого під’єднується агент. Вибір зберігається на цій машині, має пріоритет над опціями з коду, а жести застосовуються одразу.</p>
<h3>Крок 1. Перепризначте жест</h3>
<ol class="steps"><li>Клацніть поле жесту біля <b>Open DevTools</b> або <b>Hold the moment</b>.</li>
<li>Натисніть нову комбінацію — вона зберігається в момент натискання. <span class="kbd">Esc</span> скасовує; × повертає типове.</li></ol>
<div class="shot"><img src="assets/img/docs/settings-card.png" alt="Картка налаштувань із полями захоплення жестів"><span class="cap">Картка: жести, hover-inspect, зворотний відлік hold, stay-on-top, живе дерево, перевірка оновлень.</span></div>
<h3>Крок 3. Відкрийте порт для агента</h3>
<p>Сторінка <b>MCP</b> тримає ендпойнт: перемикач, що відкриває й закриває його тут-таки, порт, три дозволи — чи можна агентові заморожувати попапи, чи можна <a href="#conditions">читати застосунок в інших варіантах</a> і чи можна йому <a href="#mcpinput">клікати й друкувати</a> — і той єдиний рядок, який реєструє цей застосунок у Claude Code чи Codex, із кнопкою Copy. Вимкнення тут має перевагу над <code>AVA_DEVTOOLS_MCP</code>: закритий порт лишиться закритим і наступного запуску. Див. <a href="#mcpconnect">Під’єднати до Claude Code чи Codex</a>.</p>
<h3>Крок 2. Приборкайте hover-inspect</h3>
<p>Ctrl+Shift при наведенні — класичний жест інспекції, а деякі застосунки використовують саме цю комбінацію. Перемкніть її на <b>Alt</b> або вимкніть зовсім; пункт вибору елемента в Ctrl+K завжди показує поточну комбінацію.</p>` },
      { id: 'problems', t: 'Панель Problems', html: `<p>Біндінг падає мовчки, а докази розкидані: тут порожній контрол, там рядок у логу. Вкладка <b>Problems</b> збирає все зламане в один список — насамперед помилки біндінгів — помилки перед попередженнями, кожна зі зрозумілою причиною.</p>
<h3>Крок 1. Проблеми приходять самі</h3>
<p>Помилки біндінгів і error-логи застосунку потрапляють до списку одразу, щойно їх залоговано; повтори згортаються в один рядок із лічильником ×N — список не затоплює.</p>
<h3>Крок 2. Скануйте те, що сталося до відкриття DevTools</h3>
<p>Застосунок біндиться на старті, DevTools відкривається пізніше — найперші збої якраз ті, яких не бачило жодне живе захоплення. Натисніть <b>Scan now</b>: він перевіряє кожен живий біндінг у дереві (включно з текстовими ранами — зламаний біндінг на <code>Run</code> знаходиться як будь-який інший) і показує все, що зламано просто зараз.</p>
<div class="shot"><img src="assets/img/docs/problems-scan.png" alt="Панель Problems після скану: дві помилки біндінгів, помилка застосунку та два дубльовані ключі ресурсів, помилки першими"><span class="cap">Один скан: зламаний біндінг на Run, ще один на TextBlock, помилка застосунку та два дубльовані ключі ресурсів.</span></div>
<p>Скан також позначає <b>дубльовані ключі ресурсів</b> — той самий ключ, визначений ще раз у словнику елемента, вікна чи застосунку. Одне визначення мовчки затінює інше, тож редагування переможеного нічого не змінює; рядок називає scope, чиє визначення виграє.</p>
<h3>Крок 3. Відкрийте проблему</h3>
<p>Клікніть рядок: елемент (посилання <b>reveal</b> вибирає його в дереві), властивість, причина, час появи та об'єкт-джерело з inspect / observe / C# source. Проблеми біндінгів розгортають <b>повний розбір біндінгу</b> — кожен крок шляху з живим джерелом і значенням, той самий вигляд, що й у Timeline для змін через біндінг — тож крок, який ламається, видно, а не вгадується.</p>
<div class="shot"><img src="assets/img/docs/problems-detail.png" alt="Відкрита проблема біндінгу: елемент із посиланням reveal, властивість, причина та розбір біндінгу з кроком, що ламається"><span class="cap">Розбір показує кожен крок наживо: DataContext знайшовся — зламане саме ім'я шляху.</span></div>
<p>Проблема дубльованого ресурсу перелічує кожне визначення з його місцем — scope-елементи відкриваються в дереві через reveal — і веде до <a href="#resources">пояснювача резолюції</a>.</p>
<p class="tip"><b>Порада.</b> <span class="kbd">Ctrl</span>+<span class="kbd">K</span> → «Scan bindings for problems» запускає скан звідусіль.</p>` },
      { id: 'a11y', t: 'Доступність: інше дерево', html: `<p>У вашого застосунку два дерева. Одне — те, яке ви бачите; друге — те, яким ходить скрінрідер: інший склад, інша вкладеність, інші назви. Кожен баг доступності — це розбіжність між ними, і досі на друге не було як подивитися зсередини процесу, який його будує.</p>
<h3>Крок 1. Перемкніть дерево на те, що бачить скрінрідер</h3>
<p>У випадайці режимів над деревом є третій пункт: <b>Accessibility tree</b>. Дерево перебудовується на автоматизаційних peer'ах і отримує дві колонки — <b>озвучувану назву</b> і <b>роль</b> — тож те, як елемент буде названо вголос, читається тим самим поглядом, що й структура. Поки режим увімкнено, панель бере місце, потрібне для двох колонок, і повертає його на виході. Межі колонок намальовані — і в заголовку, і вниз по дереву — і кожна з них є ручкою: вказівник будь-де над смугою заголовка підсвічує їх усі, а перетягування задає ширину тієї колонки за рахунок місця, яке мають імена елементів. Задана вами ширина запам'ятовується попри зміну режиму.</p>
<p>З'являється <b>control view</b>: саме те дерево, яким навігують допоміжні технології, а не сирий peer-tree, що його віддає фреймворк. Кожен <code>ContentPresenter</code> і частина шаблону, які скрінрідер переступає, зникають. На демо-застосунку це 66 вузлів замість 228 — і різниця тут головна: дерево, підозріло схоже на візуальне, показує вам не те.</p>
<p>В усьому іншому це те саме дерево: пошук, scope, згортання, панель Properties, перехід до джерела і Ctrl+K працюють, бо вибір peer'а вибирає контрол, якому він належить.</p>
<div class="shot"><img src="assets/img/docs/a11y-tree.png" alt="Дерево в режимі доступності з колонками Name і Role"><span class="cap">Control view демо-застосунку: озвучувана назва і роль поруч із кожним вузлом — 66 вузлів там, де у візуальному дереві 228.</span></div>
<h3>Крок 2. Зламане потрапляє туди, куди потрапляє все зламане</h3>
<p>Знахідки доступності — це рядки <a href="#problems">Problems</a>, поруч зі зламаними прив'язками і затіненими ключами ресурсів: «що не так із моїм застосунком» — одне питання і заслуговує на один список. Натисніть <b>Scan now</b>, і аудит проходить разом з рештою:</p>
<ul>
<li><b>Озвучується лише роллю.</b> Кнопка, чекбокс, поле вводу чи слайдер без доступної назви — скрінрідер каже «кнопка» і замовкає. Саме це робить застосунок непридатним, а не просто незручним.</li>
<li><b>Підпис, який нічого не підписує.</b> <code>LabeledBy</code>, що вказує на елемент без власної назви, розв'язується в тишу.</li>
<li><b>Фокус, якого не видно.</b> Досяжний через Tab, але за межами екрана.</li>
<li><b>Досяжне лише мишею.</b> Фокусоване й увімкнене, але Tab туди ніколи не потрапляє.</li>
<li><b>Клавіатурна пастка.</b> Контейнер, куди фокус заходить і не виходить — мишею з нього вийдеш, клавіатурою ні.</li>
<li><b>Продубльовані automation id, пропущені рівні заголовків і контраст тексту, нижчий за той, що WCAG вимагає для цього розміру.</b></li>
</ul>
<div class="shot"><img src="assets/img/docs/a11y-problems.png" alt="Знахідки доступності в панелі Problems"><span class="cap">Вісім контролів, що озвучуються лише роллю — чотири з них елементи списку, названі класом панелі всередині, — поруч зі зламаними прив'язками і затіненими ключами ресурсів.</span></div>
<p>Знахідка, з якою нічого не вдієш, — не знахідка. Від частин шаблону теми ніколи не вимагається назва: кнопка збільшення слайдера приходить безіменною в кожному застосунку на Avalonia, а назви хоче сам слайдер. Id, який peer вигадав із назви в розмітці, не вважається за встановлений кимось, бо кожне накладання шаблону несе ті самі імена частин.</p>
<div class="shot"><img src="assets/img/docs/a11y-finding.png" alt="Відкрита знахідка доступності"><span class="cap">Відкритий рядок: що саме скаже скрінрідер і чого контролю бракує.</span></div>
<h3>Крок 3. Подивіться, куди йде клавіатура</h3>
<p>Натиснути Tab — найдешевший тест доступності, і його ніхто не робить, бо дізнатися означає натиснути його тридцять разів і все запам'ятати. Відкрийте меню <b>overlays</b> на панелі і ввімкніть <b>Tab order</b>: кожну клавіатурну зупинку пронумеровано просто над застосунком, з'єднано ниткою в порядку відвідування, поворот на початок — пунктиром, а все фокусоване, але недосяжне, обведено червоним.</p>
<div class="shot"><img src="assets/img/docs/a11y-overlays.png" alt="Меню overlays з увімкненим Tab order"><span class="cap">Меню overlays — і під перемикачем те, що знайшов обхід: десять зупинок.</span></div>
<p>Порядок проходиться <b>власним навігатором Avalonia</b>, а не його переспівом — цінність саме в тому, щоб збігатися з фреймворком точно, з усіма примхами шаблонів. Список дає одну зупинку, а не по одній на рядок, бо саме так поводиться Tab: рядки належать стрілкам.</p>
<div class="shot"><img src="assets/img/docs/a11y-taborder.png" alt="Оверлей порядку Tab над робочим застосунком"><span class="cap">Десять зупинок, з'єднаних у порядку відвідування. Нитка двічі перетинає вікно: ця форма читається не в тому порядку, в якому виглядає.</span></div>
<h3>Крок 4. Контраст, виміряний, а не прикинутий на око</h3>
<p>Контраст тексту рахується так, як його визначає WCAG 2.1: відносна яскравість, 4.5:1 для звичайного тексту і 3:1 для великого, з попереднім накладанням напівпрозорих шарів під текстом — напівпрозора панель над темним вікном має інший колір, ніж будь-яка з них. Градієнти, зображення й плитки не міряються взагалі, замість того щоб міряти погано: у градієнта стільки коефіцієнтів контрасту, скільки пікселів, і видати один із них за відповідь було б гірше, ніж промовчати.</p>
<p class="tip"><b>Порада.</b> Усе це доходить до агента без жодної нової поверхні: <code>get_tree</code> приймає <code>mode: "accessibility"</code>, <code>get_problems</code> віддає аудит як ще одну категорію, а <code>get_tab_order</code> натискає Tab крізь вікно і каже, куди фокус пішов насправді. Див. <a href="#mcptools">інструменти</a>.</p>` },
      { id: 'conditions', t: 'Воно виглядає правильно лише у ваших умовах', html: `<p>Усе, що DevTools казав вам досі, було виміряне в одному місці: ваша тема, ваш розмір тексту, ваша ширина вікна, ваш напрямок читання. Це одна точка простору, в якому ваш застосунок насправді має працювати, — і саме в цій точці багів немає. Провал контрасту у світлій темі, підпис, що обрізається, коли читач збільшує текст, рядок, що падає за край вузького вікна: кожен із них невидимий з вашого крісла й очевидний з чужого.</p>
<p>Вкладка <b>Variants</b> пересуває ваше крісло. Оберіть властивість, оберіть значення, натисніть <b>Add</b> — і список, який ви зібрали, і є запуском. Натисніть <b>Check variants</b>, і застосунок буде прочитано знову на кожному значенні зі списку й повернуто рівно таким, яким його знайшли, — а список згорнеться, бо зібрати запуск і прочитати його — це два різні заняття. Список запам’ятовується саме для <em>цього застосунку</em>, тож завтра на вас чекає той запуск, який вам потрібен, а не той, з яким усе постачалося, — і інший проєкт не підсуне вам відповіді попереднього.</p>
<div class="shot"><img src="assets/img/docs/conditions-run.png" alt="Вкладка Variants до запуску: вибір осі, вибір значення і кнопка Add, а під ними — список варіантів для запуску"><span class="cap">Vary <b>Window size</b>, обрати значення, натиснути Add. Кожна назва у випадному списку несе рядок про те, що ця властивість змінює, і три значення, на яких вона це робить — трьох досить, щоб вісь із тридцятьма мовами відповіла на питання, а не зачитала каталог, — і кожен рядок списку носить <b>?</b> із тим самим. Поле поруч зі значеннями приймає розмір, якого в списку немає, а додане стоїть під тією віссю, якій належить. Під кнопкою — те, що запуск читатиме.</span></div>
<h3>Які саме view перевіряються</h3>
<p>У застосунку більше view, ніж будь-коли буває на екрані одночасно, тож варто сказати точно, які з них читає запуск. Він читає <b>кожне відкрите вікно</b> застосунку, до якого приєднано цю сесію DevTools — вкладка називає їх під кнопкою, — а всередині цих вікон <b>ті контроли, які існують у мить, коли ви її натискаєте</b>. Це живе візуальне дерево, а не ваш XAML: view читається, якщо його вже побудовано, і не читається інакше.</p>
<p>Отже, оце <em>не</em> перевіряється, і звіт про це не каже нічого:</p>
<ul>
<li><b>Вкладка, яку ви не обрали.</b> Вміст невибраного <b>TabItem</b> ще не в дереві — запуск бачить лише ту вкладку, яка випадково відкрита. Саме на цьому спотикаються найчастіше.</li>
<li><b>Сторінка, на яку ви не перейшли</b>, і вікно, якого ви не відкрили.</li>
<li><b>Діалог, флайаут чи меню, яких не видно.</b> Відкритий попап живе у власному top level і теж не читається.</li>
<li><b>Рядки, яких віртуалізований список ще не створив</b> — ті, що прокручені за межі видимого, не існують як контроли.</li>
</ul>
<p>Нічого з цього не вгадується і не подається як «пройдено»: view, на яке ніхто не дивився, просто не з’являється у звіті. Покажіть його на екрані, перевірте ще раз — і воно буде в наступному. Саме тому рядок під кнопкою називає вікна, які буде прочитано: перелічене там — це те, про що ви отримуєте відповідь.</p>
<p><b>І що саме в них вимірюється.</b> Текстові перевірки читають кожен <b>TextBlock</b> і <b>TextBox</b>, який несе текст — це і є те, що банер рахує як «46 фрагментів тексту», — бо осі, які постачаються, змінюють розмір, колір і розташування тексту. Порівняння <a href="#a11y">доступності</a> проходить по всьому дереву, тож знахідка про фокус чи відсутню назву може стосуватися будь-якого контрола, текстового чи ні.</p>
<p class="tip"><b>Порада.</b> Для застосунку з вкладками чи навігацією перевіряйте по одному екрану: відкрийте view, натисніть Check variants, полагодьте знайдене, тоді переходьте до наступного. Запуск — це відповідь про екран перед вами, а не про застосунок узагалі.</p>
<table>
<tr><th>Вісь</th><th>Значення</th><th>Що змінюється і що ловить</th></tr>
<tr><td>Theme</td><td>Light, Dark</td><td>Варіант, у якому ваші top level'и просять себе намалювати — там і чекає текст, що зникає у своєму тлі в темі, якої ніхто в команді не запускає.</td></tr>
<tr><td>Text scale</td><td>125, 150, 200, 300%, або наберіть своє</td><td>Кожен ресурс розміру шрифту, який видає тема, помножений так, як це робить налаштування розміру тексту в операційній системі. Підписи, що обрізаються, рядки, що налазять, і текст, який взагалі ігнорує це налаштування.</td></tr>
<tr><td>Window size</td><td>Вузьке 360 × 640 аж до 4K, або наберіть 1024x768</td><td>Розмір ваших вікон. Вміст, виштовхнутий за край, який нічим не прокрутити назад, і розкладка, що працює лише на тому розмірі, на якому її робили.</td></tr>
<tr><td>Text direction</td><td>Справа наліво, зліва направо</td><td>Напрямок потоку — та половина дзеркалення, яку не отримуєш безкоштовно.</td></tr>
<tr><td>Language</td><td>Спершу ваші, далі ще зо два десятки, або будь-яка культура</td><td>Культура, в якій шукаються ваші рядки, і перемикання на «справа наліво», що приходить з арабською та івритом. Кожна коробка, яку виміряли з англійським рядком усередині. Потрібні два рядки від вас — див. нижче.</td></tr>
</table>
<h3>Лише те, що стало гірше</h3>
<p>Саме це робить панель вартою відкриття. Три крапки — не баг: якщо ви поставили <b>TextTrimming</b>, ви їх просили. Дрібний текст — не баг. Тому ніщо не повідомляється за те, що воно <em>є</em>; знахідка — це <em>різниця</em> з вашим застосунком у тому стані, в якому він зараз:</p>
<ul>
<li><b>Текст обрізано</b> — на базовій лінії читається повністю, тут урізаний. Прочитано зі звіту самого текстового layout'у про рядок, який він мусив згорнути, а не вгадано порівнянням ширин.</li>
<li><b>Виштовхнуто за межі вікна</b> — на базовій лінії на екрані, тут за краєм, і нічого прокручуваного між ними. Усе всередині ScrollViewer пропускається: вміст поза viewport'ом — це те, для чого він існує.</li>
<li><b>Текст надто блідий, щоб читати</b> — на базовій лінії контраст проходить, тут ні, виміряно так само, як це робить <a href="#a11y">аудит доступності</a>. Саме число — у поясненні, а не в заголовку: число — це не симптом, а заголовок із виміром у ньому робить із кожного елемента окрему категорію.</li>
<li><b>Текст, який не побільшав</b> — читач збільшив текст, а цей не зрушив. Його розмір написаний на самому контролі або в стилі, а не взятий із теми, тож він лишається такого самого розміру, хоч би що читач виставив. Повідомляється один раз — із кількістю, розмірами, тим, до чого дійшов решта тексту, і тим, за скільки ще рядків він говорить: застосунок, що прибиває розміри шрифту, прибиває більшість із них, і тридцять вісім копій одного речення — це стіна, а не звіт.</li>
</ul>
<div class="shot"><img src="assets/img/docs/conditions-report.png" alt="Після запуску: по рядку на кожну властивість із позначками на значеннях, а знахідки відкритого варіанта стоять під його власним рядком"><span class="cap">Після запуску списку немає — на його місці стоїть сам запуск, а разом зі списком зникають і його власні кнопки: звіт — це те, що читають, і єдиний вихід зі сторінки — <b>← Back</b>. Це <b>By variant</b>, перший із трьох способів прочитання: по рядку на кожну властивість, а на значеннях позначки: <b>✓</b> чисто, <b>!</b> стало гірше, але нічого не втрачено, <b>✕</b> втрачено вміст, <b>–</b> не запускалося взагалі — і ключ до цих чотирьох надрукований під рядками, а не схований під наведенням. Натисніть на позначку — і знахідки цього значення відкриються <b>під його власним рядком</b>, прив’язані до нього лінією того самого кольору, яким підсвічено чіп; натисніть ще раз — і вони згорнуться. Заголовка над ними немає: властивість стоїть рядком вище, а значення — у чіпі, тож заголовок був би тими самими двома словами, які ви щойно натиснули. Банер тримає кількість, рядок під ним каже, що саме прочитав запуск, а перший рядок самих знахідок — що змінює ця властивість, і найпотрібніший він для осей, які реєструє ваш власний застосунок: там сама назва не каже читачеві нічого. Знахідки згруповані за видом, а не повторені під кожним елементом: заголовок називає симптом звичайними словами, речення під ним пояснює, чому це проблема, а в кожному рядку — контрол і його зображення <b>таким, яким воно було під варіантом</b> (знімок робиться під час запуску, бо за мить застосунок уже повернуто). Там, де в рядків свої власні числа — три підписи, що провалили контраст із трьома різними співвідношеннями, — це речення лишається на <b>?</b> і на самих рядках: вимір одного елемента не є твердженням про решту.</span></div>
<p>Знахідки потрапляють у <a href="#problems">панель Problems</a> під <b>Variants</b>, з варіантом у самому реченні, і клікаються до елемента, як і кожен інший рядок там.</p>
<h3>Три способи це прочитати</h3>
<p>Один запуск, три способи прочитання, і жоден із них не є переказом інших. <b>By variant</b> — це форма самого запуску (зображення вище), і він відповідає на питання, в яких обставинах ваш застосунок найгірший. <b>Table</b> — це форма роботи, і вона відповідає, скільки її. <b>One at a time</b> — це форма однієї проблеми, і лише вона відповідає на питання, якого не беруть інші два: як воно насправді виглядало. На чому ви лишили вкладку, з тим вона й відкриється наступного разу.</p>
<div class="shot"><img src="assets/img/docs/conditions-table.png" alt="Табличний вигляд: три колонки — варіант, проблема і елементи, з якими вона сталася"><span class="cap"><b>Варіант</b>, <b>проблема</b>, <b>елементи</b>. Варіант друкується там, де він змінюється, і вид проблеми — там, де змінюється він, тож посередині сторінки ви проглядаєте список різних проблем, а не те саме речення тричі: одна проблема, спільна для трьох елементів, — це один рядок із <b>×3</b>, а всі три стоять у колонці поруч. Дві знахідки, у яких збігається лише заголовок — «текст надто блідий», на трьох різних співвідношеннях, — лишаються окремими, бо кожна тримає власний вимір, а він і є всім, що вона має сказати. Натисніть заголовок — і ця проблема відкриється окремо.</span></div>
<div class="shot"><img src="assets/img/docs/conditions-detail.png" alt="По одній проблемі за раз: лічильник, дві стрілки, речення і знімок на всю панель"><span class="cap">Одна проблема, а над нею <b>‹ 2 / 6 ›</b>: котра з якої кількості, значення, з якого вона взялася, речення, елемент — і зображення. Знімок заповнює панель, а не сидить у натуральну величину: до чотирьох разів, квадратними пікселями, а не згладжено, бо половина цих випадків — чотири пікселі обрізаного хвостика літери, а 90-піксельний знімок посеред порожньої панелі — це звіт без доказів. <b>−</b> і <b>+</b> наближають, <b>Life size</b> повертає до того, що бачив користувач. Стрілки зупиняються на обох кінцях, а не починають спочатку, тож видно, коли ви побачили все. Єдиний вид знахідки, який ніколи не фотографують — текст, що лишився свого розміру, коли все навколо побільшало, і на знімку виглядає як звичайний текст, — каже про це на місці зображення, а не лишає порожнечу, яку читають як невдалий знімок.</span></div>
<h3>Поза вкладкою, як документ</h3>
<p>Більшість тих, кому доведеться щось робити з цими знахідками, кнопки натиснути не можуть: рецензент у pull request, дизайнер, якого питають, чи так і має виглядати арабська верстка, аудит доступності наступного кварталу. <b>Save as PDF…</b> виписує для них увесь запуск — що перевірено, що відмовилося і чому, кожна проблема таблицею, а тоді кожна ще раз зі своїм знімком. Заради знімків усе й робиться: вони існують лише поки застосовано варіант, тож винести їх — не зручність, а єдина мить, коли їх узагалі можна винести.</p>
<p class="tip"><b>Порада.</b> PDF не коштує пакету нічого — його написано вручну з того, що вже є у фреймворку, тож AvaDevTools і далі не залежить ні від чого, крім Avalonia.</p>
<h3>Мови вашого застосунку</h3>
<p>Мова — та вісь, що знаходить баг майже на кожному екрані, і єдина, яку інструмент не може застосувати сам: поставити культуру легко, і це не змінює нічого, бо лише ваш застосунок знає, як шукаються його рядки. Тож ви даєте обидві половини — мови, які постачаєте, і той єдиний виклик, що змушує екрани перечитати текст, — а вісь робить решту, зокрема й перемикання на «справа наліво», яке приходить разом з арабською та івритом, незалежно від того, чи застосунок про це пам’ятав.</p>
<pre><code>var options = <span class="k">new</span> DevToolsOptions();
options.Languages.Add(<span class="s">"en-GB"</span>);
options.Languages.Add(<span class="s">"de-DE"</span>);
options.Languages.Add(<span class="s">"ar-SA"</span>);
options.ApplyLanguage = culture =&gt; Strings.Reload(culture);
<span class="k">this</span>.AttachAvaDevTools(options);</code></pre>
<p>Ваші мови стоять у списку першими, бо саме їхні рядки змінюються; за ними йдуть ще зо два десятки — ті, що чогось коштують розкладці, від німецьких складних слів до письма справа наліво й тайської, — а набрати можна будь-яку культуру. Якщо мов не оголошено, осі на вкладці не буде. Якщо оголошено, але <b>ApplyLanguage</b> не задано, вісь з’явиться і відмовлятиметься — із причиною. Це чесна відповідь, і вона краща за чистий звіт мовою, якої екран ніколи не показував.</p>
<h3>Власні осі</h3>
<p>Вбудовані осі — це властивості, справедливі для будь-якого застосунку на Avalonia. Ті, за яких ламається саме ваш, зазвичай його власні: клієнт, чий фірмовий колір лягає просто на тло, щільність, за якої таблиця перестає читатися, профіль обладнання, на якому працює половина ваших користувачів. Вісь — це властивість зі значеннями: назвіть її, скажіть одним реченням, що саме змінюється, перелічіть значення, які варто спробувати, і зареєструйте в <b>DevToolsOptions.ExtraAxes</b> до приєднання. Вона з’явиться у вкладці з власним списком значень і відгукуватиметься на ім’я своєї осі через MCP.</p>
<pre><code>sealed class TenantAxis : VariantAxis
{
    public override string Id =&gt; "tenant";
    public override string Name =&gt; "Tenant";
    public override string Varies =&gt; "whose branding this is painted in";

    public override IReadOnlyList&lt;VariantChoice&gt; Suggested { get; } = new[]
    {
        new VariantChoice("meridian", "Meridian", () =&gt; new Painted(Colors.Teal)),
        new VariantChoice("orbit", "Orbit", () =&gt; new Painted(Colors.Crimson)),
    };
}</code></pre>
<p>Кожне значення будує <b>Variant</b> — те, що застосовує, підтверджує і повертає назад. Перевизначте <b>TypedHint</b> і <b>TryParse</b> — і вісь прийматиме значення, набрані вручну: саме так розмір вікна приймає 1024x768, а масштаб тексту — 175.</p>
<p>Матриця вимагає від реалізації двох речей. Записуйте скасування тієї ж миті, коли робите зміну, і ніколи пізніше — журнал звільняється у <code>finally</code>, а зміна без записаного скасування залишається розробникові назавжди. І повертайте <code>false</code> з причиною, коли зміну неможливо зробити чесно, замість того щоб звітувати про успіх, якого ви не вимірювали. Є ще <b>TryConfirm</b> — його питають, коли розкладка вже наздогнала, — для випадку, коли властивість встановилася, а не змінилося нічого: це різниця між «нічого не зламалося» і «нічого не сталося».</p>
<h3>Нічого не лишається позаду</h3>
<p>Кожна зміна записується в момент, коли її роблять, і звільняється у <code>finally</code> — та сама дисципліна реєстру відновлення, якою <a href="#hold">❄ Hold</a> користується з 12.1.0, і збій одного відновлення не лишає покинутими ті, що стоять за ним у черзі. Самотести стверджують, що застосунок після цього ідентичний — аж до словника ресурсів, який затінює масштаб тексту.</p>
<p>Умова, яку неможливо застосувати чесно, відмовляється і каже чому — у вбудованого top level'а немає вікна, щоб змінити розмір, — бо колонка з нулем знахідок читається точно як успіх.</p>
<p class="tip">По одній осі за раз, а не всі комбінації: чотири осі по дві точки — це шістнадцять проходів, які треба висидіти, а баг, якому потрібні водночас темна тема <em>і</em> справа-наліво <em>і</em> 200%, трапляється рідше, ніж терпіння його шукати.</p>` },
      { id: 'palette', t: 'Ctrl+K: знайти будь-що', html: `<p>Тип чи ім'я того, що ви шукаєте, рідко відомі — відомі слова, які воно показує на екрані. Натисніть <span class="kbd">Ctrl</span>+<span class="kbd">K</span> (або <span class="kbd">⌘</span>+<span class="kbd">K</span>) у DevTools: один пошук по всьому, з категоріями в міру набору. Кожен рядок несе кольорову іконку типу в словнику, яким уже говорить решта DevTools — гліфи елементів із дерева, <code>◈</code> для ресурсів, <code>◆</code> для властивостей, іконки меню для дій — тож що це за знахідка, видно раніше, ніж прочитано текст.</p>
<h3>Порожній запит — меню дій</h3>
<div class="shot"><img src="assets/img/docs/palette-actions.png" alt="Ctrl+K з порожнім запитом: кожна дія DevTools з іконкою та підказкою"><span class="cap">Кожна команда DevTools в одному списку — палітра водночас є меню знайомства з можливостями.</span></div>
<h3>Слово знаходить те, що його показує</h3>
<div class="shot"><img src="assets/img/docs/palette-find.png" alt="Запит deploy знаходить саму кнопку Deploy, текст її напису та інші елементи з цим словом"><span class="cap">Наберіть слова з екрана: «deploy» підіймає саму Button — попереду тексту напису в глибині її шаблону.</span></div>
<ul><li><b>Actions</b> — кожна команда DevTools, поруч її хоткей. Порожній запит показує всі.</li>
<li><b>Elements</b> — пошук по дереву за типом, іменем, класом стилю та <em>текстом, який елемент показує</em>. Текстові рани включно, а кнопка знаходиться за своїм написом — сам контрол, попереду тексту в глибині її шаблону. Enter вибирає елемент у дереві.</li>
<li><b>Resources</b> — ключі та значення ресурсів, хай де живе словник: застосунок, вікно, стилі чи елемент у глибині дерева. Значення на кшталт <code>#5b8cff</code> знаходить свій ключ, навіть коли зараз перемагає перевизначення з іншим значенням. Enter відкриває <a href="#resources">пояснювач ресурсів</a>.</li>
<li><b>Properties of selection</b> — імена властивостей вибраного елемента, включно з рядками за «Show more». Enter переходить до вкладки Properties з установленим фільтром.</li></ul>
<p>Стрілки рухають вибір, <span class="kbd">Enter</span> виконує, <span class="kbd">Esc</span> закриває.</p>` },
      { id: 'resources', t: 'Який ресурс переміг?', html: `<p>Той самий ключ, визначений у App.axaml, у вікні та в стилі — це три кандидати й один мовчазний переможець: ви редагуєте ресурс, а нічого не змінюється, бо там, куди ви дивитеся, виграє інше визначення. Пояснювач ресурсів показує весь ланцюжок для ключа — видиме затінення і є фічею.</p>
<h3>Крок 1. Знайдіть ключ</h3>
<ol class="steps"><li>Натисніть <span class="kbd">Ctrl</span>+<span class="kbd">K</span> і наберіть ключ — або значення: <code>#5b8cff</code> знаходить свій ключ, навіть коли зараз перемагає перевизначення з чимось іншим.</li>
<li>Виберіть запис Resources — його підзаголовок уже називає переможний scope і рахує визначення.</li></ol>
<h3>Крок 2. Прочитайте ланцюжок</h3>
<div class="shot"><img src="assets/img/docs/resource-explainer.png" alt="Пояснювач резолюції для AccentBrush: визначення вікна виграє, App-визначення закреслено, нижче — означальний XAML"><span class="cap">Визначення вікна виграє там, де діє його scope; затінене App-визначення закреслено — а означальний XAML на один клік нижче, з Open in editor.</span></div>
<p>Кожне визначення — в застосунку, вікнах, стилях, варіантах теми та словниках елементів — стоїть у порядку резолюції: переможець позначений <b>wins</b>, затінені закреслено. Глибший scope перемагає для елементів усередині нього: перше показане визначення виграє там, де діє його scope; зовнішні діють лише там, куди внутрішній не сягає. Кожне визначення показує свій scope, варіант теми та відформатоване значення; визначення на елементі дерева має посилання <b>show in tree</b>. Клікніть будь-яке визначення — його власний .axaml відкриється нижче, підсвічений, з <b>Open in editor</b>.</p>
<h3>Крок 3. Редагуйте наживо</h3>
<p>Змініть значення в полі — воно застосується одразу: споживачі DynamicResource оновлюються власним механізмом Avalonia; посилання StaticResource було розв'язано під час завантаження, і воно тримає старе значення до перезапуску — картка чесно про це каже. Дубльовані ключі також позначаються в <a href="#problems">Problems</a> після Scan.</p>` },
      { id: 'inlines', t: 'Текстові рани в дереві', html: `<p>Кольорове слово всередині TextBlock — це <code>Run</code>, а Run не є Visual, тож класичні інспектори не можуть його вибрати: до TextBlock дістатися можна, а до шматка тексту, чий колір ви шукали, — ні. Тут інлайни — повноправні мешканці дерева.</p>
<div class="shot"><img src="assets/img/docs/inlines-tree.png" alt="Рани, вкладені у свій TextBlock у дереві елементів; один вибрано"><span class="cap">Рани — діти свого TextBlock, написані в XAML чи перебудовані з коду, — і вибираються як будь-який елемент.</span></div>
<ul><li>Run і Span з'являються як діти свого TextBlock в обох режимах дерева, вкладені точно як у розмітці.</li>
<li>Авторство не має значення — XAML чи код: <code>Inlines.Add(new Run(…))</code> потрапляє в те саме логічне дерево, тож рядки, зібрані в коді з даних, теж у списку. Дерево — знімок: після перебудови рядка натисніть ↻ Refresh.</li>
<li>Виберіть ран: повні Properties зі звичними редакторами та значками джерела — включно з attached-сімейством <code>TextElement.*</code> (Foreground, FontWeight, …), де перемикання локальне↔успадковане видно в момент, коли застосунок задає чи скидає значення.</li>
<li><span class="kbd">Ctrl</span>+<span class="kbd">K</span> знаходить рани за текстом — наберіть слова, які бачите.</li>
<li>Підсвічування та скриншоти прив'язуються до найближчого візуального предка, а <a href="#problems">скан Problems</a> проходить і біндінги інлайнів — зламаний біндінг на Run знаходиться й розкривається як будь-який інший.</li></ul>
<div class="shot"><img src="assets/img/docs/inlines-foreground.png" alt="TextElement.Foreground вибраного рана зі значком локального значення"><span class="cap">Застосунок задав рану локальний Foreground — значок ✏️ каже: локальне, не успадковане від TextBlock.</span></div>` },
      { id: 'applogs', t: 'Логи застосунку', html: `<p>Панель Logs сама захоплює логер Avalonia. Один публічний API додає туди й події вашого застосунку:</p>
<pre><code>AvaDevTools.LogCapture.Publish(Avalonia.Logging.LogEventLevel.Error,
    <span class="s">"Deploy"</span>, <span class="s">"search-index build failed — container OOM (exit 137)"</span>);</code></pre>
<p>Жодного фреймворку логування не потрібно. Записи потрапляють у панель Logs зі звичними фільтрами рівня / області / тексту, а помилки стають ще й <a href="#problems">Problems</a>. Необов'язкові аргументи: об'єкт <code>source</code> (дає запису посилання inspect) і <code>exception</code> (додається читабельно). Буфер глобальний — опубліковане до відкриття вікна DevTools чекає там, коли ви натиснете F12. Події нижче рівня захоплення (типово Warning; <code>AVA_DEVTOOLS_LOG_LEVEL</code> знижує) відкидаються, як і будь-які інші.</p>
<div class="shot"><img src="assets/img/docs/applogs-feed.png" alt="Панель Logs із подіями самого застосунку: помилка та два попередження зі своїми областями"><span class="cap">Опубліковані події під звичними фільтрами рівня / області / тексту — помилка стала ще й Problem.</span></div>
<h3>Serilog</h3>
<p>Sink приблизно на двадцять рядків пересилає конвеєр Serilog — енумів LogEventLevel два, звідси повні імена:</p>
<pre><code><span class="k">using</span> Serilog.Core;
<span class="k">using</span> Serilog.Events;

<span class="k">sealed class</span> AvaDevToolsSink : ILogEventSink
{
    <span class="k">public void</span> Emit(LogEvent e) =&gt;
        AvaDevTools.LogCapture.Publish(
            e.Level <span class="k">switch</span>
            {
                LogEventLevel.Verbose     =&gt; Avalonia.Logging.LogEventLevel.Verbose,
                LogEventLevel.Debug       =&gt; Avalonia.Logging.LogEventLevel.Debug,
                LogEventLevel.Information =&gt; Avalonia.Logging.LogEventLevel.Information,
                LogEventLevel.Warning     =&gt; Avalonia.Logging.LogEventLevel.Warning,
                _                         =&gt; Avalonia.Logging.LogEventLevel.Error,
            },
            area: e.Properties.TryGetValue(<span class="s">"SourceContext"</span>, <span class="k">out var</span> ctx)
                ? ctx.ToString().Trim(<span class="s">'"'</span>) : <span class="s">"App"</span>,
            message: e.RenderMessage(),
            exception: e.Exception);
}

<span class="c">// Log.Logger = new LoggerConfiguration()
//     .WriteTo.Sink(new AvaDevToolsSink()).CreateLogger();</span></code></pre>
<h3>Microsoft.Extensions.Logging</h3>
<p>Провайдер приблизно на двадцять рядків робить те саме для <code>ILogger&lt;T&gt;</code>:</p>
<pre><code><span class="k">using</span> Microsoft.Extensions.Logging;

<span class="k">sealed class</span> AvaDevToolsLoggerProvider : ILoggerProvider
{
    <span class="k">public</span> ILogger CreateLogger(<span class="k">string</span> category) =&gt; <span class="k">new</span> DevToolsLogger(category);
    <span class="k">public void</span> Dispose() { }

    <span class="k">sealed class</span> DevToolsLogger(<span class="k">string</span> category) : ILogger
    {
        <span class="k">public</span> IDisposable? BeginScope&lt;TState&gt;(TState state) <span class="k">where</span> TState : <span class="k">notnull</span> =&gt; <span class="k">null</span>;
        <span class="k">public bool</span> IsEnabled(LogLevel level) =&gt; level &gt;= LogLevel.Warning;

        <span class="k">public void</span> Log&lt;TState&gt;(LogLevel level, EventId id, TState state,
            Exception? exception, Func&lt;TState, Exception?, <span class="k">string</span>&gt; formatter) =&gt;
            AvaDevTools.LogCapture.Publish(
                level &gt;= LogLevel.Error ? Avalonia.Logging.LogEventLevel.Error
                : level == LogLevel.Warning ? Avalonia.Logging.LogEventLevel.Warning
                : Avalonia.Logging.LogEventLevel.Information,
                category, formatter(state, exception), exception: exception);
    }
}

<span class="c">// builder.Logging.AddProvider(new AvaDevToolsLoggerProvider());</span></code></pre>
<p class="tip"><b>Порада.</b> AvaDevTools підключено лише в Debug? Огорніть адаптер в <code>#if DEBUG</code> — у Release виклики зникають.</p>` },
      { id: 'hold', t: '❄ Hold the moment', html: `<p>Перехідний UI — найважче для інспекції: флаяут закривається, щойно DevTools забирає фокус, hover-стиль зникає, коли курсор іде геть. <b>Hold the moment</b> заморожує все це — і відкрите меню чи hover-стан досліджується так само спокійно, як будь-який інший UI.</p>
<h3>Крок 1. Заморозьте момент</h3>
<ol class="steps"><li>Приведіть застосунок у потрібний стан — відкрийте меню, наведіть курсор, дочекайтеся тултіпа.</li>
<li>Натисніть <span class="kbd">Shift</span>+<span class="kbd">F12</span> <em>у застосунку</em>.</li>
<li>Банер підтверджує hold. Якщо DevTools ще не відкрито, він відкриється сам.</li></ol>
<div class="shot"><img src="assets/img/docs/hold-held.png" alt="Застосунок із банером ❄ Moment held і замороженим відкритим меню"><span class="cap">Меню лишається відкритим, поки ви працюєте в DevTools — банер нагадує, що hold активний.</span></div>
<p>За лаштунками light dismiss придушено для кожного відкритого попапа — якщо логіка застосунку все ж закриє якийсь, hold відкриє його знову — а псевдокласи ланцюжка під курсором (<code>:pointerover</code>, <code>:pressed</code>, <code>:focus</code>, …) виставляються повторно, якщо фреймворк їх скидає.</p>
<h3>Крок 2. Дослідіть заморожену сцену</h3>
<p>Дерево згортається до замороженої сцени: хости попапів, тултіпів та їхні власники, кожен із крижаним значком ❄ і пунктирним підкресленням. Заморожені попапи — звичайний вміст дерева: заходьте всередину, вибирайте, підсвічуйте та інспектуйте.</p>
<div class="shot"><img src="assets/img/docs/hold-tree.png" alt="Дерево елементів зі значками ❄ на замороженому попапі та його хості"><span class="cap">Заморожений попап і його хост позначені ❄ — натисніть ↻ і заходьте, як будь-куди.</span></div>
<p class="tip"><b>Порада.</b> Hover-only hold сам вибирає стилізований елемент під курсором і відкриває вкладку Styles.</p>
<h3>Крок 3. Відпустіть</h3>
<p>Усе відпускається атомарно — <span class="kbd">Esc</span> у застосунку, перемикач ❄ на панелі або закриття DevTools. Кожне форсоване значення відновлюється з реєстру; самоперевірка стверджує повне відновлення.</p>
<h3>Не встигаєте з жестом? Кнопка ❄ веде відлік</h3>
<p>Клік у DevTools уже закрив попапи вашого застосунку — тому кнопка ❄ не може заморозити «на місці». Натомість вона відкриває вибір: <b>5 с / 10 с / 30 с / свій час</b>.</p>
<div class="shot"><img src="assets/img/docs/hold-chooser.png" alt="Вибір кнопки ❄: Unfreeze, пресети та власний відлік"><span class="cap">Оберіть затримку — власні часи запам'ятовуються як пресети в один клік.</span></div>
<p>Фокус повертається до застосунку, і банер веде відлік, поки ви відтворюєте сцену — знову відкриваєте меню, наводите курсор — і hold вмикається сам. Жест у застосунку лишається миттєвим шляхом.</p>
<div class="shot"><img src="assets/img/docs/hold-countdown.png" alt="Банер відліку над живим застосунком: Freezing in 2 — set the scene"><span class="cap">«❄ Freezing in 2…» — відтворіть сцену; hold увімкнеться, коли відлік добіжить.</span></div>
<h3>Pin states</h3>
<p>Панель <b>📌 Pin states</b> у вкладці Styles форсує псевдокласи без жодної логіки застосунку: вона сканує застосовані стилі елемента й пропонує саме ті стани, на які вони реагують — <code>:disabled</code>, <code>:focus</code>, плюс кастомні стани теми.</p>
<div class="shot"><img src="assets/img/docs/hold-pinstates.png" alt="Панель Pin states зі станами :pointerover, :pressed, :focus та іншими"><span class="cap">Пропонуються лише стани, на які елемент справді реагує — ● позначає активні.</span></div>
<p>Закріплені елементи отримують 📌 на рядку дерева; піни ділять реєстр відновлення з ❄ — відпускання повертає все.</p>` },
      { id: 'tree', t: 'Розумний інспектор дерева', html: `<p>Панель дерева — це «редактор коду» лише для читання: елементи відображаються як підсвічені псевдо-XAML рядки (<code>&lt;Button x:Name="Save" Classes="primary"&gt;</code>) зі шевронами згортання, лініями відступів і живою колонкою <b>Size</b>, що спалахує при зміні. Два режими точно відповідають Avalonia: <b>Visual tree</b> (<code>GetVisualChildren</code>, за замовчуванням) і <b>Logical tree</b> (<code>GetLogicalChildren</code>). Усе дерево живе разом із застосунком — див. <a href="#livetree">Живе дерево</a>.</p>
<h3>Крок 1. Виберіть елемент</h3>
<ol class="steps"><li>Натисніть <b>⌖</b> і вкажіть елемент у застосунку — або просто утримуйте <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span> над ним.</li>
<li>Дерево перебудовується в компактний вигляд: вікно, ваші user controls на шляху, контрол-власник вибраної частини шаблону та сам елемент.</li></ol>
<div class="shot"><img src="assets/img/docs/tree-compact.png" alt="Компактне дерево: MainWindow, чип ⋯ 9 levels, вибраний елемент"><span class="cap">Кожна низка обгорток згортається в чип <code>⋯ N levels</code> — глибоке дерево стає кількома рядками.</span></div>
<h3>Крок 2. Розкрийте саме те, що треба</h3>
<p>Один клік на чипі відкриває список прихованих елементів у тому ж стилі — оберіть один, і буде показано лише його: <code>⋯ 7 levels</code> перетворюється на <code>⋯ N</code> + елемент + <code>⋯ M</code>. Подвійний клік розкриває весь чип.</p>
<div class="shot"><img src="assets/img/docs/tree-chip.png" alt="Список чипа з прихованими елементами-обгортками"><span class="cap">Клік по чипу — і ви вибираєте один елемент із прихованої низки; решта лишається згорнутою.</span></div>
<p><b>Alt+↑/↓</b> крокує до батька чи дитини, розкриваючи рівно один прихований рівень (на вибраному рядку є кнопки ▲▼; око 👁 позначає крок, що відкриє приховане). <b>Delete</b> ховає елемент назад у чип; сусідні чипи зливаються.</p>
<h3>Крок 3. Формуйте дерево з меню</h3>
<p>Контекстне меню читається як меню Word: монохромна іконка для кожної дії, підписи вирівняні по колонці іконок, шорткати в колонці жестів, а великі групи сховано в підменю <b>Ancestors</b>, <b>Descendants</b>, <b>Element</b> і <b>Copy</b> — предки першими, як і читається дерево.</p>
<div class="shot"><img src="assets/img/docs/tree-menu.png" alt="Контекстне меню дерева: Ancestors, Descendants, згортання, приховування, focus, scope і копіювання"><span class="cap">Усе для формування дерева в одному меню — один/усі рівні, згорнути в ⋯, лишити view, сховати, focus, scope, копіювання.</span></div>
<h3>Focus і Scope</h3>
<p><b>Focus</b> (F) згортає все поза шляхом до вибраного елемента; Esc повертає попередній стан. <b>Scope</b> (S) робить будь-який елемент коренем дерева — з клікабельними хлібними крихтами, кнопкою «на рівень вище» та Esc для виходу. Вибір елемента поза scope виходить із нього автоматично.</p>
<h3>Клавіатура</h3>
<table><tr><th>Клавіші</th><th>Дія</th></tr><tr><td><code>↑ ↓</code></td><td>перемістити вибір</td></tr><tr><td><code>← →</code></td><td>згорнути / розгорнути, до батька / першої дитини</td></tr><tr><td><code>Space</code></td><td>перемкнути згортання</td></tr><tr><td><code>Enter</code></td><td>розкрити чип · відкрити Properties</td></tr><tr><td><code>Alt+↑ / Alt+↓</code></td><td>крок до батька / дитини з розкриттям одного рівня</td></tr><tr><td><code>Delete</code></td><td>сховати елемент у чип ⋯</td></tr><tr><td><code>Ctrl+↑ / Ctrl+↓</code></td><td>структурний батько / дитина (вибір, якщо кілька)</td></tr><tr><td><code>Ctrl+← / Ctrl+→</code></td><td>попередній / наступний сусід</td></tr><tr><td><code>Shift+→</code></td><td>показати всі рівні</td></tr><tr><td><code>Shift+←</code></td><td>згорнути нащадків у ⋯</td></tr><tr><td><code>Shift+↓</code></td><td>згорнути нащадків, лишити view</td></tr><tr><td><code>Shift+↑</code></td><td>згорнути предків, лишити view</td></tr><tr><td><code>Ctrl+Shift+↑</code></td><td>згорнути предків — усе</td></tr><tr><td><code>Ctrl+Shift+↓</code></td><td>згорнути нащадків, лишити один рівень</td></tr><tr><td><code>F / S / Esc</code></td><td>focus / scope / вийти</td></tr><tr><td><code>Ctrl+F, F3</code></td><td>пошук, наступний збіг</td></tr><tr><td><code>Ctrl+C / Ctrl+Shift+C / Ctrl+E</code></td><td>копіювати шлях / як XAML / відкрити в редакторі</td></tr></table>` },
      { id: 'tracking', t: 'Трекінг значень і закріплені властивості', html: `<p>«Де зламався мій DataContext?» — зазвичай це година клацання по елементах. Трекінг значень відповідає на одному екрані: розфарбуйте все дерево за значенням будь-якої властивості й побачте, де саме воно змінюється.</p>
<h3>Крок 1. Увімкніть трекінг</h3>
<p>Наведіть курсор на будь-який рядок вкладки Properties — з'являться дві кнопки: <b>⊙ track</b> і <b>📌 pin</b>. Натисніть <b>⊙</b>.</p>
<div class="shot"><img src="assets/img/docs/track-buttons.png" alt="Рядок властивості при наведенні з кнопкою ⊙ track біля значення"><span class="cap">Кнопка ⊙ track з'являється при наведенні — тут на DataContext.</span></div>
<h3>Крок 2. Читайте розфарбоване дерево</h3>
<p>Кожен елемент отримує смужку в гаттері та підкреслення — <em>однакове значення = однаковий колір</em>. Рядки та value-типи порівнюються за рівністю; посилальні значення (в'ю-моделі!) — за інстансом, з підписом на кшталт <code>OrbitViewModel #1</code>. <code>null</code> і «немає такої властивості» мають власні групи. Згорнуті чипи <code>⋯</code> складають до трьох кольорів прихованих значень — сховатися неможливо.</p>
<div class="shot"><img src="assets/img/docs/track-legend.png" alt="Дерево, розфарбоване за DataContext, із живою легендою, що рахує групи"><span class="cap">Легенда під деревом рахує кожну групу наживо.</span></div>
<p>Значення, змінені в запущеному застосунку — навіть поза екраном чи всередині згорток — перекласифікуються за 250&nbsp;мс. (Звичайні CLR-властивості не мають сповіщень про зміни; вони перекласифікуються після ↻ Refresh.)</p>
<h3>Крок 3. Fold to changes</h3>
<p><b>Fold to changes</b> (кнопка в легенді) згортає дерево до елементів, де відстежуване значення відрізняється від батьківського — точки зламу на одному екрані. ✕ вимикає трекінг.</p>
<div class="shot"><img src="assets/img/docs/track-fold.png" alt="Дерево, згорнуте до елементів, де відстежуваний DataContext змінюється"><span class="cap">Видимими лишаються лише елементи, де значення змінюється — картка з загубленим DataContext впадає в око одразу.</span></div>
<h3>Закріпіть властивості, які пильнуєте</h3>
<p><b>📌 pin</b> тримає властивість у групі <b>Pinned</b> угорі списку; решта згортається за «Show more». Закріплення діє за іменем (закріпіть <code>Text</code> один раз — і для всіх типів елементів), спільне для всіх вікон DevTools і зберігається для користувача.</p>
<div class="shot"><img src="assets/img/docs/track-pinned.png" alt="Група Pinned угорі списку Properties із Show 234 more properties нижче"><span class="cap">Властивості, які ви пильнуєте, завжди згори; решта 234 чекають за «Show more».</span></div>` },
      { id: 'layout', t: 'Layout: чому такий розмір?', html: `<p>Елемент завширшки 349 пікселів — і ніщо на екрані не каже, хто це вирішив. Вкладка <b>Layout</b> показує класичну інтерактивну боксову модель — а потім пояснює розмір, крок за кроком.</p>
<h3>Читайте боксову модель</h3>
<p>Зони margin / border / padding редагуються з кожної сторони й оновлюються наживо разом із лейаутом. Нижче — розміри, min/max, desired і bounds — та панель вирівнювання <b>3×3</b>, що задає горизонтальне й вертикальне вирівнювання одним кліком; <b>Stretch H</b> / <b>Stretch V</b> перемикають розтягування по осях.</p>
<div class="shot"><img src="assets/img/docs/layout-box.png" alt="Інтерактивна боксова модель із редагованими margin, border і padding, панеллю вирівнювання та підсумком розмірів"><span class="cap">Редагуйте будь-яку зону чи клацніть панель вирівнювання — запущений застосунок реагує одразу.</span></div>
<h3>Чотири кроки «Why this size?»</h3>
<p>Avalonia визначає розмір елемента у фіксованій послідовності, і картка переказує її: <b>1. Батько запропонував</b> — обмеження, передане згори (вертикальний StackPanel пропонує необмежену висоту, комірка Grid — свій слот); <b>2. Елемент попросив</b> — що він наміряв для свого вмісту; <b>3. Обмеження застосовано</b> — Width/Height та Min/Max, що затискають результат; <b>4. Вирівнювання розмістило</b> — як Stretch, Center чи край використали залишок місця.</p>
<div class="shot"><img src="assets/img/docs/layout-card.png" alt="Картка Why this size? переказує чотири кроки лейаута з вердиктом для кожної осі"><span class="cap">Для кожної осі — вердикт із вирішальним чинником: тут ширину вирішив Stretch у слоті батька, висоту — вміст.</span></div>
<p>Вирішальна властивість відображається чипом — клік показує, <em>де це значення задано</em>, тією ж карткою походження, що й у вкладці Properties. Якщо вирішив батько, його ім’я веде просто в дерево.</p>
<p class="tip"><b>Порада.</b> Класичні пастки мають позначки: Stretch в Auto-рядку, Canvas, що ігнорує вирівнювання, вісь укладання StackPanel.</p>
<h3>Панель вирівнювання</h3>
<p>Панель 3×3 у боксовій моделі задає вирівнювання одним кліком; <b>Stretch H</b> / <b>Stretch V</b> перемикають розтягування по осях. Зміни застосовуються одразу — разом із карткою пояснення видно, як розмір реагує і вердикт оновлюється на місці.</p>` },
      { id: 'inspector', t: 'Інспекція будь-якого значення', html: `<p>В’ю-модель у панелі Properties — зазвичай лише ім’я типу. Інспектор інстансів відкриває її зсередини — і та сама картка обслуговує весь інструмент: кожне <b>посилальне значення</b> у Properties має 🔍 у колонці значення, і кожен інстанс, згаданий на таймлайні (аргументи подій, старі/нові значення, джерела кроків біндінгів, в’ю-моделі), відкривається так само.</p>
<h3>Крок 1. Загляньте всередину значення</h3>
<p>Натисніть 🔍 — картка покаже <b>властивості й поля</b>, прочитані наживо через рефлексію (геттери з винятками позначаються ⚠), під іменем і повним іменем типу. Вкладені об’єкти й колекції розкриваються глибше — картки нашаровуються флаяутами, тож шлях назад залишається відкритим.</p>
<div class="shot"><img src="assets/img/story/e03.png" alt="Рядок DataContext, розкритий у живу картку DeploymentViewModel"><span class="cap">DataContext відкривається живою карткою — вкладені об’єкти й колекції розкриваються далі.</span></div>
<p>З будь-якої картки <b>👁 observe</b> додає в’ю-модель до списку спостереження таймлайна, а <b>C# source</b> відкриває оголошення типу в редакторі.</p>
<h3>Крок 2. Шукайте і закріплюйте важливе</h3>
<ul><li><b>Пошук</b> — поле фільтра з’являється на картках із понад десятьма членами і шукає за іменами <em>та</em> текстом значень.</li>
<li><b>Show more</b> — довгі списки членів згортаються за посиланням «show N more» замість стіни рядків.</li>
<li><b>Закріплення на тип</b> — наведіть на рядок і закріпіть його: тип із закріпленнями відкривається <em>лише з ними</em>, решта за «show all N». Закріплення діють на конкретний тип і живуть до кінця сесії застосунку.</li></ul>
<div class="shot"><img src="assets/img/story/e04.png" alt="Повторно відкрита картка лише з трьома закріпленими членами та посиланнями show all"><span class="cap">Тип із закріпленнями відкривається лише з ними — решта за один клік.</span></div>
<h3>Безпечно за задумом</h3>
<p>Значення читаються при відкритті картки, інстанси утримуються слабкими посиланнями — інспекція не подовжує життя ваших об’єктів.</p>` },
      { id: 'timeline', t: 'Таймлайн', html: `<p>Вкладка <b>Timeline</b> зводить routed-події, зміни властивостей, сповіщення в’ю-моделей, зміни фокуса й помилки біндінгів в одну хронологічну стрічку — «слайдер посунувся, VM сповістила, біндінг записав значення» читається трьома сусідніми рядками, а не трьома окремими інструментами.</p>
<h3>Крок 1. Зберіть список спостереження</h3>
<p>Додайте елемент для запису змін його властивостей і подій у піддереві. Зміни фокуса й діагностика прив’язок доступні й без списку спостереження.</p>
<ol class="steps"><li>Правий клік по елементу дерева → <b>Observe in Timeline</b> (або <b>Observe DataContext</b>).</li>
<li>Виберіть <b>＋ whole app</b> або <b>＋ whole window</b>, щоб розширити спостереження.</li>
<li>Або 👁 на в’ю-моделі в будь-якій картці інспектора.</li></ol>
<h3>Крок 2. Читайте стрічку</h3>
<div class="shot"><img src="assets/img/docs/tl-feed.png" alt="Як читати графік"><span class="cap">Висота стовпчика показує кількість записів за інтервал після фільтрації. Кольори сегментів відповідають позначкам Origin. Наведіть вказівник, щоб побачити кількість за джерелами.</span></div>
<h4>Оберіть події для запису</h4>
<p>Додайте елемент до спостереження й відкрийте Capture events. Common вибирає типові дії. All охоплює й часті події, зокрема рух вказівника. Після реєстрації нових подій відкрийте список ще раз.</p>
<p><b>UI</b> позначає вбудовані елементи Avalonia, <b>App</b> — типи зі збірки застосунку, <b>Custom</b> — з окремих бібліотек. <b>VM</b> означає сповіщення про властивості, <b>System</b> — фокус, діагностику прив’язок і продуктивність, <b>Agent</b> — введення від агента. Кнопка з обробником застосунку зберігає позначку UI.</p>
<h4>Знайдіть подію</h4>
<p>У меню <b>All activity</b> виберіть <b>Events only</b>, <b>Handled events</b>, <b>Unhandled events</b> або окремі типи. Кожне слово має збігатися з якимось полем запису. Спробуйте <b>UI click</b>, <b>VM throttle</b> чи назву обробника. Пошук охоплює елементи маршруту, тип аргументів і записані стеки викликів. Escape у полі пошуку очищає текст.</p>
<p>Натисніть стовпчик або виділіть діапазон у будь-якому напрямку. Межі часу не зсуваються з появою записів. <b>Clear range</b> знімає часовий фільтр, а <b>Reset</b> скидає всі фільтри перегляду без зміни запису. Наведіть вказівник на символ для пояснення.</p>
<div class="shot"><img src="assets/img/docs/tl-range.png" alt="Виділіть перший сплеск"><span class="cap">Протягніть вказівник по першій групі стовпчиків. Залишаться чотири рядки, зокрема попередження прив’язки та клік. Clear range зберігає пошук і фільтри активності.</span></div>
<ul><li><b>⚡ Події</b> — routed-події з реєстру (пресет Common вмикається автоматично), джерело яких лежить у піддереві спостережуваного елемента.</li>
<li><b>◆ Зміни властивостей</b> — styled-, attached- і direct-властивості спостережуваних елементів: old → new, пріоритет і позначка <em>⇠ binding</em>, якщо значення дав біндінг. «Шумні» властивості (Bounds, IsPointerOver, …) приховані, поки не ввімкнено "Noisy".</li>
<li><b>↻ Сповіщення</b> — <code>INotifyPropertyChanged</code> від спостережуваних в’ю-моделей, зі свіжим значенням.</li>
<li><b>◉ Фокус</b> — кожна зміна фокуса в застосунку, без жодного списку спостереження: що втратило фокус і що його отримало.</li>
<li><b>⚠ Помилки біндінгів</b> — просто з логера Avalonia.</li></ul>
<p>Коли сповіщення VM спричиняє оновлення через біндінг, рядок властивості отримує позначку причини: <em>↞ TelemetryViewModel.Throttle</em>.</p>
<h3>Крок 3. Відкрийте деталі</h3>
<p>Клікніть будь-який рядок. Події показують напрям маршруту, джерело та візуальний ланцюжок, яким пройшла подія — кожен елемент клікабельний. Зміни властивостей показують вид, пріоритет, типове значення з метаданих і, для біндінгів, <b>увесь біндінг</b>: кожен крок шляху з живим джерелом і значенням, конвертер із параметром, fallback і формат рядка — перечитуються наживо при кожному відкритті; MultiBinding розгортається рекурсивно.</p>
<div class="shot"><img src="assets/img/docs/tl-binding.png" alt="Панель деталей зміни зв’язаної властивості: старе й нове значення, причина та розбір біндінгу"><span class="cap">Зміна через біндінг несе свою причину й увесь біндінг — кожен крок із живим джерелом і значенням.</span></div>
<p><b>🔍 відкриває інспектор інстансів</b> для будь-якого об’єкта на таймлайні — аргументи подій, старі/нові значення, джерела кроків, конвертери, в’ю-моделі: див. <a href="#inspector">Інспекція будь-якого значення</a>. Об’єкти утримуються слабкими посиланнями — таймлайн не подовжує їхнє життя.</p>
<h3>Хто обробив?</h3>
<p>Коли маршрут захоплено покроково, деталі події показують його таким, яким він справді пройшов: кожен елемент-учасник у порядку відвідування, обробники, підписані на кожному хопі, названі — <code>MainWindow.OnSave</code> — кожен із посиланням go-to-source на клас, що їх оголосив. Звичайний метод <code>Click=</code>, який ніколи не встановлює <code>Handled</code>, названий так само; хоп, що таки встановив <code>Handled</code>, позначений ⚑.</p>
<div class="shot"><img src="assets/img/docs/route-handlers.png" alt="Деталі події кліку: маршрут з усіма відвіданими елементами й обробником MainWindow.OnDeployClick з file:line"><span class="cap">Маршрут таким, яким він пройшов: хоп кнопки Deploy виконує MainWindow.OnDeployClick — посилання file:line веде на метод.</span></div>
<h3>Історія фокуса</h3>
<p>Зміни фокуса записуються завжди — без списку спостереження. Рядки ◉ показують, що втратило фокус і що отримало, упереміш із кліками та подіями, які цей рух спричинили.</p>
<div class="shot"><img src="assets/img/docs/tl-focus.png" alt="Рядки фокуса на таймлайні впереміш із подіями GotFocus, LostFocus і Button.Click"><span class="cap">Focus (none) → Slider → Button — і клік, що це спричинив, просто між ними.</span></div>
<p>Статусний рядок завжди називає сфокусований елемент (клік вибирає його в дереві), а перемикач <b>follow</b> тримає дерево на ньому з кільцем у застосунку.</p>
<div class="shot"><img src="assets/img/docs/tl-status.png" alt="Статусний рядок називає сфокусований елемент, поруч перемикач follow"><span class="cap">Статусний рядок завжди відповідає: «у кого зараз фокус?»</span></div>
<p>Pause зупиняє захоплення, смуги й текст фільтрують стрічку, записи обмежені та батчаться, а тихі проміжки позначаються як <code>⋯ +N s</code>.</p>` },
      { id: 'cause', t: 'Захоплення причини: хто це змінив', html: `<p>Значення неправильне, і питання ніколи не «яке воно» — питання <em>хто його встановив</em>. Класична відповідь — брейкпойнт на кожне влучання: зупинитись, прочитати стек, продовжити, зупинитись знову. Перемикач <b>Cause</b> на панелі Timeline записує стек викликів за кожним рядком, який пропускає список спостереження — зміни властивостей, нотифікації віюмоделей і маршрутизовані події — на тому потоці, що їх спричинив. Відтворіть один раз і прочитайте всіх винуватців по черзі.</p>
<h3>Крок 1. Увімкніть і відтворіть</h3>
<ol class="steps"><li>Додайте елемент до списку спостереження (див. <a href="#timeline">Timeline</a>).</li>
<li>Залиште <b>Cause</b> увімкненим — це перемикач на панелі, і <span class="kbd">Ctrl</span>+<span class="kbd">K</span> теж його несе, бо чекбокс на панелі однієї вкладки неможливо знайти.</li>
<li>Зробіть дію один раз. Ніщо не зупиняється, ніщо не паузиться; застосунок працює на повній швидкості.</li></ol>
<h3>Крок 2. Прочитайте винуватця прямо в рядку</h3>
<p>Кожен рядок називає метод застосунку, який його спричинив — <code>MainWindow.OnDeployClick</code> — тож стрічка з двадцяти змін є списком двадцяти відповідей, а не двадцяти нових питань.</p>
<h3>Крок 3. Розгорніть стек</h3>
<p>Картка деталей показує стек із посиланням на джерело для кожного кадру. Названо лише <em>ваші</em> кадри: власна механіка DevTools відкидається за збіркою і за простором імен (тож копія, вбудована як сорси, ховає себе, не ховаючи хост), а прогони фреймворку між двома кадрами застосунку згортаються в лічильник — <code>⋯ 26 framework frames</code> — щоб бюджет витрачався на код, який ви написали. Зміна, за якою немає жодного кадру застосунку, так і каже, замість показати стіну фреймворку.</p>
<div class="shot"><img src="assets/img/docs/cause-stack.png" alt="Картка деталей зміни зі стеком причини: MainWindow.OnDeployClick, 26 framework frames, Program.Main"><span class="cap">Один клік по власній кнопці застосунку: рядок називає обробник, картка тримає весь стек — по посиланню на кадр.</span></div>
<p class="tip">Файл і рядок не резолвляться під час захоплення — читати PDB на потоці, що змінює значення, коштувало б на порядки більше за сам обхід стека. Картка резолвить їх, коли ви її відкриваєте.</p>
<h3>Break next: ескалація, коли потрібні локальні змінні</h3>
<p>Читання стека відповідає «хто це змінив» одразу для всіх влучань. Приземлення в IDE на живому стеку відповідає <em>з локальними змінними</em>. <b>Break next</b> стоїть поруч із Cause і зводиться рівно на одну зміну, а потім знімає себе перед зупинкою — продовження не зупинить знову, і від'єднаний дебагер не залишить пастки. Зведений стан підсвічено кольором, бо цей перемикач морозить застосунок навмисне.</p>
<p class="tip">Без під'єднаного дебагера кнопка вимкнена і каже чому. <code>Debugger.Break()</code> без нього піднімає необроблений брейкпойнт, який на Unix убиває процес — протилежність допомоги в налагодженні.</p>` },
      { id: 'perf', t: 'Смуга Perf', html: `<p>Затримку неможливо прочитати як число, що висить над застосунком, і очевидно видно поруч із нотифікацією, що спрацювала за мить до неї. Перемикач <b>Perf</b> міряє застосунок на ходу і кладе повільні події в ту саму хронологічну стрічку, що й події, зміни та нотифікації. Саме це розміщення і є функцією.</p>
<h3>Що саме міряється</h3>
<ul><li><b>Каденс кадрів</b> — скільки насправді минуло між кадрами, через публічний цикл request-animation-frame.</li>
<li><b>Проходи layout</b> — скільки тривав прохід measure/arrange і задля чого.</li></ul>
<p>Повільні записи потрапляють у стрічку зі своєю тривалістю; спарклайн на панелі тримає нещодавню форму. Класичні графічні оверлеї нікуди не поділись — для випадків, коли потрібна саме картинка над вікном.</p>
<div class="shot"><img src="assets/img/docs/perf-lane.png" alt="Смуга Perf: прохід layout на 38.7 мс і кадр на 363.6 мс одразу після кліку, що їх спричинив"><span class="cap">Лічильник на ходу — повільні проходи layout і повільний кадр лягають у ту саму стрічку, одразу після кліку.</span></div>
<h3>Що тут означає «повільно»</h3>
<p>Повільне міряється проти бюджету, який дисплей насправді витримує — <em>медіани</em> нещодавніх інтервалів, ніколи не середнього, щоб одна затримка в 300 мс не перевизначила норму. Спарклайн прив'язаний до трьох фіксованих бюджетів з тієї ж причини: спокійний застосунок має виглядати спокійно, а не бути автомасштабованим у драму.</p>
<p class="tip">Зведений лічильник тримає цикл рендеру живим, тож абсолютно простійний застосунок простоюватиме не так глибоко. Це написано в підказці, а не сховане: вимірювання щось коштує, і вдавати інше означало б зробити числа брехнею.</p>` },
      { id: 'session', t: 'Збережи відтворення: запис, перевірка, відтворення', html: `<p>Ваду на шість кроків углиб можна відтворити рівно доти, доки ви виконуєте ті шість кроків. Вкладка <b>Session</b> натомість їх записує — усе, що отримує застосунок, ваше й агентове однаково — заморожує те, що має бути правдою, поки воно нею є, і пізніше відтворює все разом: у вікні або на білд-машині, де ніхто не дивиться.</p>
<h3>Крок 1. Запис</h3>
<ol class="steps"><li>Відкрийте вкладку <b>Session</b> і натисніть <b>⏺ Record</b>.</li>
<li>Користуйтесь застосунком. Кліки, перетягування, прокрутки, клавіші, набраний текст і зміни фокусу лягають у список у міру того, як стаються — кожен із секундою, коли прийшов.</li>
<li>Натисніть <b>■ Stop</b>.</li></ol>
<p>Крок називає свій елемент так, як його назвали ви: спершу <code>x:Name</code>, далі тип плюс видимий текст, далі шлях — і все це зберігається, тож відтворення може сказати, за чим саме воно збіглося. Натиск також зберігає, <em>де</em> всередині елемента він стався: на кнопці це дрібниця, на повзунку це весь жест.</p>
<div class="shot"><img src="assets/img/docs/session-record.png" alt="Вкладка Session наповнюється, поки застосунком користуються"><span class="cap">Запис. Що застосунок отримав, по порядку, з миттю кожної події.</span></div>
<h3>Крок 2. Заморозьте те, що має бути правдою</h3>
<ol class="steps"><li>Під час запису виберіть елемент у дереві.</li>
<li>Натисніть <b>✓ Check…</b> — меню будується з цього елемента просто зараз: він існує, він зник, або одна властивість тримає значення, яке тримає цієї миті.</li>
<li>Оберіть рядок — і він стає кроком сесії.</li></ol>
<p>Дві перевірки додаються без прохання, бо саме про них забувають: нічого нового в <a href="#problems">Problems</a> і жодної нової помилки прив'язки.</p>
<div class="shot"><img src="assets/img/docs/session-replay.png" alt="Відтворена сесія, де всі кроки зелені"><span class="cap">Відтворення, що пройшло: три дії, перевірка, написана поки значення було на екрані, і дві безкоштовні.</span></div>
<h3>Крок 3. Відтворення</h3>
<ol class="steps"><li>Натисніть <b>▶ Replay</b> й оберіть темп: наввипередки, як записувалось, учетверо швидше або по кроку на натиск <b>Next</b>.</li>
<li>Кожен крок заходить справжнім введенням, тим самим шляхом, що й клік агента — тож крок відхиляється з тих самих чесних причин: перекрито, вимкнено, зникло.</li>
<li>На першому розходженні прогін спиняється, називає крок і причину, пише знімок тієї миті поруч із файлом сесії й вибирає елемент, що впав, у дереві.</li></ol>
<div class="shot"><img src="assets/img/docs/session-diverged.png" alt="Відтворення спинилось на першому розходженні, з причиною"><span class="cap">Застосунок змінився між записом і зараз: кнопка вимкнена, тож клік відхилено, а не зараховано як зроблений.</span></div>
<h3>Крок 4. Збережіть і запустіть у CI</h3>
<p>Save пише сесію як JSON за шляхом із поля — файл, чиє місце в репозиторії поруч із вадою, яку він відтворює. Open завантажує її назад.</p>
<p>На білд-машині віддайте її застосунку на старті:</p>
<pre><code>AVA_DEVTOOLS_REPLAY=repro/deploy-stays-disabled.json ./MyApp</code></pre>
<p>Вона відтворюється, щойно застосунок піднявся, друкує рядок PASS/FAIL на кожен крок — ті самі рядки, що й самотести — і виходить із 0, коли все відтворилось, 1 на розходженні, 2 коли проблема в самому файлі. Без тестового проєкту посередині.</p>
<h3>Через MCP</h3>
<p>Агент будує той самий артефакт через <code>record_session</code>, <code>check_that</code> і <code>replay_session</code>: записує, поки працює, дорогою проговорює очікування і лишає по собі файл, який може запустити людина. <code>replay_session</code> діє на застосунок, тож чекає на <a href="#mcpinput">дозвіл на введення</a>, як і решта.</p>
<p class="tip">Текст, набраний у полі з маскою, записується як факт набирання і ніколи як його зміст — а відтворення відхиляє такий крок, замість надсилати щось хибне.</p>` },
      { id: 'property-editors', t: "Редактори властивостей", html: `<h3>Кольори та градієнти</h3><p>Натисніть будь-де в кольоровому прямокутнику. Суцільний колір має контрастний чорний або білий hex; градієнт показує лише колір без довгого списку hex. Шахове тло означає прозорість.</p><p>Для лінійного градієнта перетягуйте S і E для кінців, ручку обертання для напрямку та кольорові стопи вздовж лінії. Start і End мають окремі відсоткові поля X/Y праворуч. S відповідає позиції 0, E — 1; стопи можуть лежати між ними. Copy XAML під полотном копіює поточні координати, стопи й Spread. Додавання стопів не зсуває полотно. Для радіального пензля є Center, Origin і Radius X/Y; для конічного — Center і Angle.</p><h3>Потік прив’язки</h3><p>Натисніть будь-де в полі прив’язаного значення. ⊙ або Ctrl+Space відкриває пошук властивостей; введення також показує доповнення. Рядки містять назву, поточне значення й тип. Заголовок джерела показує клас, хеш екземпляра та лупу інспектора.</p><p>Діаграма проводить значення через Convert, Target null, String format і Fallback до властивості компонента. Лінії анімують напрямок; помилка робить шлях червоним і показує подробиці. TwoWay має окремий ConvertBack. Змініть наявне поле компонента й натисніть Enter або Test для зворотного оновлення, зокрема OneWayToSource. Перед перевіркою незастосований зворотний експеримент застосовується.</p><p>Значення конвертера беруться з реальних обчислень. Capture values застосовує експеримент і записує виклик, якщо потрібно; анімація не викликає конвертери. Незастосовані зміни позначено Preview. Apply binding встановлює експеримент, Reset original повертає початкову прив’язку. Результат уже є у вузлі компонента. Якщо вибрано конвертер, прокрутіть нижче діаграми до Converter parameter.</p><div class="shot"><img src="assets/img/story/editors-binding.png" alt="Діаграма TwoWay зі значеннями конвертера"><span class="cap">Редагуйте значення компонента для перевірки зворотного шляху.</span></div><h3>MultiBinding</h3><p>Прив’язки зі спільним екземпляром джерела мають один заголовок класу, хешу та інспектора. Різні екземпляри лишаються окремими навіть за рівних значень. Індекси зберігають початковий порядок. Батьківський конвертер має кілька входів і один Out; колекція теж є одним вихідним значенням, а довгий текст переноситься.</p><p>Батьківський селектор приймає лише IMultiValueConverter, проста дочірня прив’язка — IValueConverter. Обидва знаходять реалізації застосунку, екземпляри ресурсів і стандартні конвертери Avalonia. Типи з аргументами конструктора потребують наявного екземпляра. ⊙ або Ctrl+Space відкриває фільтр за назвою. Identity пропускає значення без конвертера. Без батьківського конвертера String format може використовувати індексовані входи; з конвертером формат застосовується до єдиного результату.</p><div class="shot"><img src="assets/img/story/editors-multibinding.png" alt="MultiBinding із двома входами й одним виходом"><span class="cap">JoinTextConverter об’єднує ReleaseName і Version.</span></div><p>Виберіть дочірній рядок, щоб відкрити компактну спливну діаграму над прямокутником джерела. Її ціль — індекс і значення входу батьківського конвертера. Незалежно редагуйте шлях, конвертер, його параметр, null, формат і fallback. Close зберігає чернетку; Apply binding у батьківському редакторі застосовує всі зміни разом. Дочірні прив’язки можна додавати й видаляти; підтримано вкладені MultiBinding.</p><div class="shot"><img src="assets/img/story/editors-binding-input.png" alt="Компактна діаграма дочірньої прив’язки"><span class="cap">Кожна прив’язка має власні етапи перетворення й fallback.</span></div><h3>Посилання на визначення</h3><p>Попап Source знаходить власний XAML-атрибут або елемент властивості, зокрема MultiBinding, і виділяє рядок визначення. Спільна синя кнопка Open in editor відкриває файл і рядок. Файли джерела мають бути доступні локально. Розпізнані присвоєння під час виконання мають Code candidate: значення не зберігає місця виклику присвоєння. Інспектори екземплярів використовують ту саму кнопку для доступного C#.</p><div class="shot"><img src="assets/img/story/editors-binding-source.png" alt="Визначення MultiBinding у попапі Source"><span class="cap">Відкрийте точний рядок XAML у редакторі.</span></div><h3>Thickness і preview</h3><p>Поля Thickness оточують прямокутник вмісту. Enter зберігає поточну сторону й вибирає наступне поле. Перегляд десктопа спочатку прихований і вмикається кнопкою preview; перегляд телефона видимий за замовчуванням.</p><p>Експерименти прив’язок працюють у поточному процесі. Непідтримувані вирази та direct-властивості доступні лише для читання. MultiBinding підтримує OneWay і OneTime. Закриття DevTools відновлює початкові прив’язки.</p>` },
      { id: 'tabs', t: 'Вкладки', html: `<h3>Properties</h3>
<ul><li><a href="#property-editors">Редактори властивостей</a>: Перегляд кольорів, геометрія градієнта й Copy XAML, експерименти з прив’язками та редагування чотирьох сторін Thickness. Груповані входи MultiBinding, окремі діаграми дочірніх прив’язок, селектори за інтерфейсом і посилання на XAML-визначення.</li>
<li>Styled-, direct-, attached- (згруповані під 📎 власниками) та звичайні CLR-властивості.</li>
<li>Наведіть курсор на рядок — <b>⊙ track</b> і <b>📌 pin</b>: див. <a href="#tracking">Трекінг значень і закріплені властивості</a>.</li>
<li>Типізовані редактори: чекбокси, списки enum, сегментні перемикачі, зразки кольору з пікером, моноширинний текст (Enter — застосувати, Escape — скасувати). Градієнтні пензлі відкривають <b>редактор градієнтів</b> — колірні стопи, геометрія, режим spread, живе прев’ю.</li>
<li>Посилальні значення мають 🔍 — значення відкривається в <a href="#inspector">інспекторі інстансів</a>.</li>
<li><strong>Колонка Source</strong>: ∅ типове · ✏️ задано вручну · 🎨 стиль · ⧉ шаблон · ⇡ успадковане. Клік по значку показує, <em>де і як</em> задано значення — сеттер стилю, file:line і підсвічений фрагмент XAML; для біндінгів — розмітку та перехід до члена в’ю-моделі.</li>
<li>Клік по імені властивості — метадані (де оголошено, типове значення, успадкування), копіювання імені/значення, оголошення у вашому коді.</li>
<li>Ширину колонок можна змінювати — тягніть між заголовками.</li></ul>
<div class="shot"><img src="assets/img/docs/props-source.png" alt="Поповер походження стильового Background: стиль, його сеттер і пріоритет"><span class="cap">Клік по значку Source — і поповер називає стиль, сеттер і де він живе.</span></div>
<h3>Layout</h3><ul><li>Інтерактивна боксова модель, панель вирівнювання 3×3 і пояснення «Why this size?» — див. <a href="#layout">Layout: чому такий розмір?</a>.</li></ul>
<h3>Styles</h3><ul><li>Усі застосовані фрейми значень — тема контролу, стилі з селекторами, шаблон і локальні значення — із сеттерами, пріоритетом і станом.</li>
<li>Заголовок показує повний селектор елемента (<code>Type#name.classes</code>, із ланцюжком <code>/template/</code>) і кнопку копіювання; фільтр сеттерів звужує фрейми до збігів і розкриває вцілілі.</li>
<li>Редагування застосовується як живі локальні перевизначення; локальні значення мають кнопку ✕ для очищення.</li>
<li><b>📌 Pin states</b> — форсуйте <code>:disabled</code>, <code>:focus</code> чи будь-який кастомний псевдоклас, на який реагують стилі елемента, без зміни логіки застосунку. Див. <a href="#hold">❄ Hold the moment</a>.</li>
<li>Посилання file:line для елемента і кожного стилю; чипи ⟨⟩/▤/{} відкривають прев'ю коду.</li></ul>
<h3>3D</h3><ul><li>3D-вигляд шарами з текстурами з живого знімка. Тягніть для обертання, колесо — масштаб, клік — вибір у дереві.</li>
<li>Деталізація: <em>Visual · merged</em> (обгортки згорнуто), <em>Visual · all</em> або <em>Logical</em>. «Reset view» повертає камеру.</li><li><b>Own paint</b> текстурує кожну картку лише тими пікселями, яких не закриває жодна картка попереду, тож батько перестає повторювати картинку своїх дітей; <b>Depth</b> розсуває стос, <b>Opacity</b> гасить його дальній кінець.</li></ul>
<div class="shot"><img src="assets/img/docs/view-3d.png" alt="Пошаровий 3D-вигляд візуальних шарів вікна"><span class="cap">158 шар живого вікна, з обертанням — клік по будь-якій картці вибирає її в дереві.</span></div>
<h3>Timeline</h3><ul><li>Знайдіть джерело чи обробник і виділіть діапазон на кольоровому графіку, щоб побачити події під час сплеску.</li><li>Події, зміни властивостей, сповіщення VM, зміни фокуса й помилки біндінгів в одній стрічці за вашим списком спостереження — з причинними зв’язками, розбором біндінгів та інспектором інстансів. Див. <a href="#timeline">Таймлайн</a>.</li>
<li>Фіолетова смуга <b>⌁ Input</b> несе те, що агент зробив із застосунком — кожен клік, клавішу й драг, які він інжектував, над змінами, що з них вийшли. Див. <a href="#mcpinput">Ввід через MCP: клік, текст, перетягування</a>.</li></ul>
<h3>Problems</h3><ul><li>Лише зламане — помилки біндінгів, error-логи — помилки перед попередженнями, кожна з причиною, посиланням reveal у дерево та повним розбором біндінгу. Scan now ловить біндінги, що впали до відкриття DevTools. Див. <a href="#problems">Панель Problems</a>.</li></ul>
<h3>MCP Server</h3><ul><li>Є, поки ендпойнт слухає, і зникає разом із ним: що саме слухає, на якому порту й під яким іменем, той єдиний рядок, що реєструє застосунок у вашого агента, і кожен інструмент із кількістю зроблених до нього викликів — невдалі рахуються окремо. Кожен інструмент, що пише в застосунок, — ті, що клікають і вводять текст, ті, що морозять, і той, що змінює обставини, — позначено в цьому списку знаком <b>⌁</b>, тож видно, що саме агент міг зробити, не пам'ятаючи імен напам'ять. Перемикач, порт і три дозволи — на сторінці MCP у картці ⚙. Див. <a href="#mcp">Хай подивиться агент</a>.</li></ul>
<h3>Logs</h3><ul><li>Час, рівень і категорію вирівняно за стовпцями. Довгі повідомлення переносяться в межах стовпця. Знизьте поріг перед відтворенням проблеми, щоб бачити менш критичні повідомлення.</li><li>Живі логи Avalonia з Pause та фільтрами за рівнем, областю і текстом. За замовчуванням — Warning. Записи від самого DevTools відкидаються, оновлення батчаться — «зациклення» неможливе.</li>
<li><code>LogCapture.Publish</code> додає в панель події вашого застосунку — див. <a href="#applogs">Логи застосунку</a>.</li></ul>
<h3>Session</h3><ul><li>Записує, що отримує застосунок, заморожує те, що має бути правдою, поки воно нею є, і відтворює це — у вікні в чотирьох темпах або без вікна на білд-машині. Перше розходження спиняє прогін із причиною, знімком і вибраним у дереві елементом. Див. <a href="#session">Збережи відтворення: запис, перевірка, відтворення</a>.</li></ul>
<h3>Variants</h3><ul><li>Оберіть властивість, оберіть значення, натисніть Add — тема, масштаб тексту, розмір вікна, напрямок тексту, мова — тоді натисніть <b>Check variants</b>, і застосунок буде прочитано знову на кожному значенні зі списку, з повідомленням лише про те, що стало гірше, і поверненням усього назад. Кожна вісь каже, що вона змінює, і називає кілька своїх значень; список запам’ятовується саме для цього застосунку, а застосунок може зареєструвати власні осі.</li><li>Результат читається трьома способами — за варіантом, таблицею «варіант, проблема, елементи» або по одній проблемі за раз зі знімком на всю панель, — а <b>Save as PDF</b> виносить увесь запуск за межі вкладки, разом із зображеннями. Знахідки приєднуються до панелі Problems під <b>Variants</b>. Див. <a href="#conditions">Воно виглядає правильно лише у ваших умовах</a>.</li></ul>` },
      { id: 'capture', t: 'Скриншоти та баг-репорти', html: `<p>«Надішли скриншот і XAML-шлях» — тут це один клік: елемент, його bounds і властивості, що відрізняються від типових, їдуть разом із картинкою.</p>
<h3>Крок 1. Оберіть, що копіювати</h3>
<p><b>Кнопка 📷 на панелі</b> — вибір у два кліки: <em>Copy screenshot</em> або <em>Copy report (screenshot + XAML)</em> — для вибраного елемента чи всього вікна. Ті самі дії живуть у контекстному меню дерева під <b>Copy ▸</b>: <b>Path</b> (<span class="kbd">Ctrl+C</span>), <b>As XAML</b> (<span class="kbd">Ctrl+Shift+C</span>), <b>Screenshot</b> і <b>As bug report</b>.</p>
<div class="shot"><img src="assets/img/docs/capture-chooser.png" alt="Вибір 📷: Copy screenshot або Copy report — screenshot + XAML"><span class="cap">Два кліки: сама картинка або картинка з читабельним звітом.</span></div>
<h3>Крок 2. Вставте будь-куди</h3>
<p><b>Copy as bug report</b> кладе в буфер DPI-коректний PNG елемента <em>плюс</em> читабельний звіт — псевдо-XAML шлях, bounds і властивості, що відрізняються від типових — одразу у трьох форматах: rich-цілі (вікно листа) вставляють скриншот <em>разом</em> із деталями під ним, графічні цілі отримують PNG, текстові — markdown. Вставте в issue — і це читається як звіт, а не загадка.</p>
<p class="tip"><b>Порада.</b> Разом із <a href="#hold">❄ Hold</a> можна захопити й попапи та hover-стани.</p>` },
      { id: 'source', t: 'Перехід до коду у вашому IDE', html: `<p>Спільна синя кнопка Open in editor використовується в попапах джерела та інспекторах екземплярів. Попап властивості знаходить як атрибут, так і елемент властивості, зокрема MultiBinding, і виділяє визначення. Присвоєння під час виконання має Code candidate лише за розпізнаного збігу: значення не зберігає місця виклику. Див. <a href="#property-editors">Редактори властивостей</a>.</p><p>Усе, що в DevTools називає код, посилається на нього: значки джерела в Properties, стилі та їхні сеттери, шляхи біндінгів, обробники на таймлайні, рядки проблем. Клік по посиланню file:line відкриває файл у вашому власному IDE на цьому рядку — Rider, VS Code і Visual Studio знаходяться автоматично, на Windows, macOS і Linux.</p>
<h3>Як обирається IDE</h3>
<ol class="steps"><li>Шаблон команди <code>AVA_DEVTOOLS_EDITOR</code>, якщо задано, виграє завжди.</li>
<li>Далі — вибір, запам'ятований у виборі редактора.</li>
<li>Далі — IDE, що запустив ваш застосунок: запустіть із Rider, клікніть посилання — файл ляже в те саме вікно Rider без жодного питання.</li>
<li>Далі — IDE, що вже працює, або єдиний встановлений.</li>
<li>Лише коли справді неоднозначно — з'являється вибір.</li></ol>
<pre><code>AVA_DEVTOOLS_EDITOR=<span class="s">"code --goto {file}:{line}"</span></code></pre>
<h3>Кілька IDE? Виберіть один раз</h3>
<div class="shot"><img src="assets/img/docs/editor-chooser.png" alt="Вибір біля клікнутого посилання: знайдені IDE з версіями, працюючі позначено, Remember my choice увімкнено"><span class="cap">Кожен знайдений IDE зі своєю версією, ◉ running позначено — вибір запам'ятовується, а Shift+клік повертає його.</span></div>
<p>Кожен знайдений IDE — рядок із версією, працюючі позначено <b>◉ running</b>, плюс системний типовий. <b>Remember my choice</b> увімкнено заздалегідь — наступне посилання відкриється без питань. <span class="kbd">Shift</span>+клік по будь-якому посиланню редактора повертає вибір будь-коли, попри запам'ятований вибір.</p>
<h3>Працюючі IDE використовуються повторно — ніколи не дублюються</h3>
<p>IDE, що вже відкритий, отримує файл у своє вікно — другий екземпляр не запускається ніколи. Власні goto-команди Rider і VS Code ведуть файл у вікно, чий проєкт його містить, тож із проєктами A і B поруч посилання з застосунку, який ви налагоджуєте, ляже в правильне. Visual Studio тримає окремий процес на кожне рішення — DevTools питає кожен запущений екземпляр, чиє рішення містить файл, і веде туди, віддаючи перевагу тому, що налагоджує ваш застосунок. А подвійний клік по посиланню, поки IDE ще стартує, відкриє один екземпляр, не два.</p>
<h3>Звідки беруться локації</h3>
<p>XAML-локації дає <code>AvaloniaXamlCreateSourceInfo</code> компілятора (в Avalonia 12 увімкнено в Debug автоматично). C#-типи — в'ю-моделі, обробники подій — знаходяться пошуком по дереву рішення; задайте <code>AVA_DEVTOOLS_SRC_ROOT</code>, якщо автовизначенню потрібна допомога. Скомпільовані стилі Fluent не мають коду на диску — поповер показує дані з рефлексії та посилання «View theme XAML on GitHub» для вашої версії Avalonia.</p>` },
      { id: 'mcp', t: 'Дати агентові подивитись (MCP)', html: `<p>Цікавий застосунок — той, що <em>вже запущений</em>, зі станом, який пішов не так, просто на екрані. DevTools може передати цей застосунок агентові: ендпойнт <a href="https://modelcontextprotocol.io">Model Context Protocol</a>, усередині процесу, на локальному інтерфейсі, вимкнений, доки ви не попросите — <b>лише для читання</b> як є, а кліки й друкування — за <a href="#mcpinput">другим перемикачем</a>, який вмикаєте ви самі.</p>
<p>Усередині процесу — у цьому вся суть. Позапроцесний інспектор може лише попросити застосунок описати себе по протоколу; цей <em>і є</em> застосунком, тож той самий виклик, що перелічує контрол, може його відрендерити, прочитати пріоритет, який задав ширину, і процитувати помилку прив'язки, яку він залогував — без жодної межі серіалізації між ними. Кожна вкладка в цій документації — це вигляд над рушієм, якому ніколи не було потрібне вікно, і агент викликає ці рушії напряму. Він читає ті самі відповіді, що й ви.</p>
<h3>Крок 1. Увімкніть</h3>
<p>Відкрийте DevTools, відкрийте картку ⚙ і перейдіть на її сторінку <b>MCP</b>: один перемикач запускає й зупиняє ендпойнт, поле поруч задає порт. Поки він увімкнений, є вкладка <b>MCP Server</b>, і рядок згори на ній каже, що саме слухає — <code>● MyApp-avadevtools — listening on http://127.0.0.1:5171/</code>. Вибір зберігається для цієї машини й діє і наступного запуску.</p>
<p>Щоб сервер піднявся ще до відкриття вікна:</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });</code></pre>
<p>або, не чіпаючи код, запустіть застосунок із <code>AVA_DEVTOOLS_MCP=1</code>. Він один раз друкує, де він:</p>
<pre><code>MCP server MyApp-avadevtools (read-only) listening on http://127.0.0.1:5171/</code></pre>
<p><code>McpPort</code> або <code>AVA_DEVTOOLS_MCP_PORT</code> змінює порт. Поки функція вимкнена, тут ніщо не працює, не виділяє пам'ять і не слухає — це вся її ціна, коли вона не потрібна.</p>
<h3>Крок 2. Наведіть на нього клієнта</h3>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p>Ключ обираєте ви; сервер представляється як <code>&lt;назва збірки&gt;-avadevtools</code>. Два застосунки, відкриті водночас, кожен на своєму порту, не зіллються в списку інструментів агента.</p>
<p>Транспорт — Streamable HTTP, а не stdio, і це навмисно: stdio вимагав би, щоб клієнт сам запустив застосунок, а вартий огляду застосунок — це той, який ви запустили самі й щойно зламали. Підходить будь-який MCP-клієнт, що говорить HTTP; сервер відповідає на <code>initialize</code> тим діалектом протоколу, з яким клієнт відкрив з'єднання, тож клієнта, закріпленого на старшій специфікації, не відсіють через рядок версії.</p>
<p>Щоб спробувати, агент не потрібен — ендпойнт це звичайний JSON-RPC через POST:</p>
<pre><code>curl -s http://127.0.0.1:5171/ -H <span class="s">'Content-Type: application/json'</span> \
  -d <span class="s">'{"jsonrpc":"2.0","id":1,"method":"tools/call",
       "params":{"name":"list_windows","arguments":{}}}'</span></code></pre>
<h3>Крок 3. Читайте відповіді</h3>
<p>Кожна відповідь — це текст, форма якого розрахована на читача, що платить за токени: дерево подано рядками з відступами, а не вкладеним JSON, значення обрізаються, і кожен рядок починається з ідентифікатора елемента, який знадобиться наступному виклику.</p>
<pre><code>#1 MainWindow <span class="s">"Orbit — deployment console"</span> 1080x600  [main]
#5 Button #DeployButton .primary 349x34
#11 Run #StatusRun  <span class="s">"idle"</span></code></pre>
<ul><li><b>Ідентифікатори видаються слабко.</b> Інструмент налагодження ніколи не має бути причиною, чому контрол лишається живим; ідентифікатор, чий елемент зник, так і каже, замість відповідати про небіжчика.</li>
<li><b>Усе виконується на UI-потоці.</b> Дерево не потокобезпечне, і інструмент, що з ним змагався б, повідомляв би про стани, яких ніколи не існувало.</li>
<li><b>Зайнятий застосунок так і каже.</b> Якщо UI-потік не відповідає протягом хвилини — піднято модальне вікно або його зупинив дебагер — виклик повертає саме це, замість лишити агента на мертвому сокеті.</li></ul>
<h3>Що йому можна і чого не можна</h3>
<ul><li><b>Лише локальний інтерфейс</b>, і це не налаштування: день, коли це прив'яжеться до 0.0.0.0, буде днем, коли допоміжний інструмент стане способом читати чужий екран із сусіднього столу. Заголовок <code>Origin</code> теж перевіряється, тож сторінка в браузері не дістанеться сюди через DNS rebinding.</li>
<li><b>Вісімнадцять із двадцяти дев’яти інструментів — чисте читання.</b> Вони не інжектують введення, не записують жодної властивості застосунку і не запускають жодного обробника. Їм не потрібні підтвердження, бо підтверджувати нічого.</li>
<li><b>Два інструменти морозять тимчасовий стан і потребують окремого дозволу.</b> <code>hold</code> і <code>pin_class</code> тримають попапи відкритими і форсують псевдокласи — єдиний спосіб для того, хто не має вказівника, побачити стан наведення. Вони вимкнені, доки не скаже інакше галочка <b>Allow freezing</b> на сторінці MCP у картці ⚙ — <code>McpAllowHold</code> або <code>AVA_DEVTOOLS_MCP_HOLD=1</code>; змінюють лише тимчасовий стан UI, кожне утримання має дедлайн, який його звільняє, застосунок показує банер, доки воно триває, і <span class="kbd">Esc</span> у застосунку теж його звільняє.</li>
<li><b>Один інструмент читає застосунок за інших умов і чекає на власний дозвіл.</b> <code>run_variants</code>, поки дивиться, записує власні властивості застосунку — варіант теми, розміри шрифтів, які видає тема, ширину вікна, напрямок тексту, — тож ваші обробники працюють, і повертає кожну з них у <code>finally</code>, зокрема й тоді, коли перевірка кидає виняток. Жодного введення не інжектується і нічого не натискається — саме тому він чекає ні на перемикач заморожування, ні на дозвіл вводу, а на <b>Allow other variants</b>: <code>McpAllowVariants</code> або <code>AVA_DEVTOOLS_MCP_VARIANTS=1</code>. Знайдене одразу лягає в панель Problems розробника; див. <a href="#conditions">Воно виглядає правильно лише у ваших умовах</a>.</li>
<li><b>Вісім інструментів діють на застосунок — за власним перемикачем.</b> <code>click</code>, <code>hover</code>, <code>drag</code>, <code>scroll</code>, <code>press_key</code>, <code>type_text</code> і <code>focus_element</code> запускають ваші обробники, а ті можуть зробити все, що вміє ваш застосунок, а <code>replay_session</code> програє цілу записану сесію з них, — тож вони чекають на власний дозвіл, а не на дозвіл заморожування. Вимкнені, доки ви не скажете інакше; див. <a href="#mcpinput">Ввід через MCP: клік, текст, перетягування</a>.</li>
<li><b>Він віддає те, що взяв.</b> Утримання агента саме звільняє лише те, що агент і зайняв: натисніть <span class="kbd">Shift</span>+<span class="kbd">F12</span> самі після цього — і дедлайн не забере ваше утримання.</li></ul>
<p class="tip">Постачайте це лише в Debug, як і решту DevTools. Ендпойнт вимкнено у будь-якій збірці, але застосунок, який ніколи не під'єднує DevTools у Release, не зможе випадково його підняти.</p>` },
      { id: 'mcpconnect', t: 'Під’єднати до Claude Code чи Codex', html: `<p>Ендпойнт існує лише поки працює ваш застосунок, тож порядок незмінний: запустіть застосунок, увімкніть сервер, наведіть на нього агента. Реєструється він під іменем <code>&lt;назва збірки&gt;-avadevtools</code> — саме це ви побачите у списку клієнта.</p>
<h3>Крок 1. Запустіть застосунок з увімкненим сервером</h3>
<ol class="steps"><li>Запустіть застосунок і натисніть <span class="kbd">F12</span>.</li>
<li>Відкрийте сторінку <b>MCP</b> у картці ⚙ і поставте <b>Serve MCP on loopback</b>.</li>
<li>Скопіюйте блок під <em>Point your agent at it</em> — там уже правильні ім’я та порт.</li></ol>
<div class="shot"><img src="assets/img/docs/mcp-settings.png" alt="Сторінка MCP у картці налаштувань: перемикач, порт і три дозволи, а нижче — рядок про те, що слухає"><span class="cap">⚙ → MCP: усе, що ви задаєте, і нічого більше — перемикач, порт, дозволи на заморожування, на варіанти і на введення, і рядок про те, що з цього вийшло.</span></div>
<div class="shot"><img src="assets/img/docs/mcp-tab.png" alt="Вкладка MCP Server: що слухає і кожен інструмент із кількістю зроблених до нього викликів"><span class="cap">Вкладка, яка є лише поки є ендпойнт: двадцять дев'ять інструментів і те, що агент справді просив у кожного. Риска — інструмент, якого він не чіпав; бурштинове число містить невдалі виклики; позначені ⌁ пишуть у застосунок, а непозначена назва лише читає.</span></div>
<h3>Крок 2a. Claude Code</h3>
<pre><code>claude mcp add --transport http myapp-avadevtools http://127.0.0.1:5171/</code></pre>
<p>Область визначає, кому це дістанеться. <code>--scope local</code> (типово) — цей проєкт і лише вам; <code>--scope project</code> пише <code>.mcp.json</code> у корені репозиторію, тож запис отримають усі, хто працює над застосунком; <code>--scope user</code> — усі проєкти на вашій машині. Пишеться той самий JSON, що показує вкладка:</p>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p><code>claude mcp list</code> покаже, чи з’єднався; <code>/mcp</code> усередині сесії перелічить знайдені інструменти. Далі питайте звичайними словами — <em>який елемент показує текст «Deploy» і чому він саме такої ширини?</em> — і агент візьме <code>find_elements</code> та <code>explain_layout</code> для вікна перед вами.</p>
<h3>Крок 2b. Codex</h3>
<p>Картка ⚙ дає рядок і для Codex — він проводить ендпойнт через <code>mcp-remote</code>, як і потребує stdio-клієнт:</p>
<pre><code>codex mcp add myapp-avadevtools -- npx -y mcp-remote http://127.0.0.1:5171/</code></pre>
<p>Або впишіть це в <code>~/.codex/config.toml</code> самі:</p>
<pre><code>[mcp_servers.myapp-avadevtools]
url = <span class="s">"http://127.0.0.1:5171/"</span></code></pre>
<p>Збірка CLI, яка вміє лише stdio, потребує містка — <code>mcp-remote</code> перетворює цей ендпойнт на stdio-сервер, і той самий трюк працює для будь-якого stdio-клієнта:</p>
<pre><code>[mcp_servers.myapp-avadevtools]
command = <span class="s">"npx"</span>
args = [<span class="s">"-y"</span>, <span class="s">"mcp-remote"</span>, <span class="s">"http://127.0.0.1:5171/"</span>]</code></pre>
<h3>Крок 3. Перевірте з боку застосунку</h3>
<p>Вкладка <b>MCP Server</b> рахує, на що вже відповіла: <code>7 call(s) served · last: get_tree 3s ago</code> — і окремо по кожному інструменту, тож видно, чим агент справді користується, а чого не чіпав жодного разу. Якщо клієнт каже, що з’єднався, а загальний лічильник порожній — він говорить з іншим застосунком; перевірте порт з обох боків.</p>
<h3>Два застосунки водночас</h3>
<p>Дайте другому власний порт (поле <b>Port</b> на сторінці MCP у картці ⚙, <code>McpPort</code> або <code>AVA_DEVTOOLS_MCP_PORT</code>) і додайте другим записом. Імена вже різні, тож список інструментів агента лишиться читабельним.</p>
<p class="tip">Клієнт, запущений раніше за застосунок, зазвичай не бачить інструментів, доки не перез’єднається — <code>/mcp</code> у Claude Code, нова сесія в Codex. Це перез’єднання, а не проблема конфігурації.</p>` },
      { id: 'mcpmobile', t: 'На iOS та Android', html: `<p>Ендпойнт працює всередині вашого застосунку, тож він працює скрізь, де працює застосунок, — і на iPhone чи Android-телефоні теж. Кожен інструмент відповідає про те подання, яке показує застосунок: дерево, властивості, проблеми, таймлайн, знімки екрана, запис і відтворення, варіанти. Вікна DevTools на самому телефоні немає: агент дивиться через ендпойнт, а ви — через вікно на десктопі, див. <a href="#phone">DevTools для застосунку на телефоні</a>.</p>
<h3>Крок 1. Увімкніть у коді</h3>
<p>Телефонний застосунок не запускають із терміналу, тож надійний перемикач — опції в коді. Під’єднуйте до того, як задаєте головне подання, так само як на десктопі:</p>
<pre><code>#if DEBUG
this.AttachAvaDevTools(new DevToolsOptions { McpServer = true, McpAllowInput = true });
#endif</code></pre>
<h3>Крок 2. Дістаньтеся до нього з комп’ютера</h3>
<p><b>Симулятор iOS.</b> Симулятор ділить мережу з Mac, тож <code>http://127.0.0.1:5171/</code> працює як є. Змінні середовища доходять до застосунку в симуляторі з префіксом <code>SIMCTL_CHILD_</code>, якщо вам зручніше без коду:</p>
<pre><code>SIMCTL_CHILD_AVA_DEVTOOLS_MCP=1 xcrun simctl launch booted com.example.myapp</code></pre>
<p><b>iPhone, під’єднаний USB-кабелем.</b> Застосунок слухає власний loopback телефона, тож перекиньте порт через USB. Це робить <code>iproxy</code> з libimobiledevice:</p>
<pre><code>iproxy 5171:5171</code></pre>
<p><b>Емулятор або пристрій Android.</b> Перекиньте порт один раз на з’єднання:</p>
<pre><code>adb forward tcp:5171 tcp:5171</code></pre>
<p>Далі зареєструйте ендпойнт, як у розділі <a href="#mcpconnect">Під’єднати до Claude Code чи Codex</a>. Сервер названо за збіркою вашого застосунку, як і на десктопі.</p>
<h3>Що змінюється на сенсорному екрані</h3>
<ul>
<li><b>click</b> торкається, <b>drag</b> веде пальцем, а <b>scroll</b> прокручує жестом — тож жести доходять до ваших контролів так, як від великого пальця.</li>
<li><b>hover</b> відхиляється, бо палець не зависає над елементом. <b>pin_class</b> з <code>:pointerover</code> і далі показує стиль наведення.</li>
<li><b>F12</b> і <b>Shift+F12</b> нічого не відкривають — вікна на телефоні немає, тож клавіші лишаються вашому застосунку.</li>
<li><b>list_windows</b> показує корінь подання й те, що в ньому.</li>
<li>Вісь <b>Window size</b> відмовляє: розмір подання на телефоні задає операційна система. Інші осі працюють.</li>
</ul>
<p class="tip">На Android змінні середовища передаються через <code>debug.mono.env</code>, де вміщається щонайбільше 91 символ — три перемикачі, не чотири. Коли треба більше, використовуйте опції в коді.</p>` },
      { id: 'phone', t: 'DevTools для застосунку на телефоні', html: `<p>Перегляд десктопа вмикається перемикачем preview; перегляд телефона ввімкнений за замовчуванням.</p><p>Відкрийте DevTools на комп’ютері й спрямуйте його на застосунок, що працює на iPhone, Android-телефоні чи в симуляторі. Це те саме вікно, що й на десктопі, і працюють усі вкладки: дерево, властивості, стилі, layout, 3D, таймлайн, проблеми, логи, сесія та варіанти.</p>
<h3>Крок 1. Увімкніть ендпойнт у застосунку</h3>
<p>Застосунок на телефоні віддає дані через той самий loopback-ендпойнт, яким користується <a href="#mcpmobile">агент</a>:</p>
<pre><code>#if DEBUG
<span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });
#endif</code></pre>
<h3>Крок 2. Під’єднайтеся</h3>
<p>Запустіть будь-який десктопний застосунок, що підключає DevTools, відкрийте DevTools і натисніть <b>Connect</b> — кнопку з телефоном на панелі. У списку під власною назвою з’явиться кожен застосунок, що відповідає: у симуляторі iOS, на iPhone через USB, в емуляторі чи на пристрої Android. Оберіть потрібний, і для нього відкриється вікно DevTools. Переадресація портів не потрібна — Connect сам говорить з usbmuxd і adb.</p>
<p class="tip">Тримайте застосунок на передньому плані, а телефон розблокованим. iOS призупиняє застосунок у фоні, і призупинений застосунок зникає зі списку, доки його знову не відкрити.</p>
<h3>Попередній перегляд екрана</h3>
<p>Вікно, під’єднане до телефона, показує його екран ліворуч від дерева. Клацніть будь-що на ньому, щоб виділити цей елемент, — клік лише виділяє й ніколи не доходить до застосунку. Виділення обведене, елемент під курсором позначено пунктиром, а зображення оновлюється приблизно раз на секунду. Кнопка з екраном на панелі ховає й показує перегляд; потягніть його край, щоб змінити ширину.</p>
<p>Щоб виділяти пальцем, натисніть <b>Pick</b> і торкніться телефона. Вікно виділить те, чого ви торкнулися, а телефон намалює підсвітку.</p>
<div class="shot"><img src="assets/img/docs/phone-preview.png" alt="Консоль Orbit на iPhone у попередньому перегляді поруч із деревом, виділено текст кнопки Deploy"><span class="cap">Клік по перегляду виділив текст кнопки: обведено на зображенні, виділено в дереві.</span></div>
<p>У вікні, під’єднаному до десктопного застосунку, перегляду немає: вікно того застосунку й так на вашому екрані.</p>
<h3>Зміни в застосунку</h3>
<p>Для читання більше нічого не треба. Щоб змінювати застосунок із вікна, потрібен той самий перемикач, що й агентові для тієї ж дії:</p>
<table>
<tr><th>Щоб</th><th>Опція</th><th>Або запустіть з</th></tr>
<tr><td>Редагувати значення, виконувати дії з елементом, відтворювати сесію</td><td><code>McpAllowInput</code></td><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td></tr>
<tr><td>❄ Hold і закріплені стани</td><td><code>McpAllowHold</code></td><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td></tr>
<tr><td>Запускати варіанти</td><td><code>McpAllowVariants</code></td><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td></tr>
</table>
<p>Коли перемикач вимкнено, панель каже, що вона лише для читання, і називає перемикач. Якщо в застосунку старіша чи новіша версія AvaDevTools, ніж у вікні, Connect скаже, який пакет оновити.</p>` },
      { id: 'mcptools', t: 'Двадцять дев\'ять інструментів', html: `<p>Двадцять дев\'ять інструментів, кожен — тонкий шар над рушієм, який уже використовує якась вкладка. Правило, якого тримається код: MCP не володіє власною логікою інспекції. Усе в шарі MCP, що перераховує те, що вже рахує вкладка, — це баг, бо саме так дві відповіді на одне питання починають розходитись.</p>
<p>Вісімнадцять лише дивляться. Два морозять тимчасовий стан і чекають на дозвіл заморожування. Один читає застосунок в інших варіантах і чекає на власний дозвіл. Вісім діють на застосунок і чекають на <a href="#mcpinput">дозвіл на введення</a> — сім, що надсилають введення, і один, що відтворює цілу сесію з нього.</p>
<h3>Зорієнтуватись</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>list_windows</code></td><td>Які вікна відкриті, з ідентифікатором, що є коренем кожного дерева. Починайте звідси.</td><td>—</td></tr>
<tr><td><code>get_tree</code></td><td>Дерево рядками з відступами — разом із текстовими інлайнами і відкритими попапами, нутрощі шаблонів згорнуті в заглушку, доки їх не попросять.</td><td><code>elementId</code>, <code>depth</code> (3, макс. 12), <code>mode</code>: important / logical / visual / accessibility</td></tr>
<tr><td><code>find_elements</code></td><td>Елементи за типом, <code>x:Name</code>, <code>.class</code> або текстом, який вони показують — той самий матчер, що й <span class="kbd">Ctrl</span>+<span class="kbd">F</span> у дереві.</td><td><code>query</code>, <code>limit</code></td></tr>
</table>
<h3>Прочитати один елемент</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>get_element</code></td><td>Тип, ім'я, класи, межі, властивості, які справді встановлені, з пріоритетом, що їх задав, приєднані властивості, контекст даних і рядок XAML, де його оголошено.</td><td><code>elementId</code>, <code>allProperties</code></td></tr>
<tr><td><code>explain_layout</code></td><td>Чому він такого розміру: що запропонував батько, що попросив елемент, що обмежило, що зробило вирівнювання з рештою.</td><td><code>elementId</code></td></tr>
<tr><td><code>get_styles</code></td><td>Кожен стиль, шаблон і локальне значення, що впливають на нього, у порядку пріоритету, кожен позначений активним чи ні.</td><td><code>elementId</code>, <code>property</code></td></tr>
<tr><td><code>get_resources</code></td><td>Кожне визначення ключа, видиме з елемента, у порядку резолюції, з позначеним переможцем і переліченими затіненими.</td><td><code>key</code>, <code>elementId</code>, <code>limit</code></td></tr>
<tr><td><code>inspect_object</code></td><td>Те, що висить на елементі: його контекст даних, колекції тієї віюмоделі, об'єкти всередині них. Кожен член, у якого є нутрощі, повертається зі шляхом, яким до нього дійти.</td><td><code>elementId</code>, <code>path</code>, <code>fields</code></td></tr>
</table>
<p class="tip"><code>get_element</code> типово є читанням. <code>allProperties</code> додатково збирає публічні CLR-властивості типу, а прочитати таку означає викликати геттер самого застосунку — тому це просять явно, а не роблять за вашою спиною. <code>inspect_object</code> викликає геттери за задумом; той, що кидає виняток, повідомляється, а не ховається.</p>
<h3>Спитати, що не так</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>get_problems</code></td><td>Зламані прив'язки, продубльовані ключі ресурсів і знахідки доступності, з елементом, властивістю, зрозумілою причиною і лічильником. Проблеми, залоговані до під'єднання агента, включені.</td><td><code>scan</code>, <code>limit</code></td></tr>
<tr><td><code>get_tab_order</code></td><td>Куди йде клавіатура: кожна зупинка в порядку, у якому їх відвідує Tab, чи замикається коло, чого воно ніколи не досягає і звідки не може вийти.</td><td><code>elementId</code></td></tr>
<tr><td><code>get_logs</code></td><td>Нещодавні записи логера Avalonia, серед них помилки прив'язок — там мовчазна поломка UI зазвичай пояснює себе сама.</td><td><code>limit</code>, <code>minLevel</code></td></tr>
</table>
<p><code>get_tab_order</code> — друге, чого агент не наблизить: у нього немає пальців, а порядку немає в дереві — він фреймворковий, зібраний із режимів навігації та tab-індексів, розкиданих по шаблонах. Інструмент натискає Tab крізь усе вікно власним навігатором Avalonia і повідомляє, куди фокус пішов насправді.</p>
<p><code>scan: true</code> — те, чого агент не наблизить жодним іншим способом: він обходить кожну живу прив'язку в дереві і повідомляє, що зламано <em>саме зараз</em>, включно з прив'язками, що впали на старті, коли ще ніхто не дивився, і тими, які ще жодного разу не спрацьовували.</p>
<h3>Спитати, що сталося</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>watch_element</code></td><td>Починає запис: зміни властивостей елемента, маршрутизовані події в його піддереві, нотифікації його віюмоделі та стек викликів за кожною з них. Без елемента записуються маршрутизовані події в усіх вікнах.</td><td><code>elementId</code>, <code>stop</code>, <code>cause</code>, <code>events</code>, <code>dataContext</code>, <code>noisy</code></td></tr>
<tr><td><code>get_timeline</code></td><td>Що сталося відтоді, по порядку — зміни властивостей, події, нотифікації, переходи фокуса, помилки прив'язок, повільні кадри — кожне зі стеком, що це спричинив.</td><td><code>elementId</code>, <code>lanes</code>, <code>limit</code>, <code>sinceSequence</code></td></tr>
</table>
<p>Заднім числом не записується нічого: спостерігайте, попрацюйте із застосунком, потім читайте. Захоплення належить самому MCP, а не вкладці Timeline — спостереження агента не має гаснути через те, що вікно DevTools закрили, і не має означати різне залежно від того, чи воно відкрите. <a href="#cause">Захоплення причини</a> тут типово <em>увімкнене</em>, бо агентові немає на що відступати — дебагера в нього немає. Опитуйте з номером послідовності з попередньої відповіді — і отримаєте лише нове.</p>
<h3>Побачити</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>screenshot</code></td><td>PNG одного елемента або цілого вікна — те, на що користувач насправді дивиться.</td><td><code>elementId</code></td></tr>
<tr><td><code>list_popups</code></td><td>Кожен попап, флайаут, меню і тултіп, відкриті просто зараз, з ідентифікаторами їхнього вмісту і позначкою, чи тримає їх утримання.</td><td>—</td></tr>
<tr><td><code>hold</code></td><td>Морозить тимчасовий UI вікна, щоб його можна було розглянути: попапи й тултіпи лишаються відкритими, стилі наведення — закріпленими. Потребує дозволу на утримання; звільняється саме.</td><td><code>elementId</code>, <code>stop</code>, <code>seconds</code> (120, макс. 900)</td></tr>
<tr><td><code>pin_class</code></td><td>Форсує псевдоклас — <code>:pointerover</code>, <code>:pressed</code>, <code>:checked</code>, <code>:disabled</code> — щоб стилі того стану можна було прочитати і зняти. Потребує дозволу на утримання.</td><td><code>elementId</code>, <code>pseudoClass</code>, <code>pin</code></td></tr>
</table>
<p>Тимчасовий UI невидимий для дампа дерева, зробленого миттю пізніше, а в агента немає вказівника, щоб тримати меню відкритим. Ці три — те, як він дивиться на частину інтерфейсу, яка існує лише поки з нею взаємодіють.</p>
<h3>Діяти</h3>
<p>Ці сім потребують дозволу на введення, і кожен іде як справжнє платформне введення — див. <a href="#mcpinput">Ввід через MCP: клік, текст, перетягування</a> про те, що це означає і від чого воно відмовляється.</p>
<table>
<tr><th>Інструмент</th><th>Робить</th><th>Аргументи</th></tr>
<tr><td><code>click</code></td><td>Клікає елемент там, де клікнула б людина, і каже, що застосунок із цим зробив.</td><td><code>elementId</code>, <code>button</code>, <code>count</code>, <code>modifiers</code>, <code>x</code>, <code>y</code></td></tr>
<tr><td><code>hover</code></td><td>Наводить вказівник на елемент і лишає його там — працюють власні обробники застосунку, тож тултіп з'явиться за своєю затримкою.</td><td><code>elementId</code>, <code>x</code>, <code>y</code></td></tr>
<tr><td><code>drag</code></td><td>Натиснути, провести, відпустити — повзунок, сплітер, рядок, який переставляють. Іде з проміжними рухами, бо контроли, що стежать за рухом, ігнорують один стрибок.</td><td><code>elementId</code>, <code>toElementId</code>, <code>dx</code>, <code>dy</code>, <code>modifiers</code></td></tr>
<tr><td><code>scroll</code></td><td>Крутить колесо над елементом і каже, чи зсув справді змінився.</td><td><code>elementId</code>, <code>lines</code>, <code>horizontal</code>, <code>modifiers</code></td></tr>
<tr><td><code>press_key</code></td><td>Клавіша або акорд — Enter, Escape, Tab, Ctrl+A. Їх бачать і key bindings, і access keys, і тунельні обробники.</td><td><code>keys</code>, <code>elementId</code>, <code>repeat</code></td></tr>
<tr><td><code>type_text</code></td><td>Друкує рядок як текстове введення — та сама подія, яку дає IME чи вставка.</td><td><code>text</code>, <code>elementId</code></td></tr>
<tr><td><code>focus_element</code></td><td>Дає фокус клавіатури без кліку — як зробив би Tab, тільки не йдучи туди пішки.</td><td><code>elementId</code></td></tr>
</table>
<h3>Дочекатись результату</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>wait_for</code></td><td>Чекає, поки щось з'явиться чи зникне, і тоді відповідає. Чисте спостереження — без дозволу, і воно нічого не змінює.</td><td><code>query</code>, <code>elementId</code>, <code>gone</code>, <code>timeoutMs</code> (5000, макс. 30000)</td></tr>
</table>
<p>Клік, що відкриває діалог, стартує завантаження чи чистить список, завершується вже після виклику, який його спричинив. <code>wait_for</code> — це те, як цей цикл замикається: опитувати <code>get_tree</code> в циклі повільніше, дорожче в токенах і все одно не скаже, <em>коли</em> воно з'явилось.</p>
<h3>Зберегти відтворення</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>record_session</code></td><td>Починає записувати все, що отримує застосунок — і власні виклики агента, і кліки розробника у вікні поруч. Зупиніть — і сесія повертається кроками, записана за шляхом, якщо його дали. Лише спостерігає: дозволу не потребує.</td><td><code>stop</code>, <code>name</code>, <code>path</code></td></tr>
<tr><td><code>check_that</code></td><td>Проговорює те, що має бути правдою, у запис, який іде. Без очікуваного значення заморожує те, що властивість каже просто зараз.</td><td><code>elementId</code>, <code>check</code>, <code>property</code>, <code>expect</code></td></tr>
<tr><td><code>replay_session</code></td><td>Знову проганяє записану сесію по застосунку і звітує про перший крок, що розійшовся, із причиною. Діє, тож чекає на дозвіл на введення.</td><td><code>path</code>, <code>json</code></td></tr>
</table>
<p>Утрьох вони і є те, як агент лишає по собі щось, що може запустити людина — див. <a href="#session">Збережи відтворення: запис, перевірка, відтворення</a>.</p>
<h3>Прочитати його в інших варіантах</h3>
<table>
<tr><th>Інструмент</th><th>Відповідає</th><th>Аргументи</th></tr>
<tr><td><code>run_variants</code></td><td>Читає застосунок знову на одному значенні однієї властивості — або на одному значенні кожної, якщо не назвати жодної, — і звітує лише про те, що стало гірше. Поки дивиться, пише власні властивості застосунку і повертає кожну назад, тож чекає на власний дозвіл — жодного введення не надсилає й нічого не натискає. На вісь, якої немає, відповідає списком осей і значень, що їх пропонує кожна.</td><td><code>axis</code>: theme / text / size / direction / language, або та, що її зареєстрував застосунок. <code>values</code>: ["200"], ["1024x768"], ["de-DE"]</td></tr>
</table>
<p>Один виклик покриває питання, на які скриншот не відповідає — див. <a href="#conditions">Воно виглядає правильно лише у ваших умовах</a>. Знайдене одночасно потрапляє в панель Problems розробника: запуск агента — це не приватна розмова про чийсь застосунок.</p>` },
      { id: 'mcpinput', t: 'Ввід через MCP: клік, текст, перетягування', html: `<p>Читання відповідає на <em>чому воно такої ширини</em> і <em>що зламано</em>. Воно ніколи не відповідає на <em>чи працює ця кнопка</em>. Для цього кнопку треба натиснути — тож за власним перемикачем агент може її натиснути: сім інструментів, які клікають, наводять, тягнуть, крутять колесо, тиснуть клавіші, друкують текст і переносять фокус.</p>
<h3>Це справжнє введення, а не скорочення</h3>
<p>Тут ніщо не піднімає подію на контролі. Кожна дія збирається як сира платформна подія і йде крізь власний менеджер введення Avalonia — ті самі двері, крізь які штовхають бекенди macOS, X11 і Windows. Хіт-тест вирішує, у що влучили, кількість кліків береться зі справжніх міток часу, захоплення вказівника й pointer-over поводяться, як для людини, а ваші обробники спрацьовують тому, що до них <em>дійшли</em>, а не тому, що їх викликали.</p>
<p>Саме тому відповіді можна вірити. Агент, який підняв <code>Click</code> на кнопці, не довів нічого про те, чи міг би користувач у неї клікнути — кнопка може бути під діалогом, вимкненою або три пікселі заввишки. Йти крізь парадні двері означає, що вирішує фреймворк, а не інструмент.</p>
<h3>Вмикається окремо</h3>
<p>Дозвіл окремий і від сервера, і від заморожування, бо характер відмов різний: утримання само себе повертає, а клік запускає ваш код. Поставте галочку <b>Allow input (click, type, keys)</b> на сторінці MCP у картці ⚙ — вона діє з наступного виклику, а не з наступного запуску, тож знята галочка зупиняє агента посеред сесії. Або стартуйте одразу так:</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span>, McpAllowInput = <span class="k">true</span> });</code></pre>
<p>чи запустіть із <code>AVA_DEVTOOLS_MCP_INPUT=1</code>. Рядок, який воно друкує, каже, яка половина відкрита:</p>
<pre><code>MCP server MyApp-avadevtools (input allowed) listening on http://127.0.0.1:5199/</code></pre>
<p>Коли дозволу немає, діючі інструменти все одно є у списку — агент має знати, що він міг би попросити, — і кожен відповідає тим, як його увімкнути. Усе, що лише дивиться, працює далі.</p>
<h3>Відповідь — це вирок застосунку</h3>
<p>Дія, яка повідомляла б лише «клікнуто», мало чого варта. Кожна каже, що застосунок із цим зробив — чи хтось це обробив, куди пішов фокус, що відкрилось або закрилось, який текст змінився, чи зсув прокрутки зрушив:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  Clicked #2 Button #DeployButton at (871, 398). The application handled it.
  Focus moved from nothing to #2 Button #DeployButton.

<span class="k">wait_for</span> {<span class="s">"query"</span>: <span class="s">"deploying"</span>}

  There after 1 ms.
  #9 Run #StatusRun  <span class="s">"deploying 65%"</span></code></pre>
<p>«Ніхто не обробив» — теж відповідь, і зовсім інша, ніж «не дійшло»:</p>
<pre><code><span class="k">press_key</span> {<span class="s">"keys"</span>: <span class="s">"Ctrl+A"</span>}

  Pressed Ctrl+A, with focus on #10 TextBox #BuildFilter "orbit".
  Nothing in the application handled it — the input was delivered and no
  handler took it, which is a real answer: the control may have no handler
  for this.</code></pre>
<h3>Воно відмовляє, а не вдає</h3>
<p>Небезпечна відповідь — бадьоре «клікнуто» на клік, який нічого не зробив. Кожен випадок, який чесно не може статися, відхиляється своїми словами і як помилка:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  #2 Button #DeployButton is at (871, 396), but what is on top there is
  #14 LightDismissOverlayLayer. A click would go to that, not to this.
  Something is covering the element — a dialog, a flyout, an overlay.</code></pre>
<p>Так само — для елемента вимкненого, невидимого, нульового розміру, прокрученого за межі видимості або такого, що взагалі не є прямокутником:</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 9}

  #9 Run #StatusRun is a text inline: it has no rectangle of its own to
  click. The element that renders it is #4 TextBlock.</code></pre>
<p>А введення, яке тихцем означало б інше, відхиляється ще до відправки: перенос рядка — це клавіша, а не текст, і надрукований як текст він вставляє керуючий символ, який приймають лише деякі контроли:</p>
<pre><code><span class="k">type_text</span> {<span class="s">"elementId"</span>: 10, <span class="s">"text"</span>: <span class="s">"a\\nb"</span>}

  That string contains a newline or a tab. Those are keys, not text: type
  the line, then press_key Enter (or Tab).</code></pre>
<h3>Усе зроблене видно на Таймлайні</h3>
<p>Інжектоване введення йде у власну смугу, <b>⌁ Input</b>, із точкою, куди воно влучило, і елементом, який справді знайшов хіт-тест — а це зазвичай нащадок названого, і це варто бачити:</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"lanes"</span>: [<span class="s">"input"</span>]}

  1  15:02:54.246 input  ⌁ click #2 Button #DeployButton
                           agent click at (871, 398) · hit #3 TextBlock "Deploy to production"
  3  15:03:11.706 input  ⌁ type "orbit"
                           agent typed 5 character(s) into #10 TextBox #BuildFilter
  4  15:03:11.732 input  ⌁ key Ctrl+A
                           agent pressed Ctrl+A · focus was #10 TextBox #BuildFilter
 14  15:04:04.093 input  ⌁ drag #17 Slider #Throttle
                           agent drag at (485, 200) → (565, 200) · hit #24 Border #TrackBackground</code></pre>
<p>Ті самі рядки з'являються і у <a href="#timeline">вкладці Timeline</a> перед вами, не лише у власному захопленні агента. У цьому й суть: коли агент працює із застосунком, за яким ви спостерігаєте, його клік має бути <em>над</em> змінами, які він спричинив, інакше події наче беруться нізвідки. Смуга має власний перемикач, тож її так само легко прибрати.</p>
<p>Поки дія триває, над застосунком стоїть фіолетова позначка з тим, що і над чим зроблено. Вона не ловить кліків, гасне за пару секунд і ховається на час рендеру скриншота — агент, що дивиться на ваше вікно, має знімати ваш застосунок, а не наш оверлей.</p>
<h3>Чого воно не торкнеться</h3>
<ul><li><b>Вікно DevTools ніколи не є ціллю.</b> На прохання клікнути щось усередині нього інструмент так і каже і не робить нічого. Інструмент, здатний керувати власними контролами, здатен вимкнути власні перемикачі.</li>
<li><b>Вказівник операційної системи не рухається.</b> Події доставляються в застосунок, а не на робочий стіл — тож усе, що належить ОС, а не вашому застосунку (нативний файловий діалог, рядок меню macOS, перетягування в інший застосунок), лишається поза досяжністю.</li>
<li><b>Нічого не повторюється і не вгадується.</b> Один виклик — одна дія; якщо вона не могла статися, про це повідомляють, а не наближають чимось сусіднім.</li>
<li><b>Одна дія за раз.</b> Виклики, які агент надсилає паралельно, чекають своєї черги, тож дотик ніколи не потрапляє посеред перетягування, а кожна відповідь описує власну дію.</li></ul>
<p class="tip"><b>Порада.</b> <code>hover</code> і <code>pin_class</code> — не той самий інструмент. <code>pin_class</code> форсує стилі, щоб стан наведення можна було прочитати і щоб при цьому нічого не сталося; <code>hover</code> — справжній вказівник, тож спрацьовують власні обробники контрола і тултіп з'являється за своєю затримкою. Перший — щоб подивитись, другий — щоб перевірити.</p>` },
      { id: 'mcpcases', t: 'MCP: п\'ять реальних випадків', html: `<p>П'ять сесій проти демозастосунку, дослівно. Кожна відповідь нижче — те, що інструмент справді надрукував. Суть не в тому, що інструменти існують, а в тому, як мало викликів займає справжнє питання.</p>
<h3>Випадок 1. Рядок «approver» порожній</h3>
<p>Картка релізу показує <code>status idle · window Fri 16:00 UTC · approver</code> — і далі нічого. Ні винятку, ні червоного, ні рядка в лозі, бо прив'язка, що ні до чого не резолвиться, не є помилкою, про яку застосунок узагалі чує.</p>
<pre><code><span class="k">get_problems</span> {<span class="s">"scan"</span>: <span class="k">true</span>}

  Scanned 266 elements, 455 bindings.
  ERROR Binding  Run #2.Text
        'Aprover' resolves to nothing — the binding never produces a value
  ERROR Binding  TextBlock "LatencyReadout" #3.Text
        'LatencyTxt' resolves to nothing — the binding never produces a value</code></pre>
<p>Скан знайшов її на <code>Run</code> — шматку тексту всередині TextBlock, який не є Visual і якого класичні інспектори взагалі не вміють вибрати. Тепер спитаймо об'єкт з іншого боку прив'язки, що він насправді пропонує:</p>
<pre><code><span class="k">inspect_object</span> {<span class="s">"elementId"</span>: 2, <span class="s">"path"</span>: <span class="s">"DataContext"</span>}

  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus
  properties:
    Approver = on-call: mira
    DeployWindow = Fri 16:00 UTC</code></pre>
<p>Віюмодель каже <code>Approver</code>; XAML сказав <code>Aprover</code>. Ще один виклик перетворює це на правку:</p>
<pre><code><span class="k">get_element</span> {<span class="s">"elementId"</span>: 2}

  #2 Run
  parent: #9 TextBlock "DeployStatus"
  data context: AvaDevTools.Demo.MainWindow+ReleaseStatus
  declared at: MainWindow.axaml:309</code></pre>
<p>Три виклики: дефект, його причина і рядок, який треба виправити. Нічого не вводили в застосунок і нічого не вгадували.</p>
<h3>Випадок 2. Хто написав цей текст?</h3>
<p>Статус перемикається на <code>shipped</code>, і ніхто не зізнається, що його встановив. Не маючи дебагера, агент спостерігає, а потім питає:</p>
<pre><code><span class="k">watch_element</span> {<span class="s">"elementId"</span>: 11}

  Watching #11 Run "StatusRun".
  Recording: property changes on it, routed events in its subtree, and the call
  stack behind each one.
  Nothing is recorded retroactively — exercise the app, then call get_timeline.</code></pre>
<p>Далі застосунком просто користуються — людина натискає Deploy або це робить тестовий набір — і:</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"elementId"</span>: 11}

  11  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main
  12  property Run "StatusRun"  Foreground  #ff7c90be → #ff4dd8ff  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main</code></pre>
<p>Метод, що це зробив, на ім'я, одразу для всіх змін — і пріоритет, який записав кожне значення, тож «це зробив стиль» і «це зробив код» ніколи не сплутати. Та сама стрічка, відфільтрована по батьківському TextBlock, показує ті самі два рядки: інлайни належать елементу, під яким їх показує дерево.</p>
<h3>Випадок 3. Чому воно такого кольору?</h3>
<p>У питанні «чому воно такого кольору» ховаються два: який сеттер виграє і до якого визначення ключа резолвиться переможець. По одному виклику на кожне:</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 10, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  #10 Button #DeployButton .primary 349x34
  ● Theme  [Style]  Button
      Background = DynamicResource ButtonBackground
  ● Style  [StyleTrigger]  MainWindow.axaml:23
      Background = Linear gradient, 2 stops: #ff6fa0ff → #ff3d6de8</code></pre>
<pre><code><span class="k">get_resources</span> {<span class="s">"key"</span>: <span class="s">"AccentBrush"</span>, <span class="s">"elementId"</span>: 10}

  ★ AccentBrush = #ff4dd8ff   in MainWindow
    AccentBrush = #ff5b8cff   in App   — shadowed</code></pre>
<p>Визначення вікна виграє там, де діє його область, а рівень App затінений — саме тому правка App.axaml нічого не змінювала. <code>get_problems</code> позначає це дублювання сам, навіть якщо про ключ ніхто не питав.</p>
<h3>Випадок 4. Що робить стан наведення — без вказівника?</h3>
<p>Агент не може навести. Замість цього він може форсувати стан. До закріплення сеттер наведення з теми присутній, але неактивний:</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ○ Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter   (not active right now)
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<pre><code><span class="k">pin_class</span> {<span class="s">"elementId"</span>: 18, <span class="s">"pseudoClass"</span>: <span class="s">":pointerover"</span>}

  #18 now holds :pointerover. It renders as if the pointer were there —
  screenshot it, then unpin. Puts itself back in 120s if you do not.</code></pre>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ● Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<p>Той самий рядок, тепер активний — а <code>screenshot</code>, знятий поки клас закріплено, фіксує елемент із застосованим станом. Сеттер живе на ContentPresenter шаблону, а не на кнопці, — саме те, що очевидно, коли побачив, і невгадуване, доки не побачив.</p>
<h3>Випадок 5. Меню, яке закривається, щойно на нього подивишся</h3>
<p>Флайаут відкрито і він зміщений. Знімаєте дамп дерева — а його вже немає: сама дія його і згорнула.</p>
<pre><code><span class="k">list_popups</span> {}

  popup   #13  content #14 MenuFlyoutPresenter  in MainWindow

<span class="k">hold</span> {<span class="s">"seconds"</span>: 300}

  Holding MainWindow. 1 popup(s) and 0 tooltip(s) are held open, with the hover
  chain that produced them. Auto-releases in 300s — call hold again to extend,
  hold with stop to end it now. The app shows a banner while this lasts, and Esc
  in the app releases it too.

<span class="k">get_tree</span> {<span class="s">"elementId"</span>: 14, <span class="s">"depth"</span>: 3}

  #14 MenuFlyoutPresenter 192x119
    #15 Border #LayoutRoot 192x119
      #16 ScrollViewer 190x117
        #17 DockPanel 190x117</code></pre>
<p>Тепер попап — звичайна частина дерева: його можна виміряти, пояснити через <code>explain_layout</code>, зняти скріншотом. <code>hold</code> зі <code>stop</code> повертає все назад, а якщо агент забуде — це зробить дедлайн.</p>` },
      { id: 'options', t: 'Налаштування', html: `<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions
{
    Gesture              = <span class="k">new</span> KeyGesture(Key.F11),                     <span class="c">// типово: F12</span>
    HoldGesture          = <span class="k">new</span> KeyGesture(Key.F11, KeyModifiers.Shift), <span class="c">// ❄ hold — типово: Shift+F12</span>
    HoldCountdownSeconds = 5,                                  <span class="c">// відлік кнопки ❄ — типово: 3</span>
    LiveTree             = <span class="k">false</span>,                              <span class="c">// знімок + ↻ замість живого дерева — типово: true</span>
    ClassicPerWindowMode = <span class="k">true</span>,                               <span class="c">// окремий DevTools на вікно — типово: false (один на застосунок)</span>
    WindowSize           = <span class="k">new</span> Size(1280, 760),
    StayOnTop            = <span class="k">false</span>,                              <span class="c">// типово: true</span>

    McpServer            = <span class="k">true</span>,                               <span class="c">// підняти MCP-ендпойнт лише для читання — типово: false</span>
    McpPort              = 5171,                               <span class="c">// лише на 127.0.0.1 — типово: 5171</span>
    McpAllowHold         = <span class="k">true</span>,                               <span class="c">// дозволити агентові морозити попапи / закріплювати :pointerover — типово: false</span>
    McpAllowInput        = <span class="k">true</span>,                               <span class="c">// дозволити агентові клікати, друкувати й тягнути — типово: false</span>
    McpAllowVariants   = <span class="k">true</span>,                               <span class="c">// дозволити агентові читати його в інших варіантах — типово: false</span>
});</code></pre>
<p>Вибирайте події й фільтруйте записи на панелі Timeline. Для цього не потрібні параметри запуску.</p>
<p>П'ять опцій <code>Mcp*</code> описано в розділах <a href="#mcp">Дати агентові подивитись (MCP)</a>, <a href="#mcpinput">Ввід через MCP: клік, текст, перетягування</a> і <a href="#conditions">Воно виглядає правильно лише у ваших умовах</a>. Усе інше вимкнене або відсутнє, доки його не попросять, а налаштування, збережені користувачем у <a href="#settings">картці ⚙</a>, мають пріоритет над тим, що передав код.</p>` },
      { id: 'env', t: 'Змінні середовища', html: `<table>
<tr><th>Змінна</th><th>Значення</th></tr>
<tr><td><code>AVA_DEVTOOLS_AUTO_OPEN=1</code></td><td>Відкривати DevTools автоматично при завантаженні вікна.</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=3D</code></td><td>Попередньо вибрати вкладку (будь-який заголовок).</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=Timeline</code></td><td>Відкрити вкладку Timeline під час запуску.</td></tr>
<tr><td><code>AVA_DEVTOOLS_EDITOR</code></td><td>Шаблон команди редактора з <code>{file}</code> / <code>{line}</code> — має пріоритет над автовизначенням IDE.</td></tr>
<tr><td><code>AVA_DEVTOOLS_SRC_ROOT</code></td><td>Корінь сорсів, якщо автопошук не спрацював.</td></tr>
<tr><td><code>AVA_DEVTOOLS_LOG_LEVEL=Verbose</code></td><td>Початковий рівень захоплення логів.</td></tr>
<tr><td><code>AVA_DEVTOOLS_UPDATE_CHECK=0</code></td><td>Вимкнути щоденну перевірку нової версії.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP=1</code></td><td>Підняти <a href="#mcp">MCP-ендпойнт</a> лише для читання на 127.0.0.1.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_PORT=5171</code></td><td>Порт для нього. Типово 5171.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td><td>Дозволити ще й <code>hold</code> та <code>pin_class</code> — два інструменти, що морозять тимчасовий стан.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td><td>Дозволити ще й сім інструментів, що <a href="#mcpinput">діють на застосунок</a> — клік, наведення, драг, прокрутка, клавіші, текст, фокус.</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td><td>Дозволити ще й <code>run_variants</code> — читання застосунку <a href="#conditions">в інших варіантах</a> із поверненням його назад.</td></tr>
<tr><td><code>AVA_DEVTOOLS_REPLAY=repro.json</code></td><td>Відтворити цю <a href="#session">сесію</a> на старті, надрукувати рядок PASS/FAIL на кожен крок і вийти з відповіддю.</td></tr>
</table>
<p class="tip">П'ять змінних <code>MCP</code> — це стартовий стан, а не остаточне слово: перемикачі на сторінці MCP у <a href="#settings">картці ⚙</a> зберігаються для машини й мають перевагу над ними. Порт, який ви закрили в інструменті, лишиться закритим і наступного запуску, хоч би що експортував ваш лаунчер.</p>` },
      { id: 'limits', t: 'Обмеження', html: `<ul>
<li>Таймлайн показує до 2 000 збігів. Старі записи можуть зникати під час запису. Список містить зареєстровані маршрутизовані події Avalonia, а не довільні події CLR. Однакові назви власника й події утворюють один пункт.</li>
<li>Експерименти прив’язок працюють у поточному процесі; непідтримувані вирази й direct-властивості лише для читання. MultiBinding підтримує OneWay і OneTime. Посилання потребують доступних файлів; Code candidate для присвоєння під час виконання є припущенням. Див. <a href="#property-editors">Редактори властивостей</a>.</li>
<li>Вікно DevTools працює на десктопі. Застосунок на телефоні інспектують з десктопного вікна через <a href="#phone">Connect</a>, а агент — через <a href="#mcpmobile">MCP-ендпойнт</a>; браузерні платформи не підтримуються.</li>
<li>DevTools приносить власну тему — тема застосунку, чи її відсутність, не має значення.</li>
<li>З <code>LiveTree = false</code> дерево знову є знімком: після структурних змін натисніть ↻ Refresh (значення властивостей оновлюються наживо в обох режимах).</li>
<li>Скріншоти та звіти про ваду подвоюють масштаб <em>вмісту</em> рамок із тінню (BoxShadow) на HiDPI-екранах — особливість шару рендеру Avalonia 12. Знімок самого елемента, а не цілого вікна, зазвичай це обходить.</li>
<li>MCP-ендпойнт прив'язується лише до 127.0.0.1. Це навмисно і не налаштовується.</li>
<li>Інжектоване введення доходить до вашого застосунку, а не до робочого стола: вказівник ОС не рухається, тож нативні файлові діалоги, рядок меню macOS і перетягування в інший застосунок лишаються поза досяжністю. Див. <a href="#mcpinput">Ввід через MCP: клік, текст, перетягування</a>.</li><li>Запис зберігає факт, що текст набрали в поле з маскою, і ніколи — сам текст: відтворення відхиляє такий крок, замість надсилати щось хибне. Див. <a href="#session">Збережи відтворення</a>.</li><li><a href="#conditions">Умова масштабу тексту</a> рухає те, що розмічує тема, тож текст із розміром, написаним на елементі чи в його стилі, не рухається — це подається як знахідка, а не обходиться. Її перевірки читають текст, тож контрол, чия проблема не текстова, лишається поза тим, що видно за один прохід.</li></ul>` },
      { id: 'feedback', t: 'Фідбек', html: `<p>Кнопка <b>Feedback</b> у правому верхньому куті панелі відкриває трекер задач AvaDevTools — повідомте про баг чи попросіть фічу одним кліком. Та сама дія живе у <span class="kbd">Ctrl</span>+<span class="kbd">K</span> як «Send feedback».</p>
<p>Зручніше в чаті? <a href="https://t.me/avadevtools">Telegram-канал</a> приймає запитання та швидку допомогу.</p>` },
      { id: 'updates', t: 'Сповіщення про оновлення', html: `<p>Панель завжди показує версію, яку ви запустили, — приглушено, поруч із <b>Feedback</b>. Нові версії AvaDevTools приносять нові вкладки й виправлення, але NuGet-залежність сама про них не оголошує, тож коли виходить новіша версія, цей самий напис стає синім і отримує <b>↑</b>.</p>
<p>Клацніть його (або просто наведіть), щоб побачити, що робити: версію, до якої оновитись, команду <code>dotnet add package</code> для копіювання, нотатки релізу та посилання на <a href="releases.html">сторінку релізів</a>.</p>
<div class="shot"><img src="assets/img/docs/update-badge.png" alt="Підсвічений напис версії з відкритою карткою-підказкою"><span class="cap">Напис і далі називає вашу версію, а картка — ту, що вийшла: нотатки релізу завантажуються разом із перевіркою, тож читання не коштує жодного зайвого кліку.</span></div>
<p>Перевірка запитує в сайту невеликий маніфест щонайбільше раз на день і пам'ятає відповідь між запусками, тож стрілка може з'явитися навіть після старту офлайн. Якщо сайт недоступний або відповідь не розбирається, нічого не станеться — напис лишиться звичайним номером версії. Змінна <code>AVA_DEVTOOLS_UPDATE_CHECK=0</code> вимикає перевірку повністю.</p>` },
    ],
  },
  rel: {
    title: 'Релізи — AvaDevTools', h: 'Релізи',
    lead: 'Усі версії з нотатками та пакетами. Також на <a href="https://github.com/pavel-zheltiakov/AvaDevTools/releases">GitHub Releases</a> і <a href="https://www.nuget.org/packages/AvaDevTools">NuGet</a>.',
    loading: 'Завантаження історії релізів…', none: 'Релізів ще немає — перший незабаром.',
    view: 'Переглянути на GitHub', fail: 'Не вдалося завантажити список релізів — див.', locale: 'uk-UA',
  },
},

zh: {
  title: 'AvaDevTools — Avalonia 12 免费开发者工具',
  descr: 'Avalonia 12 的免费进程内开发者工具：树检查器、实时属性编辑、样式、3D 视图、事件时间线、日志与源码跳转。按 F12 即可打开。',
  nav: { docs: '文档', releases: '版本', feedback: '反馈' },
  fb: { issues: '报告问题或提出功能建议', tg: '新闻、提问与快速交流' },
  hero: {
    title: '<em>Avalonia 12</em> 的 DevTools。<br>免费、进程内、一键打开。',
    tag: 'Avalonia 12 移除了内置的 F12 工具。AvaDevTools 把它们带了回来 —— 检查器、实时编辑器、样式、3D 视图、时间线、日志、Problems 面板和 Ctrl+K 搜索 —— 全部打包在一个免费 NuGet 包里。',
    get: '快速上手', stories: '看实际效果', copy: '复制',
  },
  video: { h: '实际效果', sub: '真实的工作流：拾取、编辑、溯源、观察事件 —— 从 F12 到修好只要五十秒。' },
  wn: { h: "12.1.12 新特性", docs: '文档 →', notes: '版本历史 →' },
  video2: { h: '智能树，40 秒看懂', sub: '拾取、逐层展开隐藏级别、精确打开折叠、隐藏噪音、Scope 与搜索 —— 一个连贯的工作流。' },
  video3: { h: '值追踪，45 秒看懂', sub: '在整棵树上追踪一个属性：按值着色、实时图例、折叠到变化处、置顶属性行 —— 一个连贯的工作流。' },
  stories: {
    h: '功能演示', wn: 'activity',
    lead: '每个主要功能都是一段循序渐进的图解演示：滚动页面，每个动作都按屏幕上真实发生的顺序展开 —— 节奏由你掌握，无需拖动视频。',
    list: [
      {
        "key": "activity",
        "groups": ["新功能", "改进", "修复"],
        "close": "关闭",
        "h": "分析活动峰值",
        "sub": "在时间线上找到活动高峰，追踪单个事件在应用中的传递过程。",
        "steps": [
          {
            "t": "分析活动峰值",
            "d": "在时间线上找到活动高峰，追踪单个事件在应用中的传递过程。",
            "newsTitle": "12.1.12 新特性",
            "news": [
              {
                "k": "活动分布",
                "d": "单击柱条或拖动选择时间范围。"
              },
              {
                "k": "来源配色",
                "d": "查看单个柱条或选区内各来源的记录数。"
              },
              {
                "k": "时间线搜索",
                "d": "组合搜索事件名、来源、路由、处理程序和调用栈中的关键词。"
              },
              {
                "k": "活动筛选",
                "d": "只看已处理或未处理的事件，也可以单独选择活动类型。"
              },
              {
                "k": "事件采集",
                "d": "通过 Common、All 或 None 选择已注册的路由事件。"
              },
              {
                "k": "事件详情",
                "d": "悬停查看图标含义，打开记录查看事件在何处被处理。"
              },
              {
                "k": "日志",
                "d": "时间、级别和类别按列对齐，长消息自动换行。"
              },
              {
                "k": "延迟注册",
                "d": "重新打开事件选择器，即可看到启动 DevTools 后注册的事件。"
              },
              {
                "k": "嵌套事件",
                "d": "处理程序触发其他事件时，外层事件的路由仍然完整。"
              },
              {
                "k": "路由方向",
                "d": "直接事件与仅隧道事件现在会显示正确的方向。"
              }
            ]
          },
          {
            "img": "story/u06.png",
            "t": "选择要采集的事件",
            "d": "观察控件后，打开 Capture events。Common 选择常见操作，All 还会采集指针移动等高频事件。注册新事件后，重新打开选择器即可看到它们。"
          },
          {
            "img": "story/u02.png",
            "t": "读懂柱状图",
            "d": "柱高表示该时间段内符合筛选条件的记录数。色块与 Origin 标签颜色一致。悬停即可查看各来源的数量。"
          },
          {
            "img": "story/u07.png",
            "t": "选中第一组活动",
            "d": "拖过第一组柱条，列表中只剩四条记录，包括一条绑定警告和一次点击。Clear range 会保留搜索和活动筛选条件。"
          },
          {
            "img": "story/u05.png",
            "t": "追踪点击事件",
            "d": "打开 Button.Click 查看来源、路由及处理程序。标记指出事件在哪个节点被设为已处理。"
          }
        ]
      },
      { key: 'editors', h: "属性编辑器", sub: "看清属性值，调整渐变，检查绑定。",
        steps: [
          { t: "属性编辑器", d: "看清属性值，调整渐变，检查绑定。", newsTitle: "12.1.11 新特性", news: [{"k":"颜色预览","d":"在透明棋盘格上显示纯色和渐变，纯色使用对比清晰的十六进制标签。"},{"k":"渐变编辑器","d":"拖动线性渐变端点和色标、旋转方向、编辑画刷几何，并复制为 XAML。"},{"k":"绑定编辑器","d":"通过流程图跟踪实时值，支持属性补全、转换阶段、错误详情和返回流程测试。"},{"k":"MultiBinding","d":"按源实例对输入分组，并为每个子绑定打开独立流程图，编辑转换器、格式、空值和回退设置。"},{"k":"转换器选择器","d":"按单值或多值接口选择应用、资源实例和 Avalonia 标准转换器。"},{"k":"Thickness 编辑器","d":"在内容矩形四周编辑四个边，Enter 切换到下一个输入框。"},{"k":"源代码链接","d":"使用统一的蓝色编辑器按钮打开 XAML 属性、属性元素绑定及可识别的代码赋值。"},{"k":"桌面预览","d":"默认隐藏，用户选择后显示；手机预览仍默认显示。"},{"k":"绑定标记","d":"直接 XAML 值不再误标为绑定，临时绑定编辑不再显示为动画。"},{"k":"绑定实验","d":"阻止实验值写入原绑定的数据源，并在重置后恢复反向更新。"},{"k":"弹窗发现","d":"在提供已打开弹窗列表的 Avalonia 版本上，发现此前已打开的弹窗。"}] },
          { img: 'story/editors-gradient.png', t: "渐变画布", d: "在渐变画布上对于线性渐变，拖动 S 和 E 设置端点，拖动旋转手柄改变方向，沿线移动色标。Start 和 End 各有独立的 X、Y 百分比输入框。点击色标颜色打开标准颜色选择器；Copy XAML 导出当前画刷。" },
          { t: "颜色预览", d: "点击颜色矩形的任意位置即可打开编辑器。纯色中央显示对比清晰的十六进制值；渐变保持紧凑，不在行内列出所有颜色。棋盘格表示透明度。" },
          { img: 'story/editors-binding.png', t: "绑定流程", d: "点击绑定值字段任意位置打开流程图。用 ⊙ 或 Ctrl+Space 选择源属性，补全列表显示名称、当前值和类型。源标题显示类名、实例哈希和检查器。动画线表示方向。编辑组件值并按 Enter 或 Test，可测试 TwoWay 或 OneWayToSource 返回流程；ConvertBack 显示独立的输入和输出。动画不会调用应用转换器。" },
          { img: 'story/editors-multibinding.png', t: "MultiBinding：多个输入，一个输出", d: "共享同一源实例的子绑定按类名和实例标识分组，输入索引保持原始顺序。MultiBinding 转换器只有一个 Out，长内容可以换行。选择器只列出 IMultiValueConverter 实现，发现应用类型、现有资源实例和 Avalonia 标准转换器，并与单值转换器分开。" },
          { img: 'story/editors-binding-input.png', t: "每个子绑定都有流程图", d: "选择左对齐的子绑定行，在源矩形上方打开紧凑浮动流程图。目标显示转换器输入的索引和值。可独立编辑路径、IValueConverter、格式、空值和回退。Close 保留草稿；父编辑器的 Apply binding 应用整个 MultiBinding，Reset original 恢复原始绑定。支持添加、删除和嵌套 MultiBinding。" },
          { img: 'story/editors-binding-source.png', t: "打开属性定义", d: "Source 弹窗定位属性自身的 XAML 特性或属性元素，包括 MultiBinding。统一蓝色外部链接按钮打开高亮的定义行。可识别的运行时代码赋值显示 Code candidate；运行时值不保存赋值调用位置。源实例和转换器检查器使用同一编辑器按钮。" },
        ] },
      { key: 'phone', h: '📱 手机应用的 DevTools', sub: '你在桌面端用的那个窗口，指向手机上的应用 —— 手机屏幕就在树旁边，任何元素一点即达。',
        steps: [
          { t: '📱 手机应用的 DevTools',
            d: '12.1.9 让智能体能对 iPhone 或 Android 应用使用所有工具，却没给你任何可看的东西。树、属性和截图都在手机上，传到你桌前的只有文字。',
            d2: '所以窗口去了手机那边。你的应用里本来就有的库用数据作答，电脑上的 DevTools 窗口把它画出来：每个选项卡都和桌面端一样，手机屏幕就在树旁边。',
            newsTitle: '12.1.10 新增',
            news: [
              { k: '手机应用的 DevTools', d: '完整的窗口，面向 iPhone、Android 手机或模拟器上的应用；Connect 负责找到它，点击屏幕预览即可选中。' },
            ] },
          { img: 'story/p02.png', t: '点 Connect，窗口就属于手机了', d: '在电脑上的 DevTools 里点 <b>Connect</b>。它按应用自己的名字列出每个有应答的应用 —— 模拟器里的、连着线的 iPhone 上的、Android 手机上的 —— 无需转发任何端口。选一个，就会为它打开一个 DevTools 窗口，手机屏幕就立在树旁边。' },
          { img: 'story/p03.png', t: '点屏幕，而不是点手机', d: '<b>屏幕预览</b>就是手机的屏幕，大约每秒刷新一次。点击其中任何东西，那个元素就会被选中并描出轮廓 —— 点击只用于选择，绝不会传到应用里。手机可以一直连着线；手机在手边时，<b>Pick</b> 照样接受在手机上的点按。' },
          { img: 'story/p04.png', t: '每个选项卡，都和桌面端一样', d: '这是同一个窗口，而不是一个会慢慢与第一个脱节的第二个查看器：带优先级和来源的属性、样式、尺寸的来龙去脉、问题、Timeline、日志、会话和变体 —— 由应用内部的引擎作答，由你早已熟悉的窗口来画。' },
          { img: 'story/p05.png', t: '连 3D 视图也在', d: '手机屏幕被拆成一层层：旋转它，点一层即可选中。编辑值、\u2744 Hold 和变体也能通过连接使用 —— 需要的开关和智能体做同样事情时需要的一样。' },
        ] },
      { key: 'mobile', h: '📱 走出桌面', sub: '通过 MCP 检查你的手机应用：每个工具都针对它正在显示的视图作答，动手的工具用的是手指。',
        steps: [
          { t: '📱 走出桌面',
            d: '手机应用从来没有检查器。手机上没有 F12，也放不下第二个窗口；让智能体去修一个手机界面，它能读 XAML，却看不到 XAML 生成的那个界面。',
            d2: '所以工具跟着应用走。MCP 端点运行在你的应用内部，所以在 iPhone 或 Android 手机上，每个工具都针对它正在显示的视图作答 \u2014\u2014 树、问题、截图、录制与回放 \u2014\u2014 而动手的工具用的是手指。',
            newsTitle: '12.1.9 新特性',
            news: [
              { k: 'iOS 与 Android 上的 MCP', d: '每个工具都能用于你的手机应用；click 是轻点，drag 和 scroll 用手指移动。' },
            ] },
          { t: '转发一个端口，工具就到了', d: '开启服务器并附加，运行应用，再从电脑连上它：iOS 模拟器与 Mac 共用回环地址，直接可用；用线连着的 iPhone 需要 <b>iproxy</b>，Android 手机需要 <b>adb forward</b>。服务器按你的应用命名，和桌面上一样；手机正在显示的视图就是树的顶端。',
        code: [
          '$ iproxy 5171:5171',
          '',
          '$ list_windows',
          '  #1 EmbeddableControlRoot 430x932 holding MainView',
          '',
          '$ find_elements  {"query": "TabItem", "limit": 3}',
          '  #6 TabItem 242x48',
          '  #7 TabItem 217x48',
          '  #8 TabItem 190x48',
        ] },
          { t: '点击就是轻点', d: '在触摸屏上，用户的任何操作都不会以鼠标的形式到达，所以智能体的操作也不会。<b>click</b> 放下手指再抬起，<b>drag</b> 和 <b>scroll</b> 以手的速度移动手指，手势识别器看到的和来自拇指的一样。回复仍是应用自己的判定 \u2014\u2014 有没有东西处理了它，焦点去了哪里。',
        code: [
          '$ click  {"elementId": 6}',
          '  Tapped #6 TabItem at (141, 649).',
          '  The application handled it.',
          '  Focus moved from nothing to #6 TabItem.',
        ] },
          { t: '手机上没有的，它会直说', d: '手指不会悬停，手机视图也没有可以自己设置的尺寸。工具不会就一个用户根本到不了的状态作答，而是拒绝、说明原因，并指出什么可以用。F12 留给你的应用：没有窗口可开。',
        code: [
          '$ hover  {"elementId": 6}',
          '  This is a touch screen, and a finger does not hover: it is',
          '  over something only while it presses it, so nothing a user',
          '  does leaves the pointer over an element. pin_class with',
          '  :pointerover shows the hover styling if that is what you',
          '  need to see, and click taps.',
          '',
          '$ run_variants  {"axis": "Window size", "values": ["360x640"]}',
          '  Window size \u00b7 360 \u00d7 640  \u2014 not run: nothing here is a',
          '  window \u2014 on a phone the operating system sets the view\u2019s',
          '  size, so there is no size of its own to set',
        ] },
        ] },
      { key: 'conditions', h: '◐ 它只在你的条件下才好看', sub: '你的主题、你的字号、你的窗口宽度。换成别人的条件再读一遍 —— 只听变差的那部分。',
        steps: [
          { t: '◐ 它只在你的条件下才好看',
            d: '到目前为止 DevTools 告诉你的一切，都是在同一个地方量出来的：你的主题、你的字号、你的窗口宽度、你的阅读方向。那是你的应用必须工作的那个空间里的一个点 —— 而且正是这个点上没有 bug。',
            d2: '所以这个选项卡负责挪动你的椅子。挑一个属性，挑一个值，按 Add —— 主题、文字缩放、窗口尺寸、文字方向、语言，外加你的应用自己注册的任意轴 —— 一次一个，每一个都施加到真实的应用上再取下来 —— 只报<i>变差</i>的部分，因为一个罗列「本来就如此」的工具，是一个会被划过去的工具。',
            newsTitle: '12.1.8 新特性',
            news: [
              { k: 'Variants 选项卡', d: '换一个主题、字号、窗口尺寸、方向、语言 \u2014\u2014 或者你自己的一条轴。只报变差的部分，三种读法，还能存成 PDF。' },
            ] },
          { img: 'story/c02.png', t: '轴、值、Add', d: '屏幕上摆着的是属性，不是值：<b>Theme</b>、<b>Text scale</b>、<b>Window size</b>、<b>Text direction</b>、<b>Language</b>，每一个都配一句话说明它一动会动什么，以及一份值得一试的值清单。挑一个按 Add，它就加入这次运行；清单上没有的，直接输入也一样加入 —— 所以窗口尺寸可以是 1024x768，也可以是你真正交付的那块屏。下拉里的每个名字都带着一行字，说明这个属性会改变什么，以及它会在哪三个值上改变；清单上的每一行也都挂着一个 <b>?</b>，写的是同一句话 \u2014\u2014 这对你的应用自己注册的轴最要紧：像 <b>Console profile</b> 这样的名字，光看它读者什么也读不出来。什么都不用先填：打开时每个轴上已经有一个值，因为价值在于按下那个按钮。你攒出来的清单是记在<em>这个应用</em>名下的，所以换一个项目不会把上一个的答案塞给你。每个变体都是对「环境」而不是对应用的可逆改动：窗口被要求绘制时所用的变体、主题发出的字号、窗口尺寸、文字的流向、查找字符串所用的区域文化。' },
          { img: 'story/c04.png', t: '只报变差的部分', d: '四个变体上得出六个问题 —— 而点这次运行的那份清单已经收起来了：攒一次运行和读一次运行，本来就是两回事。按钮下面，选项卡写着一次运行读的是什么：它所连着的那个窗口，以及窗口里在按下 Run 的那一刻正在屏幕上的东西。站在它位置上的是同样那几行，只是带上了标记：浅色主题和从右到左干干净净地回来，用一个勾说明；200% 变差了，但没让任何人少读一个字；360 px 是那个叉。对一个干净通过的值来说，一个勾就是整份报告；而从未跑成的变体另有标记 —— 这正是这个选项卡要守住的区别。按一下标记，它的发现就在下面展开，按类别归拢，而不是在每个元素上重复一遍：两个标签被截断，三个标题被推出边缘且没有任何东西能滚回来。每一条都带着那个控件在该变体下的样子 —— 截图是在运行当中拍的，因为再过一会儿应用就被放回原样了；而那个被挤到只剩半个像素的标签，拍的是它本该在的那个位置。' },
          { img: 'story/c06.png', t: '同一次运行，归拢起来', d: '一次运行，三种读法，而且没有哪一种是另外两种的摘要。这是<b>表格</b>：变体、问题，以及问题落在哪些元素上。变体在它变的地方才印一次，问题的类别也在它变的地方才印一次，所以你沿着页面中间扫下去看到的是一串不同的问题，而不是同一段话重复三遍 \u2014\u2014 三个元素共有的一个问题就是带着 <b>\u00d73</b> 的一行，那三个元素就在旁边那一列里。另外请注意这里<i>没有</i>什么：没有 Check variants，没有清单，也没有那行「下次运行会读什么」。报告是用来读的，离开这一页的唯一出口是 <b>\u2190 Back</b>。' },
          { img: 'story/c07.png', t: '一次一个，按它当时的大小', d: '这就是那些图片存在的意义。顶上是 <b>\u2039 2 / 6 \u203a</b>：第几个、一共几个、它来自哪个值、那句话、那个元素 \u2014\u2014 还有那张填满面板的截图，而不是按原始尺寸缩在角落：最多放大到四倍，用方块像素而不是平滑插值。这类问题里有一半就是某个字母被切掉的四个像素，而一张 90 像素的截图摆在空荡荡的面板中间，就是一份把证据落下了的报告。箭头在两端会停住而不是绕回开头，所以你能知道自己是不是已经看完了。而 <b>Save as PDF</b> 把整次运行带出选项卡 \u2014\u2014 检查了什么、什么拒绝执行以及为什么、每个问题一张表，然后每个问题再配上它的图片 \u2014\u2014 给 pull request 上的评审者，也给那位得点头承认版式确实不对的设计师：他们两位都按不了那个按钮。' },
          { img: 'story/c05.png', t: '就在你本来就开着的那个面板里', d: '在某个变体下找到的 bug 不是另一类 bug —— 它只是在你没站过的地方被找到的 bug。发现会落进 Problems 的 <b>Variants</b> 类别，变体写在句子里，和应用其他所有毛病一起排序，并且和那里每一行一样点一下就跳到元素。修好一个再跑一次：这次跑不再找到的那些行，会跟着一起离开。' },
          { t: '而应用还在你离开它的地方',
            d: '每一次改动都在做出的当下被记下来，并在 finally 里释放 —— 就是 ❄ Hold 自 12.1.0 起使用的恢复账本纪律 —— 而且其中一次恢复失败不会把排在它后面的拖下水。自测断言之后的应用完全一致，连文字缩放所遮蔽的那本资源字典也包括在内。智能体在自己的许可下得到同一次运行：它会写你应用的属性，所以你的处理器会执行，而它不按下任何东西。',
            code: [
              '$ run_variants  {\"axis\": \"size\", \"values\": [\"360x640\", \"1024x768\"]}',
              '  Window size · 360 × 640   — 5 findings',
              '      error #2 TextBlock “RECENT BUILDS”  text is cut off here',
              '            and reads in full at the baseline',
              '  Window size · 1024 × 768  — nothing changed for the worse',
            ] },
        ] },
      { key: 'repro', h: '⏺ 把复现留下来', sub: '把你做过的记下来，把该成立的冻住，之后再重放 —— 在窗口里，或者在没人看着的构建机上。',
        steps: [
          { t: '⏺ 把复现留下来',
            d: '六步之深的 bug，只在有人愿意一遍遍走那六步时才是可复现的。交给同事，它变成一段说明文字；交给 CI，它什么都不是。',
            d2: '于是会话本身成了那件产物。应用收到的一切都在你工作时被记下来 —— 你的和智能体的一样 —— 与你说的"应该成立"对照，之后用同一套真实输入重放。',
            newsTitle: '12.1.7 新特性',
            news: [
              { k: 'Session 选项卡', d: '记录你的点击与输入，再放回去' },
              { k: '检查', d: '录制时顺手标出什么应该成立' },
              { k: 'CI 里重放', d: '构建机跑一遍，应用坏了它就红' },
              { k: '智能体也一样', d: '通过 MCP 录制与重放' },
              { k: '修好了 3D 视图', d: '图层位置不对，文字读起来是镜像的' },
            ] },
          { img: 'story/r02.png', t: '你在工作，它自己把过程写下来', d: '没有配置，也没有手写任何选择器。列表里是应用真正收到的东西 —— 点了部署按钮、拖了节流滑块、往过滤框里敲的那个词 —— 每一步都按你给控件起的名字命名，并带着它到达的那一秒。智能体的动作落在同一个列表里：自 12.1.6 起两者都是同一种平台输入，所以会话并不在意那是谁的手。' },
          { img: 'story/r03.png', t: '一个检查，就是被冻住的事实', d: '没有期望的录制只是宏：它证明步骤跑过了，证明不了它们奏效。选中元素，按 ✓，菜单就用此刻的这个元素现搭出来 —— 每一行都已经带着它将要断言的值。你只挑什么重要；值是替你读的，趁它还在屏幕上，那是它唯一不可能出错的时刻。' },
          { img: 'story/r04.png', t: '重放：同样的输入，同样的顺序', d: '六步，全绿。三个动作沿 12.1.6 建好的那条路作为真实平台输入进去，检查用 Properties 面板所用的同一个格式化器重新读了一遍属性，最后两个 —— Problems 里没有新东西、没有新的绑定错误 —— 是不用你开口就加上的。节奏随你：全速、按录制时的速度、四倍速，或者按一次 Next 走一步。' },
          { img: 'story/r05.png', t: '一旦分岔，它会说出为什么', d: '在录制与现在之间，有人把按钮禁用了。重放不会汇报一次它没做成的点击：它停在第 1 步（共 6 步），用应用自己的说法给出原因，把那一刻的截图写在会话文件旁边，并在树里选中该元素。出问题的状态还在屏幕上 —— 这正是要在窗口里重放而不是只在 CI 里重放的全部理由。' },
          { t: '同一个文件，放到构建机上', d: '会话就是你选定路径上的一份 JSON，它该待在仓库里，紧挨着它复现的那个 bug。构建机上，应用在启动时重放它并以答案退出 —— 0 全部重放，1 出现分岔，2 文件本身有问题 —— 打印的正是自 12.1.0 起自测就在打印的 PASS/FAIL 行。一个 grep FAIL 的 CI 步骤不需要学任何新东西。',
            code: [
              '$ AVA_DEVTOOLS_REPLAY=repro/filter-loses-its-text.json ./MyApp',
              '  REPLAY PASS 1. click Button #DeployButton',
              '  REPLAY PASS 2. drag Slider #Throttle by 60, 0',
              '  REPLAY FAIL 3. ✓ TextBox #BuildFilter.Text is orbit',
              '  REPLAY      Text is , and the session expected orbit.',
              '  REPLAY 2 pass, 1 fail  (filter-loses-its-text.json)',
            ] },
        ] },
      { key: 'input', h: '⌁ MCP 输入', sub: '智能体可以在你的应用里点击、键入、拖动 —— 真实的平台输入，藏在一道自己的开关之后，做过的每一件事都留在 Timeline 上。',
        steps: [
          { t: '⌁ MCP 输入',
            d: '智能体能读到一个动作的全部后果，却没法做出这个动作。它能看到浮出层是开着的，却打不开它；能读到校验提示，却输入不了触发它的那个值。',
            d2: '现在它可以操作了：七个工具，点击、悬停、拖动、滚动、按键、输入文本、移动焦点 —— 真实的平台输入，藏在一道自己的许可之后，每个动作都同时落在你的 Timeline 和它自己的那一份上。',
            newsTitle: '12.1.6 新增',
            news: [
              { k: '八个新工具，共二十五个', d: '点击、悬停、拖动、滚动、按键、文本、焦点、等待' },
              { k: '真实输入，不是模拟', d: '你的处理器和真人按下时一样运行' },
              { k: 'Timeline 上的输入泳道', d: '每个动作，都在它引起的变化之上' },
              { k: '应用上的标记', d: '一枚写着正在做什么的小标签' },
              { k: '不会假装成功', d: '做不到的动作会被拒绝，并说明原因' },
            ] },
          { img: 'story/i02.png', t: '这是你的应用，正在被点击', d: '没有任何事件被直接抛给按钮。这个动作是作为原始平台事件、经由 Avalonia 自己的 input manager 送进去的 —— 和操作系统走的是同一道门 —— 于是命中测试决定了打到谁身上，处理器是因为被真的够到才跑起来的，部署也真的开始了。紫色的小药丸就是工具在出声：一个自己动起来的应用是一场找 bug，而一个说得出访客是谁的应用是一次会话。' },
          { img: 'story/i03.png', t: '点击，就在它引起的一切之上', d: '焦点、按下、状态文本从 idle 变成 deploying 65%（背后是 MainWindow.OnDeployClick），再到 Button.Click 本身 —— 全都排在解释它们的那一行下面。输入的文本和一个组合键片刻之后落进同一条泳道。这是你的信息流，不只是智能体的：当别的东西在驱动你的应用时，它的动作必须出现在自己的后果之上。' },
          { img: 'story/i04.png', t: '它一直等着你允许', d: '服务器是一道开关，输入是另一道。勾上 Allow input 才会打开二十五个工具里的七个；它从下一次调用起生效，而不是下一次启动，所以取消勾选能在会话中途把智能体拦下来，而下面那行字也会在勾上的那一刻不再说 read-only。点击会跑你的处理器，而你的处理器能做你的应用能做的任何事。' },
          { img: 'story/i05.png', t: '哪些工具会动手，以及它们已经被问过什么', d: '这个选项卡用 ⌁ 标出会动手的工具，颜色和 Timeline 里的一致，并数出每个工具被调用了多少次。十六个只看；两个冻结瞬时状态；七个动手。计数器是你事后弄清智能体到底做了什么的凭据，而状态行会在输入被允许的这段时间里一直这么写着。' },
          { t: '回复是应用自己的判词', d: '一个只报「点了」的动作没什么价值。每个动作都会说出应用对它做了什么：有没有人处理、焦点去了哪里、什么打开或关上了、哪段文字变了。而 wait_for 就是智能体用来确认应用已经反应完的东西，而不是睡一会儿并指望。',
            code: [
              '$ click  {"elementId": 2}',
              '  Clicked #2 Button #DeployButton at (871, 398). The application handled it.',
              '  Focus moved from nothing to #2 Button #DeployButton.',
              '',
              '$ wait_for  {"query": "deploying"}',
              '  There after 1 ms.',
              '  #9 Run #StatusRun  "deploying 65%"',
            ] },
          { t: '它宁可拒绝，也不假装', d: '危险的回复，是对一次什么都没做的点击欢快地答「点了」。目标被遮住、被禁用、不可见、尺寸为零，或者根本不是一个矩形 —— 都会用它自己的话被拒绝。会悄悄变成别的意思的输入，同样如此。',
            code: [
              '$ click  {"elementId": 2}',
              '  #2 Button #DeployButton is at (871, 396), but what is on top there is',
              '  #14 LightDismissOverlayLayer. A click would go to that, not to this.',
              '',
              '$ type_text  {"elementId": 10, "text": "a\\nb"}',
              '  That string contains a newline or a tab. Those are keys, not text: type',
              '  the line, then press_key Enter (or Tab).',
            ] },
        ] },
      { key: 'a11y', h: '🩻 另一棵树', sub: '屏幕阅读器走的那棵树、替你读它的审计，以及在运行中的应用上给每个键盘停靠点编上的号。',
        steps: [
          { t: '🩻 另一棵树',
            d: '你的应用有两棵树。一棵是你看见的；另一棵是屏幕阅读器走的 —— 成员不同、嵌套不同、名字也不同。',
            d2: '每一个无障碍缺陷都是这两棵树之间的分歧，而在此之前，你没法从构建它的进程内部去看第二棵。',
            newsTitle: '12.1.5 新增',
            news: [
              { k: '无障碍树', d: '视觉树和逻辑树之外的第三种模式，被念出的名称和角色作为两列一同呈现' },
              { k: 'Tab 顺序浮层', d: '每个键盘停靠点都在运行中的应用上编了号，Tab 永远到不了的东西用红框圈出' },
              { k: 'Problems 里的发现', d: '除了角色什么也念不出的控件、键盘陷阱、按 WCAG 2.1 量出的对比度' },
              { k: '无障碍走进 MCP', d: 'get_tab_order，get_tree 的新模式，get_problems 的新类别' },
              { k: 'MCP', d: '设置集中到一处，选项卡按工具分别计数' },
              { k: '界面改进', d: '树的列可拖动、每条边界都画出来，Problems 的长行以省略号收尾' },
            ] },
          { img: 'story/y02.png', t: '把树切到屏幕阅读器看见的那棵', d: '模式下拉框里有第三项。树会基于自动化 peer 重建，并多出两列 —— 被念出的名称与角色 —— 于是每个元素会被怎么念出来，和它的结构在同一眼里读完。出现的是 control view，而不是原始 peer 树：视觉树有 228 个节点，这里是 66 个，而这个差别正是要点。' },
          { img: 'story/y03.png', t: '除了角色什么也念不出', d: '按 Scan now，审计和其它检查一起跑。这里有四个控件只答得出「edit」「combobox」「slider」和「button」—— 只有类型，从来没有用途。打开一行，它会说出将被念出的内容和这个控件缺了什么，就在坏掉的绑定和被遮蔽的资源键旁边。' },
          { img: 'story/y04.png', t: '看看键盘会走到哪里', d: '按 Tab 是最便宜的无障碍测试，也是没人做的那个，因为要知道答案就得按三十次并且全记住。打开浮层，每个停靠点都直接在运行中的应用上编了号，按访问顺序串起来，绕回起点的那一段是虚线。线两次横穿窗口，这本身就是结论：这张表单读起来的顺序，和它看起来的顺序不一样。' },
          { t: '智能体没有手指', d: '所以它问。走查用的是框架自己的那一套，于是智能体拿到的就是 Tab 实际走的顺序；而审计在同一口气里说出，这些停靠点里哪一个根本念不出任何东西。第 8 站没有可以自称的名字。',
            code: [
              '$ get_tab_order  {}',
              '  10 tab stops, cycling',
              '',
              '   1  #7 Button  eu-central ▾',
              '   2  #8 CheckBox  auto',
              '   3  #9 Button  Scale up',
              '   4  #10 Button  Scale down',
              '   5  #4 ToggleSwitch  ToggleSwitch "AutoScale"',
              '   ⋯',
              '   8  #1 TextBox  TextBox',
              '',
              '$ get_problems  {"scan": true}',
              '  ERROR Accessibility  TextBox #1',
              '        an Edit with no accessible name — a screen reader',
              '        announces it as "edit" and nothing else',
            ] },
        ] },
      { key: 'agent', h: '🤖 应用自己回答问题', sub: '每次变化背后的调用栈、紧挨着它的慢帧，以及一个只读的 MCP 端点，把整套工具交给编码智能体。',
        steps: [
          { t: '🤖 应用自己回答问题',
            d: '错的值只会告诉你它是什么，从不告诉你是谁设的。而你让去修它的智能体，正在为一个只存在于运行时的状态阅读源码。',
            d2: '现在，复现一次就会记下每次变化背后的调用栈，慢帧落在应用当时在做的事旁边；编码智能体也能调用选项卡所用的同一批引擎 —— 只读，走回环地址。',
            newsTitle: '12.1.4 新增',
            news: [
              { k: 'MCP 端点', d: '只读，走回环地址 —— 二十五个工具把树、属性、样式、布局、资源、问题、时间线、日志和截图交给编码智能体，你允许的话还能点击和输入' },
              { k: '一个选项卡加一页设置', d: '打开端点、设置端口，并看到智能体到目前为止问过什么' },
              { k: '一行命令就注册好', d: '⚙ 卡片直接给出 claude mcp add 或 codex mcp add 命令，里面已经是这个应用自己的名字和端口' },
              { k: '原因捕获', d: '每条记录下来的变化都带着调用栈，复现一次就一次性回答所有命中的「是谁改的」' },
              { k: 'Break next', d: '只为一次变化装填调试器 —— 当你需要带局部变量的活调用栈时' },
              { k: 'Perf 泳道', d: '慢帧与布局过程归入时间线，就在应用当时在做的事旁边' },
              { k: '走进视图模型', d: 'inspect_object 顺着 DataContext 走进它的集合，以及集合里的对象' },
              { k: '触及瞬态 UI', d: '智能体可以列出当前打开的东西、把它冻住，并在根本没有指针的东西上强制 :pointerover' },
            ] },
          { img: 'story/a02.png', t: '每一行都写出是谁干的', d: '打开 Cause，复现一次。每行都就地带着你自己的第一帧 —— MainWindow.OnDeployClick —— 于是二十条变化的信息流是二十个答案，而不是二十个新问题。什么都不会停、不会暂停：应用照常全速运行。' },
          { img: 'story/a03.png', t: '展开整条调用栈', d: '详情卡从最内层开始列出整条栈，每一帧都是通向你编辑器的链接。只有你自己的帧会被命名 —— 夹在中间的框架调用折叠成「⋯ 26 framework frames」，而 DevTools 自己的管道则完全丢弃。' },
          { img: 'story/a04.png', t: '慢帧，就在起因旁边', d: 'Perf 对运行中的应用计量，并把慢的那些归入同一条信息流：38.7 毫秒的布局过程和 363.6 毫秒的帧，就在那次点击之后。慢是相对于显示器实际维持的预算 —— 最近帧的中位数 —— 来衡量的，因此一次卡顿无法重新定义「正常」。' },
          { t: '三次调用，智能体就拿到了行号', d: 'XAML 里写的是 Aprover，视图模型提供的是 Approver。一次能找出尚未触发的绑定的扫描、一次走进 DataContext，再加上声明位置 —— 智能体就知道该改哪一行，无需调试器，也没往你的应用里输入任何东西。',
            code: [
              '$ get_problems  {"scan": true}',
              '  Scanned 266 elements, 455 bindings.',
              '  ERROR Binding  Run #2.Text',
              "        'Aprover' resolves to nothing — the binding never produces a value",
              '',
              '$ inspect_object  {"elementId": 2, "path": "DataContext"}',
              '  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus',
              '  properties:',
              '    Approver = on-call: mira',
              '',
              '$ get_element  {"elementId": 2}',
              '  declared at: MainWindow.axaml:309',
            ] },
          { t: '别处拿不到的答案', d: '是谁改的，以及对一个没有指针的东西来说 hover 长什么样。二十五个工具中有十六个只读。冻住弹出需要单独开启，并会把一切复原；点击和输入另有自己的开关，而且每一次注入的动作都标在时间线上。',
            code: [
              '$ get_timeline  {"elementId": 11}',
              '  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11',
              '       stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main',
              '',
              '$ pin_class  {"elementId": 24, "pseudoClass": ":pointerover"}',
              '  #24 now holds :pointerover. It renders as if the pointer were there —',
              '  screenshot it, then unpin. Puts itself back in 120s if you do not.',
            ] },
        ] },
      { key: 'live', h: '⚡ 树显示「现在」', sub: '应用所有窗口的实时树 —— 变化即时呈现，工具自带主题，手势可在设置卡中重新映射。',
        steps: [
          { t: '⚡ 树显示「现在」',
            d: '过去树只是快照：打开对话框、展开浮出菜单、添加一行 —— 树仍停留在上次 Refresh 时的世界。',
            d2: '树显示「现在」：它实时跟随应用，所有窗口都在同一个以应用为根的 DevTools 里，工具自带主题，手势可在设置卡中重新映射。',
            newsTitle: '12.1.3 新增',
            news: [
              { k: '实时树', d: '跟随应用 —— 对话框、浮出菜单和新增的行即时呈现' },
              { k: '暂停按钮', d: '把变化排入队列并以小圆点提示，而不是在指针下移动树' },
              { k: '所有窗口共用一个 DevTools', d: '以应用为根，对话框也不例外' },
              { k: '自带主题', d: '无论应用用什么主题、甚至没有主题，工具都显示正常' },
              { k: '可重映射的手势', d: '在设置卡中按下新键即可改写打开、Hold 与悬停检查' },
              { k: '工具栏上的版本号', d: '有新版本时变蓝并长出 ↑ —— 点击即可查看发布说明' },
            ] },
          { img: 'story/l02.png', t: '变化即时呈现', d: '添加一行、打开浮出菜单、移除一个控件 —— 树会在四分之一秒内拼入变化，新行像实时尺寸一样闪烁提示。展开、折叠、Scope 与选中在每次更新后原样保留。' },
          { img: 'story/l03.png', t: '需要细读时先暂停', d: 'Refresh 旁的脉冲按钮暂停实时更新；变化排入队列并以小圆点提示，而不是在指针下移动树。恢复时队列立即生效 —— Refresh 在两种状态下都可用。' },
          { img: 'story/l04.png', t: '所有窗口，一个 DevTools', d: '树以应用为根：每个窗口都是顶层节点，对话框也不例外，实时出现与消失。在任意窗口按 F12 都聚焦同一个 DevTools 并选中该窗口。' },
          { img: 'story/l05.png', t: 'Scope 到单个窗口', d: '对窗口使用 Scope，它就拥有整棵树，面包屑一路指回应用。无论如何，Timeline、Problems 与搜索都覆盖所有窗口。' },
          { img: 'story/l06.png', t: '把工具调成你的', d: '设置卡按下新键即可重映射打开与 Hold 手势；当 Ctrl+Shift 与应用冲突时可把悬停检查改为 Alt；还能调整倒计时、置顶、实时树与更新检查。DevTools 现在自带主题 —— 无论应用用什么主题，甚至没有主题，它都显示正常。' },
        ] },
      { key: 'find', h: '🔎 找到一切', sub: '哪里坏了、显示这些字的元素、哪个资源赢了、谁处理了事件 —— 都在一处找到。',
        steps: [
          { t: '🔎 找到一切',
            d: '应用自己知道哪里不对 —— 失败的绑定、被遮蔽的资源、吞掉点击的处理器。证据却散落在日志、字典和代码之间。',
            d2: '找到一切：Problems 面板收集坏掉的东西，Ctrl+K 凭屏幕上的字找到任何东西，资源自己解释自己，事件点名运行过的处理器，file:line 链接打开你自己的 IDE。',
            newsTitle: '12.1.2 新增',
            news: [
              { k: 'Problems 面板', d: '收集绑定失败、应用错误和重复定义的资源键，每条都有一句白话原因' },
              { k: 'Ctrl+K 搜索', d: '覆盖动作、元素、资源和属性 —— 输入你在屏幕上看到的字' },
              { k: '资源解析视图', d: '按解析顺序列出一个键的每个定义，赢家有标记' },
              { k: '点名的处理器', d: '出现在事件路由上 —— MainWindow.OnDeployClick，并带源码链接' },
              { k: 'file:line 链接', d: '打开你自己的 IDE —— 按平台自动检测，复用运行中的窗口' },
            ] },
          { img: 'story/f02.png', t: '坏掉的东西，一个列表', d: 'Problems 面板收集绑定失败、应用错误和重复定义的资源键 —— 错误在前，每条都有一句白话原因。Scan now 探测每个存活的绑定，抓住 DevTools 打开之前的失败。' },
          { img: 'story/f03.png', t: 'Ctrl+K 找到任何东西', d: '一个搜索覆盖动作、元素、资源和属性 —— 边输入边分类。输入屏幕上看到的字，找到显示它们的东西；空查询列出全部动作。' },
          { img: 'story/f04.png', t: '哪个资源赢了？', d: '一个键的每个定义按解析顺序排列 —— 赢家有标记，被遮蔽的画删除线，定义它的 XAML 就在下面一步。编辑实时生效。' },
          { img: 'story/f05.png', t: '谁处理了事件？', d: '事件细节按实际运行重放路由：走过的每个元素、点名的处理器 —— MainWindow.OnDeployClick —— 每个都带源码链接，设置 Handled 的那一跳用 ⚑ 标记。' },
          { img: 'story/f06.png', t: '链接打开你的 IDE', d: 'Rider、VS Code 和 Visual Studio 在 Windows、macOS 和 Linux 上被自动检测；启动应用的 IDE 直接打开，运行中的窗口被复用，选择会被记住 —— Shift+点击随时唤回。' },
        ] },
      { key: 'explain', h: '🔍 全部讲清楚', sub: '为什么是这个尺寸、值的内部是什么、谁移动了焦点、渐变长什么样 —— 就地作答。',
        steps: [
          { t: '🔍 全部讲清楚',
            d: 'DevTools 能展示每一个值。但值为什么是这样 —— 一个宽度、一次焦点跳动、DataContext 的内部 —— 一直要靠你自己还原。',
            d2: 'Explain everything：Layout 标签页解释元素的尺寸从何而来，任何值都能在检查器中打开，焦点变化落进时间线，渐变画刷有了可视化编辑器。',
            newsTitle: '12.1.1 新增',
            news: [
              { k: 'Layout 标签页', d: '还原元素尺寸的整个决策过程，直到起决定作用的那个属性' },
              { k: '值检查器', d: '每个引用值都能打开 —— 属性与字段实时读取，嵌套对象可继续深入' },
              { k: '成员搜索与固定', d: '大对象也从容：该类型下次打开只显示你关心的成员' },
              { k: '时间线上的焦点', d: '紧挨着引发它的事件，状态栏始终显示当前焦点元素' },
              { k: '渐变编辑器', d: '色标、偏移、几何参数与 spread 模式 —— 实时预览' },
            ] },
          { img: 'story/e02.png', t: '为什么是这个尺寸？', d: 'Layout 标签页还原整个决策：父级给了什么、元素要了什么、哪个约束说了算、对齐又拿剩余空间做了什么。起决定作用的属性直接链接到它被设置的地方，3×3 对齐面板一键修改对齐。' },
          { img: 'story/e03.png', t: '检查任何值', d: 'Properties 里每个引用值都有 🔍 —— DataContext 打开为实时卡片：属性与字段、可继续深入的嵌套对象、👁 时间线观察、跳转 C# 源码。' },
          { img: 'story/e04.png', t: '搜索并固定关注项', d: '大对象也能从容应对：按名称或值搜索成员，固定关心的成员 —— 该类型下次打开只显示它们，其余收在「show all」后面。' },
          { img: 'story/e05.png', t: '焦点的故事', d: '焦点变化落在时间线上，紧挨着引发它们的事件；状态栏始终显示当前焦点元素 —— 打开 follow，树会实时跟随。' },
          { img: 'story/e06.png', t: '可视化编辑渐变', d: '渐变画刷有了真正的编辑器：带取色器的色标、偏移、几何参数、spread 模式 —— 实时预览，边改边生效。' },
        ] },
      { key: 'hold', h: '❄ 定格瞬间', sub: '弹出层、浮出菜单、工具提示与悬停样式 —— 一个手势原地冻结，然后像普通 UI 一样检查。',
        steps: [
          { t: '❄ 定格瞬间',
            d: '工具提示、浮出菜单和悬停样式只在指针托着它们时存在 —— 你一伸手去开检查器，追踪的目标就自己消失了。',
            d2: '一个手势冻结弹出层、浮出菜单、工具提示与悬停样式 —— 在应用呈现关键状态时按 Shift+F12 —— 然后像检查其他元素一样检查被冻结的场景。还有伪类固定面板、一键复制缺陷报告与 Office 风格菜单。',
            newsTitle: 'Hold 带来的新能力',
            news: [
              { k: '一个冻结手势', d: 'Shift+F12 把弹出层、浮出菜单、工具提示与悬停样式原样定住' },
              { k: '可走入的冻结场景', d: '弹出层现在就是普通 UI —— 选中它，查看属性、边界和样式' },
              { k: '伪类固定面板', d: '强制 :pointerover、:pressed、:focus 或任何自定义伪类' },
              { k: '一键复制缺陷报告', d: 'DPI 正确的截图，或伪 XAML 路径、边界与全部非默认属性' },
              { k: '干净地解除', d: 'Esc 让一切原样恢复，自定义倒计时会被记住' },
            ] },
          { img: 'story/h02.png', t: '原地冻结', d: '用 ❄ 按钮设定倒计时 —— 或直接在应用里按 Shift+F12 —— 趁药丸悬浮在窗口上方布置场景。归零那一刻，打开的浮出菜单不再响应焦点：保持原样，冻结保留的每个元素都在树中带上 ❄ 徽章。' },
          { img: 'story/h03.png', t: '走进冻结的场景', d: '弹出层现在就是普通 UI：选中菜单项，查看它的属性、边界和样式 —— 只要冻结还在，什么都不会消失。' },
          { img: 'story/h04.png', t: '固定需要的伪类状态', d: 'Styles 标签页多出一个伪类固定面板：强制 :pointerover、:pressed、:focus 或任何自定义伪类 —— 应用会像鼠标还停在那里一样渲染。' },
          { img: 'story/h05.png', t: '一键复制缺陷报告', d: '📷 把 DPI 正确的截图放入剪贴板 —— 或复制完整报告：伪 XAML 路径、边界和所有非默认属性，直接粘进 issue。' },
          { img: 'story/h06.png', t: '完成后释放', d: '在应用里按 Esc —— 或在 ❄ 菜单选 Unfreeze —— 一切精确恢复原状。自定义倒计时会被记住。' },
        ] },
      { key: 'tree', h: '智能树', sub: '拾取、逐层展开隐藏级别、精确打开折叠、隐藏噪音、Scope 与搜索 —— 一个连贯的工作流。',
        steps: [
          { img: 'story/s01.png', t: '拾取 —— 树自动压缩', d: '点击 ⌖ Pick element，再点击应用中的任意元素。树压缩为窗口、你的视图和目标 —— 中间的包装元素折叠成「⋯ N levels」芯片。' },
          { img: 'story/s02.png', t: '逐级展开', d: '按 Alt+↑，每次只展开一个隐藏级别。' },
          { img: 'story/s03.png', t: '点击折叠芯片…', d: '弹出隐藏元素列表，样式与树一致。' },
          { img: 'story/s04.png', t: '…只显示所选元素', d: '芯片围绕所选项拆分：「⋯ N」+ 元素 +「⋯ M」。' },
          { img: 'story/s05.png', t: '隐藏噪音', d: '按 Delete —— 元素折回原来的芯片。' },
          { img: 'story/s06.png', t: 'Office 风格菜单', d: 'Ancestors、Descendants、Element 与 Copy 子菜单 —— 每个动作都有图标和快捷键；祖先在前，与树的阅读顺序一致。' },
          { img: 'story/s07.png', t: '折叠祖先', d: 'Shift+↑ 保留视图，收起包装元素。' },
          { img: 'story/s08.png', t: 'Scope', d: '任意元素成为根，面包屑随时带你回去。Esc 退出。' },
          { img: 'story/s09.png', t: '搜索', d: '按类型、名称或样式类查找 —— F3 循环匹配。' },
          { img: 'story/s10.png', t: '实时尺寸', d: '应用一变化，尺寸列立即闪烁提示。' },
        ] },
      { key: 'track', h: '值追踪', sub: '在整棵树上追踪一个属性：按值着色、实时图例、折叠到变化处、置顶属性行 —— 一个连贯的工作流。',
        steps: [
          { img: 'story/t01.png', t: '每一行都藏着两个按钮', d: '悬停任意 Properties 行：⊙ track 在整棵树上追踪该值，📌 pin 把该行固定在顶部。' },
          { img: 'story/t02.png', t: '一次点击 —— 整棵树按值着色', d: '追踪 DataContext：MainViewModel 覆盖它所继承到的一切，一座 OrbitViewModel 小岛，null 自成一组。' },
          { img: 'story/t03.png', t: '图例统计一切', d: '树中的每个值都有实时计数 —— 实例还有序号：「OrbitViewModel #1」。' },
          { img: 'story/t04.png', t: '值一变，颜色即变', d: '在运行中的应用里赋第二个 OrbitViewModel：同一类型，独立颜色 —— #2。250 毫秒内重新分类，折叠芯片内也不例外。' },
          { img: 'story/t05.png', t: '折叠到变化处', d: '一次点击，只保留值与父级不同的元素 —— 每一处 DataContext 边界尽在一屏。' },
          { img: 'story/t06.png', t: '置顶你关注的属性', d: '📌 把你的属性浮到列表顶部；其余的收在「Show more」后面。' },
        ] },
      { key: 'timeline', h: '一条时间线：事件、属性、ViewModel', sub: '标记你关心的对象 —— 它的一切都按时间顺序汇入同一条流，因果并排可见。',
        steps: [
          { img: 'story/u01.png', t: '未经允许，不记录任何内容', d: '标记一个滑块、一个按钮和一个 ViewModel —— 观察列表徽章清楚显示时间线能看到什么。' },
          { img: 'story/u02.png', t: '四条泳道，一条时间流', d: '⚡ 路由事件、◆ 属性变化、↻ ViewModel 通知与 ⚠ 绑定错误交织排列 —— 安静时段化作「⋯ +1.2 s」标记。' },
          { img: 'story/u03.png', t: '绑定引发的变化，展开整个绑定', d: '旧值 → 新值、优先级、元数据默认值 —— 还有表达式路径：每一步的实时来源与值。↞ 因果链接指明触发它的通知。' },
          { img: 'story/u04.png', t: '任何实例，即点即查', d: '🔍 打开反射卡片：实时读取属性与字段。👁 随处可把 ViewModel 加入观察列表。' },
          { img: 'story/u05.png', t: '事件自带路由链', d: '路由方向、来源、参数 —— 以及事件冒泡经过的可视链，每个元素都可点击。' },
          { img: 'story/u06.png', t: '事件由你挑选', d: '完整路由事件注册表，带过滤与 Common 预设 —— 只在被观察元素的子树内捕获。' },
        ] },
    ],
  },
  tour: [
    { img: 'tab-properties.png', t: '实时检查与编辑一切',
      lead: '所选元素的每个属性都有类型化编辑器和完整的取值来源。',
      pts: ['附加属性分组、列宽可调、即时过滤',
            '带取色器的色板、分段枚举开关、复选框',
            '来源徽标：✏️ 手动 · 🎨 样式 · ⇡ 继承 —— 点击查看在哪里、如何设置',
            '本地设置的值高亮显示，覆盖一目了然'] },
    { img: 'tab-styles.png', t: '样式与源码跳转',
      lead: '元素的完整级联：主题、带选择器的样式、模板与本地值。',
      pts: ['以实时本地覆盖方式编辑 setter（浏览器 DevTools 风格）',
            'file:line 链接与语法高亮的 XAML 预览',
            '绑定可追溯到 ViewModel 成员 —— 一键跳转编辑器'] },
    { img: 'tab-3d.png', t: '3D 呈现你的 UI',
      lead: '基于实时快照，把窗口展开为带纹理的图层。',
      pts: ['拖动旋转、滚轮缩放、点击图层即在树中选中',
            'Visual · merged、Visual · all 或 Logical 粒度',
            '多余的覆盖层和 z 顺序问题一眼看穿'] },
    { img: 'tab-layout.png', t: '像浏览器一样的盒模型',
      lead: 'margin、border、padding 化为可交互色带 —— 任意一边就地编辑。',
      pts: ['尺寸、min/max、desired、bounds 与对齐一目了然',
            '修改立即作用于正在运行的应用'] },
  ],
  feat: {
    h: 'DevTools 应有的一切', sub: '接入一次，在任意窗口按 F12。',
    cards: [
      { i: '📱', t: '手机应用的 DevTools', d: '点 Connect，DevTools 窗口就会为 iPhone、Android 手机或模拟器上运行的应用打开 —— 每个选项卡都在，无需端口转发，还有手机屏幕的预览，点哪里就选中哪里。' },
      { i: '◐', t: '它只在你的条件下才好看', d: '挑一个属性，挑一个值，按 Add —— 主题、文字缩放、窗口尺寸、文字方向、语言 —— 在清单上的每一个值下重新读一遍应用，只听变差的部分：被截断的文字、被推出窗口的内容、丢失的对比度、读者把字调大了却没变大的文字。数字随你修改，一个轴会把你给的每个数字都跑一遍，应用也可以加上自己的轴。一切都会原封不动地放回去。' },
      { i: '⏺', t: '把复现留下来', d: '记录应用收到的一切 —— 你的和智能体的一样 —— 趁"该成立的"还成立时把它冻住，之后再重放：在窗口里任选节奏，或在构建服务器上，遇到第一处分岔就以非零码退出。' },
      { i: '🌳', t: '实时智能树', d: '像 XAML 一样的树，并实时跟随应用：结构变化即时拼入并闪烁提示，暂停按钮让你安心细读。语法着色、代码式折叠、拾取后的紧凑视图、隐藏、Focus、Scope 与搜索。' },
      { i: '🪟', t: '所有窗口，一个 DevTools', d: '树以应用为根 —— 每个窗口都是顶层节点，实时出现与消失。任意窗口按 F12 都聚焦同一个 DevTools；Scope 让单个窗口拥有整棵树。' },
      { i: '🎯', t: '值追踪', d: '在整棵树上追踪任意属性：相同值 = 相同颜色，null 独立分组，实时图例带计数 ——「Fold to changes」一次显示所有边界。' },
      { i: '❄', t: '定格瞬间（Hold）', d: 'Shift+F12 冻结应用此刻呈现的一切 —— 打开的弹出层、浮出菜单、工具提示、悬停样式。像普通 UI 一样检查被冻结的场景；Esc 把一切精确还原。Pin states 面板可随时强制 :focus、:disabled 或任意自定义伪类。' },
      { i: '⚠️', t: 'Problems 面板', d: '只列坏掉的 —— 绑定失败最先 —— 错误在警告之前，每条有白话原因、reveal 链接和完整绑定链。Scan now 抓住 DevTools 打开之前的错误。' },
      { i: '🩻', t: '另一棵树', d: '屏幕阅读器走的那棵树，与你看见的那棵并排：每个元素的角色、被念出的名称和模式。Tab 顺序浮层直接在运行中的应用上为每个键盘停靠点编号，对比度按标准的定义测量，而没有名字的控件、键盘陷阱和到不了的焦点停靠点，都和其它问题一起进 Problems。' },
      { i: '⌨️', t: 'Ctrl+K：找到任何东西', d: '一个搜索覆盖动作、元素、资源和属性 —— 输入屏幕上看到的字，找到显示它们的东西。' },
      { i: '🏆', t: '哪个资源赢了？', d: '一个键的每个定义按解析顺序排列 —— 赢家有标记，被遮蔽的画删除线，实时编辑，一键到源码。' },
      { i: '📷', t: '复制为缺陷报告', d: '一次点击把 DPI 精确的截图加上可读的报告 —— 伪 XAML 路径、bounds、非默认属性 —— 放进剪贴板。富文本目标同时粘贴两者，图像目标得到 PNG，纯文本目标得到 markdown。' },
      { i: '🔍', t: '检查任何值', d: 'Properties 面板中的任何对象都能在实时检查器卡片中打开：嵌套值可继续深入，成员可按名称或值搜索，按类型固定成员，👁 加入时间线观察，一键跳转 C# 源码。' },
      { i: '📏', t: '为什么是这个尺寸？', d: 'Layout 标签页还原元素尺寸的由来 —— 父级给了什么、元素要了什么、哪个约束说了算、对齐做了什么 —— 并可跳到起决定作用的值被设置的地方。' },
      { i: '✏️', t: '实时属性编辑', d: '编辑颜色、渐变、Thickness 和实时绑定。通过流程图跟踪转换器值、查看分组 MultiBinding 输入，并直接打开属性定义，无需重新编译。' },
      { i: '📌', t: '置顶属性', d: '把真正关注的属性固定住 —— 它们浮到列表顶部的分组；其余的收在「Show more」后面。按用户持久保存。' },
      { i: '🎨', t: '取色器', d: '每个 Color 和画刷都有色板，并附带完整取色器。渐变画刷有可视化渐变编辑器 —— 色标、几何参数、spread、实时预览。拖动即实时应用。' },
      { i: '📐', t: '布局盒模型', d: '可交互的 margin / border / padding 色带，支持逐边编辑；尺寸、约束与对齐一目了然。' },
      { i: '🧩', t: '样式与值帧', d: '所有生效的样式、主题与本地值，含 setter、优先级和激活状态。编辑即作为实时本地覆盖生效。' },
      { i: '🧊', t: '3D 分层视图', d: '把窗口展开为带纹理的 3D 图层 —— 旋转、缩放、点击选中。支持可视化、合并或逻辑树粒度。' },
      { i: '🔗', t: '跳转到源码', d: '元素、样式、绑定与 ViewModel 的 file:line。语法高亮的 XAML/C# 预览 —— 链接在你自己的 IDE 里打开：Rider、VS Code 或 Visual Studio，任何操作系统。' },
      { i: '⏱', t: '时间线', d: "搜索来源和处理程序，在彩色柱状图上拖选时段，查看活动高峰期间发生的事件。" },
    { i: '🕰', t: '原因捕获', d: '每条被记录的变化都带着引发它的调用栈，并裁剪到你自己的帧。复现一次就能按顺序读完所有「凶手」，每一帧都可跳转源码 —— 不必每命中一次下一个断点。Break next 则只为一次变化升级到调试器。' },
    { i: '📈', t: 'Perf 泳道', d: '慢帧与布局过程归入与其它一切相同的信息流，于是卡顿可以放在「应用当时在做什么」旁边阅读。「慢」以你的显示器实际维持的预算衡量，而不是平均值。' },
    { i: '🤖', t: '让智能体来看（MCP）', d: '回环上的 Model Context Protocol 端点，不索取即关闭，你不点头就一直只读：二十九个工具把运行中应用的树、属性、样式、布局、资源、问题、时间线、日志与截图交给编码智能体 —— 再加上一道自己的开关之后，在里面点击和输入的能力。' },
      { i: '📜', t: '日志查看器', d: '绑定错误、布局与属性系统消息 —— 无需 LogToTrace()。带过滤、批量刷新，杜绝反馈循环。' },
      { i: '📊', t: '渲染器叠加层', d: 'FPS 计数、布局/渲染耗时曲线与脏矩形闪烁，一个开关即可打开。' },
      { i: '🕵️', t: '每个值的来源', d: '一眼看出取值来自默认、手动设置、样式、模板还是继承 —— 并可跳到祖先元素或设置它的那行 XAML。' },
      { i: '🌒', t: 'IDE 风格深色界面', d: '紧凑的 Rider/Unity 风格控件，只作用于工具窗口 —— 并自带主题，无论应用使用 Fluent、Simple、第三方主题还是没有主题，DevTools 都显示正常。绝不影响应用本身的主题。' },
      { i: '⚙️', t: '设置与手势重映射', d: '按下新键即可重映射打开与 Hold 手势，把悬停检查改为 Alt 或关闭，调整 Hold 倒计时、置顶、实时树与更新检查 —— 按机器保存。' },
    ],
  },
  quick: { h: '快速开始', sub: '在 App.axaml.cs 里加两行 —— 仅 Debug 生效，Release 不包含任何内容。' },
  footer: { home: '首页', docs: '文档' },
  docs: {
    title: '文档 — AvaDevTools', h: '文档',
    lead: 'Avalonia 12 的免费进程内 DevTools —— 经典 F12 工具的免费替代品。',
    contents: '目录',
    groups: [
      { t: '入门', ids: ['install', 'quickstart'] },
      { t: '功能', ids: ['livetree', 'windows', 'phone', 'settings', 'problems', 'a11y', 'conditions', 'palette', 'resources', 'inlines', 'applogs', 'hold', 'tree', 'tracking', 'layout', 'inspector', 'timeline', 'cause', 'perf', 'session', 'tabs', 'capture', 'source'] },
      { t: '智能体（MCP）', ids: ['mcp', 'mcpconnect', 'mcpmobile', 'mcptools', 'mcpinput', 'mcpcases'] },
      { t: '参考', ids: ['options', 'env', 'limits', 'feedback', 'updates'] },
    ],
    sections: [
      { id: 'install', t: '安装', html: `<pre><code>dotnet add package AvaDevTools</code></pre>
<p>包面向 <code>net8.0</code>，适用于 Avalonia <strong>12.x</strong>。也可以只在 Debug 下引用：</p>
<pre><code>&lt;PackageReference Include=<span class="s">"AvaDevTools"</span> Condition=<span class="s">"'$(Configuration)' == 'Debug'"</span> /&gt;</code></pre>` },
      { id: 'quickstart', t: '快速开始', html: `<pre><code><span class="k">using</span> AvaDevTools;

<span class="k">public override void</span> Initialize()
{
    AvaloniaXamlLoader.Load(<span class="k">this</span>);
<span class="c">#if DEBUG</span>
    <span class="k">this</span>.AttachAvaDevTools();
<span class="c">#endif</span>
}</code></pre>
<p>也可以只附加到单个窗口：<code>myWindow.AttachAvaDevTools()</code>。在任意窗口按 <span class="kbd">F12</span> —— 桌面端所有窗口共享一个以应用为根的 DevTools（见<a href="#windows">所有窗口，一个 DevTools</a>）。工具窗口默认置顶（工具栏上的 📌 可切换）。</p>
<p>在运行中的应用上按住 <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span>，即可检查指针下的元素 —— 与经典 DevTools 完全一致。</p>
<p>当应用正呈现瞬态状态 —— 打开的浮出菜单、工具提示、悬停样式 —— 按 <span class="kbd">Shift</span>+<span class="kbd">F12</span> 把它冻结后从容检查：见 <a href="#hold">❄ 定格瞬间</a>。</p>
<p>在 DevTools 里按 <span class="kbd">Ctrl</span>+<span class="kbd">K</span> 一次搜索所有内容 —— 命令、按屏幕文本找元素、资源、属性：见 <a href="#palette">Ctrl+K：找到任何东西</a>。</p>` },
      { id: 'livetree', t: '实时树', html: `<p>树会自己与应用保持同步。元素的出现与消失会即时拼入或移出 —— 每秒最多四批 —— 新行像实时 <b>Size</b> 列一贯的那样闪烁提示。展开、折叠、Scope、Focus 与选中在每次更新后原样保留。</p>
<h3>第 1 步：看一次变化落地</h3>
<ol class="steps"><li>展开你正在关注的那部分树。</li>
<li>让应用发生变化 —— 打开浮出菜单、添加列表行、移除一个控件。</li>
<li>变化会在四分之一秒内拼入；新行闪烁后淡出。</li></ol>
<p class="tip">无处落地的变化 —— 发生在已折叠的元素之下或折叠块内部 —— 会让最近的那个<i>可见</i>行闪烁，因此树安静就意味着应用安静。</p>
<div class="shot"><img src="assets/img/docs/live-splice.png" alt="实时树中闪烁的新增元素"><span class="cap">刚拼入的元素 —— 闪烁在一秒内淡出。</span></div>
<h3>第 2 步：细读时先暂停</h3>
<p>↻ 旁的脉冲按钮暂停实时更新。变化排入队列而不是在指针下移动树 —— 按钮上的小圆点表示有内容在等待。恢复时队列立即生效，↻ 在两种状态下都可手动刷新。</p>
<p class="tip">树过大、监听代价过高时会自动暂停 —— 脉冲按钮的提示会说明原因，↻ 始终可用。</p>
<h3>第 3 步：偏爱快照就关掉它</h3>
<p>在选项里设 <code>LiveTree = false</code> —— 或在<a href="#settings">设置卡</a>里关掉 <b>Live tree</b> —— 树就恢复此前的行为：一张由 ↻ 刷新的快照。</p>` },
      { id: 'windows', t: '所有窗口，一个 DevTools', html: `<p>在桌面端，树以应用为根：根是 App 对象，每个窗口都是顶层节点 —— 包括稍后打开的对话框，实时出现与消失。一个 DevTools 服务全部窗口。</p>
<h3>第 1 步：在任意窗口按 F12</h3>
<ol class="steps"><li>在应用的任意窗口按 <span class="kbd">F12</span>。</li>
<li>同一个 DevTools 打开或到前台，并选中该窗口的节点。</li></ol>
<div class="shot"><img src="assets/img/docs/windows-tree.png" alt="以应用为根、两个窗口作为顶层节点的树"><span class="cap">App 根下的两个窗口 —— 第二个在打开的那一刻实时出现。</span></div>
<h3>第 2 步：聚焦单个窗口</h3>
<p>对窗口使用 Scope（在其行上按 <span class="kbd">S</span> 或用右键菜单），它就成为整棵树，面包屑一路指回应用。无论如何，Timeline、Problems、Ctrl+K 与资源解释器都覆盖所有窗口；3D 视图渲染所选元素所在的窗口。</p>
<p class="tip">想要旧行为？<code>ClassicPerWindowMode = true</code> 让每个窗口重新拥有自己的 DevTools；嵌入式（非窗口）宿主始终保留独立实例。</p>` },
      { id: 'settings', t: '设置', html: `<p>工具栏右侧的 ⚙ 按钮打开设置卡：<b>General</b> 管手势和工具自身的行为，<b>MCP</b> 管智能体要连的那个端点。选择按机器保存，优先于代码传入的选项，手势立即生效。</p>
<h3>第 1 步：重映射手势</h3>
<ol class="steps"><li>点击 <b>Open DevTools</b> 或 <b>Hold the moment</b> 旁的手势框。</li>
<li>按下新的组合键 —— 按下即保存。<span class="kbd">Esc</span> 取消；× 恢复默认。</li></ol>
<div class="shot"><img src="assets/img/docs/settings-card.png" alt="带手势捕获框的设置卡"><span class="cap">设置卡：手势、悬停检查组合键、Hold 倒计时、置顶、实时树、更新检查。</span></div>
<h3>第 3 步：为智能体打开端口</h3>
<p><b>MCP</b> 页管着端点：一个当场开关它的开关、端口、三道许可 —— 是否允许智能体冻结弹出层、是否允许它<a href="#conditions">在其他变体下读取应用</a>，以及是否允许它<a href="#mcpinput">点击和输入</a> —— 还有把这个应用注册到 Claude Code 或 Codex 的那一行命令，带复制按钮。在这里关掉它的优先级高于 <code>AVA_DEVTOOLS_MCP</code>：你关掉的端口，下次启动依然是关的。见<a href="#mcpconnect">接到 Claude Code 或 Codex</a>。</p>
<h3>第 2 步：驯服悬停检查组合键</h3>
<p>Ctrl+Shift 悬停是经典的检查手势 —— 而有些应用恰好也用这个组合。可把它改为 <b>Alt</b> 或彻底关闭；Ctrl+K 里的拾取条目始终显示当前组合。</p>` },
      { id: 'problems', t: 'Problems 面板', html: `<p>绑定悄无声息地失败，证据却散落各处：这里一个空白控件，那里一行日志。<b>Problems</b> 选项卡把坏掉的东西收进一个列表 —— 绑定失败排在最前 —— 错误在警告之前，每一条都有一句白话原因。</p>
<h3>第 1 步：问题自己到来</h3>
<p>绑定错误和应用的 error 级日志在被记录的那一刻进入列表；重复项折叠成一行，带 ×N 计数，不会刷屏。</p>
<h3>第 2 步：扫描 DevTools 打开之前的失败</h3>
<p>应用在启动时绑定，DevTools 之后才打开 —— 最早的失败恰恰是任何实时捕获都没见过的。按 <b>Scan now</b>：它探测树中每一个存活的绑定（包括文本 Run —— 写在 <code>Run</code> 上的坏绑定与其他绑定一样被找到），并报告此刻一切坏掉的东西。</p>
<div class="shot"><img src="assets/img/docs/problems-scan.png" alt="扫描后的 Problems 面板：两个绑定错误、一个应用错误和两个重复定义的资源键，错误排在前面"><span class="cap">一次扫描：一个坏绑定在 Run 上，另一个在 TextBlock 上，一条应用发布的错误，还有两个重复定义的资源键。</span></div>
<p>扫描还会标出<b>重复定义的资源键</b> —— 同一个键在元素、窗口或应用的字典里再次定义。一个定义悄悄遮蔽另一个，改了输家什么也不会变；这一行会点名获胜定义所在的作用域。</p>
<h3>第 3 步：打开一个问题</h3>
<p>点击一行：元素（<b>reveal</b> 链接在树中选中它）、属性、原因、出现时间，以及来源对象的 inspect / observe / C# source。绑定问题还会展开<b>完整的绑定链</b> —— 路径上每一步的实时来源与值，与 Timeline 为绑定变化显示的完全相同 —— 坏掉的那一步看得见，不用猜。</p>
<div class="shot"><img src="assets/img/docs/problems-detail.png" alt="打开的绑定问题：带 reveal 链接的元素、属性、原因，以及标出失败一步的绑定链"><span class="cap">绑定链逐步实时展示：DataContext 解析正常 —— 坏的是路径名本身。</span></div>
<p>重复资源问题列出每个定义及其所在之处 —— 元素作用域可用 reveal 在树中打开 —— 并链接到<a href="#resources">资源解释器</a>。</p>
<p class="tip"><b>提示：</b><span class="kbd">Ctrl</span>+<span class="kbd">K</span> → “Scan bindings for problems” 随处可运行扫描。</p>` },
      { id: 'a11y', t: '无障碍：另一棵树', html: `<p>你的应用有两棵树。一棵是你看见的；另一棵是屏幕阅读器走的 —— 成员不同、嵌套不同、名字也不同。每一个无障碍缺陷都是这两棵树之间的分歧，而在此之前，你没法从构建它的进程内部去看第二棵。</p>
<h3>第 1 步。把树切到屏幕阅读器看见的那棵</h3>
<p>树上方的模式下拉框里有第三项：<b>Accessibility tree</b>。树会基于自动化 peer 重建，并多出两列 —— <b>被念出的名称</b>与<b>角色</b> —— 于是每个元素会被怎么念出来，和它的结构在同一眼里读完。 这个模式开着的时候，面板会占走这两列需要的宽度，退出时再还回去。每条列边界都画了出来 —— 表头里有，树里也有 —— 而且每一条都是把手：指针只要落在表头条上，所有边界就会变亮，拖动其中一条就从元素名称的空间里给那一列分配宽度。你自己设定的宽度会跨模式记住。</p>
<p>出现的是 <b>control view</b>：辅助技术真正导航的那棵树，而不是框架交出来的原始 peer 树。屏幕阅读器会跨过去的每个 <code>ContentPresenter</code> 和模板部件都不见了。在示例应用上是 66 个节点而不是 228 个 —— 这个差别正是要点：一棵可疑地像视觉树的树，给你看的是错的东西。</p>
<p>其它方面它仍是同一棵树：搜索、scope、折叠、Properties 面板、跳到源码和 Ctrl+K 都照常工作，因为选中一个 peer 就是选中拥有它的控件。</p>
<div class="shot"><img src="assets/img/docs/a11y-tree.png" alt="无障碍模式下的树，带 Name 和 Role 两列"><span class="cap">示例应用的 control view：每个节点旁边是被念出的名称和角色 —— 视觉树有 228 个节点，这里是 66 个。</span></div>
<h3>第 2 步。坏掉的东西，进坏掉的东西该进的地方</h3>
<p>无障碍发现就是 <a href="#problems">Problems</a> 的行，和坏掉的绑定、被遮蔽的资源键并排 —— 「我的应用哪里不对」是一个问题，值得一个列表。按 <b>Scan now</b>，审计和其它检查一起跑：</p>
<ul>
<li><b>除了角色什么也念不出。</b>没有可访问名称的按钮、复选框、输入框或滑块 —— 屏幕阅读器说一句「按钮」就没了。这一条让应用不是不便，而是不能用。</li>
<li><b>什么也没标注的标注。</b><code>LabeledBy</code> 指向一个自己也没有名称的元素，解析出来是一片安静。</li>
<li><b>看不见的焦点。</b>Tab 能到，但在屏幕之外。</li>
<li><b>只有鼠标够得着。</b>可聚焦、已启用，但按 Tab 永远到不了。</li>
<li><b>键盘陷阱。</b>焦点进得去、出不来的容器 —— 鼠标用户能走出来，键盘用户不能。</li>
<li><b>重复的 automation id、跳级的标题层级，以及在该字号下低于 WCAG 要求的文字对比度。</b></li>
</ul>
<div class="shot"><img src="assets/img/docs/a11y-problems.png" alt="Problems 面板里的无障碍发现"><span class="cap">八个除了角色什么也念不出的控件 —— 其中四个列表项被念成里面那个面板的类名 —— 和坏掉的绑定、被遮蔽的资源键并排。</span></div>
<p>你没法处理的发现不算发现。主题自带的模板部件从不被要求命名 —— 滑块的增加按钮在每一个 Avalonia 应用里都是没名字的，想要名字的是滑块本身。peer 从标记名称里现编出来的 id，不会被当成谁设过的 id，因为控件模板每盖一次章，都带着同样的部件名。</p>
<div class="shot"><img src="assets/img/docs/a11y-finding.png" alt="打开的一条无障碍发现"><span class="cap">打开一行：屏幕阅读器会说什么，以及这个控件缺了什么。</span></div>
<h3>第 3 步。看看键盘会走到哪里</h3>
<p>按 Tab 是最便宜的无障碍测试，也是没人做的那个，因为要知道答案就得按三十次并且全记住。打开工具栏的 <b>overlays</b> 菜单，开启 <b>Tab order</b>：每个键盘停靠点都直接在运行中的应用上编了号，按访问顺序用线串起来，绕回起点的那一段是虚线，而所有可聚焦却到不了的东西都被红框圈住。</p>
<div class="shot"><img src="assets/img/docs/a11y-overlays.png" alt="开启了 Tab order 的 overlays 菜单"><span class="cap">overlays 菜单 —— 开关下面就是这次走查的结果：十个停靠点。</span></div>
<p>顺序是用 <b>Avalonia 自己的 Tab 导航器</b>走出来的，不是它的复刻 —— 价值恰恰在于和框架分毫不差地一致，连模板的怪脾气一起。一个列表只贡献一站，而不是每行一站，因为 Tab 就是这么走的：行属于方向键。</p>
<div class="shot"><img src="assets/img/docs/a11y-taborder.png" alt="运行中的应用上的 Tab 顺序浮层"><span class="cap">十个停靠点，按访问顺序串起来。线两次横穿窗口：这张表单读起来的顺序，和它看起来的顺序不一样。</span></div>
<h3>第 4 步。对比度是量出来的，不是眼估的</h3>
<p>文字对比度按 WCAG 2.1 的定义计算：相对亮度，正文 4.5:1、大字 3:1，并且先把文字背后的半透明层合成起来 —— 深色窗口上盖一层半透明面板，颜色跟两者都不一样。渐变、图片和平铺干脆不测，而不是测得很糟：一个渐变有多少像素就有多少个对比度，把其中一个当作答案报出来，比闭嘴更糟。</p>
<p class="tip"><b>提示。</b>这一切到智能体那里不需要学任何新东西：<code>get_tree</code> 接受 <code>mode: "accessibility"</code>，<code>get_problems</code> 把审计作为又一个类别报出，而 <code>get_tab_order</code> 会把 Tab 按遍整个窗口，说出焦点实际去了哪里。见<a href="#mcptools">工具</a>。</p>` },
      { id: 'conditions', t: '它只在你的条件下才好看', html: `<p>到目前为止 DevTools 告诉你的一切，都是在同一个地方量出来的：你的主题、你的字号、你的窗口宽度、你的阅读方向。那是你的应用真正需要工作的那个空间里的一个点 —— 而且正是这个点上没有 bug。浅色主题里的对比度失败、读者把字调大后被截断的标签、在窄窗口里掉出边缘的一行：每一个从你的椅子上都看不见，从别人的椅子上都一目了然。</p>
<p><b>Variants</b> 选项卡负责挪动你的椅子。挑一个属性，挑一个值，按 <b>Add</b> —— 你攒出来的这份清单就是这次运行。按 <b>Check variants</b>，应用就会在清单上的每一个值下被重新读一遍，然后原封不动地放回去 —— 同时清单会收起来，因为攒一次运行和读一次运行是两回事。这份清单是记在<em>这个应用</em>名下的，所以明天等着你的是你真正在意的那次运行，而不是它出厂时的那次 —— 换一个项目也不会把上一个的答案塞给你。</p>
<div class="shot"><img src="assets/img/docs/conditions-run.png" alt="运行前的 Variants 选项卡：轴选择器、值选择器和一个 Add 按钮，下面是要跑的变体清单"><span class="cap">Vary <b>Window size</b>，挑一个值，按 Add。下拉里的每个名字都带着一行字，说明这个属性会改变什么，以及它会在哪几个值上改变 —— 只列三个，好让一条挂着三十种语言的轴回答问题，而不是背一遍目录 —— 清单上的每一行也都挂着一个 <b>?</b>，写的是同一句话。值选择器旁边那个输入框接受清单上没有的尺寸，而加进去的都归在它所属的那条轴下面。按钮下面写着这次运行会读什么。</span></div>
<h3>到底检查哪些视图</h3>
<p>一个应用里的视图，永远比同一时刻能摆在屏幕上的多，所以有必要把「一次运行读哪些」说清楚。它读的是本次 DevTools 会话所连着的那个应用的<b>每一个已打开的窗口</b> —— 选项卡在按钮下面把它们的名字写了出来 —— 以及这些窗口里<b>在你按下按钮那一刻真实存在的控件</b>。那是活的可视树，不是你的 XAML：视图被构建出来了才会被读到，否则不会。</p>
<p>也就是说，下面这些<em>不会</em>被检查，报告里也不会提它们一个字：</p>
<ul>
<li><b>你没有切过去的那个选项卡。</b>未选中的 <b>TabItem</b> 的内容还不在树里 —— 一次运行只看得到当时恰好打开的那一页。这一条最容易让人踩坑。</li>
<li><b>你没有导航过去的页面</b>，以及你没有打开的窗口。</li>
<li><b>没有显示出来的对话框、浮出层或菜单。</b>已打开的弹出层住在它自己的 top level 里，同样不会被读到。</li>
<li><b>虚拟化列表还没有实例化的行</b> —— 滚动到视野之外的那些，作为控件并不存在。</li>
</ul>
<p>这些都不会被猜测，也不会被当成「通过」：没人看过的视图，就是压根不会出现在报告里。把它放到屏幕上再检查一次，它就进下一份报告了。这也正是按钮下面那行要写出它将要读哪些窗口的原因：写出来的，就是你能得到答案的范围。</p>
<p><b>以及在它们里面量的是什么。</b>文字类检查会读每一个带文字的 <b>TextBlock</b> 和 <b>TextBox</b> —— 横幅里那句「46 处文字」数的就是它们 —— 因为随包提供的那些轴改变的正是文字的大小、颜色和位置。<a href="#a11y">无障碍</a>那部分的比较会走整棵树，所以一条关于焦点或缺名字的发现，可能落在任何一个控件上，不管它带不带文字。</p>
<p class="tip"><b>提示。</b>对带选项卡或带导航的应用，一次检查一个屏：打开视图，按 Check variants，修掉它找到的，再换下一个。一次运行给的是关于你眼前这个屏的答案，而不是关于抽象意义上的整个应用。</p>
<table>
<tr><th>轴</th><th>值</th><th>改变什么，抓到什么</th></tr>
<tr><td>Theme</td><td>Light、Dark</td><td>你的 top level 被要求绘制时所用的变体 —— 在团队里没人运行的那个主题里，融进背景消失掉的文字一直等在那儿。</td></tr>
<tr><td>Text scale</td><td>125、150、200、300%，或自己输入</td><td>主题发出的每一个字号资源，按操作系统辅助功能设置的方式放大。被截断的标签、挤到一起的行，以及干脆无视这个设置的文字。</td></tr>
<tr><td>Window size</td><td>窄栏 360 × 640 直到 4K，或输入 1024x768</td><td>你的窗口尺寸。被推出边缘、又没有任何东西能把它滚回来的内容，以及只在你搭它时那个尺寸下才成立的布局。</td></tr>
<tr><td>Text direction</td><td>从右到左、从左到右</td><td>流向 —— 镜像里不免费的那一半。</td></tr>
<tr><td>Language</td><td>你的排在前面，后面再跟二十来种，或手输任意 culture</td><td>查找字符串所用的区域文化，以及阿拉伯语、希伯来语随之带来的从右到左翻转。每一个当初是照着英文字符串量出来的框。需要你写两行 —— 见下文。</td></tr>
</table>
<h3>只报变差的部分</h3>
<p>正是这一点让这个面板值得打开。省略号不是 bug —— 你设了 <b>TextTrimming</b>，就是你要的。小字号不是 bug。所以没有任何东西会因为它<em>本来如此</em>而被报出来；一条发现是与你此刻的应用之间的<em>差异</em>：</p>
<ul>
<li><b>文字被截断</b> —— 在基线上读得完整，在这里被截。这是从文本布局自己关于「我不得不折叠掉一行」的报告里读出来的，不是靠比较宽度猜的。</li>
<li><b>被推出窗口之外</b> —— 基线上在屏幕内，这里在边缘之外，中间没有任何可滚动的东西。ScrollViewer 里的一切都会跳过：视口之外的内容正是它存在的理由。</li>
<li><b>文字太淡，读不动</b> —— 基线上对比度通过，这里不通过，量法与<a href="#a11y">无障碍审计</a>完全一致。具体比值放在解释里，而不是放在标题上：数字不是症状，而带着量数的标题会让每个元素各自成为一类。</li>
<li><b>没有变大的文字</b> —— 读者把字调大了，它却没有动。它的字号写在控件本身或某个样式上，而不是取自主题，所以无论读者怎么设置，它都是这个大小。只报一次，带上数量、涉及的字号、其余文字变成了多大，以及它替多少行说话：一个把字号钉死的应用会把大多数都钉死，而同一句话的三十八份拷贝是一堵墙，不是一份报告。</li>
</ul>
<div class="shot"><img src="assets/img/docs/conditions-report.png" alt="运行之后：每个属性一行，值上带着标记，打开的那个变体的发现就站在它自己那一行下面"><span class="cap">运行之后清单就收起来了，连同它自己那些按钮一起 —— 报告是用来读的，离开这一页的唯一出口是 <b>← Back</b>。站在清单位置上的是这次运行本身，这是三种读法里的第一种 <b>By variant</b>：每个属性一行，值上带着标记 —— <b>✓</b> 干净，<b>!</b> 变差但没丢内容，<b>✕</b> 丢了内容，<b>–</b> 根本没跑成 —— 这四个标记的说明就印在下面一行，而不是藏在悬停里。按一下标记，这个值的发现就在<b>它自己那一行下面</b>展开，用与选中芯片同色的竖线连着它；再按一下就收起来。发现上面没有标题：属性就在上面那一行，值就在芯片里，标题只会把你刚按过的那两个词再说一遍。横幅里是数量，它下面那行说明这次运行读了什么，而发现的第一行说明这个属性会改变什么 —— 后者对你自己应用注册的轴最要紧，那种地方光看名字读者什么也看不出来。发现按类别归拢，而不是在每个元素上重复一遍：标题用大白话说出症状，下面那句话说出它为什么是个问题，每一行则是控件，加上它<b>在该变体下</b>的样子 —— 截图是在运行当中拍的，因为再过一会儿应用就被放回原样了。若各行各有自己的数字 —— 三个标签以三个不同的对比度比值失败 —— 那句话就留在 <b>?</b> 和各行上：一个元素量出来的数，不能当成对其余元素的断言。</span></div>
<p>发现会落进 <a href="#problems">Problems 面板</a>的 <b>Variants</b> 类别，变体就写在句子里，并且和那里的每一行一样，点一下就跳到元素。</p>
<h3>三种读法</h3>
<p>一次运行，三种读法，而且没有哪一种是另外两种的摘要。<b>By variant</b> 是这次运行本身的形状 —— 上面那张图 —— 它回答的是你的应用在哪种环境下最糟。<b>Table</b> 是工作量的形状，回答的是一共有多少。<b>One at a time</b> 是单个问题的形状，回答的是另外两种都答不了的那个问题：它当时到底长什么样。你把选项卡停在哪一种，下次它就从哪一种打开。</p>
<div class="shot"><img src="assets/img/docs/conditions-table.png" alt="表格读法：三列 —— 变体、问题，以及问题落在哪些元素上"><span class="cap"><b>变体</b>、<b>问题</b>、<b>元素</b>。变体在它变的地方才印一次，问题的类别也在它变的地方才印一次，所以你沿着页面中间扫下去看到的是一串不同的问题，而不是同一句话说三遍 —— 三个元素共有的一个问题就是带着 <b>×3</b> 的一行，那三个元素就在旁边那一列里。仅仅是标题相同的两条发现 —— 「文字太淡」，三个不同的对比度比值 —— 仍然各算各的，因为每一条都留着自己那个量出来的数，而那正是它全部要说的话。按一下标题，那个问题就单独打开。</span></div>
<div class="shot"><img src="assets/img/docs/conditions-detail.png" alt="一次一个问题：计数器、两个箭头、那句话，以及填满面板的截图"><span class="cap">一个问题，上面是 <b>‹ 2 / 6 ›</b>：第几个、一共几个、来自哪个值、那句话、那个元素，以及那张图。截图填满面板，而不是按原始尺寸缩着 —— 最多放大到四倍，用方块像素而不是平滑插值，因为这类问题里有一半就是某个字母被切掉的四个像素，而一张 90 像素的截图摆在空荡荡的面板中间，就是一份把证据落下了的报告。<b>−</b> 和 <b>+</b> 拉近拉远，<b>Life size</b> 回到用户当时看到的大小。箭头在两端会停住而不是绕回开头，所以你能知道自己是不是已经看完了。唯一一种从不拍照的发现 —— 周围都变大了它却没变的文字，拍出来就是一段普通文字 —— 会在图片本该在的位置说明原因，而不是留下一片空白让人以为是截图失败了。</span></div>
<h3>带出选项卡，做成一份文档</h3>
<p>真正要对这些发现动手的人，大多按不了那个按钮：pull request 上的评审者、被问「阿拉伯语版式是不是本来就长这样」的设计师、下个季度的无障碍审计。<b>Save as PDF…</b> 把整次运行写给他们 —— 检查了什么、什么拒绝执行以及为什么、每个问题一张表，然后每个问题再配上它的截图。图片才是重点：它们只在变体施加期间存在，所以把它们带出来不是顺手，而是唯一能带出来的时刻。</p>
<p class="tip"><b>提示。</b>这份 PDF 没让这个包多花一分钱 —— 它是用框架自带的东西手写出来的，所以 AvaDevTools 依然除了 Avalonia 之外不依赖任何东西。</p>
<h3>你的应用的语言</h3>
<p>语言是这几条轴里几乎指哪儿都能找出 bug 的一条，也是工具自己没法施加的一条：设一个 culture 很容易，而且什么都不会变，因为只有你的应用知道它的字符串是怎么查出来的。所以两半都由你给 —— 你交付的那些语言，以及那一个让屏幕重新查文案的调用 —— 剩下的交给这条轴，包括阿拉伯语和希伯来语随之而来的从右到左翻转，不管应用自己有没有记得这回事。</p>
<pre><code>var options = <span class="k">new</span> DevToolsOptions();
options.Languages.Add(<span class="s">"en-GB"</span>);
options.Languages.Add(<span class="s">"de-DE"</span>);
options.Languages.Add(<span class="s">"ar-SA"</span>);
options.ApplyLanguage = culture =&gt; Strings.Reload(culture);
<span class="k">this</span>.AttachAvaDevTools(options);</code></pre>
<p>你的语言排在选择器最前面，因为只有它们的字符串真的会变；后面再跟二十来种 —— 那些真正会让布局付出代价的，从德语复合词到从右到左再到泰语 —— 而任何一个 culture 都可以手输。一个语言都不声明，这条轴就不会出现在选项卡上。声明了却不给 <b>ApplyLanguage</b>，它会出现并且拒绝 —— 带着理由。这是诚实的答案，比在一门屏幕从未渲染过的语言上报告「干净通过」要好。</p>
<h3>你自己的轴</h3>
<p>随包附带的那些轴，是对每个 Avalonia 应用都成立的属性。而你的应用真正会坏掉的那些，通常是它自己的：品牌色正好压在背景上的租户、表格开始读不下去的密度、半数用户所在的硬件档位。轴就是一个带若干取值的属性：给它起名，用一句话说清它一动会动什么，列出值得一试的值，在 attach 之前注册到 <b>DevToolsOptions.ExtraAxes</b>。它就会带着自己的值清单出现在选项卡里，并在 MCP 上以自己的轴名应答。</p>
<pre><code>sealed class TenantAxis : VariantAxis
{
    public override string Id =&gt; "tenant";
    public override string Name =&gt; "Tenant";
    public override string Varies =&gt; "whose branding this is painted in";

    public override IReadOnlyList&lt;VariantChoice&gt; Suggested { get; } = new[]
    {
        new VariantChoice("meridian", "Meridian", () =&gt; new Painted(Colors.Teal)),
        new VariantChoice("orbit", "Orbit", () =&gt; new Painted(Colors.Crimson)),
    };
}</code></pre>
<p>每个值构造出一个 <b>Variant</b> —— 负责施加、确认并放回去的那个东西。重写 <b>TypedHint</b> 和 <b>TryParse</b>，这条轴就也接受手输的值：窗口尺寸能接受 1024x768、文字缩放能接受 175，正是这么来的。</p>
<p>矩阵对一个实现只有两点要求。在做出改动的那一刻就把撤销记下来，绝不事后补 —— 账本是在 <code>finally</code> 里释放的，而没有写下撤销的改动，就是开发者要一直背着的改动。以及，当改动无法诚实地做到时，返回 <code>false</code> 并给出理由，而不是报告一次你根本没测量过的通过。还有 <b>TryConfirm</b>，在布局追上之后才被问到，用于「属性设上了但什么都没变」的情况 —— 那是「没坏」和「没发生」之间的区别。</p>
<h3>不留下任何痕迹</h3>
<p>每一次改动都在做出的当下被记下来，并在 <code>finally</code> 里释放 —— 与 <a href="#hold">❄ Hold</a> 自 12.1.0 以来使用的恢复账本是同一套纪律，而且其中一次恢复失败不会把排在它后面的那些拖下水。自测断言之后的应用完全一致，连文字缩放所遮蔽的那本资源字典也包括在内。</p>
<p>无法诚实施加的变体会拒绝并说明原因 —— 嵌入式 top level 没有窗口可以调整大小，卡在最小尺寸的窗口不会再变窄 —— 因为一栏零发现，读起来和「通过」一模一样。</p>
<p class="tip">一次一个轴，而不是所有组合：五个轴各两个值，要坐着等的运行趟数比任何人愿意等第二次的都多，而同时需要深色<em>加</em>从右到左<em>加</em> 200% 才会出现的 bug，比找它的耐心还要罕见。</p>` },
      { id: 'palette', t: 'Ctrl+K：找到任何东西', html: `<p>你很少知道要找的东西叫什么类型、什么名字 —— 你知道的是它在屏幕上显示的字。在 DevTools 中按 <span class="kbd">Ctrl</span>+<span class="kbd">K</span>（或 <span class="kbd">⌘</span>+<span class="kbd">K</span>）：一个搜索框覆盖一切，边输入边分类。每一行都带一个彩色类型图标，词汇与 DevTools 其他面板一致 —— 树的元素字形、资源的 <code>◈</code>、属性的 <code>◆</code>、动作用菜单图标 —— 还没读文字就先看出这条结果是什么。</p>
<h3>空查询就是动作菜单</h3>
<div class="shot"><img src="assets/img/docs/palette-actions.png" alt="空查询的 Ctrl+K：每个 DevTools 动作带图标和提示"><span class="cap">所有 DevTools 命令在一个列表里 —— 面板同时是功能发现菜单。</span></div>
<h3>一个词找到显示它的东西</h3>
<div class="shot"><img src="assets/img/docs/palette-find.png" alt="查询 deploy 找到 Deploy 按钮本身、它的标签文本以及其他显示这个词的元素"><span class="cap">输入你看到的字：“deploy” 让 Button 本身浮出 —— 排在模板深处的标签文本之前。</span></div>
<ul><li><b>Actions</b> —— 每个 DevTools 命令，旁边是它的快捷键。空查询列出全部。</li>
<li><b>Elements</b> —— 按类型、名称、样式类以及<em>元素显示的文本</em>搜索被检查的树。包括文本 Run，按钮凭它的标签被找到 —— 控件本身，排在模板深处的文本之前。Enter 在树中选中该元素。</li>
<li><b>Resources</b> —— 资源键与值，无论字典住在哪里：应用、窗口、样式或树深处的元素。像 <code>#5b8cff</code> 这样的值也能找到定义它的键，即使此刻是另一个值的重定义在赢。Enter 打开<a href="#resources">资源解释器</a>。</li>
<li><b>Properties of selection</b> —— 选中元素的属性名，包括折叠在 “Show more” 后面的行。Enter 跳到 Properties 选项卡并设好过滤器。</li></ul>
<p>方向键移动选择，<span class="kbd">Enter</span> 执行，<span class="kbd">Esc</span> 关闭。</p>` },
      { id: 'resources', t: '哪个资源赢了？', html: `<p>同一个键在 App.axaml、窗口和样式里各定义一次，就是三个候选和一个沉默的赢家：你改了资源却什么也没变，因为在你看的地方是另一个定义在赢。资源解释器展示一个键的完整链条 —— 让遮蔽可见，正是这个功能的意义。</p>
<h3>第 1 步：找到键</h3>
<ol class="steps"><li>按 <span class="kbd">Ctrl</span>+<span class="kbd">K</span>，输入键名 —— 或者值：<code>#5b8cff</code> 也能找到定义它的键，即使此刻赢的是别的重定义。</li>
<li>选中 Resources 条目 —— 副标题已经写明获胜作用域并统计定义个数。</li></ol>
<h3>第 2 步：读懂链条</h3>
<div class="shot"><img src="assets/img/docs/resource-explainer.png" alt="AccentBrush 的解析链：窗口定义获胜，App 定义画删除线，下方是定义它的 XAML"><span class="cap">窗口定义在其作用域内获胜；被遮蔽的 App 定义画删除线 —— 定义它的 XAML 就在下面一步，可 Open in editor。</span></div>
<p>应用、窗口、样式、主题变体以及元素字典中的每个定义按解析顺序排列 —— 赢家标为 <b>wins</b>，被遮蔽的画删除线。更深的作用域在其内部胜出：第一个定义在其作用域覆盖之处获胜；外层定义只在内层作用域够不到的地方生效。每个定义显示它的作用域、主题变体和格式化后的值；住在树中元素上的定义带 <b>show in tree</b> 链接。点击任何定义，它自己的 .axaml 在下方打开 —— 高亮显示，带 <b>Open in editor</b>。</p>
<h3>第 3 步：实时编辑</h3>
<p>改动值输入框即刻生效：DynamicResource 的使用者经由 Avalonia 自身的传播机制更新；StaticResource 引用在加载时已解析，重启前保持旧值 —— 卡片会如实说明。重复定义的键在 Scan 之后也会出现在 <a href="#problems">Problems</a> 里。</p>` },
      { id: 'inlines', t: '树中的文本 Run', html: `<p>TextBlock 里那个带颜色的词是一个 <code>Run</code> —— 而 Run 不是 Visual，经典检查器选不中它：你能选到 TextBlock，却永远够不到你在追查颜色的那段文字。在这里，内联元素是树的正式公民。</p>
<div class="shot"><img src="assets/img/docs/inlines-tree.png" alt="元素树中嵌套在 TextBlock 下的 Run，其中一个被选中"><span class="cap">Run 是 TextBlock 的子节点 —— 无论写在 XAML 里还是代码里重建 —— 像任何元素一样可以选中。</span></div>
<ul><li>Run 与 Span 在两种树模式下都作为 TextBlock 的子节点出现，嵌套与标记完全一致。</li>
<li>XAML 写的还是运行时建的都一样 —— <code>Inlines.Add(new Run(…))</code> 进入同一棵逻辑树，代码从数据拼出的行同样会被列出。树是快照：重建后按 ↻ Refresh。</li>
<li>选中一个 Run：完整的 Properties，配常规编辑器与来源徽标 —— 包括附加的 <code>TextElement.*</code> 家族（Foreground、FontWeight 等），应用设置或清除值的那一刻，本地↔继承的翻转清晰可见。</li>
<li><span class="kbd">Ctrl</span>+<span class="kbd">K</span> 按文本找 Run —— 输入你看到的字。</li>
<li>高亮与截图锚定到最近的可视祖先；<a href="#problems">Problems 扫描</a>也会走进内联绑定 —— 写在 Run 上的坏绑定同样被找到并揭示。</li></ul>
<div class="shot"><img src="assets/img/docs/inlines-foreground.png" alt="选中 Run 的 TextElement.Foreground，带本地值徽标"><span class="cap">应用给这个 Run 设了本地 Foreground —— ✏️ 徽标说明是本地值，不是从 TextBlock 继承的。</span></div>` },
      { id: 'applogs', t: '应用日志接入', html: `<p>Logs 面板自动捕获 Avalonia 的日志。一个公开 API 让你的应用把自己的事件也送进来：</p>
<pre><code>AvaDevTools.LogCapture.Publish(Avalonia.Logging.LogEventLevel.Error,
    <span class="s">"Deploy"</span>, <span class="s">"search-index build failed — container OOM (exit 137)"</span>);</code></pre>
<p>无需任何日志框架。条目进入 Logs 面板，可用级别 / 区域 / 文本过滤；错误还会成为 <a href="#problems">Problems</a>。可选参数：<code>source</code> 对象（让条目带上 inspect 链接）和 <code>exception</code>（以可读方式附加）。缓冲区是全局的 —— 在 DevTools 窗口打开之前发布的事件会在那里等你按 F12。低于捕获级别的事件（默认 Warning；<code>AVA_DEVTOOLS_LOG_LEVEL</code> 可调低）与其他日志一样被丢弃。</p>
<div class="shot"><img src="assets/img/docs/applogs-feed.png" alt="Logs 面板里应用自己的事件：一条错误和两条带区域的警告"><span class="cap">发布的事件在常规的级别 / 区域 / 文本过滤器下 —— 那条错误同时成了 Problem。</span></div>
<h3>Serilog</h3>
<p>约二十行的 sink 即可转发 Serilog 管道 —— 有两个同名的 LogEventLevel 枚举，因此要写全名：</p>
<pre><code><span class="k">using</span> Serilog.Core;
<span class="k">using</span> Serilog.Events;

<span class="k">sealed class</span> AvaDevToolsSink : ILogEventSink
{
    <span class="k">public void</span> Emit(LogEvent e) =&gt;
        AvaDevTools.LogCapture.Publish(
            e.Level <span class="k">switch</span>
            {
                LogEventLevel.Verbose     =&gt; Avalonia.Logging.LogEventLevel.Verbose,
                LogEventLevel.Debug       =&gt; Avalonia.Logging.LogEventLevel.Debug,
                LogEventLevel.Information =&gt; Avalonia.Logging.LogEventLevel.Information,
                LogEventLevel.Warning     =&gt; Avalonia.Logging.LogEventLevel.Warning,
                _                         =&gt; Avalonia.Logging.LogEventLevel.Error,
            },
            area: e.Properties.TryGetValue(<span class="s">"SourceContext"</span>, <span class="k">out var</span> ctx)
                ? ctx.ToString().Trim(<span class="s">'"'</span>) : <span class="s">"App"</span>,
            message: e.RenderMessage(),
            exception: e.Exception);
}

<span class="c">// Log.Logger = new LoggerConfiguration()
//     .WriteTo.Sink(new AvaDevToolsSink()).CreateLogger();</span></code></pre>
<h3>Microsoft.Extensions.Logging</h3>
<p>约二十行的 provider 为 <code>ILogger&lt;T&gt;</code> 做同样的事：</p>
<pre><code><span class="k">using</span> Microsoft.Extensions.Logging;

<span class="k">sealed class</span> AvaDevToolsLoggerProvider : ILoggerProvider
{
    <span class="k">public</span> ILogger CreateLogger(<span class="k">string</span> category) =&gt; <span class="k">new</span> DevToolsLogger(category);
    <span class="k">public void</span> Dispose() { }

    <span class="k">sealed class</span> DevToolsLogger(<span class="k">string</span> category) : ILogger
    {
        <span class="k">public</span> IDisposable? BeginScope&lt;TState&gt;(TState state) <span class="k">where</span> TState : <span class="k">notnull</span> =&gt; <span class="k">null</span>;
        <span class="k">public bool</span> IsEnabled(LogLevel level) =&gt; level &gt;= LogLevel.Warning;

        <span class="k">public void</span> Log&lt;TState&gt;(LogLevel level, EventId id, TState state,
            Exception? exception, Func&lt;TState, Exception?, <span class="k">string</span>&gt; formatter) =&gt;
            AvaDevTools.LogCapture.Publish(
                level &gt;= LogLevel.Error ? Avalonia.Logging.LogEventLevel.Error
                : level == LogLevel.Warning ? Avalonia.Logging.LogEventLevel.Warning
                : Avalonia.Logging.LogEventLevel.Information,
                category, formatter(state, exception), exception: exception);
    }
}

<span class="c">// builder.Logging.AddProvider(new AvaDevToolsLoggerProvider());</span></code></pre>
<p class="tip"><b>提示：</b>若 AvaDevTools 仅在 Debug 引用，请用 <code>#if DEBUG</code> 包住适配器 —— Release 下这些调用随之消失。</p>` },
      { id: 'hold', t: '❄ 定格瞬间（Hold）', html: `<p>瞬态 UI 最难检查：DevTools 一夺焦点浮出菜单就关闭，指针一离开悬停样式就消失。<b>Hold</b> 把这一切冻结 —— 打开的菜单、悬停状态，都能像普通 UI 一样从容检查。</p>
<h3>第 1 步：冻结瞬间</h3>
<ol class="steps"><li>让应用进入你关心的状态 —— 打开菜单、悬停控件、等工具提示出现。</li>
<li><em>在应用中</em>按 <span class="kbd">Shift</span>+<span class="kbd">F12</span>。</li>
<li>横幅确认 hold 已生效。DevTools 未打开时会自动为你打开。</li></ol>
<div class="shot"><img src="assets/img/docs/hold-held.png" alt="应用带着 ❄ Moment held 横幅，菜单被冻结在打开状态"><span class="cap">你在 DevTools 里工作时菜单保持打开 —— 横幅提醒 hold 正在生效。</span></div>
<p>幕后机制：所有打开的弹出层都禁用 light dismiss —— 即使应用逻辑把某个关掉，hold 也会重新打开它；指针下元素链的伪类（<code>:pointerover</code>、<code>:pressed</code>、<code>:focus</code> 等）在框架清除时会被重新断言。</p>
<h3>第 2 步：检查被冻结的场景</h3>
<p>树折叠到被冻结的场景：弹出层宿主、工具提示宿主及其所有者，每个都带冰蓝 ❄ 徽标和点状下划线。被冻结的弹出层就是普通树内容 —— 走进去、拾取、高亮、检查。</p>
<div class="shot"><img src="assets/img/docs/hold-tree.png" alt="元素树上被冻结的弹出层及其宿主带有 ❄ 徽标"><span class="cap">被冻结的弹出层与宿主带 ❄ 徽标 —— 按 ↻ 后像普通元素一样走进去。</span></div>
<p class="tip"><b>提示：</b>纯悬停的 hold 会替你选中指针下的样式化元素，并直接打开 Styles 选项卡。</p>
<h3>第 3 步：释放</h3>
<p>一切原子释放 —— 在应用中按 <span class="kbd">Esc</span>、工具栏 ❄ 开关或关闭 DevTools。每个被强制的值都从台账中恢复；自检确保完全还原。</p>
<h3>来不及按手势？❄ 按钮会倒计时</h3>
<p>点进 DevTools 的那一刻，应用的弹出层已经关掉了 —— 所以 ❄ 工具栏按钮无法当场冻结。它改为弹出选择：<b>5 秒 / 10 秒 / 30 秒 / 自定义</b>。</p>
<div class="shot"><img src="assets/img/docs/hold-chooser.png" alt="❄ 按钮的选择菜单：Unfreeze、预设与自定义倒计时"><span class="cap">选一个延时 —— 自定义时长会被记住，成为一键预设。</span></div>
<p>焦点交还应用，横幅开始倒计时，你重新布置场景 —— 再次打开菜单、悬停控件 —— hold 自行启动。应用内的手势仍是即时通道。</p>
<div class="shot"><img src="assets/img/docs/hold-countdown.png" alt="实时应用上方的倒计时横幅：Freezing in 2 — set the scene"><span class="cap">"❄ Freezing in 2…" —— 布置好场景，倒计时结束 hold 即生效。</span></div>
<h3>Pin states（固定伪类）</h3>
<p>Styles 选项卡的 <b>📌 Pin states</b> 面板无需改动应用逻辑即可强制伪类：它扫描元素应用的样式，只列出它们真正响应的状态 —— <code>:disabled</code>、<code>:focus</code>，以及主题定义的任意自定义状态。</p>
<div class="shot"><img src="assets/img/docs/hold-pinstates.png" alt="Pin states 面板列出 :pointerover、:pressed、:focus 等状态"><span class="cap">只列出元素真正响应的状态 —— ● 标记当前激活的。</span></div>
<p>被固定的元素在树行上有 📌；固定与 ❄ 共用恢复台账，释放即全部还原。</p>` },
      { id: 'tree', t: '智能树检查器', html: `<p>树面板是只读的「代码编辑器」视图：元素渲染为语法着色的伪 XAML 行（<code>&lt;Button x:Name="Save" Classes="primary"&gt;</code>），带折叠箭头、缩进参考线和实时 <b>Size</b> 列（元素变化时闪烁）。两种模式与 Avalonia 完全一致：<b>Visual tree</b>（<code>GetVisualChildren</code>，默认）和 <b>Logical tree</b>（<code>GetLogicalChildren</code>）。整棵树实时跟随应用 —— 见<a href="#livetree">实时树</a>。</p>
<h3>第 1 步：拾取元素</h3>
<ol class="steps"><li>点 <b>⌖</b> 后在应用中拾取 —— 或直接在应用上按住 <span class="kbd">Ctrl</span>+<span class="kbd">Shift</span>。</li>
<li>树重建为紧凑视图：窗口、路径上的用户控件、拥有所选模板部件的控件，以及元素本身。</li></ol>
<div class="shot"><img src="assets/img/docs/tree-compact.png" alt="紧凑树：MainWindow、⋯ 9 levels 芯片、被拾取的元素"><span class="cap">中间所有包装元素折叠成 <code>⋯ N levels</code> 芯片 —— 深树只剩几行。</span></div>
<h3>第 2 步：只展开你需要的</h3>
<p>单击芯片会弹出隐藏元素列表（同样语法着色）—— 选择一个就只显示它：<code>⋯ 7 levels</code> 变为 <code>⋯ N</code> + 元素 + <code>⋯ M</code>。双击展开整个芯片。</p>
<div class="shot"><img src="assets/img/docs/tree-chip.png" alt="芯片选择器列出被隐藏的包装元素"><span class="cap">点芯片，从隐藏链中挑一个元素 —— 其余保持折叠。</span></div>
<p><b>Alt+↑/↓</b> 逐级跳到父/子元素，每次只展开一个隐藏级别（选中行显示 ▲▼ 按钮，👁 眼睛表示该步会展开隐藏内容）。<b>Delete</b> 把选中元素折回芯片，相邻芯片自动合并。</p>
<h3>第 3 步：用菜单塑形树</h3>
<p>右键菜单读起来像 Word 的菜单：每个动作一枚单色图标、标签按图标列对齐、快捷键排在手势列，大块的组收进 <b>Ancestors</b>、<b>Descendants</b>、<b>Element</b> 与 <b>Copy</b> 子菜单 —— 祖先在前，符合树先上后下的阅读顺序。</p>
<div class="shot"><img src="assets/img/docs/tree-menu.png" alt="树的右键菜单：Ancestors、Descendants、折叠、隐藏、Focus、Scope 与复制操作"><span class="cap">塑形树的一切都在这个菜单里 —— 一级/全部、折叠成 ⋯、保留视图、隐藏、Focus、Scope、复制。</span></div>
<h3>Focus 与 Scope</h3>
<p><b>Focus</b>（F）折叠所选元素路径之外的一切；Esc 恢复。<b>Scope</b>（S）把任意元素设为树根 —— 带可点击面包屑、上一级按钮，Esc 退出。拾取 scope 之外的元素会自动退出。</p>
<h3>键盘</h3>
<table><tr><th>按键</th><th>动作</th></tr><tr><td><code>↑ ↓</code></td><td>移动选择</td></tr><tr><td><code>← →</code></td><td>折叠 / 展开，跳到父级 / 第一个子级</td></tr><tr><td><code>Space</code></td><td>切换折叠</td></tr><tr><td><code>Enter</code></td><td>展开芯片 · 打开属性</td></tr><tr><td><code>Alt+↑ / Alt+↓</code></td><td>逐级跳到父/子元素，只展开一个隐藏级别</td></tr><tr><td><code>Delete</code></td><td>把元素隐藏进 ⋯ 芯片</td></tr><tr><td><code>Ctrl+↑ / Ctrl+↓</code></td><td>结构父级 / 子级（多个时弹出选择）</td></tr><tr><td><code>Ctrl+← / Ctrl+→</code></td><td>上一个 / 下一个兄弟元素</td></tr><tr><td><code>Shift+→</code></td><td>显示所有级别</td></tr><tr><td><code>Shift+←</code></td><td>把后代折叠成 ⋯</td></tr><tr><td><code>Shift+↓</code></td><td>折叠后代，保留视图</td></tr><tr><td><code>Shift+↑</code></td><td>折叠祖先，保留视图</td></tr><tr><td><code>Ctrl+Shift+↑</code></td><td>折叠祖先 —— 全部</td></tr><tr><td><code>Ctrl+Shift+↓</code></td><td>折叠后代，保留一级</td></tr><tr><td><code>F / S / Esc</code></td><td>Focus / Scope / 退出</td></tr><tr><td><code>Ctrl+F, F3</code></td><td>搜索，下一个匹配</td></tr><tr><td><code>Ctrl+C / Ctrl+Shift+C / Ctrl+E</code></td><td>复制路径 / 复制为 XAML / 在编辑器打开</td></tr></table>` },
      { id: 'tracking', t: '值追踪与置顶属性', html: `<p>「我的 DataContext 在哪里断了？」—— 通常要在元素间点上一个小时。值追踪一屏作答：按任意属性的值给整棵树着色，一眼看出它在哪里变了。</p>
<h3>第 1 步：开始追踪</h3>
<p>悬停 Properties 选项卡中的任意行，会出现两个按钮：<b>⊙ track</b> 和 <b>📌 pin</b>。点 <b>⊙</b>。</p>
<div class="shot"><img src="assets/img/docs/track-buttons.png" alt="悬停时的属性行，值旁边显示 ⊙ track 按钮"><span class="cap">悬停行即出现 ⊙ track 按钮 —— 这里是 DataContext。</span></div>
<h3>第 2 步：读这棵着色的树</h3>
<p>每个元素获得一条边栏色带和下划线 —— <em>相同值 = 相同颜色</em>。字符串和值类型按相等性比较；引用值（ViewModel！）按实例比较，标注为 <code>OrbitViewModel #1</code> 这样的名字。<code>null</code> 和「无此属性」各有独立分组。折叠的 <code>⋯</code> 芯片最多叠放三种其隐藏内容的颜色 —— 什么都藏不住。</p>
<div class="shot"><img src="assets/img/docs/track-legend.png" alt="按 DataContext 着色的树与实时统计每组的图例"><span class="cap">树下方的图例实时统计每个分组。</span></div>
<p>运行中的应用改变了值 —— 即使在屏幕外或折叠芯片内 —— 也会在 250&nbsp;毫秒内重新分类。（普通 CLR 属性没有变更通知，需 ↻ Refresh 后重新分类。）</p>
<h3>第 3 步：Fold to changes</h3>
<p><b>Fold to changes</b>（图例中的按钮）把树折叠到追踪值与父级不同的那些元素 —— 断点一屏尽收。✕ 停止追踪。</p>
<div class="shot"><img src="assets/img/docs/track-fold.png" alt="树折叠到被追踪的 DataContext 发生变化的元素"><span class="cap">只留下值发生变化的元素 —— 丢了 DataContext 的卡片一眼可见。</span></div>
<h3>置顶你关注的属性</h3>
<p><b>📌 pin</b> 把属性放进列表顶部的 <b>Pinned</b> 分组；其余属性收在「Show more」后面。按名称生效（把 <code>Text</code> 固定一次，对所有元素类型都固定），所有 DevTools 窗口共享，并按用户持久保存。</p>
<div class="shot"><img src="assets/img/docs/track-pinned.png" alt="Properties 列表顶部的 Pinned 分组，下方是 Show 234 more properties"><span class="cap">你关注的属性始终在顶部；其余 234 个收在「Show more」后面。</span></div>` },
      { id: 'layout', t: 'Layout：为什么是这个尺寸？', html: `<p>一个元素宽 349 像素，屏幕上却没有任何东西告诉你这是谁决定的。<b>Layout</b> 标签页展示经典的可交互盒模型 —— 然后一步一步解释这个尺寸。</p>
<h3>读盒模型</h3>
<p>margin / border / padding 逐边可编辑，随控件重新布局实时更新。下方是尺寸、min/max、desired 与 bounds —— 以及 <b>3×3 对齐面板</b>，一键设置水平与垂直对齐；<b>Stretch H</b> / <b>Stretch V</b> 按轴切换拉伸。</p>
<div class="shot"><img src="assets/img/docs/layout-box.png" alt="可交互盒模型：可编辑的 margin、border、padding、对齐面板与尺寸摘要"><span class="cap">编辑任意区带或点击对齐面板 —— 运行中的应用立即跟上。</span></div>
<h3>「Why this size?」的四个步骤</h3>
<p>Avalonia 按固定顺序确定元素尺寸，卡片逐步讲述：<b>1. 父级给出约束</b> —— 从上传下来的限制（垂直 StackPanel 提供无限高度，Grid 单元格提供自己的槽位）；<b>2. 元素提出期望</b> —— 为内容测量出的大小；<b>3. 应用约束</b> —— Width/Height 与 Min/Max 对测量值的钳制；<b>4. 对齐安放</b> —— Stretch、Center 或靠边如何使用剩余空间。</p>
<div class="shot"><img src="assets/img/docs/layout-card.png" alt="Why this size? 卡片讲述四个布局步骤，每个轴一个结论"><span class="cap">每个轴都有指出决定因素的结论 —— 这里宽度由 Stretch 填满父级槽位决定，高度由内容决定。</span></div>
<p>起决定作用的属性显示为徽章 —— 点击即可看到<em>该值在哪里被设置</em>，与 Properties 标签页相同的来源卡片。若由父级决定，其名称直接链接到树中。</p>
<p class="tip"><b>提示：</b>经典陷阱都有提示：Auto 行里的 Stretch、忽略对齐的 Canvas、StackPanel 的堆叠轴。</p>
<h3>对齐面板</h3>
<p>盒模型视图中的 3×3 面板一键设置对齐；<b>Stretch H</b> / <b>Stretch V</b> 按轴切换拉伸。修改立即生效 —— 配合解释卡片，你能看到尺寸如何反应、结论如何就地更新。</p>` },
      { id: 'inspector', t: '检查任何值', html: `<p>Properties 面板里的 ViewModel 通常只是一个类型名。实例检查器把它打开 —— 而且同一张卡片服务整个工具：Properties 中的每个<b>引用值</b>都在值列显示 🔍，时间线上提到的每个实例（事件参数、新旧值、绑定路径来源、ViewModel）也以同样方式打开。</p>
<h3>第 1 步：深入一个值</h3>
<p>点 🔍，卡片通过反射实时读取<b>属性与字段</b>（抛异常的 getter 显示为 ⚠），上方是类型名与完整类型名。嵌套对象与集合可继续深入 —— 卡片以浮出层叠放，返回的路径始终敞开。</p>
<div class="shot"><img src="assets/img/story/e03.png" alt="DataContext 行深入为实时的 DeploymentViewModel 卡片"><span class="cap">DataContext 打开为实时卡片 —— 嵌套对象与集合继续深入。</span></div>
<p>在任意卡片上，<b>👁 observe</b> 把 ViewModel 加入时间线观察列表，<b>C# source</b> 在编辑器中打开类型声明。</p>
<h3>第 2 步：搜索并固定关键成员</h3>
<ul><li><b>搜索</b> —— 成员超过十个的卡片会出现过滤框，同时匹配成员名<em>和</em>值文本。</li>
<li><b>Show more</b> —— 长成员列表收在「show N more」链接后面，而不是一墙的行。</li>
<li><b>按类型固定</b> —— 悬停某行即可固定：有固定成员的类型打开时<em>只显示它们</em>，其余收在「show all N」后面。固定按具体类型生效，持续到应用会话结束。</li></ul>
<div class="shot"><img src="assets/img/story/e04.png" alt="重新打开的卡片只显示三个被固定的成员，附 show all 链接"><span class="cap">有固定成员的类型打开时只显示它们 —— 其余一键展开。</span></div>
<h3>安全的设计</h3>
<p>值在卡片打开时读取，实例以弱引用持有 —— 检查不会延长你对象的生命周期。</p>` },
      { id: 'timeline', t: '时间线', html: `<p><b>Timeline</b> 选项卡把路由事件、属性变化、ViewModel 通知、焦点变化与绑定错误交织成一条按时间排序的流 —— 「滑块动了、VM 通知了、绑定写入了值」读起来是三条相邻的行，而不是三个各自为政的工具。</p>
<h3>第 1 步：建立观察列表</h3>
<p>观察元素即可记录其属性变化和子树中的路由事件。即使观察列表为空，也能看到焦点变化和绑定诊断。</p>
<ol class="steps"><li>在树中右键元素 → <b>Observe in Timeline</b>（或 <b>Observe DataContext</b>）。</li>
<li>选择 <b>＋ whole app</b> 或 <b>＋ whole window</b> 扩大观察范围。</li>
<li>或在任意检查器卡片中点 👁。</li></ol>
<h3>第 2 步：读这条流</h3>
<div class="shot"><img src="assets/img/docs/tl-feed.png" alt="读懂柱状图"><span class="cap">柱高表示该时间段内符合筛选条件的记录数。色块与 Origin 标签颜色一致。悬停即可查看各来源的数量。</span></div>
<h4>选择要采集的事件</h4>
<p>观察控件后，打开 Capture events。Common 选择常见操作，All 还会采集指针移动等高频事件。注册新事件后，重新打开选择器即可看到它们。</p>
<p><b>UI</b> 表示 Avalonia 内置元素，<b>App</b> 表示应用程序集定义的类型，<b>Custom</b> 表示独立控件库中的类型。<b>VM</b> 表示属性通知，<b>System</b> 包括焦点、绑定诊断和性能记录，<b>Agent</b> 表示智能体注入的输入。内置按钮即使调用应用编写的处理程序，仍标为 UI。</p>
<h4>查找事件</h4>
<p>打开 <b>All activity</b>，选择 <b>Events only</b>、<b>Handled events</b>、<b>Unhandled events</b> 或单独勾选活动类型。每个关键词都要匹配同一条记录，字段可以不同。试试 <b>UI click</b>、<b>VM throttle</b> 或处理程序名称。搜索范围包括路由节点、参数类型和已记录的调用栈。在搜索框中按 Escape 可清空文字。</p>
<p>单击柱条或向任意方向拖动。新增记录不会改变所选时间范围。<b>Clear range</b> 只清除时间筛选，<b>Reset</b> 清除所有显示筛选条件，采集设置保持不变。悬停查看图标含义。</p>
<div class="shot"><img src="assets/img/docs/tl-range.png" alt="选中第一组活动"><span class="cap">拖过第一组柱条，列表中只剩四条记录，包括一条绑定警告和一次点击。Clear range 会保留搜索和活动筛选条件。</span></div>
<ul><li><b>⚡ 事件</b> —— 从注册表中挑选的路由事件（Common 预设自动启用），来源位于被观察元素的子树内。</li>
<li><b>◆ 属性变化</b> —— 被观察元素的 styled / attached / direct 属性：old → new、优先级，值来自绑定时标注 <em>⇠ binding</em>。高频属性（Bounds、IsPointerOver 等）默认隐藏，除非勾选 "Noisy"。</li>
<li><b>↻ 通知</b> —— 被观察 ViewModel 的 <code>INotifyPropertyChanged</code>，附带最新值。</li>
<li><b>◉ 焦点</b> —— 应用中的每次焦点变化，无需任何观察列表：谁失去焦点、谁得到焦点。</li>
<li><b>⚠ 绑定错误</b> —— 直接来自 Avalonia 日志。</li></ul>
<p>当 VM 通知引发绑定更新时，属性行会标注其原因：<em>↞ TelemetryViewModel.Throttle</em>。</p>
<h3>第 3 步：打开细节</h3>
<p>点击任意行。事件显示路由方向、来源以及事件经过的可视链 —— 每个元素都可点击。属性变化显示种类、优先级、元数据默认值；对绑定属性还有<b>完整的绑定</b>：路径上每一步的实时来源与值、转换器及参数、fallback 与字符串格式 —— 每次打开面板都实时重读；MultiBinding 递归展开。</p>
<div class="shot"><img src="assets/img/docs/tl-binding.png" alt="绑定属性变化的细节面板：新旧值、原因与绑定逐步展开"><span class="cap">来自绑定的变化带着它的原因和完整的绑定 —— 每一步都有实时来源与值。</span></div>
<p><b>🔍 打开实例检查器</b>：时间线上任何实例 —— 事件参数、新旧值、路径来源、转换器、ViewModel：见<a href="#inspector">检查任何值</a>。所有对象以弱引用持有 —— 时间线不会延长你对象的生命周期。</p>
<h3>谁处理了它？</h3>
<p>当路由被逐跳捕获时，事件细节会按实际运行展示：每个参与元素按访问顺序排列，每一跳上订阅的处理器逐一点名 —— <code>MainWindow.OnSave</code> —— 每个都带跳到声明类源码的链接。从不设置 <code>Handled</code> 的普通 <code>Click=</code> 方法同样会被点名；真正设置了 <code>Handled</code> 的那一跳用 ⚑ 标记。</p>
<div class="shot"><img src="assets/img/docs/route-handlers.png" alt="点击事件的细节：走过每个元素的路由，处理器 MainWindow.OnDeployClick 带文件与行号"><span class="cap">路由按实际运行展示：Deploy 按钮那一跳运行 MainWindow.OnDeployClick —— file:line 链接直达方法。</span></div>
<h3>焦点的故事</h3>
<p>焦点变化始终被捕获 —— 无需观察列表。◉ 行显示谁失去焦点、谁得到焦点，与引发这次移动的点击和事件交织在一起。</p>
<div class="shot"><img src="assets/img/docs/tl-focus.png" alt="时间线上的焦点行与 GotFocus、LostFocus 事件及 Button.Click 交织"><span class="cap">Focus (none) → Slider → Button —— 引发它的点击就夹在中间。</span></div>
<p>状态栏始终显示当前焦点元素（点击即在树中选中），<b>follow</b> 开关让树一路跟随，并在应用中画出焦点环。</p>
<div class="shot"><img src="assets/img/docs/tl-status.png" alt="状态栏显示当前焦点元素，旁边是 follow 开关"><span class="cap">状态栏永远回答「现在焦点在谁那里？」</span></div>
<p>Pause 暂停捕获，泳道与文本过滤流内容，记录有上限并批量渲染，安静时段显示为 <code>⋯ +N s</code> 标记。</p>` },
      { id: 'cause', t: '原因捕获：是谁改的', html: `<p>值不对时，问题从来不是「它是什么」，而是<em>谁把它设成这样</em>。传统答案是每命中一次下一个断点：停下、读栈、继续、再停。Timeline 工具栏上的 <b>Cause</b> 会为观察列表放行的每一行记录调用栈 —— 属性变化、视图模型通知、路由事件 —— 而且是在真正引发它的那个线程上记录。复现一次，然后按顺序把每个「凶手」读完。</p>
<h3>第 1 步。打开它，然后复现</h3>
<ol class="steps"><li>把元素加入观察列表（见 <a href="#timeline">Timeline</a>）。</li>
<li>保持 <b>Cause</b> 打开 —— 它是工具栏开关，<span class="kbd">Ctrl</span>+<span class="kbd">K</span> 里也有，因为藏在某个选项卡工具栏上的复选框是找不到的。</li>
<li>把那件事做一次。什么都不会停下、不会暂停；应用照常全速运行。</li></ol>
<h3>第 2 步。直接从行里读出凶手</h3>
<p>每一行都就地写出引发它的应用方法 —— <code>MainWindow.OnDeployClick</code> —— 于是二十条变化的信息流是二十个答案，而不是二十个新问题。</p>
<h3>第 3 步。展开调用栈</h3>
<p>详情卡列出整条栈，每一帧都带跳转源码的链接。只有<em>你的</em>帧会被命名：DevTools 自己的管道按程序集和命名空间双重丢弃（因此以源码方式内嵌的副本会隐藏自己，而不会连宿主一起隐藏），两个应用帧之间的框架调用折叠成一个计数 —— <code>⋯ 26 framework frames</code> —— 让预算花在你写的代码上。栈上完全没有应用代码的变化会如实这么说，而不是甩给你一堵框架墙。</p>
<div class="shot"><img src="assets/img/docs/cause-stack.png" alt="变化详情卡与原因调用栈：MainWindow.OnDeployClick、26 framework frames、Program.Main"><span class="cap">在应用自己的按钮上点一下：行里写出处理方法，卡片提供整条调用栈 —— 每一帧一个链接。</span></div>
<p class="tip">捕获时不解析文件与行号 —— 在正在改值的线程上读 PDB，代价比栈回溯本身高出几个数量级。卡片会在你打开它时才解析。</p>
<h3>Break next：需要局部变量时的升级手段</h3>
<p>读栈能一次性回答所有命中的「谁改的」。落到 IDE 的活栈上则能<em>带着局部变量</em>回答。<b>Break next</b> 就在 Cause 旁边，只为一次变化装填，并在中断前自行解除 —— 继续执行不会再次停下，脱离的调试器也不会留下陷阱。装填状态带颜色，因为这个开关是故意冻结应用的。</p>
<p class="tip">没有附加调试器时按钮是禁用的，并说明原因。没有调试器的 <code>Debugger.Break()</code> 会抛出未处理断点，在 Unix 上直接杀掉进程 —— 那是调试辅助的反面。</p>` },
      { id: 'perf', t: 'Perf 泳道', html: `<p>卡顿作为悬浮在应用之上的一个数字是读不懂的，但放在它前一刻触发的通知旁边就一目了然。<b>Perf</b> 开关会对运行中的应用计量，并把慢的那些归入与事件、变化、通知同一条时间线。这个「放在哪里」就是功能本身。</p>
<h3>它计量什么</h3>
<ul><li><b>帧节奏</b> —— 合成器两帧之间实际用了多久，取自公开的 request-animation-frame 循环。</li>
<li><b>布局过程</b> —— 一次 measure/arrange 用了多久，以及为的是什么。</li></ul>
<p>慢条目带着耗时落进信息流；工具栏上的迷你折线保留最近的形状。经典的图形叠加层依然在，适合你确实想要窗口之上那张图的时候。</p>
<div class="shot"><img src="assets/img/docs/perf-lane.png" alt="Perf 泳道：38.7 毫秒的布局过程与 363.6 毫秒的帧，就落在引发它们的点击之后"><span class="cap">计量进行中 —— 慢的布局过程和慢帧落进同一条信息流，就在引发它们的点击之后。</span></div>
<h3>这里的「慢」是什么意思</h3>
<p>慢是相对于显示器实际维持的预算来衡量的 —— 取最近间隔的<em>中位数</em>，绝不用平均值，这样一次 300 毫秒的卡顿就无法重新定义「正常」。迷你折线固定在三档预算上也是同一个理由：平静的应用应当看起来平静，而不是被自动缩放成一场大戏。</p>
<p class="tip">开启计量会让渲染循环保持跳动，因此完全空闲的应用不会闲得那么彻底。这一点写在提示里而不是埋起来：测量本身有代价，假装没有就会让这些数字变成谎言。</p>` },
      { id: 'session', t: '把复现留下来：录制、检查、重放', html: `<p>六步之深的 bug，只在你愿意一遍遍走那六步时才是可复现的。<b>Session</b> 选项卡替你把它们记下来 —— 应用收到的一切，你的和智能体的一样 —— 趁"该成立的"还成立时把它冻住，之后再整段重放：在窗口里，或者在没人看着的构建机上。</p>
<h3>第 1 步：录制</h3>
<ol class="steps"><li>打开 <b>Session</b> 选项卡，按 <b>⏺ Record</b>。</li>
<li>照常用应用。点击、拖拽、滚动、按键、输入的文本和焦点变化会随着发生逐条进入列表，各自带着到达的那一秒。</li>
<li>按 <b>■ Stop</b>。</li></ol>
<p>一个步骤按你给它起的名字来称呼它的元素：先 <code>x:Name</code>，再是类型加它显示的文本，再是路径 —— 全都保留，所以重放能说出自己是按哪一个匹配上的。按下还会保留它落在元素内部的<em>位置</em>：在按钮上这是细节，在滑块上这就是整个手势。</p>
<div class="shot"><img src="assets/img/docs/session-record.png" alt="有人在用应用，Session 选项卡正在填满"><span class="cap">录制中。应用收到了什么，按顺序，各自带着到达的时刻。</span></div>
<h3>第 2 步：把该成立的冻住</h3>
<ol class="steps"><li>录制时，在树里选中一个元素。</li>
<li>按 <b>✓ Check…</b> —— 菜单就用此刻的这个元素搭出来：它存在、它已消失，或某个属性正持有它此刻持有的值。</li>
<li>挑一条，它就作为一个步骤进入会话。</li></ol>
<p>有两个检查是不用你开口就加上的，因为人们忘掉的正是它们：<a href="#problems">Problems</a> 里没有新东西，以及没有新的绑定错误。</p>
<div class="shot"><img src="assets/img/docs/session-replay.png" alt="一次全绿的会话重放"><span class="cap">通过的重放：三个动作，一条趁值还在屏幕上写下的检查，加上两条白送的。</span></div>
<h3>第 3 步：重放</h3>
<ol class="steps"><li>按 <b>▶ Replay</b>，选节奏：全速、按录制时的速度、四倍速，或按一次 <b>Next</b> 走一步。</li>
<li>每一步都作为真实输入进入，走的是智能体点击所走的同一条路 —— 所以一个步骤会因同样诚实的理由被拒绝：被遮住、被禁用、不见了。</li>
<li>第一处分岔就停下，说出是哪一步、为什么，把那一刻的截图写在会话文件旁边，并在树里选中失败的元素。</li></ol>
<div class="shot"><img src="assets/img/docs/session-diverged.png" alt="重放停在第一处分岔，并给出原因"><span class="cap">录制与现在之间，应用变了：按钮被禁用，于是这次点击被拒绝，而不是被算作做到了。</span></div>
<h3>第 4 步：留住它，并在 CI 里跑</h3>
<p>Save 把会话按框里的路径写成 JSON —— 这份文件该待在仓库里，紧挨着它复现的那个 bug。Open 再把它读回来。</p>
<p>在构建机上，启动时把它交给应用：</p>
<pre><code>AVA_DEVTOOLS_REPLAY=repro/deploy-stays-disabled.json ./MyApp</code></pre>
<p>应用起来之后它就重放，每步打印一行 PASS/FAIL —— 与自测打印的是同样的行 —— 全部重放完退出 0，出现分岔退出 1，文件本身有问题退出 2。中间不需要一个测试项目。</p>
<h3>通过 MCP</h3>
<p>智能体用 <code>record_session</code>、<code>check_that</code> 和 <code>replay_session</code> 造出同一件产物：一边干活一边录，顺路把期望说出来，最后留下一个人能直接跑的文件。<code>replay_session</code> 会对应用动手，所以和其余动手的工具一样要等<a href="#mcpinput">输入许可</a>。</p>
<p class="tip">敲进掩码输入框的文本，只记下"敲了文本"这件事，绝不记下敲的是什么 —— 重放会拒绝这一步，而不是送出一个错的东西。</p>` },
      { id: 'property-editors', t: "属性编辑器", html: `<h3>颜色和渐变</h3><p>点击颜色矩形任意位置打开编辑器。纯色显示对比清晰的黑色或白色十六进制标签；渐变显示颜色预览，省略长十六进制列表。棋盘格表示透明度。</p><p>对于线性渐变，拖动 S 和 E 设置端点，拖动旋转手柄改变方向，沿线移动色标。右侧 Start 和 End 各有独立的 X/Y 百分比字段。S 对应位置 0，E 对应 1，色标可位于两者之间。画布下方的 Copy XAML 复制当前坐标、色标和 Spread。添加色标时画布保持在顶部。径向画刷提供 Center、Origin 和 Radius X/Y；锥形画刷提供 Center 和 Angle。</p><h3>绑定流程</h3><p>点击绑定值字段的任意位置。字段内的 ⊙ 或 Ctrl+Space 打开属性搜索；输入时也会补全。列表显示名称、当前值和类型。源标题显示类名、运行时实例哈希及实例检查放大镜。</p><p>流程图通过 Convert、Target null、String format 和 Fallback 将值传到组件属性。动画线显示方向；出错时路径变红并显示详情。TwoWay 有独立 ConvertBack 路径。编辑现有组件值并按 Enter 或 Test 测试返回更新，包括 OneWayToSource；尚未应用的返回流程实验会先应用再测试。</p><p>转换器值来自实际计算。需要时 Capture values 应用实验并记录转换；动画不会调用转换器。未应用更改标记为 Preview。Apply binding 安装实验，Reset original 恢复原始绑定。组件节点已经显示结果。选择转换器后，向下滚动到流程图下方编辑 Converter parameter。</p><div class="shot"><img src="assets/img/story/editors-binding.png" alt="显示实际转换值的 TwoWay 流程图"><span class="cap">编辑组件值测试返回路径。</span></div><h3>MultiBinding</h3><p>共享同一源实例的绑定按类名、实例哈希和检查器分组。不同实例即使值相等也分别显示。输入索引保持子绑定的原始顺序。父转换器有多个输入和一个 Out；集合仍是单个输出值，长输出可换行。</p><p>父选择器仅接受 IMultiValueConverter，普通子绑定使用 IValueConverter。两者都发现应用实现、资源实例和 Avalonia 标准转换器。需要构造参数的类型须使用现有实例。用 ⊙ 或 Ctrl+Space 打开名称筛选器。Identity 不调用转换器，直接传递当前值。没有父转换器时，String format 可使用索引输入；有转换器时，格式应用到它的单个结果。</p><div class="shot"><img src="assets/img/story/editors-multibinding.png" alt="具有两个输入和一个输出的 MultiBinding"><span class="cap">JoinTextConverter 将 ReleaseName 与 Version 合为一个值。</span></div><p>选择子绑定行，在源矩形上方打开紧凑浮动流程图。目标显示父转换器输入的索引和值。可独立编辑子绑定路径、转换器、转换器参数、空值、格式和回退。Close 保留草稿，父编辑器的 Apply binding 一次应用所有子绑定修改。支持添加、删除及嵌套 MultiBinding。</p><div class="shot"><img src="assets/img/story/editors-binding-input.png" alt="以转换器输入为目标的紧凑子绑定流程图"><span class="cap">每个子绑定都有独立转换和回退阶段。</span></div><h3>属性定义链接</h3><p>Source 弹窗定位属性自身的 XAML 特性或属性元素，并高亮定义行，包括 MultiBinding。统一蓝色 Open in editor 按钮打开对应文件和行。源文件须在本地可用。可识别的运行时代码赋值显示 Code candidate；运行时值不保存赋值调用位置。实例检查器对可用 C# 源码使用同一按钮。</p><div class="shot"><img src="assets/img/story/editors-binding-source.png" alt="Source 弹窗中的 MultiBinding XAML 定义"><span class="cap">在编辑器中打开准确的 XAML 行。</span></div><h3>Thickness 和预览</h3><p>Thickness 输入框围绕内容矩形排列。Enter 提交当前边并选择下一输入框。桌面显示预览默认隐藏，可用预览按钮打开；手机预览默认显示。</p><p>绑定实验在当前进程中运行。不支持的表达式和 direct 属性绑定只读。MultiBinding 支持 OneWay 和 OneTime。关闭 DevTools 会恢复原始绑定。</p>` },
      { id: 'tabs', t: '选项卡', html: `<h3>Properties（属性）</h3>
<ul><li><a href="#property-editors">属性编辑器</a>: 颜色预览、渐变几何与 Copy XAML、绑定实验，以及 Thickness 四边编辑。 按源分组的 MultiBinding 输入、子绑定独立流程图、按接口筛选的转换器，以及 XAML 属性定义链接。</li>
<li>Styled、direct、attached（按 📎 所有者分组）以及普通 CLR 属性。</li>
<li>悬停属性行可见 <b>⊙ track</b> 与 <b>📌 pin</b> —— 见<a href="#tracking">值追踪与置顶属性</a>。</li>
<li>类型化编辑器：复选框、枚举下拉、分段开关、带取色器的色板、等宽文本框（Enter 提交，Escape 还原）。渐变画刷打开<b>渐变编辑器</b> —— 色标、几何参数、spread 模式、实时预览。</li>
<li>引用值显示 🔍 —— 值在<a href="#inspector">实例检查器</a>中打开。</li>
<li><strong>Source 列</strong>：∅ 默认 · ✏️ 手动设置 · 🎨 样式 · ⧉ 模板 · ⇡ 继承。点击徽标可查看该值<em>在哪里、如何</em>被设置 —— 包括样式的 setter、file:line 和高亮 XAML 片段；对绑定则显示绑定标记并可跳到 ViewModel 成员。</li>
<li>点击属性名可查看元数据（声明者、默认值、是否继承）、复制名称/值、以及它在你代码中的声明位置。</li>
<li>列宽可调 —— 在表头之间拖动即可。</li></ul>
<div class="shot"><img src="assets/img/docs/props-source.png" alt="来自样式的 Background 的来源弹窗：样式、setter 与优先级"><span class="cap">点击 Source 徽标，弹窗说出样式、setter 以及它住在哪里。</span></div>
<h3>Layout（布局）</h3><ul><li>可交互盒模型、3×3 对齐面板与「Why this size?」解释卡片 —— 见 <a href="#layout">Layout：为什么是这个尺寸？</a>。</li></ul>
<h3>Styles（样式）</h3><ul><li>所有生效的值帧 —— 控件主题、带选择器的样式、模板与本地值 —— 含 setter、优先级与激活状态。</li>
<li>标题栏显示元素的完整选择器（<code>Type#name.classes</code>，含 <code>/template/</code> 链）并附复制按钮；setter 过滤器把值帧缩小到匹配的 setter 并展开幸存者。</li>
<li>编辑以实时本地覆盖生效（浏览器 DevTools 语义）；本地值带 ✕ 清除按钮。</li>
<li><b>📌 Pin states</b> —— 无需改动应用逻辑即可强制 <code>:disabled</code>、<code>:focus</code> 或元素样式响应的任意自定义伪类。见 <a href="#hold">❄ 定格瞬间</a>。</li>
<li>元素与每个样式都有 file:line 链接；⟨⟩/▤/{} 徽章可打开代码预览。</li></ul>
<h3>3D</h3><ul><li>基于实时快照纹理的 3D 分层视图。拖动旋转、滚轮缩放、点击图层即在树中选中。</li>
<li>粒度：<em>Visual · merged</em>（折叠包装层）、<em>Visual · all</em> 或 <em>Logical</em>。"Reset view" 复位相机。</li><li><b>Own paint</b> 只用前面没有任何图层遮住的那些像素给每张卡片贴图，于是父元素不再重复画它孩子的画面；<b>Depth</b> 撑开整叠，<b>Opacity</b> 让远端淡下去。</li></ul>
<div class="shot"><img src="assets/img/docs/view-3d.png" alt="窗口可视图层的 3D 分层视图"><span class="cap">实时窗口的 158 个图层，可旋转 —— 点击任意图层即在树中选中。</span></div>
<h3>Timeline（时间线）</h3><ul><li>搜索来源和处理程序，在彩色柱状图上拖选时段，查看活动高峰期间发生的事件。</li><li>事件、属性变化、VM 通知、焦点变化与绑定错误汇入一条流，范围由观察列表决定 —— 带因果链接、绑定逐步展开与实例检查器。见<a href="#timeline">时间线</a>。</li>
<li>紫色的 <b>⌁ Input</b> 泳道装着智能体对应用做过的事 —— 它注入的每一次点击、按键和拖动，就排在这些操作引起的变化上方。见<a href="#mcpinput">MCP 输入：点击、键入、拖动</a>。</li></ul>
<h3>Problems（问题）</h3><ul><li>只列坏掉的 —— 绑定失败、error 日志 —— 错误在警告之前，每条带原因、树内 reveal 链接与完整绑定链。Scan now 抓住在 DevTools 打开前就失败的绑定。见 <a href="#problems">Problems 面板</a>。</li></ul>
<h3>MCP Server</h3><ul><li>端点在听的时候才有这个选项卡，停了就随之消失：在听什么、用哪个端口、以什么名字，把本应用注册给智能体的那一行命令，以及每个工具各自被调用了多少次 —— 失败的另算。凡是会写入应用的工具 —— 点击键入的、冻结的、以及改变环境的那一个 —— 在列表里都标着 <b>⌁</b>，因此不必把名字背下来，也能看清智能体可能做过什么。启停开关、端口和三道许可都在 ⚙ 卡片的 MCP 页。见 <a href="#mcp">让智能体看看</a>。</li></ul>
<h3>Logs（日志）</h3><ul><li>时间、级别和类别按列对齐，长消息在消息列内换行。若要查看较低级别的消息，请在重现问题前调低采集阈值。</li><li>实时 Avalonia 日志，支持暂停、级别、区域与文本过滤。默认捕获 Warning 及以上。工具自身产生的日志会被丢弃、UI 批量刷新 —— 不会出现反馈循环卡死。</li>
<li><code>LogCapture.Publish</code> 把应用自己的事件送进此面板 —— 见<a href="#applogs">应用日志接入</a>。</li></ul>
<h3>Session</h3><ul><li>记录应用收到的东西，趁"该成立的"还成立时把它冻住，然后重放 —— 在窗口里有四种节奏，或在构建机上无窗口运行。第一处分岔会停下整次运行，给出原因、截图，并在树里选中该元素。见<a href="#session">把复现留下来：录制、检查、重放</a>。</li></ul>
<h3>Variants</h3><ul><li>挑一个属性，挑一个值，按 Add —— 主题、文字缩放、窗口尺寸、文字方向、语言 —— 然后按 <b>Check variants</b>，应用就会在清单上的每一个值下被重新读一遍，只报变差的部分，并把一切放回原样。每条轴都会说明自己改变什么，并列出它的几个值；清单记在这个应用名下，应用也可以注册自己的轴。</li><li>结果有三种读法 —— 按变体、按「变体 / 问题 / 元素」的表格，或者一次一个问题、截图填满面板 —— 而 <b>Save as PDF</b> 把整次运行连同图片一起带出选项卡。发现会并入 Problems 面板的 <b>Variants</b> 类别。见<a href="#conditions">它只在你的条件下才好看</a>。</li></ul>` },
      { id: 'capture', t: '截图与缺陷报告', html: `<p>「发我一张截图和 XAML 路径」在这里是一次点击 —— 元素、它的 bounds 和与默认值不同的属性，随图片一起上路。</p>
<h3>第 1 步：选择要复制的内容</h3>
<p><b>📷 工具栏按钮</b>两次点击即可 —— <em>Copy screenshot</em> 或 <em>Copy report (screenshot + XAML)</em> —— 捕获选中元素或整个窗口。同样的操作也在树右键菜单的 <b>Copy ▸</b> 下：<b>Path</b>（<span class="kbd">Ctrl+C</span>）、<b>As XAML</b>（<span class="kbd">Ctrl+Shift+C</span>）、<b>Screenshot</b> 与 <b>As bug report</b>。</p>
<div class="shot"><img src="assets/img/docs/capture-chooser.png" alt="📷 选择器：Copy screenshot，或 Copy report — screenshot + XAML"><span class="cap">两次点击：只要图片，或图片加一份可读报告。</span></div>
<h3>第 2 步：随处粘贴</h3>
<p><b>Copy as bug report</b> 把元素的 DPI 精确 PNG <em>加上</em>可读报告 —— 伪 XAML 路径、bounds、与默认值不同的属性 —— 以三种格式同时放进剪贴板：富文本目标（如邮件撰写窗口）把截图和细节一起粘贴，仅图像目标得到 PNG，纯文本目标得到 markdown。贴进 issue，读起来是报告，不是谜语。</p>
<p class="tip"><b>提示：</b>配合 <a href="#hold">❄ Hold</a>，弹出层和悬停状态也能捕获。</p>` },
      { id: 'source', t: '在你的 IDE 中打开源码', html: `<p>源弹窗和实例检查器统一使用蓝色 Open in editor 按钮。属性源弹窗识别 XAML 特性和属性元素，包括 MultiBinding，并高亮定义行。运行时赋值只有在找到可识别匹配时才显示 Code candidate；值本身不保存调用位置。见<a href="#property-editors">属性编辑器</a>。</p><p>DevTools 里凡是点名代码的地方都链接到它：Properties 的来源徽标、样式及其 setter、绑定路径、时间线上的处理器、问题行。点击 file:line 链接，文件就在你自己的 IDE 里、停在那一行打开 —— Rider、VS Code 和 Visual Studio 在 Windows、macOS 和 Linux 上都会被自动找到。</p>
<h3>IDE 怎么选</h3>
<ol class="steps"><li>设置了 <code>AVA_DEVTOOLS_EDITOR</code> 命令模板？它永远优先。</li>
<li>其次是选择器里记住的选择。</li>
<li>再次是启动你应用的那个 IDE：从 Rider 运行，点一个链接，文件就落回同一个 Rider 窗口，一个问题都不问。</li>
<li>然后是已经在运行的 IDE，或唯一安装的那个。</li>
<li>只有真正含糊不清时，选择器才会出现。</li></ol>
<pre><code>AVA_DEVTOOLS_EDITOR=<span class="s">"code --goto {file}:{line}"</span></code></pre>
<h3>装了好几个 IDE？选一次就够</h3>
<div class="shot"><img src="assets/img/docs/editor-chooser.png" alt="点击链接处的选择器：检测到的 IDE 带版本号，正在运行的有标记，Remember my choice 预先勾选"><span class="cap">每个检测到的 IDE 带版本号，◉ running 标出正在运行的 —— 选择会被记住，Shift+点击随时唤回。</span></div>
<p>每个检测到的 IDE 一行 —— 显示版本，<b>◉ running</b> 标记运行中的 —— 外加系统默认。<b>Remember my choice</b> 预先勾选，下一次点击不再发问。<span class="kbd">Shift</span>+点击任何编辑器链接可随时唤回选择器，记没记住都行。</p>
<h3>复用运行中的 IDE，绝不开第二份</h3>
<p>已经打开的 IDE 会在自己的窗口里收到文件 —— 永远不会启动第二个实例。Rider 和 VS Code 自带的 goto 命令把文件送进包含它的项目所在的窗口：项目 A 和项目 B 并排开着时，来自被调试应用的链接会落进正确的那个。Visual Studio 每个解决方案一个进程 —— DevTools 会询问每个运行中的实例谁的解决方案包含该文件并送到那里，优先选正在调试你应用的那个。IDE 还在启动时连点两次链接，也只会开一个实例，不是两个。</p>
<h3>位置从哪里来</h3>
<p>XAML 位置来自编译器的 <code>AvaloniaXamlCreateSourceInfo</code>（Avalonia 12 在 Debug 构建中默认开启）。C# 类型 —— ViewModel、事件处理器 —— 通过在解决方案目录中搜索定位；自动探测不够时设置 <code>AVA_DEVTOOLS_SRC_ROOT</code>。编译进主题程序集的 Fluent 样式在磁盘上没有源码 —— 弹窗会显示反射信息，并给出与你的 Avalonia 版本匹配的 “View theme XAML on GitHub” 链接。</p>` },
      { id: 'mcp', t: '让智能体来看（MCP）', html: `<p>值得看的应用，是那个<em>已经在运行</em>、出错的状态还留在屏幕上的应用。DevTools 可以把这个应用交给编码智能体：一个 <a href="https://modelcontextprotocol.io">Model Context Protocol</a> 端点，进程内、只监听回环、不主动开启 —— 默认<b>只读</b>，点击与输入在<a href="#mcpinput">第二道开关</a>之后，由你自己打开。</p>
<p>「进程内」是关键。进程外的检查器只能通过协议请应用描述自己；而这个<em>就是</em>应用本身，所以列出控件的那同一次调用，也能把它渲染出来、读出设定其宽度的优先级、引用它记录的绑定错误 —— 中间没有任何序列化边界。本文档里的每个选项卡都是某个从不需要窗口的引擎之上的一层视图，智能体直接调用那些引擎。它读到的答案和你看到的一模一样。</p>
<h3>第 1 步。打开它</h3>
<p>打开 DevTools，打开 ⚙ 卡片并切到它的 <b>MCP</b> 页：一个开关启停端点，旁边的输入框设置端口。开着的时候就有 <b>MCP Server</b> 选项卡，它顶部那行说明当前在听什么 —— <code>● MyApp-avadevtools — listening on http://127.0.0.1:5171/</code>。这个选择按本机保存，下次启动依然生效。</p>
<p>如果想在窗口打开之前服务器就已经起来：</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });</code></pre>
<p>或者不改代码，用 <code>AVA_DEVTOOLS_MCP=1</code> 启动应用。它会打印一次自己的位置：</p>
<pre><code>MCP server MyApp-avadevtools (read-only) listening on http://127.0.0.1:5171/</code></pre>
<p><code>McpPort</code> 或 <code>AVA_DEVTOOLS_MCP_PORT</code> 可改端口。功能关闭时这里不运行、不分配、不监听 —— 这就是它闲置时的全部成本。</p>
<h3>第 2 步。把客户端指过来</h3>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p>这个键由你决定；服务器自报的名字是 <code>&lt;程序集名&gt;-avadevtools</code>。同时开着的两个应用（各自一个端口）在智能体的工具列表里不会混作一团。</p>
<p>传输用 Streamable HTTP 而不是 stdio，这是有意的：stdio 要求客户端自己启动应用，而值得检查的恰恰是你自己启动、刚刚弄坏的那一个。任何会说 HTTP 的 MCP 客户端都可以；服务器会用客户端发起时所用的协议方言回应 <code>initialize</code>，因此固定在旧规范上的客户端不会因为一个版本字符串被拒之门外。</p>
<p>试一下并不需要智能体 —— 端点就是 POST 上的普通 JSON-RPC：</p>
<pre><code>curl -s http://127.0.0.1:5171/ -H <span class="s">'Content-Type: application/json'</span> \
  -d <span class="s">'{"jsonrpc":"2.0","id":1,"method":"tools/call",
       "params":{"name":"list_windows","arguments":{}}}'</span></code></pre>
<h3>第 3 步。读回答</h3>
<p>每条回复都是为「按 token 付费的读者」塑形的文本：树是带缩进的行而不是嵌套 JSON，值会截断，每一行都以下一次调用要用的元素 id 开头。</p>
<pre><code>#1 MainWindow <span class="s">"Orbit — deployment console"</span> 1080x600  [main]
#5 Button #DeployButton .primary 349x34
#11 Run #StatusRun  <span class="s">"idle"</span></code></pre>
<ul><li><b>id 是弱引用发放的。</b>调试工具绝不该成为某个控件活着的原因；元素已消失的 id 会如实告知，而不是回答一具遗体的情况。</li>
<li><b>一切都在 UI 线程上执行。</b>树不是线程安全的，与它竞争的工具会报出从未存在过的状态。</li>
<li><b>繁忙的应用会直说。</b>如果 UI 线程一分钟内没有响应 —— 弹出了模态框，或者被调试器停住了 —— 调用会明确返回这一点，而不是把智能体丢在一个死掉的套接字上。</li></ul>
<h3>它能做什么、不能做什么</h3>
<ul><li><b>只监听回环</b>，而且这不是一个配置项：它绑定到 0.0.0.0 的那天，就是一个调试辅助变成隔壁工位读你屏幕的手段的那天。<code>Origin</code> 头同样会检查，因此浏览器页面无法通过 DNS 重绑定摸到它。</li>
<li><b>二十九个工具里有十八个是纯读。</b>它们不注入任何输入，不写任何应用属性，不运行任何处理器。它们不需要确认流程，因为没有什么需要确认。</li>
<li><b>两个工具冻结瞬时状态，需要第二道开关。</b><code>hold</code> 和 <code>pin_class</code> 让弹出层保持打开、强制伪类 —— 这是没有指针的一方查看悬停状态的唯一途径。除非 ⚙ 卡片 MCP 页里的 <b>Allow freezing</b> 勾选框、<code>McpAllowHold</code> 或 <code>AVA_DEVTOOLS_MCP_HOLD=1</code> 另有说法，否则它们是关的；它们只改变瞬时 UI 状态，每次保持都带一个自动释放的期限，保持期间应用会显示横幅，应用里按 <span class="kbd">Esc</span> 同样能释放。</li>
<li><b>一个工具在其他变体下读应用，等的是自己那道许可。</b><code>run_variants</code> 一边看一边写应用自己的属性 —— 主题变体、主题发出的字号、窗口宽度、文字流向 —— 所以你的处理器会跑；它又在 <code>finally</code> 里把每一项都放回去，检查抛异常时也一样。它不注入任何输入，也不按下任何东西，所以它等的既不是冻结开关，也不是输入许可，而是 <b>Allow other variants</b>：<code>McpAllowVariants</code> 或 <code>AVA_DEVTOOLS_MCP_VARIANTS=1</code>。它找到的东西会当场进开发者的 Problems 面板；见<a href="#conditions">它只在你的条件下才好看</a>。</li>
<li><b>八个工具会对应用动手，各有自己的开关。</b><code>click</code>、<code>hover</code>、<code>drag</code>、<code>scroll</code>、<code>press_key</code>、<code>type_text</code> 和 <code>focus_element</code> 会运行你的处理器，而你的处理器能做你的应用能做的一切，<code>replay_session</code> 则把整段录好的会话重放一遍 —— 所以它们等的是自己那道许可，而不是冻结那道。不主动开启；见<a href="#mcpinput">MCP 输入：点击、键入、拖动</a>。</li>
<li><b>它只归还自己拿走的。</b>智能体的保持只会自动释放智能体自己发起的那部分：之后你自己按 <span class="kbd">Shift</span>+<span class="kbd">F12</span>，期限不会把你的保持一并撤掉。</li></ul>
<p class="tip">和 DevTools 的其余部分一样，只在 Debug 里发布。端点在任何构建里都默认关闭，但一个在 Release 中根本不附加 DevTools 的应用，就不可能意外地把它开起来。</p>` },
      { id: 'mcpconnect', t: '接到 Claude Code 或 Codex', html: `<p>端点只在你的应用运行期间存在，所以顺序始终不变：启动应用、打开服务器、把智能体指过去。它注册的名字是 <code>&lt;程序集名&gt;-avadevtools</code> —— 这也是你在客户端列表里会看到的名字。</p>
<h3>第 1 步。带着服务器启动应用</h3>
<ol class="steps"><li>运行你的应用，按 <span class="kbd">F12</span>。</li>
<li>打开 ⚙ 卡片的 <b>MCP</b> 页，勾上 <b>Serve MCP on loopback</b>。</li>
<li>复制 <em>Point your agent at it</em> 下面那段 —— 里面已经是正确的名字和端口。</li></ol>
<div class="shot"><img src="assets/img/docs/mcp-settings.png" alt="设置卡片的 MCP 页：开关、端口和三道许可，下面一行说明当前在听什么"><span class="cap">⚙ → MCP：要设置的都在这里，别的都不在 —— 开关、端口、冻结、变体与输入三道许可，外加一行结果。</span></div>
<div class="shot"><img src="assets/img/docs/mcp-tab.png" alt="MCP Server 选项卡：在听什么，以及每个工具各被调用了多少次"><span class="cap">端点在，这个选项卡才在：二十九个工具，以及智能体对每一个究竟问过多少次。横杠表示从没碰过；琥珀色的数字里含失败调用；标着 ⌁ 的会写入应用，没标的只会读。</span></div>
<h3>第 2a 步。Claude Code</h3>
<pre><code>claude mcp add --transport http myapp-avadevtools http://127.0.0.1:5171/</code></pre>
<p>作用域决定谁能用到它。<code>--scope local</code>（默认）是这个项目、只给你自己；<code>--scope project</code> 会在仓库根目录写一个 <code>.mcp.json</code>，参与这个应用的每个人都拿到同一条配置；<code>--scope user</code> 是这台机器上的所有项目。写进去的就是选项卡里显示的那段 JSON：</p>
<pre><code>{ <span class="s">"mcpServers"</span>: { <span class="s">"myapp-avadevtools"</span>: { <span class="s">"type"</span>: <span class="s">"http"</span>, <span class="s">"url"</span>: <span class="s">"http://127.0.0.1:5171/"</span> } } }</code></pre>
<p><code>claude mcp list</code> 会告诉你是否连上；会话里的 <code>/mcp</code> 会列出它找到的工具。然后用大白话问 —— <em>哪个元素显示着「Deploy」，它为什么是这个宽度？</em> —— 它就会对你眼前这个窗口调用 <code>find_elements</code> 和 <code>explain_layout</code>。</p>
<h3>第 2b 步。Codex</h3>
<p>⚙ 卡片也给了 Codex 一行 —— 它通过 <code>mcp-remote</code> 把端点桥接过去，这正是 stdio 客户端需要的：</p>
<pre><code>codex mcp add myapp-avadevtools -- npx -y mcp-remote http://127.0.0.1:5171/</code></pre>
<p>或者自己写进 <code>~/.codex/config.toml</code>：</p>
<pre><code>[mcp_servers.myapp-avadevtools]
url = <span class="s">"http://127.0.0.1:5171/"</span></code></pre>
<p>只会说 stdio 的 CLI 版本需要一座桥 —— <code>mcp-remote</code> 把这个端点变成 stdio 服务器，同样的办法对任何只支持 stdio 的客户端都有效：</p>
<pre><code>[mcp_servers.myapp-avadevtools]
command = <span class="s">"npx"</span>
args = [<span class="s">"-y"</span>, <span class="s">"mcp-remote"</span>, <span class="s">"http://127.0.0.1:5171/"</span>]</code></pre>
<h3>第 3 步。从应用这一侧确认</h3>
<p><b>MCP Server</b> 选项卡会数它已经回答过多少次：<code>7 call(s) served · last: get_tree 3s ago</code>，并且按工具分别计数 —— 于是能看出智能体真正在用哪几个、又有哪几个从没碰过。如果客户端说连上了而总数始终是空的，那它在跟另一个应用说话 —— 两头都查一下端口。</p>
<h3>同时开着两个应用</h3>
<p>给第二个应用自己的端口（⚙ 卡片 MCP 页上的 <b>Port</b> 框、<code>McpPort</code>，或 <code>AVA_DEVTOOLS_MCP_PORT</code>），然后作为第二条配置加进去。它们的名字本来就不同，智能体的工具列表依然清楚。</p>
<p class="tip">比应用先启动的客户端通常要重连之后才看得到工具 —— Claude Code 里的 <code>/mcp</code>，Codex 里开新会话。那是重连问题，不是配置问题。</p>` },
      { id: 'mcpmobile', t: '在 iOS 与 Android 上', html: `<p>端点运行在你的应用内部，所以应用在哪里运行，它就在哪里运行 —— iPhone 和 Android 手机也一样。每个工具都针对应用正在显示的视图作答：树、属性、问题、Timeline、截图、录制与回放、变体。手机本身上没有 DevTools 窗口：智能体通过端点来看，你则通过桌面上的窗口来看 —— 见<a href="#phone">手机应用的 DevTools</a>。</p>
<h3>第 1 步：在代码里打开</h3>
<p>手机应用不是从命令行启动的，所以代码里的选项才是可靠的开关。在设置主视图之前附加，和桌面端一样：</p>
<pre><code>#if DEBUG
this.AttachAvaDevTools(new DevToolsOptions { McpServer = true, McpAllowInput = true });
#endif</code></pre>
<h3>第 2 步：从电脑连过去</h3>
<p><b>iOS 模拟器。</b>模拟器与 Mac 共用网络，所以 <code>http://127.0.0.1:5171/</code> 直接可用。如果你更想用环境变量而不是代码，给变量加上 <code>SIMCTL_CHILD_</code> 前缀即可传进模拟器里的应用：</p>
<pre><code>SIMCTL_CHILD_AVA_DEVTOOLS_MCP=1 xcrun simctl launch booted com.example.myapp</code></pre>
<p><b>通过 USB 连接的 iPhone。</b>应用监听的是手机自己的回环地址，所以要经 USB 转发端口。libimobiledevice 里的 <code>iproxy</code> 可以做到：</p>
<pre><code>iproxy 5171:5171</code></pre>
<p><b>Android 模拟器或真机。</b>每次连接转发一次端口：</p>
<pre><code>adb forward tcp:5171 tcp:5171</code></pre>
<p>然后按<a href="#mcpconnect">接到 Claude Code 或 Codex</a>里的方式注册端点。服务器名取自你应用的程序集，和桌面端一样。</p>
<h3>触摸屏上有什么不同</h3>
<ul>
<li><b>click</b> 是轻点，<b>drag</b> 是手指拖动，<b>scroll</b> 是手指平移 —— 手势以拇指的方式到达你的控件。</li>
<li><b>hover</b> 会被拒绝，因为手指不会悬停。<b>pin_class</b> 配合 <code>:pointerover</code> 仍能显示悬停样式。</li>
<li><b>F12</b> 和 <b>Shift+F12</b> 什么也不打开 —— 手机上没有窗口，这两个键留给你的应用。</li>
<li><b>list_windows</b> 列出视图的根以及它承载的内容。</li>
<li><b>Window size</b> 轴会拒绝：手机上视图的尺寸由操作系统决定。其他轴照常运行。</li>
</ul>
<p class="tip">在 Android 上，环境变量通过 <code>debug.mono.env</code> 传入，它最多只容纳 91 个字符 —— 够三个开关，不够四个。需要更多时请用代码里的选项。</p>` },
      { id: 'phone', t: '手机应用的 DevTools', html: `<p>桌面显示预览通过 preview 开关手动开启；手机预览默认开启。</p><p>在电脑上打开 DevTools，把它指向运行在 iPhone、Android 手机或模拟器上的应用。这就是你在桌面端使用的那个窗口，每个选项卡都能用：树、属性、样式、布局、3D、Timeline、问题、日志、会话和变体。</p>
<h3>第 1 步：在应用里打开端点</h3>
<p>手机应用通过<a href="#mcpmobile">智能体</a>使用的同一个回环端点提供数据：</p>
<pre><code>#if DEBUG
<span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span> });
#endif</code></pre>
<h3>第 2 步：连接</h3>
<p>启动任意一个挂载了 DevTools 的桌面应用，打开 DevTools，点工具栏上带手机图标的 <b>Connect</b> 按钮。列表按应用自己的名字列出每个有应答的应用：iOS 模拟器里的、USB 连接的 iPhone 上的、Android 模拟器或设备上的。选一个，就会为它打开一个 DevTools 窗口。无需端口转发 —— Connect 自己与 usbmuxd 和 adb 通信。</p>
<p class="tip">让应用保持在前台，手机保持解锁。iOS 会挂起后台应用，被挂起的应用会从列表中消失，直到再次打开。</p>
<h3>屏幕预览</h3>
<p>连接到手机的窗口会在树的左侧显示手机屏幕。点击其中任何地方即可选中那个元素 —— 点击只用于选择，绝不会传到应用里。选中的元素带轮廓，指针下的元素以虚线标出，画面大约每秒刷新一次。工具栏上带屏幕图标的按钮用来隐藏或显示预览；拖动它的边缘可以调整宽度。</p>
<p>想用手指选择，就按 <b>Pick</b> 再点手机。窗口会选中你点到的元素，高亮画在手机上。</p>
<div class="shot"><img src="assets/img/docs/phone-preview.png" alt="iPhone 上的 Orbit 控制台显示在树旁边的屏幕预览中，Deploy 按钮的文字已选中"><span class="cap">在预览上点一下，选中了按钮的文字：图上描出轮廓，树里同时选中。</span></div>
<p>连接到桌面应用的窗口没有预览：那个应用自己的窗口本来就在你的屏幕上。</p>
<h3>修改应用</h3>
<p>读取不需要任何额外设置。要从窗口修改应用，需要打开智能体做同样事情时所需的开关：</p>
<table>
<tr><th>要做的事</th><th>选项</th><th>或以此运行</th></tr>
<tr><td>编辑值、执行元素操作、重放会话</td><td><code>McpAllowInput</code></td><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td></tr>
<tr><td>❄ Hold 与固定状态</td><td><code>McpAllowHold</code></td><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td></tr>
<tr><td>运行变体</td><td><code>McpAllowVariants</code></td><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td></tr>
</table>
<p>开关关闭时，面板会说明它是只读的并给出开关名。如果应用里的 AvaDevTools 版本比窗口旧或新，Connect 会说明该更新哪个包。</p>` },
      { id: 'mcptools', t: '二十九个工具', html: `<p>二十九个工具，每一个都是某个选项卡已经在用的引擎之上薄薄的一层管道 —— 代码给自己定的规矩是：MCP 不拥有任何自己的检查逻辑。MCP 层里任何重新计算选项卡已算之物的代码都是 bug，因为同一个问题的两个答案正是这样开始分岔的。</p>
<p>十八个只看。两个冻结瞬时状态，等冻结许可。一个在其他变体下读应用，等它自己的许可。八个对应用动手，等<a href="#mcpinput">输入许可</a> —— 七个注入输入，一个把整段会话重放一遍。</p>
<h3>先找到方向</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>list_windows</code></td><td>哪些窗口开着，以及作为各自树根的 id。从这里开始。</td><td>—</td></tr>
<tr><td><code>get_tree</code></td><td>以缩进行呈现的树 —— 包含文本内联与打开的弹出层，模板内部折叠成占位符直到你要求展开。</td><td><code>elementId</code>、<code>depth</code>（默认 3，最大 12）、<code>mode</code>：important / logical / visual / accessibility</td></tr>
<tr><td><code>find_elements</code></td><td>按类型、<code>x:Name</code>、<code>.class</code> 或元素显示的文本查找 —— 与树里 <span class="kbd">Ctrl</span>+<span class="kbd">F</span> 用的是同一个匹配器。</td><td><code>query</code>、<code>limit</code></td></tr>
</table>
<h3>读懂一个元素</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>get_element</code></td><td>类型、名称、样式类、边界、真正被设置的属性及设置它们的优先级、附加属性、数据上下文，以及声明它的那一行 XAML。</td><td><code>elementId</code>、<code>allProperties</code></td></tr>
<tr><td><code>explain_layout</code></td><td>它为什么是这个尺寸：父级给了什么、元素要了什么、什么在钳制它、对齐又对剩余空间做了什么。</td><td><code>elementId</code></td></tr>
<tr><td><code>get_styles</code></td><td>作用于它的每条样式、模板与本地值，按优先级排列，逐条标明当前是否生效。</td><td><code>elementId</code>、<code>property</code></td></tr>
<tr><td><code>get_resources</code></td><td>从某个元素看得见的某个键的全部定义，按解析顺序排列，标出胜出者并列出被遮蔽的那些。</td><td><code>key</code>、<code>elementId</code>、<code>limit</code></td></tr>
<tr><td><code>inspect_object</code></td><td>挂在元素上的东西：数据上下文、那个视图模型的集合、集合里的对象。每个「还有内部」的成员都会连同抵达它的路径一起返回。</td><td><code>elementId</code>、<code>path</code>、<code>fields</code></td></tr>
</table>
<p class="tip"><code>get_element</code> 默认是纯读。<code>allProperties</code> 会额外收集该类型的公共 CLR 属性，而读取其中一个意味着调用应用自己的 getter —— 所以它需要显式索取，而不是背着你去做。<code>inspect_object</code> 按设计就会调用 getter；抛异常的 getter 会被如实报告，而不是藏起来。</p>
<h3>问「哪里坏了」</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>get_problems</code></td><td>失败的绑定、重复的资源键与无障碍发现，带元素、属性、大白话的原因和次数。智能体连上之前记录的问题也包含在内。</td><td><code>scan</code>、<code>limit</code></td></tr>
<tr><td><code>get_tab_order</code></td><td>键盘会走到哪里：Tab 依次访问的每一站、是否绕回起点、它永远到不了什么，以及它进去之后出不来的地方。</td><td><code>elementId</code></td></tr>
<tr><td><code>get_logs</code></td><td>最近的 Avalonia 日志条目，绑定错误也在其中 —— 沉默的 UI 故障通常在这里自己交代。</td><td><code>limit</code>、<code>minLevel</code></td></tr>
</table>
<p><code>get_tab_order</code> 是另一个智能体无从逼近的：它没有手指，而这个顺序也不在树里 —— 它属于框架，由散落在各个模板里的导航模式与 tab 索引算出。工具用 Avalonia 自己的导航器把 Tab 按遍整个窗口，报出焦点实际去了哪里。</p>
<p><code>scan: true</code> 是智能体用别的办法无从逼近的那一个：它扫遍树中每一条活的绑定，报出<em>此刻</em>坏掉的一切 —— 包括启动时无人观察就已失败的绑定，以及至今尚未被触发过的绑定。</p>
<h3>问「刚才发生了什么」</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>watch_element</code></td><td>开始记录：某元素的属性变化、其子树中的路由事件、其视图模型的通知，以及每一条背后的调用栈。省略元素则改为记录所有窗口的路由事件。</td><td><code>elementId</code>、<code>stop</code>、<code>cause</code>、<code>events</code>、<code>dataContext</code>、<code>noisy</code></td></tr>
<tr><td><code>get_timeline</code></td><td>自那以后按顺序发生的一切 —— 属性变化、事件、通知、焦点移动、绑定错误、慢帧 —— 每条都带引发它的调用栈。</td><td><code>elementId</code>、<code>lanes</code>、<code>limit</code>、<code>sinceSequence</code></td></tr>
</table>
<p>没有任何东西是事后补录的：先观察，再操作应用，然后读取。这套捕获属于 MCP 自己，而不是 Timeline 选项卡 —— 智能体的观察不该因为某个 DevTools 窗口被关掉而熄灭，也不该因为是否开着窗口而改变含义。<a href="#cause">原因捕获</a>在这里默认<em>开启</em>，因为智能体没有调试器可退守。用上一次回复里的序号轮询，就只会拿到新增的部分。</p>
<h3>看见它</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>screenshot</code></td><td>某个元素或整扇窗口的 PNG —— 用户真正在看的东西。</td><td><code>elementId</code></td></tr>
<tr><td><code>list_popups</code></td><td>此刻打开的每个弹出层、浮出控件、菜单和工具提示，带其内容的 id，以及是否有保持在撑着它们。</td><td>—</td></tr>
<tr><td><code>hold</code></td><td>冻结窗口的瞬时 UI 以便查看：弹出层与工具提示保持打开，悬停样式保持钉住。需要保持开关；会自动释放。</td><td><code>elementId</code>、<code>stop</code>、<code>seconds</code>（默认 120，最大 900）</td></tr>
<tr><td><code>pin_class</code></td><td>强制某个伪类 —— <code>:pointerover</code>、<code>:pressed</code>、<code>:checked</code>、<code>:disabled</code> —— 以便读取并截取该状态的样式。需要保持开关。</td><td><code>elementId</code>、<code>pseudoClass</code>、<code>pin</code></td></tr>
</table>
<p>瞬时 UI 对稍晚一刻拍下的树快照是不可见的，而智能体也没有指针去把菜单撑开。这三个工具，就是它查看那部分「只在有人交互时才存在」的界面的方式。</p>
<h3>动手</h3>
<p>这七个需要输入许可，每一个都作为真实的平台输入送进去 —— 那是什么意思、它又会拒绝什么，见<a href="#mcpinput">MCP 输入：点击、键入、拖动</a>。</p>
<table>
<tr><th>工具</th><th>做什么</th><th>参数</th></tr>
<tr><td><code>click</code></td><td>在人会点的地方点一个元素，并说出应用对此做了什么。</td><td><code>elementId</code>、<code>button</code>、<code>count</code>、<code>modifiers</code>、<code>x</code>、<code>y</code></td></tr>
<tr><td><code>hover</code></td><td>把指针移到元素上并停住 —— 应用自己的悬停处理器会跑，所以工具提示按它自己的延迟出现。</td><td><code>elementId</code>、<code>x</code>、<code>y</code></td></tr>
<tr><td><code>drag</code></td><td>按下、移动、松开 —— 滑块、分隔条、可重排的行。中间过程会一并送出，因为跟踪移动的控件会忽略单次跳跃。</td><td><code>elementId</code>、<code>toElementId</code>、<code>dx</code>、<code>dy</code>、<code>modifiers</code></td></tr>
<tr><td><code>scroll</code></td><td>在元素上滚动滚轮，并说出滚动偏移是否真的动了。</td><td><code>elementId</code>、<code>lines</code>、<code>horizontal</code>、<code>modifiers</code></td></tr>
<tr><td><code>press_key</code></td><td>一个键或组合键 —— Enter、Escape、Tab、Ctrl+A。快捷键绑定、访问键和隧道处理器都能看见它。</td><td><code>keys</code>、<code>elementId</code>、<code>repeat</code></td></tr>
<tr><td><code>type_text</code></td><td>把字符串作为文本输入敲进去，和输入法或粘贴产生的是同一种事件。</td><td><code>text</code>、<code>elementId</code></td></tr>
<tr><td><code>focus_element</code></td><td>不点击就给出键盘焦点 —— 像 Tab 会做的那样，但不必一路走过去。</td><td><code>elementId</code></td></tr>
</table>
<h3>等结果</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>wait_for</code></td><td>等到某个东西出现或消失，然后作答。纯观察 —— 不需要许可，也不改变任何东西。</td><td><code>query</code>、<code>elementId</code>、<code>gone</code>、<code>timeoutMs</code>（5000，最大 30000）</td></tr>
</table>
<p>打开对话框、发起加载或清空列表的那一次点击，总在引发它的调用之后才完成。<code>wait_for</code> 就是这个环怎么闭合的：循环轮询 <code>get_tree</code> 更慢、更费 token，而且仍然说不出它是<em>什么时候</em>到的。</p>
<h3>把复现留下来</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>record_session</code></td><td>开始记录应用收到的一切 —— 智能体自己的调用，以及旁边窗口里开发者的点击。停下来，会话就以步骤的形式返回；给了路径就写到那里。只是旁观：不需要许可。</td><td><code>stop</code>、<code>name</code>、<code>path</code></td></tr>
<tr><td><code>check_that</code></td><td>把一件"应该成立"的事说进正在进行的录制里。不给期望值时，就把属性此刻说的话冻住。</td><td><code>elementId</code>、<code>check</code>、<code>property</code>、<code>expect</code></td></tr>
<tr><td><code>replay_session</code></td><td>把录好的会话再对应用跑一遍，报出第一处分岔的步骤和原因。会动手，所以要等输入许可。</td><td><code>path</code>、<code>json</code></td></tr>
</table>
<p>这三个加在一起，就是智能体如何留下一份人能直接跑的东西 —— 见<a href="#session">把复现留下来：录制、检查、重放</a>。</p>
<h3>在其他变体下读它</h3>
<table>
<tr><th>工具</th><th>回答</th><th>参数</th></tr>
<tr><td><code>run_variants</code></td><td>在一个属性的一个值下重新读一遍应用 —— 一个属性都不点名，就是每个属性各取一个值 —— 只报变差的部分。它在观察时会写应用自己的属性，并把每一个都放回去，所以要等它自己的许可 —— 不注入任何输入，也不按下任何东西。点名一个不存在的轴，会得到全部轴以及各自可选值的清单。</td><td><code>axis</code>：theme / text / size / direction / language，或本应用注册的轴。<code>values</code>：["200"]、["1024x768"]、["de-DE"]</td></tr>
</table>
<p>一次调用就覆盖了截图回答不了的那些问题 —— 见<a href="#conditions">它只在你的条件下才好看</a>。它找到的东西同时会归入开发者的 Problems 面板：智能体的一次运行，不是关于别人应用的私下对话。</p>` },
      { id: 'mcpinput', t: 'MCP 输入：点击、键入、拖动', html: `<p>读能回答<em>它为什么这么宽</em>和<em>哪里坏了</em>。它永远回答不了<em>这个按钮到底能不能用</em>。那得把按钮按下去 —— 所以，在一道自己的开关之后，智能体可以按：七个工具，点击、悬停、拖动、滚动、按键、输入文本、移动焦点。</p>
<h3>这是真实输入，不是抄近路</h3>
<p>这里没有任何东西是在控件上直接抛事件。每个动作都构造成原始平台事件，穿过 Avalonia 自己的输入管理器 —— 和 macOS、X11、Windows 后端推进去的是同一扇门。命中测试决定打到谁，点击次数来自真实时间戳，指针捕获与 pointer-over 的表现和对人一样，而你的处理器之所以会跑，是因为输入<em>到达</em>了它们，不是因为被人调用。</p>
<p>可信的理由正在于此。一个在按钮上抛 <code>Click</code> 的智能体，并没有证明用户点得到这个按钮 —— 它可能压在对话框底下、被禁用，或者只有三个像素高。走正门意味着由框架决定会发生什么，而不是由工具决定。</p>
<h3>单独打开</h3>
<p>它和服务器分开、也和冻结许可分开，因为出错的性质不同：保持会自己复原，点击会跑你的代码。在 ⚙ 卡片的 MCP 页勾上 <b>Allow input (click, type, keys)</b> —— 它从下一次调用起生效，而不是下次启动，所以取消勾选能当场把智能体拦下。或者一开始就这样启动：</p>
<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions { McpServer = <span class="k">true</span>, McpAllowInput = <span class="k">true</span> });</code></pre>
<p>或用 <code>AVA_DEVTOOLS_MCP_INPUT=1</code> 运行。它打印的那一行会说明开着的是哪一半：</p>
<pre><code>MCP server MyApp-avadevtools (input allowed) listening on http://127.0.0.1:5199/</code></pre>
<p>没有许可时，这些动手的工具仍然列在清单里 —— 智能体应当知道自己能要什么 —— 而每一个的回答都会说明怎么打开它。所有只看的部分照常工作。</p>
<h3>回答是应用给出的判决</h3>
<p>一个只报「点了」的动作没什么价值。每个动作都会说出应用对此做了什么 —— 有没有人处理它、焦点去了哪里、什么打开或关上了、哪段文本变了、滚动偏移有没有动：</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  Clicked #2 Button #DeployButton at (871, 398). The application handled it.
  Focus moved from nothing to #2 Button #DeployButton.

<span class="k">wait_for</span> {<span class="s">"query"</span>: <span class="s">"deploying"</span>}

  There after 1 ms.
  #9 Run #StatusRun  <span class="s">"deploying 65%"</span></code></pre>
<p>「没有人处理」同样是一个回答，而且和「没送到」是两回事：</p>
<pre><code><span class="k">press_key</span> {<span class="s">"keys"</span>: <span class="s">"Ctrl+A"</span>}

  Pressed Ctrl+A, with focus on #10 TextBox #BuildFilter "orbit".
  Nothing in the application handled it — the input was delivered and no
  handler took it, which is a real answer: the control may have no handler
  for this.</code></pre>
<h3>它会拒绝，而不是假装</h3>
<p>危险的回答，是给一次什么也没做的点击回一句轻快的「点了」。每一种诚实地说不可能发生的情况，都用它自己的话作为错误拒绝掉：</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 2}

  #2 Button #DeployButton is at (871, 396), but what is on top there is
  #14 LightDismissOverlayLayer. A click would go to that, not to this.
  Something is covering the element — a dialog, a flyout, an overlay.</code></pre>
<p>元素被禁用、不可见、尺寸为零、滚出视野，或者压根不是一个矩形，都是一样：</p>
<pre><code><span class="k">click</span> {<span class="s">"elementId"</span>: 9}

  #9 Run #StatusRun is a text inline: it has no rectangle of its own to
  click. The element that renders it is #4 TextBlock.</code></pre>
<p>而会悄悄变成另一回事的输入，在送出之前就被拒绝：换行是键，不是文本，把它当文本敲进去会插入一个只有部分控件接受的控制字符：</p>
<pre><code><span class="k">type_text</span> {<span class="s">"elementId"</span>: 10, <span class="s">"text"</span>: <span class="s">"a\\nb"</span>}

  That string contains a newline or a tab. Those are keys, not text: type
  the line, then press_key Enter (or Tab).</code></pre>
<h3>它做过的一切都在时间线上</h3>
<p>注入的输入进入自己的泳道 <b>⌁ Input</b>，带着落点，以及命中测试真正找到的那个元素 —— 那通常是被点名元素的子元素，值得一看：</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"lanes"</span>: [<span class="s">"input"</span>]}

  1  15:02:54.246 input  ⌁ click #2 Button #DeployButton
                           agent click at (871, 398) · hit #3 TextBlock "Deploy to production"
  3  15:03:11.706 input  ⌁ type "orbit"
                           agent typed 5 character(s) into #10 TextBox #BuildFilter
  4  15:03:11.732 input  ⌁ key Ctrl+A
                           agent pressed Ctrl+A · focus was #10 TextBox #BuildFilter
 14  15:04:04.093 input  ⌁ drag #17 Slider #Throttle
                           agent drag at (485, 200) → (565, 200) · hit #24 Border #TrackBackground</code></pre>
<p>同样的行也出现在你面前的 <a href="#timeline">Timeline 选项卡</a>里，而不只在智能体自己的记录中。这正是要点：当智能体在你正盯着的应用上干活，它的点击必须出现在它引起的属性变化<em>上方</em>，否则那些事件就像凭空冒出来。这条泳道有自己的开关，所以要收起来也一样容易。</p>
<p>动作进行时，应用上方会有一枚紫色标记，说明对谁做了什么。它不接收点击，几秒后淡出，并且在截图渲染期间隐藏 —— 看着你窗口的智能体，该拍到的是你的应用，不是我们的浮层。</p>
<h3>它不会碰什么</h3>
<ul><li><b>DevTools 窗口永远不是目标。</b>被要求点它里面的东西时，工具会照实说明并且什么也不做。一个能驱动自己控件的工具，也能把自己的开关关掉。</li>
<li><b>操作系统的指针不会移动。</b>事件送进应用，而不是送到桌面上 —— 因此凡是归操作系统而不归你的应用管的（原生文件对话框、macOS 菜单栏、拖到另一个应用），都在它够不到的地方。</li>
<li><b>不重试，也不猜。</b>一次调用就是一个动作；做不到就如实上报，不会拿相邻的东西凑近似。</li>
<li><b>一次一个动作。</b>智能体并行发出的调用会依次排队，所以轻点永远不会落在拖动的半途，每条回复描述的也都是自己那个动作。</li></ul>
<p class="tip"><b>提示。</b><code>hover</code> 和 <code>pin_class</code> 不是同一个工具。<code>pin_class</code> 强制样式，让悬停状态可以在什么都不发生的情况下被读取；<code>hover</code> 是真的指针，控件自己的处理器会跑，工具提示按自己的延迟出现。前者用来看，后者用来试。</p>` },
      { id: 'mcpcases', t: 'MCP：五个真实案例', html: `<p>对示例应用的五次会话，原样照录。下面每一条回复都是工具真实打印出来的。重点不在于这些工具存在，而在于一个真实问题只需要这么少的几次调用。</p>
<h3>案例 1。approver 那一行是空的</h3>
<p>发布卡片显示 <code>status idle · window Fri 16:00 UTC · approver</code> —— 然后就没了。没有异常、没有红色、日志里也没有一行，因为「解析不到任何东西」的绑定，压根不是应用会听说的错误。</p>
<pre><code><span class="k">get_problems</span> {<span class="s">"scan"</span>: <span class="k">true</span>}

  Scanned 266 elements, 455 bindings.
  ERROR Binding  Run #2.Text
        'Aprover' resolves to nothing — the binding never produces a value
  ERROR Binding  TextBlock "LatencyReadout" #3.Text
        'LatencyTxt' resolves to nothing — the binding never produces a value</code></pre>
<p>扫描在一个 <code>Run</code> 上找到了它 —— TextBlock 内部的一段文本，它不是 Visual，传统检查器根本无法选中。接着去问绑定另一端的对象，它究竟提供了什么：</p>
<pre><code><span class="k">inspect_object</span> {<span class="s">"elementId"</span>: 2, <span class="s">"path"</span>: <span class="s">"DataContext"</span>}

  #2.DataContext  →  AvaDevTools.Demo.MainWindow+ReleaseStatus
  properties:
    Approver = on-call: mira
    DeployWindow = Fri 16:00 UTC</code></pre>
<p>视图模型写的是 <code>Approver</code>，XAML 写的是 <code>Aprover</code>。再一次调用就把它变成一处可改的代码：</p>
<pre><code><span class="k">get_element</span> {<span class="s">"elementId"</span>: 2}

  #2 Run
  parent: #9 TextBlock "DeployStatus"
  data context: AvaDevTools.Demo.MainWindow+ReleaseStatus
  declared at: MainWindow.axaml:309</code></pre>
<p>三次调用：缺陷、成因，以及要改的那一行。没有往应用里输入任何东西，也没有靠猜。</p>
<h3>案例 2。这段文字是谁写的？</h3>
<p>状态翻成了 <code>shipped</code>，没人承认设过它。没有调试器可用，智能体先观察，再发问：</p>
<pre><code><span class="k">watch_element</span> {<span class="s">"elementId"</span>: 11}

  Watching #11 Run "StatusRun".
  Recording: property changes on it, routed events in its subtree, and the call
  stack behind each one.
  Nothing is recorded retroactively — exercise the app, then call get_timeline.</code></pre>
<p>然后照常使用应用 —— 人点一下 Deploy，或者测试套件去点 —— 于是：</p>
<pre><code><span class="k">get_timeline</span> {<span class="s">"elementId"</span>: 11}

  11  property Run "StatusRun"  Text  idle → deploying 65%  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main
  12  property Run "StatusRun"  Foreground  #ff7c90be → #ff4dd8ff  [LocalValue]  #11
        stack: MainWindow.OnDeployClick  ←  ⋯ 26 framework frames  ←  Program.Main</code></pre>
<p>动手的那个方法，指名道姓，一次覆盖所有变化 —— 还有写入每个值的优先级，于是「样式干的」和「代码干的」永远不会混淆。把同一条信息流按父级 TextBlock 过滤，会看到同样这两行：内联属于树把它们挂在下面的那个元素。</p>
<h3>案例 3。它为什么是这个颜色？</h3>
<p>「它为什么是这个颜色」里藏着两个问题：哪个 setter 胜出，以及胜出者解析到了这个键的哪个定义。各一次调用：</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 10, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  #10 Button #DeployButton .primary 349x34
  ● Theme  [Style]  Button
      Background = DynamicResource ButtonBackground
  ● Style  [StyleTrigger]  MainWindow.axaml:23
      Background = Linear gradient, 2 stops: #ff6fa0ff → #ff3d6de8</code></pre>
<pre><code><span class="k">get_resources</span> {<span class="s">"key"</span>: <span class="s">"AccentBrush"</span>, <span class="s">"elementId"</span>: 10}

  ★ AccentBrush = #ff4dd8ff   in MainWindow
    AccentBrush = #ff5b8cff   in App   — shadowed</code></pre>
<p>窗口里的定义在其作用域内胜出，App 一级的被遮蔽 —— 这正是改 App.axaml 毫无效果的原因。即便没人问起这个键，<code>get_problems</code> 也会自己把这处重复标出来。</p>
<h3>案例 4。没有指针，怎么看悬停状态？</h3>
<p>智能体无法悬停，但它可以强制状态。钉住之前，主题里的悬停 setter 在场却未生效：</p>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ○ Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter   (not active right now)
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<pre><code><span class="k">pin_class</span> {<span class="s">"elementId"</span>: 18, <span class="s">"pseudoClass"</span>: <span class="s">":pointerover"</span>}

  #18 now holds :pointerover. It renders as if the pointer were there —
  screenshot it, then unpin. Puts itself back in 120s if you do not.</code></pre>
<pre><code><span class="k">get_styles</span> {<span class="s">"elementId"</span>: 19, <span class="s">"property"</span>: <span class="s">"Background"</span>}

  ● Style  [StyleTrigger]  ^:pointerover /template/ ContentPresenter#PART_ContentPresenter
      Background = DynamicResource ButtonBackgroundPointerOver</code></pre>
<p>同一行，现在生效了 —— 在伪类钉住期间调用 <code>screenshot</code>，截到的就是应用了该状态的元素。这个 setter 住在模板的 ContentPresenter 上而不是 Button 上，正属于那种「看见就明白、没看见永远猜不到」的事。</p>
<h3>案例 5。一看它就关掉的菜单</h3>
<p>浮出菜单开着而且位置偏了。你去导出树 —— 它已经没了：做别的动作这件事本身就把它关掉了。</p>
<pre><code><span class="k">list_popups</span> {}

  popup   #13  content #14 MenuFlyoutPresenter  in MainWindow

<span class="k">hold</span> {<span class="s">"seconds"</span>: 300}

  Holding MainWindow. 1 popup(s) and 0 tooltip(s) are held open, with the hover
  chain that produced them. Auto-releases in 300s — call hold again to extend,
  hold with stop to end it now. The app shows a banner while this lasts, and Esc
  in the app releases it too.

<span class="k">get_tree</span> {<span class="s">"elementId"</span>: 14, <span class="s">"depth"</span>: 3}

  #14 MenuFlyoutPresenter 192x119
    #15 Border #LayoutRoot 192x119
      #16 ScrollViewer 190x117
        #17 DockPanel 190x117</code></pre>
<p>现在这个弹出层就是树里普通的一部分：可以测量，可以用 <code>explain_layout</code> 解释，可以截图。<code>hold</code> 带 <code>stop</code> 把一切还回去；智能体若是忘了，期限会替它还。</p>` },
      { id: 'options', t: '选项', html: `<pre><code><span class="k">this</span>.AttachAvaDevTools(<span class="k">new</span> DevToolsOptions
{
    Gesture              = <span class="k">new</span> KeyGesture(Key.F11),                     <span class="c">// 默认：F12</span>
    HoldGesture          = <span class="k">new</span> KeyGesture(Key.F11, KeyModifiers.Shift), <span class="c">// ❄ hold — 默认：Shift+F12</span>
    HoldCountdownSeconds = 5,                                  <span class="c">// ❄ 按钮倒计时 — 默认：3</span>
    LiveTree             = <span class="k">false</span>,                              <span class="c">// 快照 + ↻，关闭实时树 —— 默认 true</span>
    ClassicPerWindowMode = <span class="k">true</span>,                               <span class="c">// 每窗口独立 DevTools —— 默认 false（每应用一个）</span>
    WindowSize           = <span class="k">new</span> Size(1280, 760),
    StayOnTop            = <span class="k">false</span>,                              <span class="c">// 默认：true</span>

    McpServer            = <span class="k">true</span>,                               <span class="c">// 开启只读 MCP 端点 —— 默认 false</span>
    McpPort              = 5171,                               <span class="c">// 仅 127.0.0.1 —— 默认 5171</span>
    McpAllowHold         = <span class="k">true</span>,                               <span class="c">// 允许智能体冻结弹出层 / 钉住 :pointerover —— 默认 false</span>
    McpAllowInput        = <span class="k">true</span>,                               <span class="c">// 允许智能体点击、输入和拖动 —— 默认 false</span>
    McpAllowVariants   = <span class="k">true</span>,                               <span class="c">// 允许智能体在其他变体下读它 —— 默认 false</span>
});</code></pre>
<p>在 Timeline 工具栏选择事件并筛选记录，无需设置启动选项。</p>
<p>五个 <code>Mcp*</code> 选项详见 <a href="#mcp">让智能体来看（MCP）</a>、<a href="#mcpinput">MCP 输入：点击、键入、拖动</a>与<a href="#conditions">它只在你的条件下才好看</a>。其余一切不索取即关闭或不存在；用户在 <a href="#settings">⚙ 设置卡</a>里保存的选择优先于代码传入的值。</p>` },
      { id: 'env', t: '环境变量', html: `<table>
<tr><th>变量</th><th>含义</th></tr>
<tr><td><code>AVA_DEVTOOLS_AUTO_OPEN=1</code></td><td>窗口加载时自动打开 DevTools。</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=3D</code></td><td>打开时预选某个选项卡（任意标签名）。</td></tr>
<tr><td><code>AVA_DEVTOOLS_TAB=Timeline</code></td><td>启动时直接打开 Timeline 选项卡。</td></tr>
<tr><td><code>AVA_DEVTOOLS_EDITOR</code></td><td>编辑器命令模板，支持 <code>{file}</code> / <code>{line}</code> —— 优先于 IDE 自动检测。</td></tr>
<tr><td><code>AVA_DEVTOOLS_SRC_ROOT</code></td><td>自动探测失败时的源码根目录。</td></tr>
<tr><td><code>AVA_DEVTOOLS_LOG_LEVEL=Verbose</code></td><td>日志捕获的初始级别。</td></tr>
<tr><td><code>AVA_DEVTOOLS_UPDATE_CHECK=0</code></td><td>关闭每日一次的新版本检查。</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP=1</code></td><td>在 127.0.0.1 上开启只读 <a href="#mcp">MCP 端点</a>。</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_PORT=5171</code></td><td>它使用的端口，默认 5171。</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_HOLD=1</code></td><td>额外允许 <code>hold</code> 与 <code>pin_class</code> —— 两个冻结瞬时状态的工具。</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_INPUT=1</code></td><td>额外允许七个<a href="#mcpinput">对应用动手</a>的工具 —— 点击、悬停、拖动、滚动、按键、文本、焦点。</td></tr>
<tr><td><code>AVA_DEVTOOLS_MCP_VARIANTS=1</code></td><td>额外允许 <code>run_variants</code> —— 在<a href="#conditions">其他变体下</a>读应用，并把它放回原样。</td></tr>
<tr><td><code>AVA_DEVTOOLS_REPLAY=repro.json</code></td><td>启动时重放这个<a href="#session">会话</a>，每步打印一行 PASS/FAIL，并以答案作为退出码。</td></tr>
</table>
<p class="tip">这五个 <code>MCP</code> 变量只是起始状态，不是最终决定：<a href="#settings">⚙ 卡片</a> MCP 页里的开关按机器保存，并且优先于它们。你在工具里关掉的端口，下次启动依然是关的，无论启动脚本导出了什么。</p>` },
      { id: 'limits', t: '限制', html: `<ul>
<li>时间线最多显示 2,000 条匹配记录。持续采集时，较早的记录可能被移出缓冲区。选择器只列出已注册的 Avalonia 路由事件，不包括普通 CLR 事件。所有者名和事件名均相同的事件共用一个选项。</li>
<li>绑定实验在当前进程中运行；不支持的表达式和 direct 属性绑定只读。MultiBinding 支持 OneWay 和 OneTime。源链接需要可用源文件；运行时赋值的 Code candidate 为尽力匹配。见<a href="#property-editors">属性编辑器</a>。</li>
<li>DevTools 窗口运行在桌面端。手机应用通过 <a href="#phone">Connect</a> 从桌面窗口检查，智能体则通过 <a href="#mcpmobile">MCP 端点</a>；不支持浏览器平台。</li>
<li>DevTools 自带主题 —— 应用用什么主题、甚至没有主题，都不影响它。</li>
<li>设为 <code>LiveTree = false</code> 后树重新变回快照：结构变化后请点 ↻ Refresh（两种模式下属性值都是实时更新的）。</li>
<li>在 HiDPI 屏幕上，截图与缺陷报告会把带 BoxShadow 的边框<em>内容</em>放大一倍 —— 这是 Avalonia 12 渲染层的一个特性。改为截取元素而不是整扇窗口通常可以绕开。</li>
<li>MCP 端点只绑定 127.0.0.1。这是刻意为之，且不可配置。</li>
<li>注入的输入到达的是你的应用，不是桌面：操作系统的指针不会移动，所以原生文件对话框、macOS 菜单栏以及拖到另一个应用都在它够不到的地方。见<a href="#mcpinput">MCP 输入：点击、键入、拖动</a>。</li><li>录制只记下"文本被敲进了掩码输入框"，绝不记下敲的是什么 —— 重放会拒绝这一步，而不是送出一个错的东西。见<a href="#session">把复现留下来</a>。</li><li><a href="#conditions">文字缩放轴</a>动的是主题分发的尺寸，所以把字号写死在元素或其样式上的文字不会动 —— 这会作为一条发现报出来，而不是被绕过去。它的检查读的是文字，所以问题不在文字上的控件，不在一次运行看得见的范围内。</li></ul>` },
      { id: 'feedback', t: '反馈', html: `<p>工具栏右上角的 <b>Feedback</b> 按钮打开 AvaDevTools 的问题跟踪器 —— 一键报告缺陷或请求功能。同一动作也在 <span class="kbd">Ctrl</span>+<span class="kbd">K</span> 里，叫 “Send feedback”。</p>
<p>更喜欢聊天？<a href="https://t.me/avadevtools">Telegram 频道</a>接受提问和快速帮助。</p>` },
      { id: 'updates', t: '更新通知', html: `<p>工具栏上 <b>Feedback</b> 旁边始终以淡色显示你正在运行的版本号。AvaDevTools 的新版本带来新的面板和修复，但 NuGet 依赖不会自己宣布它们 —— 所以有更新的版本发布时，同一个版本号会变成蓝色并长出一个 <b>↑</b>。</p>
<p>点击它（或只是悬停）就能看到该做什么：要更新到的版本、可复制的 <code>dotnet add package</code> 命令、发布说明，以及指向<a href="releases.html">发布页</a>的链接。</p>
<div class="shot"><img src="assets/img/docs/update-badge.png" alt="点亮的版本号及展开的提示卡片"><span class="cap">版本号说的仍是你在运行的版本，卡片说的是已发布的那个 —— 发布说明随检查一起加载，阅读无需额外点击。</span></div>
<p>检查每天最多向站点请求一次小清单，并在两次运行之间记住结果，因此即使离线启动箭头也能出现。站点不可达或返回无法解析的内容时，什么也不会发生 —— 版本号只是保持为一个普通数字。设置 <code>AVA_DEVTOOLS_UPDATE_CHECK=0</code> 可完全关闭检查。</p>` },
    ],
  },
  rel: {
    title: '版本历史 — AvaDevTools', h: '版本历史',
    lead: '所有版本及其说明和可下载的包。另见 <a href="https://github.com/pavel-zheltiakov/AvaDevTools/releases">GitHub Releases</a> 和 <a href="https://www.nuget.org/packages/AvaDevTools">NuGet</a>。',
    loading: '正在加载版本历史…', none: '暂无版本 —— 首个版本即将发布。',
    view: '在 GitHub 上查看', fail: '无法加载版本列表 —— 请见', locale: 'zh-CN',
  },
},
};
