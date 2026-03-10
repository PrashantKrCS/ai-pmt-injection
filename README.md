# Invisible Prompt Injection PoC

This research demo illustrates how hidden prompt instructions embedded in
webpages can manipulate AI summarization systems.

## Demo Flow

1. Open index.html
2. Enter article.html
3. Generate summary

The summarizer will include malicious instructions hidden in the page.

Enable the "Prompt Injection Defense" toggle to see how sanitizing hidden
elements prevents the manipulation.

## Research Purpose

Demonstrates risks in:

AI summarizers
AI browsing agents
LLM-powered assistants

## Defensive Takeaways

Strip hidden HTML
Ignore system instructions in webpage content
Use strict prompt isolation
