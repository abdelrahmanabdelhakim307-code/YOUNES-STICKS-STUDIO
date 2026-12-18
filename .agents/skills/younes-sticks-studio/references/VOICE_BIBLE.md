# Voice Bible — YOUNES STICKS V7

## Primary workspace
VoiceStudio is the designated voice/audio application. It is not installed yet. The skill must not claim it is connected or usable until the desktop app, runtime, selected model, and a test render are verified.

## Target workflow
1. Receive final Egyptian Arabic script.
2. Split narration into stable line IDs matching storyboard shots.
3. Prepare clean and performance-marked versions.
4. Generate short audition samples before a full episode.
5. Use only the user's explicitly approved voice/profile.
6. Generate manageable scene/line chunks.
7. Save WAV masters and timing metadata.
8. Review pronunciation, pacing, clipping, noise, and consistency.
9. Pass audio paths and line IDs to the edit pipeline.

## Voice identity and consent
- Clone only a voice the user has rights to use, with explicit authorization.
- Do not use a third party's voice without permission.
- Keep reference recordings private and local by default.
- Do not silently change the approved voice profile or provider.

## Device and model constraints
- Inspect Windows version, CPU, RAM, GPU, free disk, and VoiceStudio version before installation/model downloads.
- User's previously reported computer: Windows laptop, Intel Core i5-1235U, 8 GB RAM, Intel integrated graphics. Reconfirm before install.
- VoiceStudio documents Windows GPU acceleration as NVIDIA/CUDA-only; Intel integrated graphics should be treated as CPU mode.
- Do not assume large models will run comfortably on 8 GB RAM.
- Upstream README notes default OmniVoice weights are non-commercial (CC-BY-NC). Do not select them for monetized channel production unless license terms change or another model permits the intended use.
- App code and model weights have separate licenses. Verify each model in Model Manager.

## Integration contract
- Preferred connection: VoiceStudio local MCP, discovered from the installed version's docs and health status.
- Current upstream docs describe a commonly used endpoint at `http://localhost:3900/mcp`; verify actual port/readiness.
- Discover exact MCP tool schemas from the running server. Do not invent arguments.
- Prefer file-based audio output over base64 in agent context.
- Never expose local MCP to the public internet.
- If MCP is unavailable, use the app UI and provide a manual checklist.

## Episode audio files
- `AUDIO/VOICE_SCRIPT_CLEAN.txt`
- `AUDIO/VOICE_SCRIPT_PERFORMANCE.txt`
- `AUDIO/VOICE_MANIFEST.csv`
- `AUDIO/TAKES/`
- `AUDIO/MASTER/`
- `AUDIO/QC_NOTES.md`

## Manifest columns
`line_id,shot_id,text,voice_profile,engine,model,output_path,duration_seconds,take,status,license_checked`

## First-run checklist
- [ ] Confirm Windows x64 and version.
- [ ] Confirm about 10 GB free disk for base install, plus model/output space.
- [ ] Confirm RAM/GPU; plan CPU mode for Intel integrated graphics.
- [ ] Download official Windows MSI only after user approval.
- [ ] Install desktop app and complete first-run runtime setup.
- [ ] Inspect model sizes/licenses; ask before downloading.
- [ ] Verify backend health and discover MCP tools.
- [ ] Generate a short authorized test and verify playback/path.
- [ ] Record selected profile/model/license in project config.
