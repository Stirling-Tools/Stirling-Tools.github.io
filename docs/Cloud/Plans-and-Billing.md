---
title: Plans, credits and billing
sidebar_label: Plans & billing
sidebar_position: 3
description: What each plan costs, what uses credits and how they are counted on Stirling Cloud and self-hosted servers, and how team owners turn on paid processing and manage billing.
---

# Plans, credits and billing

Manual PDF tools are free, on Stirling Cloud and on your own server. Automation, AI and API calls use credits from a monthly allowance, and after that the team owner can turn on pay-as-you-go. Credits work the same way on Stirling Cloud and on a self-hosted server.

## Plans

| | Free | Team | Enterprise |
|---|---|---|---|
| Price | $0 | $1 per user per month, or $10 per user per year | By quote |
| Credits each month | 1,000 | 2,500 | Set by your contract, unlimited on a licensed server |
| Users | 5 | As many as you buy | Set by your contract |

The current prices are also on [stirling.com/pricing](https://stirling.com/pricing). For what each plan unlocks on a self-hosted server, see [Plans and licences](../Server/Licensing/Plans-and-Licences.md).

## What uses credits

| Work | Credits |
|---|---|
| Tools you run yourself in the editor and reader | Free |
| **[Automate](../Tools/Guides/Automate.md)** runs, Processor pipelines and policies, [processing folders](../Tools/Workspace/Processing-Folders.md) | Yes |
| AI tools and the AI assistant | Yes |
| API calls and MCP actions | Yes |

The monthly allowance belongs to the team and resets each month. **Free credits** in the sidebar shows what is left.

## How credits are counted

- **One credit covers one file of up to 25 pages and 5 MB.**
- A larger file uses one credit per 25 pages or per 5 MB, whichever gives more, up to 1,000 credits for a single file.
- An operation that takes several files, such as merge or compare, counts every input file.
- A file going through the steps of one automation or pipeline run counts once. A very long chain of steps can count again.
- A call or step that fails uses no credits. If a run fails after earlier steps succeeded, the credit for those steps is kept.

For example, a 60-page, 2 MB file uses 3 credits. Merging three 10-page files uses 3 credits, one for each file.

These rules are the same on Stirling Cloud and on a self-hosted server.

## When the team hits its limit

Manual tools keep working. Automations, pipelines and AI tools pause, and API calls return HTTP `402` with `PAYG_LIMIT_REACHED`.

## Where to manage billing

Only the team owner can change the plan, in **Settings → Workspace → Usage & Billing**. Members see a read-only view in **Settings → Billing → Plan**. In the desktop app, select **Open Usage & Billing in browser**.

## Turn on the Processor plan

The Processor plan is pay-as-you-go for everything that uses credits, up to a monthly spend limit you choose.

1. In **Usage & Billing**, on the **Processor** row, select **Switch on the Processor**.
2. Choose **Pay as you go**, set your monthly spend limit and select **Continue to payment**.

To change the limit, select **Raise limit** on the **Processor** row and **Save limit**.

Or choose **Prepay a year** to buy 12 months of credits at a discount, by card or bank transfer. Prepaid credits are used first and expire after 12 months.

Self-hosted servers [linked to your account](../Server/Licensing/Connect-to-Stirling-Cloud.md) use the same credits and the same Processor plan.

## Upgrade to Team or add users

A free team holds up to 5 people. The Team plan is $1 per user per month, or $10 per user per year, and you choose how many users to pay for.

1. In **Usage & Billing**, select **Compare plans → Upgrade to Team**, or **Add capacity** on the **Users** row.
2. Choose **Monthly** or **Annually** and the number of users, then select **Continue to payment**.

If you bought users in blocks of 100, changing your number of users moves your subscription to per-user pricing.

For data residency or SCIM, select **Get an enterprise quote**. Single sign-on through your own identity provider needs a self-hosted server ([OAuth2 / OIDC single sign-on](../Server/Security/OAuth-SSO.md)).

## Payment, invoices and cancelling

- **Payment method → Update** opens the Stripe billing portal.
- **Invoices** lists every invoice.
- On a paid plan, **Manage subscription** opens the Stripe portal, where you can also cancel.
