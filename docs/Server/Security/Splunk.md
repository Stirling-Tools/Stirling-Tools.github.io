---
sidebar_position: 8
title: Splunk and SIEM
sidebar_label: Splunk and SIEM
description: Send Stirling PDF's audit events and application logs to Splunk or another SIEM as JSON, with ready-made Splunk settings, searches and dashboards.
---

# Splunk and SIEM

Stirling PDF can write its logs as JSON, one event per line, for Splunk, Elastic, Datadog or any other log platform.

| Stream | What's in it | Licence |
|---|---|---|
| **Audit events** | Sign-ins, tool runs, settings and account changes, with user, IP address, outcome and timing | Enterprise |
| **Application logs** | Errors, warnings and startup messages, with stack traces | Any |

Audit events are still kept in the database for the [audit log](./Audit-Logging.md) in Settings.

## 1. Turn on JSON logs

<Tabs groupId="config-methods">
  <TabItem value="settings" label="Settings File">
    ```yaml
    system:
      logFormat: json

    premium:
      enterpriseFeatures:
        audit:
          enabled: true
    ```
  </TabItem>
  <TabItem value="env" label="Environment Variable">
    ```bash
    SYSTEM_LOGFORMAT=json
    PREMIUM_ENTERPRISEFEATURES_AUDIT_ENABLED=true
    ```
  </TabItem>
</Tabs>

