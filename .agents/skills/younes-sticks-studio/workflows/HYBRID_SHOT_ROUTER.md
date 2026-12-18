# Hybrid Shot Router

Choose the least expensive reliable method that meets the visual brief.

| Shot requirement | First choice | Fallback |
|---|---|---|
| Logo/title/intro/outro | Remotion | B Studio |
| Captions/lower thirds/charts | Remotion | B Studio |
| Studio host shot using approved cutout | Blender 2.5D camera/lighting | Remotion layered composition |
| Walk/gesture/reaction with prepared rig | Blender | Existing pose assets + Remotion camera moves |
| Complex action not covered by rig | AI special shot only if approved | Storyboard into simpler Blender shots |
| Surreal environment/complex visual transformation | Blender procedural scene first | Authorized AI video service |
| Voice/narration | VoiceStudio | User-provided recorded voice |
| Assembly/proxies/audio sync | FFmpeg | B Studio timeline |

## Per-shot decision record
For each shot, record:
- Shot ID and story purpose
- Required visual result
- Approved Younes reference and studio reference
- Chosen engine and reason
- Required source assets
- Estimated effort/cost
- License/access check if external AI is used
- Fallback method
- QC criteria

## AI escalation rule
Do not call an external generative model just because it exists. Escalate only if procedural production cannot meet the shot's purpose within reasonable effort. Never use a generated character result if identity drift is visible; replace or revise it.
