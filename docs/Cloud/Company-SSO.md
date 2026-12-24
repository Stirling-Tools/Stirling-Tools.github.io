---
title: Company single sign-on
sidebar_label: Company SSO
sidebar_position: 2.5
description: Sign in to your Stirling Cloud team with your work account, or set up SAML with Microsoft Entra ID or another identity provider.
---

# Company single sign-on

Use single sign-on (SSO) to access your company's team in [Stirling Cloud](https://stirling.com/app) with your work account, in the web app or the [desktop app](#sign-in-on-the-desktop-app).

- **Joining your team?** [Sign in with your company](#sign-in-with-your-company) using the link from your team leader.
- **Already in the team?** See [what you need to do](#what-team-members-need-to-do) when SSO is turned on or required.
- **Managing a team?** [Set up SSO](#set-up-sso) on an Enterprise plan or trial. [Requiring SSO](#require-sso-for-everyone) is a separate step.

## Sign in with your company

If you already belong to the team, check your email address before your first company sign-in. If your Stirling account uses a different address from your work account, contact your team leader first. Signing in with a different address can create a separate account. Stirling can't combine those accounts during sign-in.

Open the **Company sign-in link** your team leader shared. Select **Continue with company SSO** and sign in with your work account in the same tab. New employees join as Members and go straight to the app. Returning users keep their roles.

![Company sign-in page with Continue with company SSO](/img/cloud/sso-sign-in.jpg)

**Sign in with your work email.** If Stirling has added your company's email domain, select **Continue with company SSO** on the Stirling sign-in page and enter your work email. Stirling sends you to your company's sign-in page. If it can't find your company, ask your team leader for the link.

### Sign in on the desktop app

You need desktop version 3.6.3 or later.

1. On **Sign in to Stirling**, select **Continue with company SSO**. If the app is already open without an account, go to **Settings → Connection Mode** and select **Sign In** first.
2. Enter your work email or paste the **Company sign-in link**, then select **Continue with company SSO**. If your organisation has locked the app to its SSO, there is nothing to enter.
3. Finish signing in with your work account in the browser window that opens. The app then signs you in.

If your work email already has a Stirling account, the app asks you to link it first. Select **Connect account in browser**, [verify your account](#verify-your-existing-team-account), then return to the app and sign in again. You only do this once.

### Verify your existing team account

If your work email matches an existing Stirling account, Stirling asks you to verify it after company sign-in. The leader who enabled SSO already connected their tested work account during setup.

1. Under **Verify your existing account**, check the account shown or sign in with your usual method.
2. If you prefer an email code, enter your Stirling email, open **Use an email verification code** and select **Email me a verification code**. Enter the code in this tab and select **Verify code**.
3. Check both identities and select **Connect my existing account** to keep your role and data.

If either account is wrong, select **Cancel linking** and start again. Linking can't transfer accounts between teams. If your existing account isn't in your company's team, see the table below.

### What team members need to do

Your team leader first turns on SSO as an option, and can later require it for everyone.

| Your situation | When SSO is optional | When SSO is required |
| --- | --- | --- |
| You're in the team but haven't used SSO | Keep signing in as before, or [link your account](#verify-your-existing-team-account) early. | Your current session stops working. Sign in with company SSO and link your account. You keep your role and data. |
| You're new to Stirling | Open the company link to join. | The same. |
| Your company hasn't given you access to the Stirling application | Keep signing in as before. | You can't sign in until your IT team gives you access. |
| Your Stirling account uses a different address from your work email | Keep signing in as before. Don't use SSO yet, as it can create a separate account. | You can't sign in to that account. Contact your team leader before this happens. |
| Your work email has a Stirling account outside the team | You can't join the team with SSO or accept an invitation. Ask your team leader to contact Stirling support. | The same. |

You can still link your account after SSO is required. On the desktop app, [update to version 3.6.3 or later](#sign-in-on-the-desktop-app), log out, then sign in with company SSO.

## Set up SSO

Sign in as a team leader on an active Enterprise plan or trial. If a colleague manages your SAML 2.0 identity provider, send them the two values below and ask them for the metadata file.

### Configure your identity provider

Open **Settings → Workspace → Single Sign On**. Select **Setup guide** and choose **Microsoft Entra ID** or **Other SAML**. Use **Copy** beside each value. The last page explains how employees can sign in after you enable SSO.

| Copy from Stirling | Where it goes in the SAML application |
| --- | --- |
| **Identifier (Entity ID)** | **Identifier (Entity ID)** or **Audience** identifies Stirling to your provider. |
| **Reply URL (ACS)** | **Reply URL** or **Assertion Consumer Service URL** is where your provider sends the sign-in response. |

**Use a persistent NameID.** This is how Stirling recognises the same person after a name or email change. Choose a unique value that never changes or gets reassigned. Send the work email separately. An email address or user principal name (UPN) can change and make an employee appear to be a new person. Stirling blocks new connections that use an email address as the identifier.

<Tabs groupId="cloud-saml-provider">

<TabItem value="entra" label="Microsoft Entra ID">

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/), open **Enterprise applications → New application → Create your own application**. Name it Stirling and choose the non-gallery option.
2. Open **Single sign-on → SAML**. Edit [Basic SAML Configuration](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal-setup-sso), paste both values from Stirling and save.
3. In **Attributes & Claims**, edit **Unique User Identifier (Name ID)**. Choose [Persistent](https://learn.microsoft.com/en-us/entra/identity-platform/saml-claims-customization#nameid-format) and a stable source such as `user.objectid`. Map the separate email address claim to `user.mail`. Check that your test user has a work email.

4. In **Properties**, set **Assignment required?** to **Yes** and save. Under **Users and groups**, [assign the team leader's work account](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal) for testing.
5. Return to **Single sign-on**. Under **SAML Certificates**, download **Federation Metadata XML**.

</TabItem>
<TabItem value="other" label="Other SAML providers">

1. Create a SAML 2.0 application for Stirling and enter the two values above.
2. Sign the SAML assertion. Use a persistent NameID with a stable, unique value. Send the user's work email in the separate `email` attribute.
3. Restrict access to assigned users and assign the team leader's work account for testing.
4. Export the identity provider's metadata XML for this application.

</TabItem>
</Tabs>

### Save and test the connection

1. In Stirling, upload **Federation Metadata XML** and select **Save SAML connection**. The XML file can be up to 128 KB and must contain the provider's issuer, sign-in URL and public signing certificate.
2. Stirling displays the **Issuer** from the saved file. Before enabling SSO, you can select **Replace XML** to update the file for the same issuer. Save and test again after replacing it.
3. Select **Test connection** and sign in with your own work account. Check the work email when you return to Settings. If your provider keeps choosing the wrong account, sign out of the provider first and select **Test again**. If the email is missing, check the work email claim and the user's email field.

![Single Sign On settings after a successful test, with the work email verified and the confirmation box still unticked](/img/cloud/sso-setup.jpg)

### Enable SSO and share the link

**Add people who already use Stirling first.** If someone has a Stirling account on their work email but isn't in your team, [invite them](./Teams.md#invite-members) and ask them to accept before you enable SSO. Invitations stop working once SSO is on, and SSO can't move their account into your team.

Testing leaves your original Stirling session in place. The team leader who ran the test must check the provider name, tick the confirmation box and select **Enable company SSO**. This links the tested work account to that leader's Stirling account and preserves their role, billing and data.

**1 account connected** means your account is linked. SSO is now optional. Existing members can still sign in as before.

Assign employees to the application in your identity provider. Copy the **Company sign-in link** from Stirling and send it with the [sign-in instructions](#sign-in-with-your-company). Start with a few people and check that they can reach the right team.

**Let employees find SSO by email.** Your link works as soon as you enable SSO. To use work email as well, send your Stirling contact the company sign-in link and each email domain you use, such as `example.com` and `uk.example.com`. Stirling adds each domain separately. Refresh **Workspace → Single Sign On** and check **Work email sign-in** for your domains. Employees with other email domains can still use the company link if you assigned them to the application.

### Prepare the desktop app

Update every device to desktop version 3.6.3 or later before you require SSO. Earlier versions can't use company SSO, so they lose access to Stirling Cloud once it is required.

To stop people using other accounts on managed devices, [lock the desktop app to your company's SSO](../Desktop/Managed-Deployment.md#lock-sign-in-to-your-companys-sso).

## Require SSO for everyone

:::warning[Before you switch]
Make sure everyone can access the company application. Check that existing members can reach their original accounts through SSO. Compare the **accounts connected** count with your member list to see how many still need to link. Members can link later, but anyone whose Stirling account uses a different address from their work email will lose access to it. Contact Stirling support about those accounts first. [Update the desktop app](#prepare-the-desktop-app) on every device. Requiring SSO immediately blocks other sign-in methods and existing password sessions.
:::

1. Use the **Company sign-in link** to sign in as a team leader, even if you just tested the connection.
2. Return to **Settings → Workspace → Single Sign On**.
3. Turn on **Require company SSO** and confirm.

If the switch is disabled, hover over it or focus it with **Tab** to see why. Only a team leader signed in through company SSO can change this setting, and the Enterprise plan or trial must be active.

To restore previous sign-in methods, turn off the switch and confirm **Make SSO optional**. The provider and linked accounts stay connected. People who joined only through SSO still use SSO.

## Remove a member

Company SSO doesn't sync your directory. Members can't leave the team themselves, even when SSO is optional.

1. Remove the person's access to the application at your identity provider first. Otherwise they can sign in again and rejoin as a Member.
2. In Stirling, go to **Settings → Workspace → Users** and select **Remove from team** for that person.

Removing access at the provider alone leaves the Stirling membership in place. A sign-in already authorised by the provider can still finish, so check the member list again if a sign-in was in progress.

## Troubleshooting

| What happened | What to do |
| --- | --- |
| Sign-in keeps returning to the company page | Select **Sign out and switch accounts** to use a different account. If the attempt expired, start again from your company link in one tab. |
| The desktop app shows access errors after SSO becomes required | Check that the app is version 3.6.3 or later. Log out, then select **Continue with company SSO**. |
| Stirling asks for a persistent NameID | Use a stable identifier and send the email separately. For an active connection, contact Stirling support before changing the NameID mapping. Existing users could lose access to their original accounts. |
| A work email changed | Keep the same NameID. The original email may still appear in Stirling. Contact support if the user sees a different account. |
| The provider rejects sign-in | Ask your administrator to check your application assignment, the two SAML values and your email claim. |
| The signing certificate is expiring | The uploaded XML is a snapshot. Contact Stirling support before rotating a live certificate, changing providers or removing the connection. Keep the current application available until the change is arranged. |
| The Enterprise plan or trial ended | The existing policy stays in place. Current members can sign in and link their accounts. Renew Enterprise access to change the policy or let new or removed members join. |
| No team leader can sign in | Contact Stirling support for account recovery. |
