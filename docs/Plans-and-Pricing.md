---
title: Plans and pricing
sidebar_label: Plans & pricing
sidebar_position: 2
icon: card
description: One subscription for Stirling Cloud, the desktop app and your own servers. What each plan costs and includes, how credits are counted, and how to manage billing.
---

# Plans and pricing

One subscription covers Stirling Cloud, the desktop app and your own servers. A Team plan bought on stirling.com applies to your team on Stirling Cloud and to every server you [link to your account](./Server/Licensing/Connect-to-Stirling-Cloud.md).

Manual PDF tools are always free. Automation, AI and API calls use credits from your team's monthly allowance, and after that the team owner can turn on pay-as-you-go.

## Plans

| | Free | Team | Enterprise |
|---|---|---|---|
| Price | $0 | $1 per user per month, or $10 per user per year | By quote |
| Users | 5 | As many as you buy | Set by your contract |
| Credits each month, per team | 1,000 | 2,500 | Set by your contract |
| [SCIM user provisioning](./Server/Security/Sign-in-and-Security.md#scim-user-provisioning) | - | - | Yes |
| [Company SSO on Stirling Cloud](./Cloud/Company-SSO.md) | - | - | Yes |
| Data residency on Stirling Cloud | - | - | Yes |

A team's credits are shared with every server linked to it. On the Free or Team plan, a server that isn't linked gets its own 1,000 credits a month. The current prices are also on [stirling.com/pricing](https://stirling.com/pricing).

### On your own server

Every plan includes the self-hosted server, with all PDF tools, [OAuth2 / OIDC single sign-on](./Server/Security/OAuth-SSO.md) and server certificate [signing](./Server/Security/Signing.md). The Team and Enterprise plans add features for larger deployments.

<details>
<summary>Self-hosted features by plan</summary>

| | Free | Team | Enterprise |
|---|---|---|---|
| All PDF tools, [OAuth2 / OIDC single sign-on](./Server/Security/OAuth-SSO.md), server certificate [signing](./Server/Security/Signing.md) | Yes | Yes | Yes |
| [External database](./Server/Storage/Database.md) and [clustering](./Server/Operations/Clustering.md) | - | Yes | Yes |
| S3 or database [file storage](./Server/Storage/File-Storage.md) | - | Yes | Yes |
| [Encryption at rest](./Server/Storage/File-Storage.md#encryption-at-rest) for stored files | - | Yes | Yes |
| Prometheus metrics ([usage monitoring](./Server/Operations/Usage-Monitoring.md)) | - | Yes | Yes |
| Custom PDF metadata | - | Yes | Yes |
| [SAML2 single sign-on](./Server/Security/SAML-SSO.md) | - | - | Yes |
| [Audit logging](./Server/Security/Audit-Logging.md) and **Usage Analytics** | - | - | Yes |
| Database backup and import email notifications | - | - | Yes |
| Offline activation with a certificate file | - | - | Yes |

</details>

To put a plan on your own server, see [Licences](./Server/Licensing/Plans-and-Licences.md).

## Upgrade or add users

1. In **Usage & Billing**, select **Compare plans → Upgrade to Team**, or **Add capacity** on the **Users** row.
2. Choose **Monthly** or **Annually** and the number of users, then select **Continue to payment**.

On a Stirling Cloud Enterprise plan or trial, a team leader can [set up company SSO](./Cloud/Company-SSO.md#set-up-sso) with Microsoft Entra ID or another SAML 2.0 provider. For a self-hosted server, see [SAML](./Server/Security/SAML-SSO.md) or [OAuth2 / OIDC](./Server/Security/OAuth-SSO.md).

### Need Enterprise?

For data residency, SAML single sign-on, SCIM provisioning, audit logging or a custom user count, [book a demo](https://stirling.com/book-a-demo) or email support@stirlingpdf.com for a quote.

## Credits and the Processor plan

### What uses credits

| Work | Credits |
|---|---|
| Tools you run yourself in the editor and reader | Free |
| **[Automate](./Tools/Advanced/Automate.md)** runs, Processor pipelines and policies, [processing folders](./Tools/Workspace/Processing-Folders.md) | Yes |
| AI tools and the AI assistant | Yes |
| API calls and MCP actions | Yes |

The monthly allowance resets each month. The credits counter in the Stirling Cloud sidebar shows what is left.

### How credits are counted

- **One credit covers one file of up to 25 pages and 5 MB.**
- A larger file uses one credit per 25 pages or per 5 MB, whichever gives more.
- An operation that takes several files, such as merge or compare, counts every input file.
- A file going through one automation or pipeline run counts once for every 10 steps.
- A call or step that fails uses no credits.

For example, a 60-page, 2 MB file uses 3 credits.

### When the team hits its limit

Manual tools keep working. Automations, pipelines and AI tools pause, and API calls return HTTP `402`:

- `PAYG_LIMIT_REACHED` on Stirling Cloud.
- `ACCOUNT_LINK_REQUIRED` on your own server.

### Turn on the Processor plan

The Processor plan is pay-as-you-go for everything that uses credits, up to a monthly spend limit you choose. Linked servers use it too.

1. In **Usage & Billing**, on the **Processor** row, select **Switch on the Processor**.
2. Choose **Pay as you go**, set your monthly spend limit and select **Continue to payment**.

To change the limit, select **Raise limit** on the **Processor** row and **Save limit**.

Or choose **Prepay a year** to buy 12 months of credits at a discount, by card or bank transfer. Prepaid credits are used first and expire after 12 months.

## Payment, invoices and cancelling

Only the team owner can change the plan, in **Settings → Workspace → Usage & Billing**. Members see a read-only view in **Settings → Billing → Plan**. In the desktop app, select **Open Usage & Billing in browser**.

- **Payment method → Update** opens the Stripe billing portal.
- **Invoices** lists every invoice.
- On a paid plan, **Manage subscription** opens the Stripe portal, where you can also cancel.
