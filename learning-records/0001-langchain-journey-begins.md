# Learning Record 0001: LangChain Journey Begins

## Date
2026-06-24

## What I Learned
- LangChain is a Python framework for building LLM-powered applications
- It has evolved through major phases: v0.1 (chains), v0.2 (LCEL), v0.3 (LangGraph), v1.0+ (agents + middleware)
- The current version is v1.3.0 (May 2026)
- `langgraph` is now a separate package from `langchain`
- v1 rewrote the namespace to focus on `create_agent`, middleware, and standard content blocks
- Legacy code (chains, retrievers, hub) moved to `langchain-classic`

## Key Insights
- The evolution tells a story: early LangChain was about "chains" (sequential LLM calls), but the industry moved toward "agents" (autonomous loops with tool use)
- v1 was a major simplification — the namespace went from 50+ modules to 5 core ones
- Understanding v0.x is important because many existing codebases and tutorials still use it

## Questions for Next Session
- How does `create_agent` work under the hood?
- What's the difference between a chain and an agent?
- How do I install and use LangChain v1?