Restart after changing these. `logs/invalid-auths.log` stays in text for [Fail2Ban](./Fail2Ban.md). Which audit events are recorded follows your [audit level](./Audit-Logging.md#audit-levels).

## 2. Choose how to collect

Pick **one**. Running Docker with `/logs` mounted on the host? Use **Log files**.

<Tabs groupId="siem-collect" variant="prominent">
<TabItem value="files" label="Log files">

A Splunk Universal Forwarder reads `logs/` on disk. Works for any install, including Docker with `/logs` mounted.

**Write audit events to a file:** set `premium.enterpriseFeatures.audit.writeToLogFile: true` (`PREMIUM_ENTERPRISEFEATURES_AUDIT_WRITETOLOGFILE=true`).

**Point the forwarder at the log folder** (`logs/` in the Stirling PDF folder, `/logs` in the Docker image) in its `inputs.conf`:

```ini
[monitor:///opt/stirling-pdf/logs/audit*.log]
index = stirling_audit
sourcetype = stirling:audit

[monitor:///opt/stirling-pdf/logs/info*.log]
index = stirling_app
sourcetype = stirling:app
```

Keep the `*`: logs rotate at 100 MB or midnight (`audit-2026-12-07.0.log`), and the wildcard lets a forwarder that fell behind finish the renamed file. Nothing is sent twice.

</TabItem>
<TabItem value="docker" label="Docker logging driver">

Docker sends the container's stdout straight to Splunk HEC, with no forwarder.

**Write audit events to stdout:** set `premium.enterpriseFeatures.audit.writeToConsole: true` (`PREMIUM_ENTERPRISEFEATURES_AUDIT_WRITETOCONSOLE=true`).

**Add the logging driver** to the Stirling PDF service:

```yaml
logging:
  driver: splunk
  options:
    splunk-url: https://splunk.example.com:8088
    splunk-token: ${SPLUNK_HEC_TOKEN}
    splunk-index: stirling
    splunk-sourcetype: stirling:json
    splunk-format: raw
    tag: ""
    mode: non-blocking
    max-buffer-size: 16m
    splunk-verify-connection: "false"
```

- `splunk-format: raw` and `tag: ""` are required, or Splunk can't extract the JSON fields.
- `mode: non-blocking` stops a slow Splunk from holding up Stirling PDF.
- `splunk-verify-connection: "false"` lets the container start while Splunk is down.
- Self-signed HEC certificate: add `splunk-insecureskipverify: "true"`.

In `props.conf` below, give `stirling:json` the `[stirling:audit]` settings.

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

The cluster's log collector (Splunk OTel Collector, Fluent Bit) reads pod stdout.

**Write audit events to stdout:** set `premium.enterpriseFeatures.audit.writeToConsole: true` (`PREMIUM_ENTERPRISEFEATURES_AUDIT_WRITETOCONSOLE=true`).

The collector needs no Stirling-specific settings; Splunk extracts the JSON fields itself. For a dedicated index or sourcetype, annotate the pod:

```yaml
metadata:
  annotations:
    splunk.com/index: stirling
    splunk.com/sourcetype: stirling:json
```

If you set the sourcetype, give `stirling:json` the `[stirling:audit]` settings in `props.conf` below. Don't share a `/logs` volume between pods.

</TabItem>
</Tabs>

On stdout, audit and application lines share one stream. Separate them with `log_type=audit` or `log_type=app`, and change `index=` in the [dashboards](#dashboards) to match.

## 3. Configure Splunk

On your indexers or search heads, `props.conf`:

```ini
[stirling:audit]
SHOULD_LINEMERGE = false
LINE_BREAKER = ([\r\n]+)
KV_MODE = json
TIME_PREFIX = "@timestamp":"
MAX_TIMESTAMP_LOOKAHEAD = 40
TRUNCATE = 100000

[stirling:app]
SHOULD_LINEMERGE = false
LINE_BREAKER = ([\r\n]+)
KV_MODE = json
TIME_PREFIX = "@timestamp":"
MAX_TIMESTAMP_LOOKAHEAD = 40
TRUNCATE = 100000
```

`indexes.conf`, for separate indexes:

```ini
[stirling_audit]
homePath = $SPLUNK_DB/stirling_audit/db
coldPath = $SPLUNK_DB/stirling_audit/colddb
thawedPath = $SPLUNK_DB/stirling_audit/thaweddb

[stirling_app]
homePath = $SPLUNK_DB/stirling_app/db
coldPath = $SPLUNK_DB/stirling_app/colddb
thawedPath = $SPLUNK_DB/stirling_app/thaweddb
```

## Several instances

Audit events carry `node` and application lines carry `service.node.name`: `cluster.node.id` if set, otherwise the host name. Override it with `LOGGING_STRUCTURED_ECS_SERVICE_NODENAME`. Splunk's `host` is the machine that sent the event, which may not be the Stirling PDF instance.

Give each instance its own log folder. Instances sharing one `logs/` folder overwrite each other's rotated files.

## Disk retention

Up to 1 GB of rotated audit files and 256 MB of application logs are kept, for at most 7 days. At [audit level](./Audit-Logging.md#audit-levels) 3 a busy server can fill 1 GB in hours, so a forwarder that is down for long can miss events (they stay in the database audit log). Use level 2 unless you need every request.

## Reading logs on the server

<details>
<summary>jq commands for reading JSON logs</summary>

Readable app logs with [jq](https://jqlang.org/) (use `docker logs -f stirling-pdf 2>&1 |` for a container):

```bash
tail -f logs/info.log | jq -rR '. as $line | try (fromjson | "\(.["@timestamp"]) \(.log.level) \(.log.logger) \(.message)") catch $line'
```

Everything logged for one request, using an audit event's `request_id`:

```bash
jq -rR --arg id "REQUEST_ID" 'fromjson? | select(.requestId == $id) | "\(.["@timestamp"]) \(.log.level) \(.message)"' logs/info.log
```

</details>

## Audit event fields

Passwords, tokens, API keys, one-time codes and secret settings are replaced with `********`; uploads are recorded by name and size only. Masking goes by field name, so keep the audit level at 2 or below unless you need level 3's request details.

<details>
<summary>Example event and all fields</summary>

```json
{"@timestamp":"2026-12-07T12:45:48.353Z","log_type":"audit","schema_version":1,"event_id":"6458fd0f-b444-4a17-83e7-204bd9b22e7a","event_type":"USER_LOGIN","action":"failure","app":"Stirling-PDF","node":"stirling-web-1","user":"admin","src":"203.0.113.50","origin":"SYSTEM","request_id":"8c74a48c-bf73-488c-8977-3cd64e5b079b","http_method":"POST","uri_path":"/api/v1/auth/login","http_status":401}
```

Names follow Splunk's Common Information Model where one fits. Empty fields are left out.

| Field | Meaning |
|---|---|
| `@timestamp` | When it happened, UTC |
| `log_type` | Always `audit` |
| `schema_version` | Changes only if a field is renamed or removed |
| `event_id` | Unique per event |
| `event_type` | `USER_LOGIN`, `USER_LOGOUT`, `USER_FAILED_LOGIN`, `USER_PROFILE_UPDATE`, `SETTINGS_CHANGED`, `PDF_PROCESS`, `FILE_OPERATION`, `STORAGE_ENCRYPTION`, `ORG_OWNERSHIP_CHANGE`, `UI_DATA`, `HTTP_REQUEST`, `MCP_TOOL_CALL` |
| `action` | `success`, `failure` or `unknown` |
| `app` | Always `Stirling-PDF` |
| `node` | The instance that recorded it |
| `user` | The account; for a login-page sign-in, the username tried |
| `src` | Client IP address. Behind a proxy, see [Fail2Ban](./Fail2Ban.md) |
| `origin` | `WEB`, `API` or `SYSTEM` |
| `request_id` | Matches `requestId` on application log lines |
| `api_key_label` | The named API key used, if any |
| `http_method` | HTTP method |
| `uri_path` | Endpoint called |
| `http_status` | Response status; missing if the request errored first |
| `duration_ms` | How long it took |
| `details` | Everything else, such as file names and sizes. `details.source` says what ran a tool: `WEB`, `AUTOMATION`, `AI`, `API` or `SYSTEM` |

</details>

## Searches

Failed sign-ins by IP (`USER_FAILED_LOGIN` is a failed SSO sign-in, with no `user`):

```
index=stirling_audit event_type IN (USER_LOGIN, USER_FAILED_LOGIN) action=failure
| stats count as attempts values(user) as users_tried latest(_time) as last_seen by src
| convert ctime(last_seen)
| sort - attempts
```

Tool runs by user:

```
index=stirling_audit event_type=PDF_PROCESS
| rex field=uri_path "/api/v1/[^/]+/(?<tool>[^/?]+)"
| stats count by user tool action
```

The error logged for a failed request:

```
index=stirling_app requestId="<request_id from the audit event>"
| table _time log.level log.logger message error.stack_trace
```

## Dashboards

In Splunk, open **Dashboards → Create New Dashboard → Classic Dashboards → Source** and paste one in. Change `index=` if yours differ.

| Dashboard | Shows |
|---|---|
| [Audit](/files/splunk/stirling_audit.xml) | Failures, failed sign-ins by IP, events by type, recent events |
| [Application logs](/files/splunk/stirling_app_logs.xml) | Errors and warnings, volume by level, recent stack traces |
| [Document operations](/files/splunk/stirling_operations.xml) | Runs, failure rate and duration by tool, failed runs with their error |
