# Free Medical Spanish Patient Roleplay Practice & OSCE Phrase Cards (Web Tool + MCP)

> **[Launch Free 5-Second Browser Medical Spanish Trainer (No Login)](https://qordjr2037-ctrl.github.io/medical-spanish-roleplay-mcp/?src=gh-readme)** — Practice clinical patient intake dialogues, catch dangerous false friends (*embarazada* vs. embarrassed), and review bedside Spanish phrase cards for nurses, EMTs, and medical students (free alternative to Canopy / Duolingo).

- **Try 1 Free 5-Second Clinical Dialogue Feedback:** [Chattable Express](https://4eok.185.8.106.224.sslip.io/h/M102?src=gh-readme&utm_source=gh-readme&utm_medium=readme-cta)
- **Live Free Web Tool:** https://qordjr2037-ctrl.github.io/medical-spanish-roleplay-mcp/?src=gh-readme

---

# Medical Spanish Roleplay MCP (`medical-spanish-roleplay-mcp`)

[![Glama MCP Server](https://glama.ai/mcp/servers/@qordjr2037-ctrl/medical-spanish-roleplay-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@qordjr2037-ctrl/medical-spanish-roleplay-mcp)

Zero-dependency offline MCP server for US nurses, EMTs, and medical students practicing clinical Spanish patient intake conversations.

- **Free Interactive Web Trainer (with Spanish Audio + Shareable Practice Cards):** https://qordjr2037-ctrl.github.io/medical-spanish-roleplay-mcp/
- **Full Daily Voice Roleplay App (Chattable):** https://4eok.185.8.106.224.sslip.io/h/M102?utm_source=github&utm_medium=readme

## Tools

1. `generate_patient_scenario` — Realistic ER triage, abdominal pain, medication/allergy reconciliation, pediatric fever, and discharge instruction scenarios with Spanish patient dialogue and clinical goals.
2. `grade_spanish_response` — Grades clinician Spanish replies for clinical coverage, formal `usted` register, and dangerous medical false friends (`embarazada`, `constipado`, `intoxicado`, `sensible`).
3. `build_clinical_phrase_card` — Generates bedside pocket phrase cards with yes/no safety check questions.

## Quick Install (.mcpb / Claude Desktop / Cursor)

Download the `.mcpb` bundle from [GitHub Releases](https://github.com/qordjr2037-ctrl/medical-spanish-roleplay-mcp/releases) or run directly with Node 20+:

```json
{
  "mcpServers": {
    "medical-spanish-roleplay": {
      "command": "node",
      "args": ["/path/to/bin/medical-spanish-roleplay-mcp.js"]
    }
  }
}
```

## License

MIT
