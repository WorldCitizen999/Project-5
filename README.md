# Project 5
## Overview

Project 5 is a personal-use **mental-health helping and observation super-app**.

Its purpose is to help the user:

- record observations about their own life and experiences
- organize those observations over time
- explore patterns and relationships in the collected data
- experiment with practical interventions
- evaluate whether changes appear useful
- use the resulting information to make better personal decisions

The project is intended as a **personal helping, observation, modeling, and feedback system**.

It is **not intended to replace professional healthcare, diagnosis, or emergency support**.

The core practical philosophy is:

```text
Build → Use → Observe → Evaluate → Modify
```

Project 5 is designed pragmatically. The application should be useful in practice rather than becoming dependent on completing a large theoretical framework first.

---

## Rough Structure

Project 5 is a collection of connected but conceptually separate modules.

```text
Project 5
│
├── Default
│   └── Main/general interaction environment
│
├── Journaling
│   └── Free-form personal writing
│
├── Recording
│   └── Rapid structured observations
│
├── Statistical
│   ├── Data analysis
│   ├── Graphs
│   ├── Correlations
│   ├── Longitudinal analysis
│   ├── Networks
│   └── Continuous Scales
│
└── Future Modules
```

The modules should remain reasonably independent so that individual components can be changed, improved, or potentially reused in other projects.

The Recording system should eventually provide structured data to the Statistical system.

```text
Recording
    ↓
Stored observations
    ↓
Statistical analysis
    ↓
Patterns / hypotheses
    ↓
Practical intervention
    ↓
New observations
```

The exact implementation of these systems is **not finalized in this README**.

---

## Technology Foundation

The initial application foundation is:

- HTML5
- CSS3
- TypeScript
- Vite

The project should use a modular TypeScript architecture rather than placing most application logic into a single large file.

Additional technologies, libraries, statistical tools, or frameworks should only be introduced when there is a clear reason to use them.

---

## Development Principles

### 1. Blueprint before major implementation

Major architectural decisions should be analyzed before implementation.

Do not assume that an idea discussed for the project is automatically a finalized requirement.

### 2. Keep the project modular

Separate responsibilities into appropriate modules.

Avoid unnecessary coupling between:

- UI
- data storage
- recording
- statistical analysis
- visualization
- experimental features

### 3. Build incrementally

Do not attempt to implement the entire application at once.

Prefer:

```text
Small component
    ↓
Test
    ↓
Evaluate
    ↓
Integrate
    ↓
Expand
```

### 4. Avoid unnecessary complexity

Do not add dependencies, abstractions, frameworks, or infrastructure simply because they are available.

Every additional technical component creates maintenance and complexity costs.

### 5. Preserve uncertainty

Experimental or unresolved ideas should remain identifiable as experimental or unresolved.

Do not silently turn a hypothesis into a fixed rule.

### 6. Data should remain interpretable

The application should preserve enough information about observations that later analysis can determine what the data actually represent.

Missing data, estimated data, and directly recorded data should not automatically be treated as equivalent.

### 7. Statistical output is not automatically causal

Correlations, patterns, network relationships, or temporal associations must not automatically be described as causal explanations.

### 8. Personal use does not equal universal validity

A feature may be useful for the user's personal experimentation without establishing that the method is clinically valid or universally effective.

---

## AI Agent Guardrails

AI coding agents are assistants for implementation, not project owners.

### Agents MUST

- Read this README before modifying the project.
- Follow the existing project structure.
- Preserve established decisions unless explicitly instructed otherwise.
- Keep changes relevant to the requested task.
- Prefer small, understandable changes.
- Explain significant architectural changes when requested.
- Preserve existing functionality when modifying code.
- Clearly distinguish implementation decisions from assumptions.
- Ask for clarification or stop when an unresolved architectural decision is necessary for implementation.

### Agents MUST NOT

- Rewrite the entire project without explicit instruction.
- Replace the architecture simply because another architecture is more familiar.
- Add frameworks or major dependencies without justification.
- Invent unfinished requirements.
- Treat experimental ideas as finalized requirements.
- silently introduce diagnostic systems or classification frameworks.
- turn statistical associations into claims of causation.
- convert missing observations into evidence that a problem was absent.
- create unnecessary abstractions or infrastructure.
- modify unrelated modules while completing a task.
- remove existing functionality merely to simplify implementation.
- make major architectural decisions solely to complete a coding task faster.

### Scope Control

When a requested feature exposes a larger architectural problem:

```text
Do not automatically redesign everything.
```

Instead:

```text
Identify the issue
    ↓
Explain the affected decision
    ↓
Wait for the project direction
```

The goal is to prevent AI-assisted development from turning small tasks into uncontrolled architectural changes.

---

## Project Status

Project 5 is currently in the **blueprint and architectural design stage**.

The detailed design is being developed separately from this README.

This README intentionally does **not** define:

- exact statistical algorithms
- exact data models
- exact network methods
- Continuous Scale mathematics
- storage architecture
- statistical programming language
- questionnaire design
- mini-game design
- privacy architecture
- final UI design

Those decisions will be made deliberately as the project develops.