# RPC - Settings

Read the settings, or use the content below as the `config` field of [config_update](rpc_config_update.md) to modify them.

**Notes**

- Query: send a `configs` message. The server returns an object containing all the settings listed below. See the example at the end of this document.
- Modify: use the [config_update](rpc_config_update.md) message. `name` is the setting name (for example `network`) and `config` is the content of that setting. To update multiple settings, you must send multiple messages.
- The fields of each setting are described in the corresponding section below.

**Table of Contents**

- [configs overview](#message-type-configs)
- [general](#general)
- [general_clipboard](#general_clipboard)
- [upgrade](#upgrade)
- [upgrade_source](#upgrade_source)
- [network](#network)
- [nfs](#nfs)
- [service](#service)
- [leeches_anti](#leeches_anti)
- [leeches_pt](#leeches_pt)
- [leeches_rc](#leeches_rc)
- [leeches_rules](#leeches_rules)
- [trackers](#trackers)
- [filters](#filters)
- [http_task](#http_task)
- [http_user_agents](#http_user_agents)
- [ftp_task](#ftp_task)
- [ssh_task](#ssh_task)
- [torrent_task](#torrent_task)
- [ed2k_task](#ed2k_task)
- [stream_task](#stream_task)
- [Example](#example)

---
### Message Type: configs

Get or modify settings.

| Field | Type | Description |
|---|---|---|
| `general` | `object` | General settings, see [general](#general) |
| `general_clipboard` | `object` | Clipboard monitoring, contains enable_* fields and a suffixes field, see [general_clipboard](#general_clipboard) |
| `upgrade` | `object` | Software update settings. If auto_update_major, auto_update_minor and auto_check_update are all false, updates are completely disabled. See [upgrade](#upgrade) |
| `upgrade_source` | `object` | Update source, where to check for update information, see [upgrade_source](#upgrade_source) |
| `network` | `object` | Network settings, see [network](#network) |
| `nfs` | `object` | Default settings of the file browser, see [nfs](#nfs) |
| `service` | `object` | Service settings, see [service](#service) |
| `leeches_anti` | `object` | Anti-leech settings for public BT torrents, see [leeches_anti](#leeches_anti) |
| `leeches_pt` | `object` | Anti-leech settings for private BT torrents, see [leeches_pt](#leeches_pt) |
| `leeches_rc` | `object` | Anti-leech risk control settings, see [leeches_rc](#leeches_rc) |
| `leeches_rules` | `array` | Custom anti-leech rule list, see [leeches_rules](#leeches_rules) |
| `trackers` | `object` | Trackers settings, see [trackers](#trackers) |
| `filters` | `object` | Filter settings, see [filters](#filters) |
| `http_task` | `object` | Default properties of HTTP tasks, see [http_task](#http_task) |
| `http_user_agents` | `object` | HTTP user agent list, see [http_user_agents](#http_user_agents) |
| `ftp_task` | `object` | Default properties of FTP tasks, see [ftp_task](#ftp_task) |
| `ssh_task` | `object` | Default properties of SSH tasks, see [ssh_task](#ssh_task) |
| `torrent_task` | `object` | Default properties of BT tasks, see [torrent_task](#torrent_task) |
| `ed2k_task` | `object` | Default properties of ed2k tasks, see [ed2k_task](#ed2k_task) |
| `stream_task` | `object` | Default properties of stream tasks (m3u8, mpd, etc.), see [stream_task](#stream_task) |

Field documentation for general, general_clipboard, trackers and filters is not yet available. Please inspect the returned results yourself.

---
### general

General settings. Field documentation is not yet available. Please inspect the returned results yourself.

---
### general_clipboard

Clipboard monitoring, contains enable_* fields and a suffixes field. Field documentation is not yet available. Please inspect the returned results yourself.

---
### upgrade

Software update settings. If `auto_update_major`, `auto_update_minor` and `auto_check_update` are all false, updates are completely disabled.

| Field | Type | Description |
|---|---|---|
| `latest_version` | `float` | |
| `last_check_time` | `uint64 timestamp` | |
| `uptime` | `uint64 timestamp` | |
| `auto_update_major` | `bool` | |
| `auto_update_minor` | `bool` | |
| `auto_check_update` | `bool` | |
| `check_interval` | `uint32` | Interval between update checks |

---
### upgrade_source

Update source, where to check for update information.

| Field | Type | Description |
|---|---|---|
| `url` | `string` | Default: `http://download.filecxx.com/update.json` |

---
### network

Network settings.

| Field | Type | Description |
|---|---|---|
| `client_name` | `string` | Client name, used for display |
| `client_fingerprint` | `string` | Client fingerprint |
| `client_fingerprint_type` | `uint8` | Client fingerprint type, 0 is default, 1 is custom |
| `proxy` | `string` | Default task proxy |
| `proxy_mode` | `uint8` | [Proxy Mode](rpc.md#proxy-mode) |
| `speed_limit_http_upload` | `uint32` | Total upload speed limit per second of the http and stream engines, KB |
| `speed_limit_http_download` | `uint32` | Total download speed limit per second of the http and stream engines, KB |
| `speed_limit_ftp_upload` | `uint32` | Total upload speed limit per second of the ftp engine, KB |
| `speed_limit_ftp_download` | `uint32` | Total download speed limit per second of the ftp engine, KB |
| `speed_limit_ssh_upload` | `uint32` | Total upload speed limit per second of the ssh engine, KB |
| `speed_limit_ssh_download` | `uint32` | Total download speed limit per second of the ssh engine, KB |
| `speed_limit_torrent_upload` | `uint32` | Total upload speed limit per second of the torrent engine, KB |
| `speed_limit_torrent_download` | `uint32` | Total download speed limit per second of the torrent engine, KB |
| `speed_limit_ed2k_upload` | `uint32` | Total upload speed limit per second of the ed2k engine, KB |
| `speed_limit_ed2k_download` | `uint32` | Total download speed limit per second of the ed2k engine, KB |
| `max_downloading_tasks` | `uint32` | Maximum number of tasks downloading at the same time |
| `max_uploading_tasks` | `uint32` | Maximum number of tasks uploading at the same time |
| `encrypt_mode` | `uint8` | Encryption mode |
| `anonymous_mode` | `bool` | Anonymous mode |
| `upload_algorithm` | `uint8` | Upload algorithm |
| `torrent_port` | `uint16` | Port of the torrent engine, default is 0 (random port) |
| `torrent_enable_proxy` | `bool` | Whether torrent uses the proxy (for trackers, etc.; not applicable to peers) |
| `enable_DHT` | `bool` | Enable DHT |
| `enable_LSP` | `bool` | Enable LSP |
| `enable_upnp` | `bool` | Enable upnp (router port mapping) |
| `enable_natpmp` | `bool` | Enable natpmp (router port mapping) |
| `default_torrent_DHT_nodes` | `string` | Default torrent DHT node list, used to initialize DHT. One node per line, separated by the newline character `\n` |

---
### nfs

Default settings of the file browser.

| Field | Type | Description |
|---|---|---|
| `no_task_record` | `bool` | Do not leave a task record in the file transfer list |
| `cache` | `bool` | Cache the file list |
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint16` | Maximum number of connections |

---
### service

Service settings.

| Field | Type | Description |
|---|---|---|
| `enable` | `bool` | Master switch of the service |
| `port` | `uint16` | Service port number |
| `remote_access` | `bool` | Allow remote access, enables or disables RPC |
| `webserver` | `bool` | http server switch |
| `webserver_dir_listing` | `bool` | Allow the webserver to list directory contents |
| `webdav` | `bool` | webdav switch |
| `webdav_download` | `bool` | Allow webdav download. Always true, changing this item has no effect |
| `webdav_upload` | `bool` | Allow webdav upload |
| `webdav_delete` | `bool` | Allow webdav to delete files |
| `webdav_move` | `bool` | Allow webdav to move and rename |
| `webdav_copy` | `bool` | Allow webdav to copy files |
| `webdav_create_dir` | `bool` | Allow webdav to create directories |
| `webdav_chmod` | `bool` | Allow webdav to change file permissions |
| `skip_localhost_pass` | `bool` | Skip password authentication for local access |
| `skip_http_server_auth` | `bool` | Skip password authentication for http server access |
| `skip_webdav_server_auth` | `bool` | Skip password authentication for webdav access |
| `www_dir` | `string` | Directory of webdav and the http server |

---
### leeches_anti

Anti-leech settings for public torrents. The name leeches_anti was kept for compatibility with older clients.

| Field | Type | Description |
|---|---|---|
| `upload_size_exceeds_filesize` | `bool` | Detect when the amount of uploaded data exceeds the file size itself |
| `progress_always_0` | `bool` | Detect peers whose progress is always 0 |
| `malicious_behavior` | `bool` | Detect malicious behavior |
| `operation_always` | `uint16` | Operation for the client names listed in `client_names`, see [peer operations](rpc.md#peer-operations) (0: no operation, 1: disconnect, 2: ban IP) |
| `operation_seeding` | `uint16` | Operation for the client names listed in `client_names2`, see [peer operations](rpc.md#peer-operations) |
| `client_names` | `string` | Blacklisted client name list, regular expressions are supported, separated by newlines |
| `client_names2` | `string` | Blacklisted client name list, regular expressions are supported, separated by newlines. This list is only matched while the task is in the seeding state |

---
### leeches_pt

Anti-leech settings for private torrents.

| Field | Type | Description |
|---|---|---|
| `pt_enable_white_list` | `bool` | Enable the whitelist |
| `pt_white_list_client_names` | `string` | Whitelisted client name list, separated by newlines |
| `pt_white_list_client_fingerprints` | `string` | Whitelisted client fingerprint list, uri_encode encoded, separated by newlines |

---
### leeches_rc

Anti-leech risk control settings.

| Field | Type | Description |
|---|---|---|
| `choke_new_connection_enable` | `bool` | Whether to choke new connections for a short time (temporary speed limit) |
| `choke_new_connection_duration` | `uint64` | Duration of the temporary speed limit on new connections, default is 10 seconds |
| `choke_new_connection_upload_length` | `uint32` | Maximum number of bytes allowed to be uploaded during the temporary speed limit on a new connection, default is 1MB |
| `progress_always_0_uploaded` | `uint32` | Minimum uploaded bytes used to decide whether the peer's progress is always 0, default is 16MB |
| `progress_always_0_uploaded_percent` | `uint32` | Minimum uploaded percentage of the total size used to decide whether the peer's progress is always 0, default is 5% of the total file size. For example, if more than 16MB has been uploaded and that exceeds 5%, and the peer's progress is still 0, the condition holds and the peer is considered a leech |
| `malicious_behavior_disconnected_count` | `uint32` | Condition for judging malicious behavior: number of disconnections, default is 5 |
| `malicious_behavior_time_range` | `int64` | Condition for judging malicious behavior: total time range in minutes, default is 2 |
| `malicious_behavior_connection_duration` | `uint64` | Condition for judging malicious behavior: how long each connection lasts from establishment to disconnection, in seconds, default is 5 |
| `malicious_behavior_uploaded` | `uint64` | Condition for judging malicious behavior: total bytes uploaded, in MB, default is 1 |
| `malicious_behavior_downloaded` | `uint64` | Condition for judging malicious behavior: total bytes downloaded from the peer, in KB, default is 32 |

---
### leeches_rules

Custom anti-leech rule list.

For the enum values, see rpc.md:

- Operation: [peer operations](rpc.md#peer-operations)
- Condition type: [Anti-Leech Rule Condition Type](rpc.md#anti-leech-rule-condition-type)
- Operator type: [Anti-Leech Rule Operator Type](rpc.md#anti-leech-rule-operator-type)

| Field | Type | Description |
|---|---|---|
| `public_torrent` | `bool` | Apply to public torrents |
| `private_torrent` | `bool` | Apply to private torrents |
| `items` | `array` | Rule list, rule fields are in the table below |

Rule (element of the `items` array):

| Field | Type | Description |
|---|---|---|
| `operation` | `uint16` | Operation to perform when the rule matches, see [peer operations](rpc.md#peer-operations) |
| `condition1` | `uint16` | Condition 1, see [Anti-Leech Rule Condition Type](rpc.md#anti-leech-rule-condition-type) |
| `condition2` | `uint16` | Condition 2, see [Anti-Leech Rule Condition Type](rpc.md#anti-leech-rule-condition-type) |
| `condition3` | `uint16` | Condition 3, see [Anti-Leech Rule Condition Type](rpc.md#anti-leech-rule-condition-type) |
| `operator1` | `uint16` | Operator 1, see [Anti-Leech Rule Operator Type](rpc.md#anti-leech-rule-operator-type), default 0 (Equal) |
| `operator2` | `uint16` | Operator 2, see [Anti-Leech Rule Operator Type](rpc.md#anti-leech-rule-operator-type), default 0 (Equal) |
| `operator3` | `uint16` | Operator 3, see [Anti-Leech Rule Operator Type](rpc.md#anti-leech-rule-operator-type), default 0 (Equal) |
| `value1` | `int64, string` | Value 1 |
| `value2` | `int64, string` | Value 2 |
| `value3` | `int64, string` | Value 3 |

---
### trackers

Trackers settings. Field documentation is not yet available. Please inspect the returned results yourself.

---
### filters

Filter settings. Field documentation is not yet available. Please inspect the returned results yourself.

---
### http_task

Default values used when creating HTTP tasks.

| Field | Type | Description |
|---|---|---|
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint32` | Maximum number of connections per task |
| `max_redirect` | `uint32` | Maximum number of redirects |
| `max_retry` | `uint32` | Maximum number of retries when an error occurs |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s, 0 means unlimited |
| `user_agent` | `string` | HTTP User-Agent field |
| `headers` | `string` | HTTP headers, multiple lines separated by `\r\n` |
| `attr_last_modified` | `uint8` | 0 or 1, last modified time of the file. If 1, the file time on the HTTP server is used |
| `parallel` | `uint8` | Parallel option, see [Task Parallel Type](rpc.md#task-parallel-type) |
| `auto_rename_file` | `bool` | Automatically rename files |
| `ignore_remote_modified` | `bool` | Ignore remote file changes: when the file time or etag on the remote server changes, continue downloading without reporting an error. This is not necessarily reliable, because the file time may differ between CDN servers even for identical files. However, if the file on the server really has changed, the downloaded file will contain corrupted data |
| `ignore_server_busy` | `bool` | Ignore server busy: when the server is busy, do not report an error and keep retrying |
| `ignore_http_error` | `bool` | Ignore HTTP error codes: treat the response as normal data even if the status is not 200 or 206. This is useful in some special scenarios, because some servers return user-defined http codes, for example in php |
| `without_confirm` | `bool` | No confirmation needed: the confirmation panel is not shown and the task starts directly |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |
| `mirrors_mode` | `uint8` | Mirror mode, see [Accelerator - Mirror - Mode](rpc.md#accelerator---mirror---mode) |
| `mirrors_path` | `uint8` | Mirror path, see [Accelerator - Mirror - Path](rpc.md#accelerator---mirror---path) |
| `mirrors_proxy` | `uint8` | Mirror proxy, see [Accelerator - Mirror - Proxy](rpc.md#accelerator---mirror---proxy) |

---
### http_user_agents

HTTP user agent list.

| Field | Type | Description |
|---|---|---|
| `text` | `string` | Default HTTP user agent list as a string, separated by newlines |

---
### ftp_task

Default values used when creating FTP tasks.

| Field | Type | Description |
|---|---|---|
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint32` | Default maximum number of connections per task |
| `max_retry` | `uint32` | Maximum number of retries when an error occurs |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s, 0 means unlimited |
| `ignore_server_busy` | `bool` | Ignore server busy: when the server is busy, do not report an error and keep retrying |
| `auto_rename_file` | `bool` | Automatically rename files |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |

---
### ssh_task

Default values used when creating SSH tasks.

| Field | Type | Description |
|---|---|---|
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint32` | Default maximum number of connections per task |
| `max_retry` | `uint32` | Maximum number of retries when an error occurs |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s, 0 means unlimited |
| `parallel` | `uint8` | Parallel option, see [Task Parallel Type](rpc.md#task-parallel-type) |
| `ignore_server_busy` | `bool` | Ignore server busy: when the server is busy, do not report an error and keep retrying |
| `auto_rename_file` | `bool` | Automatically rename files |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |

---
### torrent_task

Default values used when creating BT tasks.

| Field | Type | Description |
|---|---|---|
| `max_connections` | `uint32` | Default maximum number of connections per task |
| `speed_limit_upload` | `int64` | Default upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Default download speed limit, KB/s, 0 means unlimited |
| `seeding_limit_ratio_enable` | `bool` | Seeding limit: enable ratio |
| `seeding_limit_minutes_enable` | `bool` | Seeding limit: enable seeding time limit |
| `seeding_limit_size_enable` | `bool` | Seeding limit: enable upload amount control |
| `seeding_limit_ratio` | `float` | Seeding limit: ratio value |
| `seeding_limit_minutes` | `uint32` | Seeding limit: number of minutes |
| `seeding_limit_size` | `uint32` | Seeding limit: number of MB |
| `seeding_limit_act` | `uint32` | Action to take when the limit is reached, see [BT and ed2k Task Behavior](rpc.md#bt-and-ed2k-task-behavior) |
| `seeding_limit_speed_limit` | `uint32` | Action to take when the limit is reached: the speed limit value, KB |
| `auto_rename_file` | `bool` | Automatically rename files |
| `sequential` | `bool` | Download files in order when the task contains multiple files |
| `without_confirm` | `bool` | No confirmation needed: the confirmation panel is not shown and the task starts directly |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |

---
### ed2k_task

Default values used when creating ED2K tasks.

| Field | Type | Description |
|---|---|---|
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint32` | Default maximum number of connections per task |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s, 0 means unlimited |
| `auto_rename_file` | `bool` | Automatically rename files |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |

---
### stream_task

Default values used when creating stream tasks.

| Field | Type | Description |
|---|---|---|
| `connect_timeout` | `uint32` | Connection timeout, milliseconds |
| `max_connections` | `uint32` | Default maximum number of connections per task |
| `max_redirect` | `uint32` | Maximum number of redirects |
| `max_retry` | `uint32` | Maximum number of retries when an error occurs |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s, 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s, 0 means unlimited |
| `user_agent` | `string` | HTTP User-Agent field |
| `headers` | `string` | HTTP headers, multiple lines separated by `\r\n` |
| `parallel` | `uint8` | Parallel option, see [Task Parallel Type](rpc.md#task-parallel-type) |
| `auto_rename_file` | `bool` | Automatically rename files |
| `ignore_server_busy` | `bool` | Ignore server busy: when the server is busy, do not report an error and keep retrying |
| `video_audio_merge` | `bool` | Automatically merge video and audio into one file |
| `auto_merge` | `bool` | Automatically merge segments into one file |
| `without_confirm` | `bool` | No confirmation needed: the confirmation panel is not shown and the task starts directly |
| `no_task_record` | `bool` | No task record: the task is not persisted to the database |
| `preferred_video_quality` | `uint8` | Preferred video quality. For multi-resolution stream metadata, files with a resolution greater than or equal to the specified one are downloaded. 0: download all resolutions, 1: 240P, 2: 360P, 3: 480P, 4: 720P, 5: 1080P, 6: 1440P, 7: 2K, 8: 4K, 9: highest resolution |

---
### Example

Query all settings:

```json
{
  "@": "configs"
}
```

For an example of updating settings, see [config_update](rpc_config_update.md).
