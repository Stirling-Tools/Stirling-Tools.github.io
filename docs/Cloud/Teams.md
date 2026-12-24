---
title: Teams
sidebar_label: Teams
sidebar_position: 2
description: How Stirling Cloud teams share a plan and credits, and how owners invite, remove and hand over members or connect servers.
---

# Teams

Every Stirling Cloud account belongs to a team, which shares one plan and credit allowance. When you sign up you get a personal team with just you in it. If you [join through company SSO](./Company-SSO.md#sign-in-with-your-company), you join your company's team directly.

## Owners and members

| | Team owner | Member |
|---|---|---|
| Use every tool, AI and the API | Yes | Yes |
| Open the Processor | Yes | No |
| Invite and remove members, rename the team | Yes | No |
| Manage the plan, spend cap and invoices | Yes | No |
| Approve self-hosted servers | Yes | No |
| Leave a team without company SSO | After handing over ownership | Yes |

Owners manage the team in **Settings → Workspace → Users**. Members see it under **Settings → Account Settings → Users**. In the desktop app it is under **Settings → Team**.

## Invite members

For an Enterprise team using [company SSO](./Company-SSO.md#set-up-sso), assign people to your sign-in application and share the **Company sign-in link** instead of an email invitation. Invite anyone who already has a Stirling account [before you enable SSO](./Company-SSO.md#enable-sso-and-share-the-link).

For other teams, select **Invite people**, enter the email address and select **Send invite**.

The person signs in or creates an account with the invited address, then selects **Accept** on the banner.

- Invitations expire after 7 days. Withdraw one with **Cancel invitation**.
- You can't invite someone who pays for their own subscription.
- A free team holds up to 5 people. For more, [upgrade to Team](../Plans-and-Pricing.md#upgrade-or-add-users).

## Leave or remove

On teams with company SSO enabled, members can't leave on their own. A team leader must [remove access at the provider and in Stirling](./Company-SSO.md#remove-a-member).

For other teams, use the following options.

- **Members:** select **Leave Team** to return to your personal team.
- **Owners:** select **Remove from team** on a member. They keep their account but lose access to the team.

If a team has no owner, a member can select **Become team owner**.

## Transfer ownership

Select **Transfer ownership** on the member and confirm. You become a member. The plan and credits stay with the team.

If the team has connected self-hosted servers, start the transfer on the server instead: open **Settings → Workspace → Users** there and change the recipient's role to **Organisation Owner**.

## Connected self-hosted servers

A self-hosted server can share your team's credits. Its admin starts the link from the server ([Connect to Stirling Cloud](../Server/Licensing/Connect-to-Stirling-Cloud.md)), which opens **Connect this server?** on Stirling Cloud. The team owner approves it:

1. Check that the **Address** is your server.
2. Tick **I recognise this address and want to connect it to my team** and select **Connect server**.

**Settings → Workspace → Connected instances** lists connected servers. **Remove connection** revokes a server's access to your team.
