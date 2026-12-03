---
title: "AWS previews managed Claude agents in Ireland"
date: "2026-12-03"
importance: A
topic: AI
summary: "AWS can run the long-lived agent loop, but teams still have to decide where tools execute and where policy is enforced."
evidence: "Vendor release · Public preview · Announced 1 December"
source:
  title: "AWS announcement"
  url: https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/
support:
  - title: "AWS documentation: preview boundaries, tool runner and MCP"
    url: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-limitations.html
---

AWS announced a managed loop for long-running Claude agents on 1 December. The preview includes its Ireland region and exposes controls for agent and session access through IAM. AWS also describes auditing and tracing via CloudTrail and CloudWatch.

## What stays on the platform team's plate

AWS can manage the agent loop without owning every execution decision. The tool runner can live in AgentCore Runtime or be run by the customer. In this preview, MCP integration goes through AgentCore Gateways. Those choices matter if tools need different network access, identity scope, or approval rules.

## What I'd verify before adopting it

Start with one read-only tool and one approval-gated test operation. Verify which identity appears at the destination, whether a denied call is visible in the audit trail, and whether an operator can trace the decision end to end. These are suggested acceptance checks, not measured results.
