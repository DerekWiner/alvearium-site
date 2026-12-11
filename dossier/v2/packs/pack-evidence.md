<!--
pack_id: alvearium.evidence
version: 2.0.0-rc.1
proposed_visibility: public-after-approval
maturity: scoped-public-verification
evidence_as_of: 2026-12-11
-->

# Selected public implementation evidence

| Claim | Maturity | Public evidence | Limit |
| --- | --- | --- | --- |
| Commons context adapter and publication reconciliation | CI verified; one live publication observed | [Main CI](https://github.com/DerekWiner/alvearium-commons/actions/runs/48663475646) · [Runbook and observed digests](https://github.com/DerekWiner/alvearium-commons/blob/c368b01309e37e43cee784fa3610e67ef7ff2108/docs/icm-integration.md) | Live read-back had one final-newline difference. Transport acknowledgement remained indeterminate. |
| REA Core contract and validator | CI verified | [Pinned source](https://github.com/DerekWiner/rea-core/tree/03ebef70fe8f84a98d04a8c7d9b146f38c794bd1) · [CI](https://github.com/DerekWiner/rea-core/actions/runs/40799558544) | Schema validation addresses structure. |
| REA Orchestrator registered local workers and normalizer | CI-verified prototype | [Pinned source](https://github.com/DerekWiner/rea-orchestrator/tree/1629ea583c933c282504a671c7504687702b08f2) · [CI](https://github.com/DerekWiner/rea-orchestrator/actions/runs/40806535978) | Distributed scheduling and live upstream MCP are outside verified scope. |
| Spawn and gateway manifests | Source and fixture evidence | [Spawn](https://github.com/DerekWiner/alvearium/tree/356f2cce4e0ea6c4993f2107db45f6a3516744c6/code/spawn) · [Genesis](https://github.com/DerekWiner/alvearium-genesis/tree/ca1466f18323546cd4fad6c674b01d48f82e23f7) | Local prototypes. Production isolation and deployment have not been verified. |
| Alvearium documentation | Public deployment | [Alvearium Site](https://derekwiner.github.io/alvearium-site/) | A static site is publication evidence only. |
