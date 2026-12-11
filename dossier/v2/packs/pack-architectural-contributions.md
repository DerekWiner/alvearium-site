<!--
pack_id: alvearium.architectural-contributions
version: 2.0.0-rc.1
proposed_visibility: public-after-approval
maturity: mixed
evidence_as_of: 2026-12-11
-->

# Architectural Contributions

These are research propositions. Established prior art is credited, implemented constituents are identified, and possible novelty is limited to specific combinations. This review establishes no priority, patentability or verified claim of novelty over prior art.

## P1 · Intelligence sovereignty

**Question.** Can humans, institutions and independently operated agents move between gateways while retaining actionable context, local policy and the ability to decline, exit or revoke authority?

**Sources and prior art.** Genesis and Spawn supply the manifest and mount seams. Waggle's whitepaper treats subdomains as independently configured nodes. Kernel69's manifesto pairs two roots and bidirectional reflection. DID Core and Verifiable Credentials cover identifiers, verification material and claims. OAuth rich authorisation can express a detailed request. [Genesis protocol](https://github.com/DerekWiner/alvearium-genesis/blob/ca1466f18323546cd4fad6c674b01d48f82e23f7/docs/GENESIS_PROTOCOL.md) · [Waggle whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_waggle.md) · [Kernel69 manifesto](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/manifestos/Manifesto_kernel69.md) · [DID Core](https://www.w3.org/TR/did-core/) · [VC Data Model](https://www.w3.org/TR/vc-data-model-2.0/) · [RFC 9396](https://www.rfc-editor.org/rfc/rfc9396)

**Candidate combination.** Cross-gateway lineage, policy compatibility checks, and per-operation acceptance that survives a fork in governance. **Maturity:** schema, registry and mount prototypes. Cross-gateway authority and exit are unvalidated. **Open questions:** Which facts travel after revocation? How does a dependent human or institution recover without the founder? **Experiment:** two operators import the same pinned manifest, reject incompatible policies, rotate credentials, revoke one grant and test that the other gateway remains independent. Record denied actions, migration completeness and recovery time.

## P2 · Trust as infrastructure

**Question.** Can trust be scoped, checked, disputed and withdrawn at each handoff?

**Sources and prior art.** Kernel69's double-root and guardian-stack designs, Genesis policy boundaries, and the Commons split between content hashes, transport acknowledgement and verification. Existing policy engines separate decisions from enforcement. SLSA and in-toto established provenance patterns. [Kernel69 whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_kernel69.md) · [Commons evidence](https://github.com/DerekWiner/alvearium-commons/blob/c368b01309e37e43cee784fa3610e67ef7ff2108/docs/icm-integration.md) · [OPA](https://www.openpolicyagent.org/docs/) · [SLSA provenance](https://slsa.dev/spec/v1.1/provenance)

**Candidate combination.** Bind the requested scope, authorisation decision, evidence and reviewer outcome to separately digestible records. Use the historical two-root idea as a hypothesis about independent checks. **Maturity:** legacy validation scripts and CI-verified Commons receipts, with one live public verification. Universal guardrails, durable enforcement and post-quantum implementation are unverified. **Open questions:** Who can revoke a grant or adjudicate conflicts? Which claims are independently checkable? **Experiment:** run a mock handoff with revoked credentials, substituted artifacts and injected instructions. Measure escaped actions, false blocks and attribution completeness against a simple policy-and-log control.

## P3 · Composable collective intelligence

**Question.** Can differently governed groups cooperate on a bounded goal with auditable dissent and independent work?

**Sources and prior art.** The Alvearium whitepaper sketches recursive group formation. Hive proposes forkable constitutions and feedback-based quorum. Waggle proposes task verbs and composable agents. REA Core, Orchestrator and Synthesis provide evidence and routing roles. A2A, MCP and polycentric governance are antecedents. [Alvearium whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_alvearium.md) · [Hive whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_hive.md) · [REA architecture](https://github.com/DerekWiner/rea/blob/756516be149bd6020beefcb7569f2b0ae3ec46f9/docs/architecture.md) · [MCP](https://modelcontextprotocol.io/specification/2025-11-25) · [A2A](https://github.com/a2aproject/A2A/blob/main/docs/index.md) · [Ostrom lecture slides](https://www.nobelprize.org/uploads/2018/06/ostrom-lecture-slides.pdf)

**Candidate combination.** Branch a bounded investigation into independently governed worker groups, then recombine evidence while preserving minority reports, shared sources and permission boundaries. **Maturity:** CI-verified local contract and dispatcher, specification-level collective workflow and Synthesis scaffold. **Open questions:** How are dissent and dependency overlap surfaced? When is this worse than one team? **Experiment:** compare a single team and two groups on a synthetic investigation with contradictory observations. Score error correction, duplicated evidence and review cost.

## P4 · Temporal intelligence

**Question.** Can a participant recover the state, reasons, authority and evidence that applied at a past decision, then branch without silently inheriting rights?

**Sources and prior art.** Chronosphere's manifesto and whitepaper propose capsules, mirror feedback, fork-drift tracking and replay. Hive describes lineage and rights. Genesis manifests and REA evidence records provide narrower data seams. Existing event histories and reproducible provenance provide precedent. [Chronosphere manifesto](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/manifestos/Manifesto_chronosphere.md) · [Chronosphere whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_chronosphere.md) · [Hive manifesto](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/manifestos/Manifesto_hive.md) · [Temporal event history](https://docs.temporal.io/workflow-execution/event)

**Candidate combination.** Versioned capsules join time, fork ancestry, authorisation state and replayable evidence across independent operators. **Maturity:** design and schematics, with adjacent manifest and receipt prototypes. No integrated memory service or verified cost-free forks. **Open questions:** How are corrections, retention limits and deletion reflected in a replay? Can any event be proved independently? **Experiment:** reproduce a synthetic workflow after a policy change, an evidence correction and a branch. Require fixed replay hashes, explicit redactions and proof that branch ancestry did not transfer permissions.

## P5 · Economic coordination beyond labour

**Question.** How could stewardship, resource access, maintenance and other contributions be coordinated when wages and price alone do not capture the work or obligations?

**Sources and prior art.** Nectar proposes guarded ignition, emission cycles and agent bonding. Hive describes a throttled treasury. Alvea proposes host, steward and use-event confirmation. Ostrom's commons research, transparent allocation mechanisms and sponsored transaction patterns are antecedents. [Nectar manifesto](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/manifestos/Manifesto_nectar.md) · [Nectar whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_nectar.md) · [Alvea data model](https://github.com/DerekWiner/alvea-net/blob/c78a1c4d11d824bca313bc0bb8aa5db4f98f3d27/docs/data-model.md) · [Ostrom lecture slides](https://www.nobelprize.org/uploads/2018/06/ostrom-lecture-slides.pdf) · [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337)

**Candidate combination.** Combine verified stewardship records and time-limited access with reviewable, revisable funding and contribution rules. **Maturity:** specifications. Spawn's local allowances provide no evidence of production settlement, emission, treasury controls or post-scarcity outcomes. **Open questions:** Who pays physical and compute costs? How do participants contest attribution or resist collusion and exclusion? **Experiment:** simulate or tabletop-test one resource type under simple queues and stewardship weighting. Compare access, unserved demand, administrative cost and how easily rewards can be gamed. No token or financial launch is required.

## P6 · Recursive discovery

**Question.** Can one finding generate follow-on investigations while maintaining an auditable chain from hypothesis to disconfirmation?

**Sources and prior art.** Alvearium's whitepaper links feedback and recursive forking. REA separates evidence and findings, Synthesis proposes comparing investigations, and Commons supplies a receipt boundary. Automated AI research and iterative experiment design supply precedent. [Alvearium whitepaper](https://github.com/DerekWiner/alvearium/blob/356f2cce4e0ea6c4993f2107db45f6a3516744c6/whitepapers/Whitepaper_alvearium.md) · [REA Core contract](https://github.com/DerekWiner/rea-core/blob/03ebef70fe8f84a98d04a8c7d9b146f38c794bd1/docs/contract.md) · [Synthesis scaffold](https://github.com/DerekWiner/synthesis-rea/tree/39f3d7f23d68dce0bcea4d21b88077da077356ec) · [Automated AI research](https://www.nature.com/articles/s41586-026-10265-5)

**Candidate combination.** Keep a bounded graph of cross-tool investigations with human-approved branch budgets, evidence of negative results and checks for shared inputs before aggregating confidence. **Maturity:** validated records and local dispatch exist. Recursive routing and synthesis remain designs. **Open questions:** Can the process prevent self-confirming loops and false independence? When should recursion stop? **Experiment:** on a fixed public or synthetic corpus, compare a fixed workflow with one human-approved follow-on branch. Blind review the novelty, reproducibility and error rate of findings relative to reviewer time and compute.
