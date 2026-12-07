---
sidebar_position: 8
title: Splunk and SIEM
sidebar_label: Splunk and SIEM
description: Send Stirling PDF's audit events and application logs to Splunk or another SIEM as JSON, with ready-made Splunk settings, searches and dashboards.
---

# Splunk and SIEM

Stirling PDF can write its logs as JSON, one event per line, so Splunk, Elastic, Datadog, Graylog or any other log platform can read them without custom parsing. Your own log collector picks them up: a Splunk Universal Forwarder on a server, or the log collector your Kubernetes or Docker platform already runs.

There are two streams:

| Stream | What's in it | Where it goes | Licence |
|---|---|---|---|
| **Audit events** | Who did what: sign-ins, tool runs, settings and account changes, with user, IP address, outcome and timing | `logs/audit.log`, stdout, or both | Enterprise |
| **Application logs** | What the server is doing: errors, warnings and startup messages, with stack traces | `logs/info.log` and stdout | Any |

Audit events are also kept in the database for the [audit log](./Audit-Logging.md) in Settings. Sending them to Splunk doesn't change that.

## Turn it on

<Tabs groupId="config-methods">
  <TabItem value="settings" label="Settings File">
    ```yaml
    system:
      logFormat: json

    premium:
      enterpriseFeatures:
        audit:
          enabled: true
          writeToLogFile: true
          writeToConsole: false
    ```
  </TabItem>
  <TabItem value="env" label="Environment Variable">
    ```bash
    SYSTEM_LOGFORMAT=json
    PREMIUM_ENTERPRISEFEATURES_AUDIT_ENABLED=true
    PREMIUM_ENTERPRISEFEATURES_AUDIT_WRITETOLOGFILE=true
    PREMIUM_ENTERPRISEFEATURES_AUDIT_WRITETOCONSOLE=false
    ```
  </TabItem>
</Tabs>

