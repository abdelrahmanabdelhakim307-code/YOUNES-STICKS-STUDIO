# Toolchain and Integration Policy

| Tool | Role | Integration status rule |
|---|---|---|
| Google Antigravity | Primary agent runtime | Main target for this skill |
| VoiceStudio | Voice generation and audio workflow | Discover MCP/API capabilities at runtime |
| Google Flow | Image/video generation | Use connected action if available; otherwise operator handoff |
| Runway | Optional AI video generation and shot iteration | Optional; never assume subscription or credits |
| Remotion | Deterministic motion graphics and template rendering | Build a local React/Remotion project |
| B Studio | User's preferred final editor | Provide timeline, assets, captions, and edit decision list |
| FFmpeg | Media inspection, conversion, muxing, draft assembly | Check installation and preserve sources |
| Python | QC, file manifests, timing and helper scripts | Use local scripts |
| n8n | Optional automation and publishing handoff | Add only after manual workflow is reliable |

## Runtime discovery
Before using an integration:
1. Inspect the available Antigravity tools/MCP servers.
2. Confirm the tool is connected and authorized.
3. Read the exact schema and required arguments.
4. Confirm the action is appropriate for the current stage.
5. Report missing access clearly and offer a manual alternative.

## Commercial-use and cost
For every paid or model-based service, record provider, model, plan, credit cost if known, commercial-use license, watermark/export limits, and date checked. Never infer commercial rights from an app being free or open source.

## Remotion project
Use Remotion for repeatable graphics, not as a substitute for AI character animation. Start with a branded intro, lower third, chapter card, kinetic text, data card, caption style, and outro. Keep all copy, colors, and timing configurable.
