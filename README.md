# WolfCue

WolfCue is a browser teleprompter for reading scripts while Moblin records on
the same iPhone. Scripts stay in the browser unless you choose to copy a
script link. There are no accounts or uploads. Moblin controls recording, and
its private browser still needs testing on a physical iPhone.

**Read your words at your pace.**

## Features

- Timed auto-scroll with words-per-minute or approximate completion-time pacing.
- Compact reader controls, adjustable text, mirror, guide, and countdown.
- Action cues such as `*smile*`, shown separately and excluded from pace.
- Local script storage, UTF-8 text import, and file or text export.
- Optional script links that carry a readable snapshot in the URL fragment.
- System, Light, and Dark themes, keyboard shortcuts, and optional fullscreen
  or wake lock where supported.

Scripts in a copied link can be read by anyone who has the link. Storage and
file downloads can fail in an in-app browser, so verify backups. See the
[privacy guide](https://wolfcue.mrdemonwolf.dev/docs/privacy/) and
[limitations guide](https://wolfcue.mrdemonwolf.dev/docs/limitations/).

## Getting Started

1. Install Bun 1.4.4 and Node 24.
2. Run `bun install`, then `bun run dev`.
3. Open <http://localhost:3001>. Guides run at `/docs/`.
4. Paste a synthetic script, choose a pace, and select **Start reading**.

Use Moblin's private browser, not its Browser scene widget, which appears in
recorded video. Follow the [Moblin setup guide](https://wolfcue.mrdemonwolf.dev/docs/add-to-moblin/)
before recording.

## Development

```bash
bun run check
bun run check-types
bun test
bun run build
bun run test:e2e
```

Run CI for both deployment paths:

```bash
BASE_PATH=/ bun run ci
BASE_PATH=/wolfcue/ bun run ci
```

`bun run dev` starts the app on port 3001 and docs on port 3002. Use
`bun run test:shots` to capture layout screenshots. Review them visually;
a passing test does not establish physical-device behavior.

## Moblin Device Check

These checks require the owner's physical iPhone and Moblin setup. Emulated
WebKit does not prove recording behavior.

- [ ] Open WolfCue in Moblin's private browser and paste synthetic text.
- [ ] Check the compact reader, controls, pace, and clearance around Moblin's
  expand button.
- [ ] Read during a local recording; review the video and audio for
  interruptions or script capture.
- [ ] Check pause/resume, rotation, hide/re-show, and Auto-Lock behavior.
- [ ] Verify that each import and export option actually works.
- [ ] Repeat in Safari and confirm its storage is separate from Moblin's.

See the [full device checklist](apps/docs/content/docs/device-checklist.mdx)
for the complete procedure.

## Project

| Part      | Technology                             |
| --------- | -------------------------------------- |
| App       | TypeScript, semantic HTML, CSS, Vite   |
| Guides    | Fumadocs, Next.js static export, React |
| Workspace | Bun, Turborepo                         |
| Checks    | Biome, Bun tests, Playwright WebKit    |
| Hosting   | GitHub Pages, one static artifact      |

The app and guides are static. WolfCue has no server, accounts, analytics,
camera, microphone, or service worker. GitHub Pages receives request metadata
when serving files.

## License

[MIT License](LICENSE), Copyright (c) 2026 MrDemonWolf, Inc.

Core logic is adapted from Pocket Teleprompter under its MIT license. See
[third-party notices](THIRD_PARTY_NOTICES.md) for the exact source commit.
Bundled fonts retain their SIL Open Font License notices. WolfCue is
independent and is not affiliated with, endorsed by, or sponsored by Moblin.

## Contact

- Discord: [Join my server](https://mrdwolf.net/discord)
- Issues: [GitHub](https://github.com/MrDemonWolf/wolfcue/issues)

## Footer

WolfCue by [MrDemonWolf, Inc.](https://www.mrdemonwolf.com)
