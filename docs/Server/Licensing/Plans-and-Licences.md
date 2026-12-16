---
sidebar_position: 1
title: Licences
description: How to put the Team or Enterprise plan on a self-hosted server, user limits, and how to activate an Enterprise licence.
sidebar_label: Licences
---

# Licences

A self-hosted server runs on the Free plan until you add the Team or Enterprise plan. For prices, what each plan includes and how credits work, see [Plans and pricing](../../Plans-and-Pricing.md).

The Team and Enterprise plans need a login-capable build (`latest`, `latest-fat` or `Stirling-PDF-with-login.jar`). The `latest-ultra-lite` image and the other JARs have no plans or admin settings.

## User limits

- **Free plan:** 5 users. A server upgraded from V1 keeps its existing user count as the limit if that is higher.
- **Team plan:** the users you bought on stirling.com.
- **Enterprise plan:** the licence sets the limit.

When the server reaches its limit, no more users can be added and admins see a notice such as **Team plan needed** or **Your server has more users than your plan covers**. To add users on the Team plan, buy more users on stirling.com. See [Upgrade to Team or add users](../../Plans-and-Pricing.md#upgrade-to-team-or-add-users).

## Running a paid API service

A server used only through the API, with no one using the tools by hand, still uses credits for its API calls. An unlinked server stops API calls when its 1,000 free credits run out, and returns HTTP `402` with `ACCOUNT_LINK_REQUIRED`.

To keep the API running past that, [link the server to your Stirling Cloud account](./Connect-to-Stirling-Cloud.md). The server then uses your team's credits, and the team owner can [turn on the Processor plan](../../Plans-and-Pricing.md#turn-on-the-processor-plan) to pay as you go up to a monthly spend limit. For a server without internet access, ask for an Enterprise licence.

Linking needs login, so run `Stirling-PDF-with-login.jar` or the `latest` image with login on, not `Stirling-PDF-server.jar`.

## Get the Team or Enterprise plan

Only the organization owner can link the server or activate a licence, and login must be on.

**Team plan:** link the server to your account on stirling.com, then sign up for the Team plan there. See [Connect to Stirling Cloud](./Connect-to-Stirling-Cloud.md) and [Upgrade to Team or add users](../../Plans-and-Pricing.md#upgrade-to-team-or-add-users).

**Enterprise plan:** [book a demo](https://stirling.com/book-a-demo) or email support@stirlingpdf.com. You get a licence key, or a certificate file for servers without internet access.

## Activating your Enterprise license

1. <a id="activating-your-license"></a>Sign in as the organization owner and open **Settings → Workspace → Usage & Billing**.
2. Select **Got a license key or certificate file?**
3. Choose **License Key** and paste your key, or choose **Certificate File**, select **Choose License File** and pick your `.lic` or `.cert` file.
4. Select **Save Changes**.

The plan applies straight away, with no restart. Replacing an existing key can't be undone, so keep a copy of it.

A licence key is checked online. A certificate file works offline: it must start with `-----BEGIN LICENSE FILE-----`, and the server saves it in `configs/`, keeping a copy of any file it replaces in `configs/backup/`.

### Set the licence in settings.yml

For scripted deployments, set the key and restart:

<Tabs groupId="config-methods">
  <TabItem value="settings" label="Settings File">
    ```yaml
    premium:
      enabled: true
      key: your-licence-key
    ```
  </TabItem>
  <TabItem value="env" label="Environment Variable">
    ```bash
    PREMIUM_ENABLED=true
    PREMIUM_KEY=your-licence-key
    ```
  </TabItem>
</Tabs>

For a certificate file, put it in the config folder and point to it with the `file:` prefix, for example `key: file:configs/licence.lic`.

## Billing and the organization owner

- **Team plan:** manage the plan, users, invoices and cancelling on stirling.com. See [Plans and pricing](../../Plans-and-Pricing.md).
- **A licence bought in the app:** on **Settings → Workspace → Usage & Billing**, select **Manage** on your current plan to open the Stripe billing portal. Stripe may email you a sign-in link first.

Only the organization owner can manage **Usage & Billing** and the link to Stirling Cloud. The owner is the first admin account. To hand it over, open **Settings → Workspace → Users**, set another user's role to **Org Owner** and confirm **Transfer ownership**. The new owner becomes an admin.
