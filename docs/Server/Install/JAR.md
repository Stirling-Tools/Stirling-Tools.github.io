---
title: Install with Java (JAR)
sidebar_label: Bare bones (JAR)
sidebar_position: 3
description: Run the Stirling PDF server as a Java application on Windows, macOS or Linux, with the conversion tools installed yourself.
---

# Install with Java (JAR)

Run the server as a plain Java application when Docker isn't an option. You install Java and the conversion tools that the [Docker image](./Docker.md) has built in.

## Choose a JAR

| File | Web interface | Login and admin settings | Use it for |
|---|---|---|---|
| [Stirling-PDF-with-login.jar](https://github.com/Stirling-Tools/Stirling-PDF/releases/latest/download/Stirling-PDF-with-login.jar) | Yes | Yes | Most servers. Recommended. |
| [Stirling-PDF.jar](https://github.com/Stirling-Tools/Stirling-PDF/releases/latest/download/Stirling-PDF.jar) | Yes | No | One user who needs no login. |
| [Stirling-PDF-server.jar](https://github.com/Stirling-Tools/Stirling-PDF/releases/latest/download/Stirling-PDF-server.jar) | No | No | API-only use or a custom frontend. |

All three are attached to every [GitHub release](https://github.com/Stirling-Tools/Stirling-PDF/releases). The examples below use the with-login JAR.

## 1. Install Java 25

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

Install [Eclipse Temurin 25](https://adoptium.net/temurin/releases/?version=25&os=windows) and let the installer add Java to your PATH.

</TabItem>
<TabItem value="mac" label="macOS">

```bash
brew install openjdk@25
echo 'export PATH="$(brew --prefix openjdk@25)/bin:$PATH"' >> ~/.zshrc
```

Open a new terminal afterwards.

</TabItem>
<TabItem value="linux" label="Linux">

```bash
# Debian / Ubuntu
sudo apt-get install -y openjdk-25-jdk
# Fedora
sudo dnf install -y java-25-openjdk
```

If your distribution has no Java 25 package, use [Eclipse Temurin 25](https://adoptium.net/temurin/releases/?version=25).

</TabItem>
</Tabs>

Check it with `java -version`.

## 2. Download and start the server

Put the JAR in its own folder, open a terminal there and run:

```bash
java -jar Stirling-PDF-with-login.jar
```

Open `http://localhost:8080` to start the setup wizard (see [First login](../Server.md#first-login)). Others on your network use `http://<server-ip>:8080`.

Stirling PDF keeps its settings, database and logs in folders such as `configs/` and `logs/` inside the folder you start it from, so always start it from the same place. See [Configuration](../Configuration.md#file-locations).

### Or use a package manager

These install the with-login JAR and a `stirling-pdf-server` command that starts it.

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

```powershell
scoop bucket add java
scoop install https://raw.githubusercontent.com/Stirling-Tools/homebrew-stirling-pdf/main/scoop/stirling-pdf-server.json
```

Update with `scoop update stirling-pdf-server`.

</TabItem>
<TabItem value="mac" label="macOS">

```bash
brew tap Stirling-Tools/stirling-pdf
brew install stirling-pdf-server
```

Update with `brew upgrade stirling-pdf-server`.

</TabItem>
<TabItem value="linux" label="Linux">

With [Homebrew on Linux](https://brew.sh/):

```bash
brew tap Stirling-Tools/stirling-pdf
brew install stirling-pdf-server
```

</TabItem>
</Tabs>

## 3. Install the conversion tools

At startup, Stirling PDF looks for these programs and turns off any tool whose program is missing. The startup log lists what was turned off. Install only what you need, then restart Stirling PDF.

| Program | Enables |
|---|---|
| Tesseract or OCRmyPDF | OCR |
| Ghostscript | PDF/X, **Replace & Invert Color**, scanner effect and repair |
| QPDF | Repair and compression |
| Python 3 with `pdf2image` and `Pillow`, plus Poppler | PDF to WebP |
| rar | PDF to CBR |

Office, HTML, email and eBook conversions and PDF/A are built in and need nothing extra. Line art in **Compress** needs `Stirling-PDF-with-login.jar`.

<Tabs groupId="os">
<TabItem value="windows" label="Windows" default>

1. Install the programs you need:
   - [Tesseract](https://github.com/UB-Mannheim/tesseract/wiki), choosing extra languages during setup
   - [QPDF](https://qpdf.sourceforge.io/)
2. Add each program's folder to the system PATH: search Windows for **Edit the system environment variables**, select **Environment Variables**, edit **Path** under **System variables** and add, for example:
   - `C:\Program Files\Tesseract-OCR`
   - `C:\Program Files\qpdf\bin`
3. Point Stirling PDF at the Tesseract language files in `configs/settings.yml` (or set `SYSTEM_TESSDATADIR`):

   ```yaml
   system:
     tessdataDir: 'C:\Program Files\Tesseract-OCR\tessdata'
   ```

4. Open a new terminal and check each program, for example `tesseract --version` and `qpdf --version`.

</TabItem>
<TabItem value="mac" label="macOS">

```bash
brew install qpdf tesseract tesseract-lang ghostscript poppler
```

Point Stirling PDF at the Homebrew Tesseract files in `configs/settings.yml` (or set `SYSTEM_TESSDATADIR`). Use the output of `brew --prefix` followed by `/share/tessdata`, for example on Apple Silicon:

```yaml
system:
  tessdataDir: /opt/homebrew/share/tessdata
```

</TabItem>
<TabItem value="linux" label="Linux">

Debian / Ubuntu:

```bash
sudo apt-get install -y tesseract-ocr ocrmypdf ghostscript qpdf poppler-utils
```

Stirling PDF ignores QPDF older than 12, which is what Ubuntu 24.04 and Debian 12 install.

Fedora:

```bash
sudo dnf install -y tesseract ocrmypdf ghostscript qpdf poppler-utils
```

Stirling PDF reads Tesseract languages from `/usr/share/tesseract-ocr/5/tessdata`. If your distribution puts them elsewhere, set `system.tessdataDir` in `configs/settings.yml` or the `TESSDATA_PREFIX` environment variable. To add languages, see [OCR languages](../Operations/OCR-Languages.md).

</TabItem>
</Tabs>

If OCRmyPDF is installed but not on the PATH, set its full path in `system.customPaths.operations.ocrmypdf` in `settings.yml`.

## Run as a service on Linux

1. Create a user and move the JAR into place:

   ```bash
   sudo useradd --system --home-dir /opt/Stirling-PDF --shell /usr/sbin/nologin stirlingpdf
   sudo mkdir -p /opt/Stirling-PDF
   sudo mv Stirling-PDF-with-login.jar /opt/Stirling-PDF/
   sudo touch /opt/Stirling-PDF/.env
   sudo chown -R stirlingpdf:stirlingpdf /opt/Stirling-PDF
   ```

2. Put any environment variables in `/opt/Stirling-PDF/.env`, one per line, for example `SYSTEM_DEFAULTLOCALE=de-DE`.
3. Create `/etc/systemd/system/stirlingpdf.service`:

   ```ini
   [Unit]
   Description=Stirling PDF
   After=network.target

   [Service]
   User=stirlingpdf
   Group=stirlingpdf
   EnvironmentFile=/opt/Stirling-PDF/.env
   WorkingDirectory=/opt/Stirling-PDF
   ExecStart=/usr/bin/java -jar /opt/Stirling-PDF/Stirling-PDF-with-login.jar
   SuccessExitStatus=143

   [Install]
   WantedBy=multi-user.target
   ```

4. Start it and enable it at boot:

   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable --now stirlingpdf.service
   sudo systemctl status stirlingpdf.service
   ```

## Change the port or address

Set it in `configs/custom_settings.yml`, or as environment variables, for example in the `.env` file above:

<Tabs groupId="config-methods">
  <TabItem value="settings" label="Settings File">
    ```yaml
    server:
      address: 0.0.0.0
      port: 3000
    ```
  </TabItem>
  <TabItem value="env" label="Environment Variable">
    ```bash
    SERVER_ADDRESS=0.0.0.0
    SERVER_PORT=3000
    ```
  </TabItem>
</Tabs>

## Update

Stop Stirling PDF, replace the JAR with the new release, and start it again. Everything in `configs/` is kept. Back it up first: see the [Production checklist](../Production.md).
