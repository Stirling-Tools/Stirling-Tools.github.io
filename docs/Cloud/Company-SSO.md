---
title: Company single sign-on
sidebar_label: Company SSO
sidebar_position: 2.5
description: Sign in to your Stirling Cloud team with your work account, or set up SAML with Microsoft Entra ID or another identity provider.
---

# Company single sign-on

Use single sign-on (SSO) to access your company's team in [Stirling Cloud](https://stirling.com/app) with your work account. Company SSO is available in the web app.

- **Joining your team?** [Sign in with your company](#sign-in-with-your-company) using the link from your team leader.
- **Managing a team?** [Set up SSO](#set-up-sso) on an Enterprise plan or trial. [Requiring SSO](#require-sso-for-everyone) is a separate step.

## Sign in with your company

Open the **Company sign-in link** your team leader shared and select **Continue with company SSO**. The link tells Stirling which company to use.

**No link?** Select **Continue with company SSO** on the Stirling sign-in page and enter your work email. If Stirling can't find your company by its email domain, ask your team leader for the link.

Sign in with your work account in the same browser tab. When you return to Stirling, check the email under **Company identity**.

| Your account | What to select |
| --- | --- |
| You're new to Stirling | **Continue to my company team**. You join as a Member without a separate invitation. |
| You already belong to this team but haven't linked your account | **Link an existing Stirling account**. [Verify your account](#link-an-existing-stirling-account) to keep your role and data. |
| You've linked your account or enabled SSO for the team | **Continue to my company team**. You keep your existing role. |

When Stirling shows **Your account is connected**, check the team name and select **Continue**.

![Stirling shows the company identity and offers to continue to the team or link an existing account](/img/cloud/sso-sign-in.jpg)

### Link an existing Stirling account

Stirling checks that you control both accounts, even when the email addresses match.

1. After signing in with your company, select **Link an existing Stirling account**.
2. Under **Verify your existing account**, check the Stirling account shown or sign in with your usual method. To use a code, enter your Stirling email, open **Use an email verification code** and select **Email me a verification code**. Enter the code in this tab and select **Verify code**.
3. Select **Connect my existing account**, then **Continue**.

If either account is wrong, select **Cancel linking** and start again. If your existing account belongs to a personal team or another company, ask your team leader for help. Linking can't transfer accounts between teams.

## Set up SSO

Sign in as a team leader on an active Enterprise plan or trial. If a colleague manages your SAML 2.0 identity provider, send them the two values below and ask them for the metadata file.

### Configure your identity provider

Open **Settings → Workspace → Single Sign On**. Use **Copy** next to each value in your workspace. The screenshot below shows example values.

| Copy from Stirling | Where it goes in the SAML application |
| --- | --- |
| **Identifier (Entity ID)** | **Identifier (Entity ID)** or **Audience** identifies Stirling to your provider. |
| **Reply URL (ACS)** | **Reply URL** or **Assertion Consumer Service URL** is where your provider sends the sign-in response. |

<Tabs groupId="cloud-saml-provider">
<TabItem value="entra" label="Microsoft Entra ID">

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/), open **Enterprise applications → New application → Create your own application**. Name it Stirling and choose the non-gallery option.
2. Open **Single sign-on → SAML**. Edit [Basic SAML Configuration](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal-setup-sso), paste both values from Stirling and save.
3. In **Attributes & Claims**, choose [Persistent](https://learn.microsoft.com/en-us/entra/identity-platform/saml-claims-customization#nameid-format) for the Name ID format. Map the email address claim to `user.mail`. Check that your test user has a work email.
4. In **Properties**, set **Assignment required?** to **Yes** and save. Under **Users and groups**, [assign the team leader's work account](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal) for testing.
5. Return to **Single sign-on**. Under **SAML Certificates**, download **Federation Metadata XML**.

</TabItem>
<TabItem value="other" label="Other SAML providers">

1. Create a SAML 2.0 application for Stirling and enter the two values above.
2. Sign the SAML assertion. Send a `persistent` or `emailAddress` NameID and the user's work email in the `email` attribute.
3. Restrict access to assigned users and assign the team leader's work account for testing.
4. Export the identity provider's metadata XML for this application.

</TabItem>
</Tabs>

### Save and test the connection

1. In Stirling, upload **Federation Metadata XML** and select **Save SAML connection**. The XML file can be up to 128 KB and must contain the provider's issuer, sign-in URL and public signing certificate.
2. Stirling displays the **Issuer** from the saved file. Before enabling SSO, you can select **Replace XML** to update the file for the same issuer. Save and test again after replacing it.
3. Select **Test connection** and sign in with your own work account. Check the work email when you return to Settings. If it's wrong, select **Test again**. If it's missing, check the email claim with your administrator.

![Single Sign On settings after a successful test, with the work email verified and the confirmation box still unticked](/img/cloud/sso-setup.jpg)

### Enable SSO and share the link

Testing leaves your original Stirling session in place. The team leader who ran the test must check the provider name, tick the confirmation box and select **Enable company SSO**. This links the tested work account to that leader's Stirling account and preserves their role, billing and data.

**1 account connected** means your account is linked. SSO is now optional. Existing members can still sign in as before.

Assign employees to the application in your identity provider. Copy the **Company sign-in link** from Stirling and send it with the [sign-in instructions](#sign-in-with-your-company). Start with a few people and check that they can reach the right team.

## Require SSO for everyone

:::warning[Before you switch]
Make sure everyone can access the company application. Ask existing members to link their accounts and check any scripts that use personal API keys. Requiring SSO immediately blocks other sign-in methods, existing password sessions and personal API keys.
:::

1. Use the **Company sign-in link** to sign in as a team leader, even if you just tested the connection.
2. Return to **Settings → Workspace → Single Sign On**.
3. Turn on **Require company SSO** and confirm.

If the switch is disabled, hover over it or focus it with **Tab** to see why. Only a team leader signed in through company SSO can change this setting, and the Enterprise plan or trial must be active.

To restore previous sign-in methods and personal API keys, turn off the switch and confirm **Make SSO optional**. The provider and linked accounts stay connected. People who joined only through SSO still use SSO.

## Remove a member

Company SSO doesn't sync your directory. Members can't leave the team themselves, even when SSO is optional.

1. Remove the person's access to the application at your identity provider first. Otherwise they can sign in again and rejoin as a Member.
2. In Stirling, go to **Settings → Workspace → Users** and select **Remove from team** for that person.

Removing access at the provider alone leaves the Stirling membership in place. A sign-in already authorised by the provider can still finish, so check the member list again if a sign-in was in progress.

## Troubleshooting

| What happened | What to do |
| --- | --- |
| Sign-in keeps returning to the company page | Select **Sign out and switch accounts** to use a different account. If the attempt expired, start again from your company link in one tab. |
| The provider rejects sign-in | Ask your administrator to check your application assignment, the two SAML values and your email claim. |
| The signing certificate is expiring | The uploaded XML is a snapshot. Contact Stirling support before rotating a live certificate, changing providers or removing the connection. Keep the current application available until the change is arranged. |
| The Enterprise plan or trial ended | The existing policy stays in place. Current members can sign in and link their accounts. Renew Enterprise access to change the policy or let new or removed members join. |
| No team leader can sign in | Contact Stirling support for account recovery. |
