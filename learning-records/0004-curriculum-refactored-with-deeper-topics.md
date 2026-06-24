# Lessons refactored into topic directories + deeper curriculum expanded

The entire lesson set was refactored from a flat numbering scheme (0001-0015) into topic-based subdirectories with per-topic numbering. 10 deeper-dive lessons were added to complement the 15 core lessons.

**What changed:**
- New directory structure: `foundations/`, `modern-architecture/`, `llms/`, `agents-production/`, `langchain/`
- All internal links (CSS paths, glossary references, prev/next lesson links) updated to work with subdirectory nesting
- 10 new deeper lessons: weight init & normalization, optimizers, KV-cache, positional encoding, MoE, LoRA, security, structured output, advanced agent patterns, observability
- Curriculum index (`lessons/index.html`) added as a single-page entry point
- Glossary expanded from 30 to ~90 terms covering all deeper topics

**Implications:** The curriculum now contains 25 lessons across 6 topic areas. The file structure is self-documenting — browsing directories reveals the topic organization. Next sessions should focus on hands-on exercises, deeper dives into specific topics, or building real applications.
