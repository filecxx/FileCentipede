# RPC - Add File Transfer Task

Creates a new file transfer task, which can be a download or an upload depending on the parameters.

**Notes**

- After the task is created, the server broadcasts a `task_status` message. If creation fails, it sends a `task_add` message with `error`, for example when writing to the database fails because of insufficient permissions.
- The server may also send `task_add` messages to the client on its own, but usually only when a task errors.
- If `without confirm` is not checked in the settings, you must send a [task_confirm](rpc_task_confirm.md) message to start the task immediately; otherwise the task confirmation panel is shown. You can also add the field `without_confirm: true` to the message options.

---
### Message type: task_add

**Client -> Server**

`type` does not need to be specified; the server infers it from `uri`. All parameters have default values (see [rpc_configs.md](rpc_configs.md)); by default only the `uri` option is needed.

| Field | Type | Description |
|---|---|---|
| `uri` | `string` | Task URI; can be a URL, JSON, a custom protocol, or a supported command-line argument |
| `mode` | `uint32` | Optional. Task mode mask, see [Task Mode](rpc.md#task-mode); can be 0 |
| `later` | `bool` | Optional. Whether to start later; defaults to false. If true, the server starts the task only when it receives a [task_resume](rpc_task_resume.md) message |
| `page_url` | `string` | Web page URL; usually not needed, it is passed by the browser extension |
| `save_path` | `string` | Optional. File save path; if this field is absent, the default save path from the settings is used |
| `file_name` | `string` | File name |
| `catalog` | `string` | Catalog name; it must be an existing name. If empty, no catalog is used |
| `method` | `string` | (http and stream tasks only) HTTP request method, default GET |
| `content_type` | `string` | (http and stream tasks only) Extra content type for POST |
| `data` | `string` | (http and stream tasks only) Extra data for POST |
| `connect_timeout` | `uint32` | Connection timeout, in milliseconds |
| `max_connections` | `uint32` | Maximum number of connections per task |
| `max_redirect` | `uint32` | Maximum number of redirects |
| `max_retry` | `uint32` | Maximum number of retries when an error occurs |
| `speed_limit_upload` | `int64` | Upload speed limit, KB/s; 0 means unlimited |
| `speed_limit_download` | `int64` | Download speed limit, KB/s; 0 means unlimited |
| `user_agent` | `string` | (http and stream tasks only) HTTP User-Agent header |
| `headers` | `string` | (http and stream tasks only) HTTP headers; multiple lines are separated by \r\n |
| `cookies` | `string` | (http and stream tasks only) Cookies |
| `attr_last_modified` | `uint8` | (http tasks only) 0 or 1, file last-modified time; if 1, the file time on the HTTP server is used |
| `parallel` | `uint8` | Parallel option, see [Task Parallel Type](rpc.md#task-parallel-type) |
| `auto_rename_file` | `bool` | Automatically rename the file |
| `without_confirm` | `bool` | No confirmation needed; the confirmation panel is not shown and the task starts directly |
| `no_task_record` | `bool` | No task record; the task is not persisted to the database |
| `proxy` | `string` | Name of the proxy to use |
| `proxy_mode` | `uint8` | [Proxy Mode](rpc.md#proxy-mode) |
| `mirrors_mode` | `uint8` | (http tasks only) Mirror mode |
| `mirrors_path` | `uint8` | (http tasks only) Mirror path |
| `mirrors_proxy` | `uint8` | (http tasks only) Mirror proxy |
| `mirror_hosts` | `string` | (http tasks only) Mirror list |
| ... | ... | Other options are copied as defaults from the settings for the corresponding task type in configs, for example `configs.http_task`; options you specify explicitly override the defaults. See [rpc_configs.md](rpc_configs.md) |

Example:

```json
{
  "@": "task_add",
  "uri": "http://filecxx.com/index.html",
  "save_path": "/tmp/"
}
```
