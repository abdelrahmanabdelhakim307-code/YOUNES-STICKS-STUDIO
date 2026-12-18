# HYBRID Architecture

## Core principle
Code/local tools produce the repeatable foundation; generative AI is a selective specialist, not a required dependency.

## Layers
1. Antigravity agent: plans, routes, creates episode assets, invokes authorized integrations.
2. Content layer: scripts, storyboards, shot manifests and episode briefs.
3. Character/studio layer: approved master references, cutouts, rig and reusable set.
4. Visual layer: Blender for controlled scenes and Remotion for deterministic graphics.
5. Audio layer: VoiceStudio and user-approved voice profile.
6. Media layer: FFmpeg/Python for inspection, synchronization, assembly and QC.
7. Editorial layer: B Studio for final human review and finishing.
8. Optional AI layer: Runway, Flow or another authorized service for exceptional shots only.

## Design constraints
- Keep source assets immutable.
- Make each shot replaceable without rebuilding the episode.
- Use a manifest to connect script lines, shot IDs, audio, visuals and graphics.
- Store tool/version/license metadata for generated assets.
- Do not require paid API access for the base pipeline.
- Do not promise unattended end-to-end generation until all local tools and integrations are installed and tested.

## Milestones
M1: Antigravity skill and project structure.
M2: Character/studio asset preparation and continuity guide.
M3: VoiceStudio connection and approved voice profile.
M4: Blender scene template and character rig prototype.
M5: Remotion branded template pack.
M6: FFmpeg assembly/QC.
M7: first pilot episode and measured revisions.
M8: optional AI special-shot integration.
M9: n8n automation and publishing only after stable pilot.
