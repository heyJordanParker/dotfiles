# A builder verifies its own work, and every check comes before the release

Orchestrators tested again what builders had tested, and some checks were planned for after a release, when Users already had the fault. A builder verifies and pushes its own work, the orchestrator reads the Proof and spot checks it, and a release is work of its own that ships finished work in batches once every check passed. Rejected: the orchestrator testing everything again, and a release for each change.
