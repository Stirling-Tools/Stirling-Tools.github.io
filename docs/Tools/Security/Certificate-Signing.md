---
sidebar_position: 2
title: Certificate signing
description: Sign PDFs with a digital certificate, check existing signatures and add trusted timestamps.
sidebar_label: Certificate signing
---

# Certificate signing

A certificate signature proves who signed a PDF and shows if anyone changes it afterwards.

On a self-hosted server, an admin sets up the server certificate, which certificate authorities count as trusted, revocation checks and the allowed timestamp servers ([Signing certificates and trust](../../Server/Security/Signing.md)).

## Sign with a certificate

1. Open your PDF and pick **Sign with Certificate**.
2. In **Certificate source**, choose where the certificate comes from. This step only appears when there is more than one option.
   - **Upload** - your own certificate file.
   - **Server** - your organisation's certificate, held on the server. **Signs as** shows which certificate it is.
   - **This device** - a digital ID on your computer, smart card or security key, in the desktop app. See [On the desktop app](#on-the-desktop-app).
3. For **Upload**, in the **Certificate** step pick the **Format**, choose your files, then enter the **Certificate Password** if there is one.

   | Format | Files |
   |---|---|
   | PKCS12 or PFX | One `.p12` or `.pfx` file |
   | PEM | A private key (`.pem`, `.der`, `.key`) and a certificate (`.pem`, `.der`, `.crt`, `.cer`) |
   | JKS | A Java keystore (`.jks`, `.keystore`) |

4. In **Signature appearance**, leave **Show signature on page** unticked for an invisible signature. For a visible one, tick it. With **Add your signature** ticked, pick **Your name**, a saved signature, or **New signature** to draw, type or upload one.
5. Optional: open **More options**:
   - **Logo behind signature** (visible signatures, on by default) - your organisation's logo if an admin uploaded one, otherwise the Stirling PDF logo, faded behind the signature. **This device** uses the Stirling PDF logo.
   - **Certificate details** (visible signatures) - adds the certificate's full name.
   - **Reason** and **Location** - printed on a visible signature and saved in its properties.
   - **Signer name** - saved in the signature's properties, and printed as the large name when you pick **Your name**.
6. For a visible signature, choose where it goes in **Signature placement**:
   - If the PDF has empty signature fields, pick **Signature field** and choose one, or pick **Custom position**.
   - For a custom position, click **Place on the page**, then click the page. Drag the box to move it, or drag a corner to resize it. Unplaced, it goes in the bottom-right corner of the **Signature page**.
7. Click **Sign PDF**.

Good to know:

- Signing a PDF/A-2b or PDF/UA-1 file keeps it compliant.
- Expired or not-yet-valid certificates are refused.
- PDF viewers show self-signed certificates as unverified.
- For proof of when the file was signed, run [Timestamp PDF](#timestamping-pdfs) afterwards.

## On the desktop app

The desktop app can sign with a digital ID in the Windows certificate store or the macOS keychain, including one on a smart card or security key, or read a card directly (PKCS#11). This works in every connection mode and always signs on your computer.

1. In **Certificate source**, choose **This device**.
2. On Windows and macOS, insert your card or key if you use one, then pick your ID from the **Digital ID** list. For an ID on a card or key, Windows or macOS asks for your PIN when you sign.
3. If your ID isn't listed, click **Read the card directly**. On Linux, you start here. Pick the **Card software (PKCS#11)**, enter the **PIN**, set **Slot (optional)** if needed, then click **Show digital IDs** and pick one.
4. Continue with **Signature appearance** and click **Sign PDF**.

:::warning
Cards lock after a few wrong PINs. Check your PIN before you click **Show digital IDs**.
:::

Common card software (OpenSC, YubiKey, SoftHSM2 and others) is found automatically. If yours isn't in the **Card software (PKCS#11)** list, set the `STIRLING_PKCS11_LIBRARIES` environment variable to its full path (comma-separated for several) and restart the app.

## Validating signatures

1. Open the signed PDF and pick **Validate PDF Signature**.
2. Optional: under **Custom Certificate File X.509 (Optional)**, add a certificate (`.cer`, `.crt`, `.pem` or `.der`) to check the signatures against. It replaces the usual trusted certificate authorities for that check.
3. Click **Validate Signatures**.

Each signature gets a status:

- **Valid** - the signature is intact and the signer's certificate is trusted.
- **Valid, signer not verified** (**Unverified** in lists) - the signature is intact, but a trust check failed. The result lists why.
- **Invalid** - the cryptographic check failed.

You can download the results as a PDF report, CSV or JSON.

## Timestamping PDFs

**Timestamp PDF** adds a trusted RFC 3161 timestamp that proves the PDF existed at a point in time.

1. Open the PDF and pick **Timestamp PDF**.
2. In **Select a TSA server**, pick a Time Stamp Authority: DigiCert, Sectigo, SSL.com, FreeTSA, MeSign, or one your admin added. DigiCert is the default unless your admin changed it.
3. Click **Apply Timestamp**.

Only a hash of the document goes to the timestamp server. Existing signatures stay intact.
