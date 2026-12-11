<!--
pack_id: alvearium.architecture
version: 2.0.0-rc.1
proposed_visibility: public-after-approval
maturity: verified-components-and-design
evidence_as_of: 2026-12-11
-->

# Alvearium coordination architecture

Alvearium explores how a request can move from user intent through governed execution to an auditable outcome. The pieces are designed to compose across runtimes and teams.

- **Prototype:** Spawn records a bounded local model request, a local allowance, output and a receipt. Genesis includes a gateway manifest and a permissionless registry prototype.
- **CI verified:** REA Core validates evidence records, REA Orchestrator dispatches registered local workers, and Commons provides an optional ICM adapter.
- **Observed live:** Commons supported publication and independent read-back of the public founder profile. Canonical state remains separately controlled.
- **Specification:** Waggle interaction, Hive governance, Nectar incentives, Kernel69 trust and Chronosphere memory describe architectural roles. Legacy repos contain limited stubs or validations. The full stack and its cross-component permissions remain a roadmap.

A candidate first integration is a bounded worker emitting a validated investigation record and reproducibility receipt that a second operator can compare against the original artifacts.

Sources: [Layer specification](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/docs/layers.md) · [Genesis source](https://github.com/DerekWiner/alvearium-genesis/tree/ca1466f18323546cd4fad6c674b01d48f82e23f7) · [Commons](https://github.com/DerekWiner/alvearium-commons/tree/c368b01309e37e43cee784fa3610e67ef7ff2108)
