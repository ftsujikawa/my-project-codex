mkdir -p ~/.agents/skills/issue-triage
cat > ~/.agents/skills/issue-triage/SKILL.md << 'EOF'
---
name: issue-triage
description: Analyze a GitHub issue, classify its type (bug/feature/docs), estimate complexity, and suggest which files to change. Trigger when user pastes an issue or asks for triage.
---
Instructions
1. Read the issue description and identify: type (bug/feature/docs/question)
2. If bug: reproduce steps, check error logs
3. Search codebase for related files using keywords from the issue
4. Output a triage report: type, complexity (S/M/L/XL), affected files, suggested first step
EOF
