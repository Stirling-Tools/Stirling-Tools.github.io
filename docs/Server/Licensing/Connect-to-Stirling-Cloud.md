---
sidebar_position: 2
title: Connect to Stirling Cloud
description: Link a self-hosted server to your Stirling Cloud account to use its plan and credits, and see what the link sends.
sidebar_label: Connect to Stirling Cloud
---

# Connect to Stirling Cloud

Link your server to your Stirling Cloud account to use its plan, users and credits. Linking is how a Free or Team server gets more than 1,000 credits a month, including for a server used only through the API. It is optional on the Enterprise plan.

Linking gives the server:

- The Team plan, when your account has it.
- Your account's user allowance.
- Your team's credits, in place of the server's own 1,000 free credits a month, and pay-as-you-go when the team owner turns on the Processor plan.
- Access to Stirling Cloud AI. See [Use Stirling Cloud AI from your server](../AI/Use-Stirling-Cloud-AI.md).

<a id="processing-allowance"></a>

## Credits on your server

Using the tools by hand never uses credits. These do:

| Work | Counted as |
|---|---|
| Processor pipelines and policies | Automation |
| [Pipeline API](../../Developers/Pipeline-API.md) steps and [MCP](../../MCP/MCP.md) tool calls | Automation |
| AI tools | AI |
| PDF tool calls made with an API key | API |

A credit is counted the same way as on Stirling Cloud: one credit covers one file of up to 25 pages and 5 MB, every input file of a multi-file operation counts, and failed runs don't count. See [How credits are counted](../../Cloud/Plans-and-Billing.md#how-credits-are-counted).

An unlinked server gets 1,000 free credits a month. When they run out, automation, AI and API calls stop until the next month and API calls return HTTP `402` with `ACCOUNT_LINK_REQUIRED`. Manual tools keep working.

A linked server uses your team's monthly credits instead (2,500 on the Team plan), and pay-as-you-go on the [Processor plan](../../Cloud/Plans-and-Billing.md#turn-on-the-processor-plan).

## Connect your server

1. Make sure login is on, then sign in to your server as the organization owner.
2. Open **Settings → Workspace → Account connection** and select **Connect your Stirling account**.
3. Sign in to Stirling Cloud as the account owner.
4. On **Connect this server?**, check that the **Address** is your server, tick **I recognise this address and want to connect it to my team** and select **Connect server**.
5. Back on your server, check the plan and allowance under **Settings → Workspace → Usage & Billing**.

Only the account owner can approve a server. If the address doesn't use HTTPS, Stirling Cloud shows **Not an encrypted address**.

## What is sent

[![Your server sends its user count, usage totals and instance details every 24 hours and receives its plan, Team allowance and processing credits.](/img/account-linking-explained.png)](/img/account-linking-explained.png)

When you connect, the server sends its name and address. It then syncs straight away and every 24 hours: it sends its user count, credits used and instance ID, and gets back your account's plan, user allowance and remaining credits. No PDFs, filenames or user lists are sent.

If the server can't confirm its plan with Stirling Cloud for 3 days, the Team plan features and processing that come from the link pause until it reconnects. Installed licence keys and your data are not affected.

## Manage or disconnect

- **Account connection** lists this server and the other servers connected to your account. **Manage on stirling.com** opens them in Stirling Cloud, where the account owner can rename or remove them (see [Teams](../../Cloud/Teams.md)).
- **Disconnect this instance** stops using your account's plan and allowance. Files on the server are kept.
