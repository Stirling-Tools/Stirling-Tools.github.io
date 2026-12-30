---
sidebar_position: 2
title: Process limits
sidebar_label: Process limits
description: Set how many copies of each external program run at once and how long each may run on a self-hosted Stirling PDF server.
---

# Process limits

Office conversions and tools that run external programs, such as Tesseract or Ghostscript, have limits you can set:

- **Session limit**: how many copies run at once. Extra jobs wait in a queue.
- **Timeout**: how many minutes one run may take before it is stopped and returns an error.

Change them under **Settings → Server → Advanced → Process Executor Limits**, or under `processExecutor` in `settings.yml`. A value of `0` or less uses the default. Restart Stirling PDF after editing the file.

Up to version 3.6.3, only the Office and Tesseract settings take effect. The others always use their defaults.

## Session limits

| Setting | Default | Used for |
|---|---|---|
| `officeConvertSessionLimit` | `0`, sized from CPUs and memory | Office, HTML, email, eBook, PDF/A, Excel and CSV conversions |
| `tesseractSessionLimit` | `1` | OCR with Tesseract |
| `ocrMyPdfSessionLimit` | `2` | OCR with OCRmyPDF |
| `ghostscriptSessionLimit` | `8` | Repair and other Ghostscript tools |
| `qpdfSessionLimit` | `4` in `settings.yml`, `2` if unset | Repair and compression |
| `pythonOpenCvSessionLimit` | `8` | PDF to WebP |
| `installAppSessionLimit` | `1` | Internal install tasks |

Raise limits on a large server with many users. Lower them on a small one: each run uses its own memory and CPU.

## Timeouts

All timeouts are in minutes and default to `30`, except `installApptimeoutMinutes` (`60`). The keys in `settings.yml` are:

`officeConvertTimeoutMinutes`, `pythonOpenCvtimeoutMinutes`, `installApptimeoutMinutes`, `tesseractTimeoutMinutes`, `qpdfTimeoutMinutes`, `ghostscriptTimeoutMinutes` and `ocrMyPdfTimeoutMinutes`.

Frequent timeouts usually mean the server is short of CPU or memory.

## Example

A small, low-memory server:

<Tabs groupId="config-methods">
  <TabItem value="settings" label="Settings File">
    ```yaml
    processExecutor:
      sessionLimit:
        officeConvertSessionLimit: 1
        tesseractSessionLimit: 1
        ghostscriptSessionLimit: 2
        pythonOpenCvSessionLimit: 2
        qpdfSessionLimit: 1
        ocrMyPdfSessionLimit: 1
      timeoutMinutes:
        officeConvertTimeoutMinutes: 10
        tesseractTimeoutMinutes: 15
    ```
  </TabItem>
  <TabItem value="env" label="Environment Variable">
    ```bash
    PROCESSEXECUTOR_SESSIONLIMIT_OFFICECONVERTSESSIONLIMIT=1
    PROCESSEXECUTOR_SESSIONLIMIT_TESSERACTSESSIONLIMIT=1
    PROCESSEXECUTOR_SESSIONLIMIT_GHOSTSCRIPTSESSIONLIMIT=2
    PROCESSEXECUTOR_SESSIONLIMIT_PYTHONOPENCVSESSIONLIMIT=2
    PROCESSEXECUTOR_SESSIONLIMIT_QPDFSESSIONLIMIT=1
    PROCESSEXECUTOR_SESSIONLIMIT_OCRMYPDFSESSIONLIMIT=1
    PROCESSEXECUTOR_TIMEOUTMINUTES_OFFICECONVERTTIMEOUTMINUTES=10
    PROCESSEXECUTOR_TIMEOUTMINUTES_TESSERACTTIMEOUTMINUTES=15
    ```
  </TabItem>
  <TabItem value="docker-compose" label="Docker Compose">
    ```yaml
    services:
      stirling-pdf:
        environment:
          PROCESSEXECUTOR_SESSIONLIMIT_OFFICECONVERTSESSIONLIMIT: 1
          PROCESSEXECUTOR_SESSIONLIMIT_TESSERACTSESSIONLIMIT: 1
          PROCESSEXECUTOR_SESSIONLIMIT_GHOSTSCRIPTSESSIONLIMIT: 2
          PROCESSEXECUTOR_SESSIONLIMIT_PYTHONOPENCVSESSIONLIMIT: 2
          PROCESSEXECUTOR_SESSIONLIMIT_QPDFSESSIONLIMIT: 1
          PROCESSEXECUTOR_SESSIONLIMIT_OCRMYPDFSESSIONLIMIT: 1
          PROCESSEXECUTOR_TIMEOUTMINUTES_OFFICECONVERTTIMEOUTMINUTES: 10
          PROCESSEXECUTOR_TIMEOUTMINUTES_TESSERACTTIMEOUTMINUTES: 15
    ```
  </TabItem>
</Tabs>