| Setting | Default | What it does |
|---|---|---|
| `system.logFormat` | `text` | `json` writes application logs as one JSON object per line ([Elastic Common Schema](https://www.elastic.co/guide/en/ecs/current/index.html)) on the console and in `logs/info.log`. `text` keeps the readable format. |
| `audit.writeToLogFile` | `false` | Also write each audit event as one JSON line to `logs/audit.log`. |
| `audit.writeToConsole` | `false` | Also print each audit event as one JSON line on stdout. |

Restart the server after changing these. Audit events are written as JSON whatever `logFormat` is set to. `logs/invalid-auths.log` stays in text so existing [Fail2Ban](./Fail2Ban.md) rules keep working.

Which audit events are recorded follows your [audit level](./Audit-Logging.md#audit-levels).

## Choose how to collect

| You run Stirling PDF on | Turn on | Collect with |
|---|---|---|
| A server or VM | `writeToLogFile` | Splunk Universal Forwarder reading `logs/audit.log` and `logs/info.log` |
| Kubernetes | `writeToConsole`, `logFormat: json` | The cluster's log collector (for example Splunk OpenTelemetry Collector for Kubernetes or Fluent Bit) reading container stdout |
| Docker without Kubernetes | `writeToConsole`, `logFormat: json` | Docker's `splunk` logging driver, or a forwarder on the host |

On stdout, audit lines and application lines are mixed. Every line has a `log_type` field, `audit` or `app`, so your collector can send them to different indexes.

## Splunk Universal Forwarder

The log folder is `logs/` inside the Stirling PDF folder, or `/logs` in the Docker image.

### On the forwarder

`inputs.conf`, with your own path:

```ini
[monitor:///opt/stirling-pdf/logs/audit*.log]
index = stirling_audit
sourcetype = stirling:audit

[monitor:///opt/stirling-pdf/logs/info*.log]
index = stirling_app
sourcetype = stirling:app
```

The `*` matters. When `audit.log` reaches 100 MB, or at midnight, it is renamed to `audit-2026-12-07.0.log` and a new `audit.log` is started. If the forwarder is behind or stopped at that moment, it finishes reading the renamed file instead of losing the lines it hadn't sent. The forwarder recognises a renamed file it has already read, so nothing is sent twice.

### On the indexers or search heads

`props.conf`:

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

`indexes.conf`, if you want separate indexes:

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

## Docker logging driver

Docker can send a container's stdout straight to Splunk's HTTP Event Collector (HEC). Turn on `writeToConsole` and `logFormat: json`, then:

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

`splunk-format: raw` with an empty `tag` sends each line exactly as Stirling PDF wrote it. With Docker's default format, or with a tag, the JSON arrives wrapped in a `line` field or prefixed with the container ID, and Splunk can't pick out its fields. Give `stirling:json` the `[stirling:audit]` settings from `props.conf` above.

Audit events and application logs arrive in the same index and sourcetype. Separate them in searches with `log_type=audit` or `log_type=app`, and change `index=` in the [dashboards](#dashboards) to match.

`mode: non-blocking` keeps Stirling PDF responding when Splunk is slow or down: Docker buffers up to `max-buffer-size` and drops lines only once that is full. In the default blocking mode a slow Splunk can hold up the server's writes to stdout. `splunk-verify-connection: "false"` lets the container start while Splunk is unreachable; without it Docker refuses to start the container. If HEC uses a self-signed certificate, add `splunk-insecureskipverify: "true"`.

## Kubernetes

Splunk OpenTelemetry Collector for Kubernetes reads each pod's stdout and sends it to HEC. Turn on `writeToConsole` and `logFormat: json`; the collector needs no Stirling-specific settings. Events arrive with sourcetype `kube:container:<container name>`, Splunk extracts the JSON fields automatically, and the collector adds `k8s.pod.name`, `k8s.namespace.name` and other pod details.

To send Stirling PDF to its own index or sourcetype, add annotations to the pod:

```yaml
metadata:
  annotations:
    splunk.com/index: stirling
    splunk.com/sourcetype: stirling:json
```

As with Docker, both streams share the index; use `log_type=audit` or `log_type=app` to separate them.

## Several instances

Every audit event carries a `node` field, and every JSON application log line carries `service.node.name`, naming the instance that wrote it. The name is `cluster.node.id` if you've set one, otherwise the machine's host name (the pod name in Kubernetes, the container ID in Docker). To choose it yourself, set `LOGGING_STRUCTURED_ECS_SERVICE_NODENAME`.

Search one instance with `node=stirling-web-1` for audit events and `service.node.name=stirling-web-1` for application logs. Splunk's own `host` field is the machine that sent the event: the forwarder's server, the Docker host, or the Kubernetes node, which may not be the Stirling PDF instance.

Each instance needs its own log folder. If several instances write to the same `logs/` folder on shared storage, they rotate the same files over each other and lines are lost. In Kubernetes, use `writeToConsole` and let the cluster's log collector read each pod's stdout, rather than sharing a `/logs` volume between pods.

## Busy servers

Up to 1 GB of rotated audit files and 256 MB of rotated application logs are kept on disk, for at most 7 days. On a quiet server that is a week of history. At [audit level](./Audit-Logging.md#audit-levels) 3 (`VERBOSE`), which records everything including background polling requests, a busy server can fill 1 GB in hours, and older files are deleted to make room. If the forwarder is stopped for longer than that, the oldest events it hadn't sent are gone from disk. They are still in the database audit log in Settings. Use level 2 unless you need every request, and keep the forwarder running.

If you use Docker's `splunk` logging driver, use the non-blocking settings in [Docker logging driver](#docker-logging-driver).

## Reading logs on the server

If Splunk or the network is down, nothing is lost: Stirling PDF keeps writing `info.log` and `audit.log` to disk, and the forwarder sends what it missed once it can reach Splunk again, provided that is within the time covered in [Busy servers](#busy-servers).

To read JSON logs on the server meanwhile, pipe them through [jq](https://jqlang.org/) to get one readable line per entry. Lines that aren't JSON, such as the startup lines, are printed as they are:

```bash
tail -f logs/info.log | jq -rR '. as $line | try (fromjson | "\(.["@timestamp"]) \(.log.level) \(.log.logger) \(.message)") catch $line'
```

For a container, read its console output on the Docker host instead: replace `tail -f logs/info.log` with `docker logs -f stirling-pdf 2>&1`.

Only warnings and errors, with stack traces:

```bash
jq -rR 'fromjson? | select(.log.level == "WARN" or .log.level == "ERROR") | "\(.["@timestamp"]) \(.log.level) \(.message)" + (if .error.stack_trace then "\n" + .error.stack_trace else "" end)' logs/info.log
```

Everything logged for one request, using the `request_id` from an audit event:

```bash
jq -rR --arg id "REQUEST_ID" 'fromjson? | select(.requestId == $id) | "\(.["@timestamp"]) \(.log.level) \(.message)"' logs/info.log
```

## Audit event fields

```json
{"@timestamp":"2026-12-07T12:45:48.353Z","log_type":"audit","schema_version":1,"event_id":"6458fd0f-b444-4a17-83e7-204bd9b22e7a","event_type":"USER_LOGIN","action":"failure","app":"Stirling-PDF","node":"stirling-web-1","user":"admin","src":"203.0.113.50","origin":"SYSTEM","request_id":"8c74a48c-bf73-488c-8977-3cd64e5b079b","http_method":"POST","uri_path":"/api/v1/auth/login","http_status":401}
```

Field names follow Splunk's Common Information Model where one fits, so `user`, `src` and `action` work in searches written for other apps. A field with no value is left out.

| Field | Example | Meaning |
|---|---|---|
| `@timestamp` | `2026-12-07T12:45:48.353Z` | When it happened, UTC |
| `log_type` | `audit` | Always `audit` |
| `schema_version` | `1` | Changes only if a field is renamed or removed |
| `event_id` | `6458fd0f-…` | Unique per event, for removing duplicates |
| `event_type` | `USER_LOGIN` | `USER_LOGIN`, `USER_LOGOUT`, `USER_FAILED_LOGIN`, `USER_PROFILE_UPDATE`, `SETTINGS_CHANGED`, `PDF_PROCESS`, `FILE_OPERATION`, `STORAGE_ENCRYPTION`, `ORG_OWNERSHIP_CHANGE`, `UI_DATA`, `HTTP_REQUEST`, `MCP_TOOL_CALL` |
| `action` | `failure` | `success`, `failure` or `unknown` |
| `app` | `Stirling-PDF` | Always `Stirling-PDF` |
| `node` | `stirling-web-1` | The Stirling PDF instance that recorded it. See [Several instances](#several-instances) |
| `user` | `admin` | The account. For a sign-in through the login page, the username that was tried, even if it doesn't exist |
| `src` | `203.0.113.50` | Client IP address. Behind a proxy, see the note in [Fail2Ban](./Fail2Ban.md) |
| `origin` | `WEB` | Where the request came from, such as `WEB`, `API` or `SYSTEM` |
| `request_id` | `8c74a48c-…` | Matches `requestId` on application log lines from the same request |
| `api_key_label` | `ci-bot` | The named API key used, if any |
| `http_method` | `POST` | HTTP method |
| `uri_path` | `/api/v1/general/merge-pdfs` | Endpoint called |
| `http_status` | `401` | Response status. Missing when the request ended in an error before a status was set |
| `duration_ms` | `213` | How long the operation took |
| `details` | `{"source":"AI","files":[…]}` | Everything else the event carries. `details.source` says what ran a tool: `WEB` for a person, `AUTOMATION`, `AI`, `API` or `SYSTEM`. Also file names and sizes |

Values stored under names that mark them as secrets, such as passwords, passphrases, tokens, API keys, client secrets and one-time codes, are replaced with `********` before an event is written, as is the value of a secret setting such as the licence key. Uploaded files are recorded by name and size only. Masking goes by name, so a secret sent under an ordinary name is not masked: keep the audit level at 2 or below unless you need the request details level 3 records.

## Searches

Failed sign-ins by IP address. Sign-ins through the login page are `USER_LOGIN` events; sign-ins through a single sign-on provider that fail are `USER_FAILED_LOGIN` events, which have no `user`:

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

Three dashboards built on the settings above. In Splunk, open **Dashboards → Create New Dashboard → Classic Dashboards**, open **Source**, and paste one in.

| Dashboard | Shows |
|---|---|
| [Audit](/files/splunk/stirling_audit.xml) | Failures, failed sign-ins by IP address, events by type and outcome, recent events |
| [Application logs](/files/splunk/stirling_app_logs.xml) | Errors and warnings, log volume by level, the components raising them, recent stack traces |
| [Document operations](/files/splunk/stirling_operations.xml) | Runs and failure rate by tool, duration by tool, failed runs with the error logged for each |

If your indexes have other names, change `index=` in each search.

## Troubleshooting

**Events arrive as one long line with no fields.** The sourcetype is missing `KV_MODE = json`, or the events went to a sourcetype other than `stirling:audit` or `stirling:app`.

**Event times are the time Splunk read them.** For files read by a Universal Forwarder, check `TIME_PREFIX` in `props.conf`. Over HEC (Docker's logging driver, Kubernetes collectors) Splunk uses the time the collector read the line, normally within milliseconds of `@timestamp`.

**`audit.log` is empty.** Audit streaming needs an Enterprise licence. Without one the server logs a warning at startup and writes nothing to the stream. Also check that audit logging is on and that the audit level includes the events you expect.

**The first lines of `info.log` are text.** Lines written while the server starts, before it has read its settings, are always text. Everything after that is JSON.
