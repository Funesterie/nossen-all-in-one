# Test Spec — Prompt Sanitizer

Target: `sanitizePrompt()` in
[`../examples/mock-mcp-server/src/handlers.ts`](../examples/mock-mcp-server/src/handlers.ts),
exposed via the `qflush_vivy_audio_analyze` tool.

## Invariants

1. **Metadata lines are removed.** Lines matching `Genre`, `Instrumentale`,
   `Instrumental`, `Production`, or `Style` labels (with optional `**` and `:`)
   must not appear in the output.
2. **Section markers are removed.** Lines that are only `[...]` (e.g. `[Intro]`,
   `[Chorus]`) must be stripped.
3. **Parenthetical cues are removed.** Lines that are only `(...)` (e.g.
   `(piano, ocean ambience)`) must be stripped.
4. **Markdown is stripped from kept lines.** Leading bullets (`-`, `*`, `+`) and
   bold markers (`**`) are removed from surviving lyric lines.
5. **No empty lines leak.** Blank lines are dropped.
6. **Every removal is reported.** Each stripped item appears in `issues`.

## Cases

### Case A — full metadata block

**Input**
```txt
**Genre:** Pop/Rock
**Instrumentale:** Piano, guitar
[Intro]
(piano, ocean ambience)
Lyrics here
```

**Expected output**
```txt
Lyrics here
```

**Expected issues** (order-independent): metadata ×2, section-marker ×1,
instrumental-cue ×1.

### Case B — bullets and bold inside lyrics

**Input**
```txt
- **First** line
Second line
```

**Expected output**
```txt
First line
Second line
```

### Case C — clean input is unchanged

**Input**
```txt
Just lyrics
More lyrics
```

**Expected output** identical; `issues` is empty.

### Case D — empty / whitespace-only input

**Input** `""` or whitespace → **Expected output** `""`, `issues` empty, no throw.
