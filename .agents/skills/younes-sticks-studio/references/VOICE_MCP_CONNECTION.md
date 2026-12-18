# VoiceStudio MCP Connection Contract

VoiceStudio is not installed yet; this is a design contract, not an active connection.

## Expected local connection
Current upstream docs describe an MCP endpoint commonly at `http://localhost:3900/mcp`. Confirm the actual address in the installed build.

## Procedure
1. Confirm app is open and backend health is ready.
2. Read MCP docs shipped with installed version.
3. Discover live tool names and exact schemas.
4. Add the local endpoint to Antigravity using its supported transport format.
5. Keep it on localhost; never expose an unauthenticated local MCP endpoint publicly.
6. If file output/base path options exist, restrict file access to episode audio output.
7. Run health/list-voices first; generate only after model/profile approval.

## Expected capabilities — discover, do not assume
- health/device status
- list available voices/profiles
- speech generation
- transcription
- voice cloning (explicit authorization and rights required)

Prefer WAV files written to a known local folder, returning path and metadata only. Never commit voice samples, private recordings, credentials, or auth headers to GitHub.
