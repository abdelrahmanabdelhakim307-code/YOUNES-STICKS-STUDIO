# V7 Hybrid Toolchain

| Tool | Responsibility | Policy |
|---|---|---|
| Google Antigravity | Primary agent runtime/orchestrator | Main target; skill lives in .agents/skills |
| Blender | Character rigging, camera, lighting, 2.5D depth, procedural scenes, compositing | Primary visual production engine; inspect local version/capabilities |
| Remotion | Branded titles, captions, transitions, charts, repeatable layouts | Primary graphics engine |
| VoiceStudio | Narration and audio workflow | Primary voice workspace; verify MCP/API and model license |
| Python | Pipeline scripts, shot manifests, QC | Local automation |
| FFmpeg | Media inspection, conversion, muxing, draft assembly | Preserve original media |
| B Studio | Final editorial review and finishing | User's preferred editor |
| Runway / Google Flow | Optional generative special-shot engines | Not required; use only when beneficial, authorized, affordable and commercially permitted |
| n8n | Later workflow automation | Add after manual pipeline works |

## HYBRID routing
1. Existing approved asset? Use it.
2. Repeatable title/graphic/data/caption? Remotion.
3. Character movement, camera, parallax, lighting, compositing, controlled scene? Blender.
4. Voice/narration? VoiceStudio.
5. A shot requiring generative synthesis beyond practical procedural work? Consider an authorized AI video service; otherwise design a Blender/Remotion fallback.
6. Assemble, inspect and convert? FFmpeg.
7. Human editorial finishing? B Studio.

## Integration discovery
Inspect Antigravity MCP servers and installed local tools before acting. Use exact discovered names and schemas only. If integration is absent, deliver prompts/scripts/manual steps rather than pretending it ran.

## Licensing and cost
Record provider, model, plan, cost/credits, watermark/export limits, commercial-use license and date checked for external generative services and voice models. Open-source software does not automatically grant commercial rights to every model or asset.

## Remotion
Create reusable compositions for intro, lower third, chapter card, kinetic typography, data card, captions and outro. Keep text, colors, durations and aspect ratio configurable.

## Blender
Build a reusable scene template with camera rigs, lighting presets, depth layers and character placement. A 2D character can be animated with layered cutouts/2D rigging or 2.5D planes; do not promise a production-ready rig until separated source layers are available and tested.
