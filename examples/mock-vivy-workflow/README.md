# Mock Vivy Workflow

Examples for the Vivy audio workflow: the **prompt sanitizer**, the **voice
provider manifest**, and **fallback reporting**. All mock; no persona/voice assets,
no real TTS calls.

## 1. Prompt sanitizer

Lyric prompts often carry metadata and stage directions that must **never** be sent
to a TTS / singing model. The sanitizer strips them.

**Rules**

- Metadata must not be sent to TTS.
- Parenthetical instrumental cues must not be sent to TTS.
- Style prompts must not be sung.
- Strip from lyrics: `Genre`, `Instrumentale`, `Production`, section markers like
  `[Intro]`, markdown bullets, and bold (`**...**`) markers.

**Bad input**

```txt
**Genre:** Pop/Rock
**Instrumentale:** Piano, guitar
[Intro]
(piano, ocean ambience)
Lyrics here
```

**Clean TTS input**

```txt
Lyrics here
```

The structured before/after is in
[`prompt-sanitizer-example.json`](prompt-sanitizer-example.json). The reference
implementation is `sanitizePrompt()` in
[`../mock-mcp-server/src/handlers.ts`](../mock-mcp-server/src/handlers.ts).

## 2. Voice provider manifest

Every voice render emits a manifest describing which provider was requested, which
was actually used, and whether persona/RVC/fallback were applied.

- Success case: [`voice-route-manifest-example.json`](voice-route-manifest-example.json)
- Fallback case: [`voice-route-manifest-fallback-example.json`](voice-route-manifest-fallback-example.json)

Schema: [`../../schemas/voice-route-manifest.schema.json`](../../schemas/voice-route-manifest.schema.json).

## 3. Fallback reporting

When the requested provider fails, routing falls back and records a
machine-readable `fallbackReason` (e.g. `elevenlabs_timeout`). `personaApplied` may
become `false` if the fallback provider can't apply the persona. The manifest makes
every such decision auditable.
