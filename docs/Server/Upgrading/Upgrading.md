---
sidebar_position: 0
title: Upgrading your server
description: Upgrade a self-hosted server from any version, including 2.x and 3.x releases and V1 (0.x and 1.x), and roll back if you need to.
sidebar_label: Overview
---

# Upgrading your server

Settings, users, API keys and the database carry over on every upgrade, but the database is upgraded in place, so back up first.

## Which steps you need

- **From 2.0 or later** (for example 2.7.0 or 3.4.0): back up `configs/`, check [Breaking changes](./Breaking-Changes.md) for every version between yours and the new one, then follow [Upgrade](#upgrade) and [After upgrading](#after-upgrading).
- **From V1** (any 0.x or 1.x release): follow every step on this page. They take a V1 server straight to the current release.

## Before you upgrade

1. Read [Breaking changes](./Breaking-Changes.md), especially if you customised the UI, disabled tools by ID, use SAML or run the JAR.
2. Write down the version you run now, such as `3.6.1`, in case you need to roll back. If you run `latest`, note the image digest.
3. Stop the server and back up:
   - the `configs` folder, which holds `settings.yml`, `custom_settings.yml`, the built-in database and any licence file
   - `customFiles`, `pipeline` and any extra OCR language files
   - your external database, with its own backup tool

   Use a new backup folder each time, named after the version you noted:

   ```bash
   # Bind mount
   cp -a ./configs ./configs-3.6.1
   # Named volume
   docker cp stirling-pdf:/configs ./configs-3.6.1
   ```

   If `/configs` has no mount, your settings and database are inside the container and are lost when it is recreated. Copy them out with `docker cp stirling-pdf:/configs ./configs`, add `./configs:/configs` under `volumes:` in your compose file, then back up as above.

4. If you can, try the upgrade on a copy of this data first.

## Upgrade

### Docker

Point your compose file at the current image, keeping your volumes and environment variables:

```yaml
services:
  stirling-pdf:
    image: docker.stirlingpdf.com/stirlingtools/stirling-pdf:latest
```

```bash
docker compose pull
docker compose up -d
```

Use `latest-fat` or `latest-ultra-lite` if that's the variant you ran, or pin a version tag. See [Install with Docker](../Install/Docker.md).

### JAR

1. Install Java 25 if you don't have it. V1 ran on Java 17.
2. Stop the server.
3. Download the new JAR from [GitHub Releases](https://github.com/Stirling-Tools/Stirling-PDF/releases): `Stirling-PDF-with-login.jar` if you use login, `Stirling-PDF-server.jar` for API-only use, otherwise `Stirling-PDF.jar`.
4. Replace the old JAR and start it from the same folder, so it finds `configs/`.

See [Install with Java (JAR)](../Install/JAR.md).

## What happens on first start after V1

- `settings.yml` is rewritten in the current format. Your values are kept, new settings get defaults and removed ones are dropped. See [Settings changes](./Settings-Changes.md).
- The database is upgraded in place.
- The free user limit becomes 5 or your current number of users, whichever is higher. It can't change after that.
- Existing single sign-on users can keep using SAML without an Enterprise licence.
- Everyone has to sign in again once.

## After upgrading

Check that:

- admins and users can sign in, including through SSO
- **Settings → Workspace → Usage & Billing** shows the plan and user limit you expect
- tools you disabled are still disabled (see [Settings changes](./Settings-Changes.md#removed-and-renamed-settings) if one came back)
- your API integrations and any branding still work

## Roll back

1. Stop the server.
2. Restore your backup:

   ```bash
   # Bind mount
   mv ./configs ./configs-after-upgrade
   cp -a ./configs-3.6.1 ./configs
   # Named volume, with the container stopped
   docker cp ./configs-3.6.1/. stirling-pdf:/configs
   ```

3. If you use an external database, restore its pre-upgrade backup.
4. Start the version or image digest you noted before upgrading.

Don't start an older version against a database the new version has already upgraded.
