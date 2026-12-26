# B07 — Release Candidate checklist

**Status:** Technical candidate checklist; not a GO approval.

## Product and governance

- [ ] Claude Duet independent review completed for exact HEAD.
- [ ] Owner_A accepts product direction and remaining risks.
- [ ] No task, rank, XP, streak, FOMO, guilt, gacha, ad, public chat or AI dependency.
- [ ] Player can leave at any moment without loss or emotional pressure.
- [ ] No GO claim before actual playtest evidence and explicit approval.

## Automated checks

- [ ] TypeScript check passes.
- [ ] All unit tests pass.
- [ ] Production build passes.
- [ ] `npm run verify:release` passes against the generated dist folder.
- [ ] GitHub Actions is green on the exact PR HEAD.
- [ ] No secrets, personal analytics, source maps or unexpected network calls in shipped output.

## Browser and device QA

- [ ] Latest Chrome desktop: navigation, garden, pets, exploration, mini-game, feedback, settings.
- [ ] Latest Safari iOS and Chrome Android: portrait layout and touch targets.
- [ ] Keyboard-only: skip link, visible focus, navigation, forms and dialogs.
- [ ] Screen reader spot check: landmarks, button names, form labels, status messages.
- [ ] Reduced motion: no nonessential animation.
- [ ] High contrast and large text remain readable and do not clip.
- [ ] Sound is off by default, only starts after explicit interaction, and can be disabled.
- [ ] Confirm first-load failure behavior. Offline-first/PWA support is out of MVP scope; do not claim the game works offline unless separately implemented and tested.
- [ ] Export/reset behavior and browser storage failure fallback verified.

## Playtest

- [ ] Voluntary playtest run using `PLAYTEST_PROTOCOL_B06.md`.
- [ ] Feedback includes positive, neutral and negative responses.
- [ ] No repeated serious discomfort or pressure signal.
- [ ] Findings fixed or explicitly accepted with rationale.
- [ ] Retest confirms fixes.

## Release decision

- [ ] Duet recommends PASS.
- [ ] Owner_A explicitly approves release.
- [ ] Release notes identify limitations and tested browser/device matrix.
- [ ] Deployment target and rollback plan are known.

Until all applicable checks are evidenced, status remains **NO-GO / NOT RELEASED**. A passing build is not a fun-validated game.
