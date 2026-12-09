# RPC - Add Stream Media Transfer Task

Creates a stream media transfer task, for example m3u8 or mpd.

**Notes**

- After the task is created, the server broadcasts a `task_status` message. If creation fails, it sends a `task_add_stream` message with `error`, for example when writing to the database fails because of insufficient permissions.
- The server may also send `task_add` messages to the client on its own, but usually only when a task errors.
- If `without confirm` is not checked in the settings, you must send a [task_confirm](rpc_task_confirm.md) message to start the task immediately; otherwise the task confirmation panel is shown. You can also add the field `without_confirm: true` to the message options.

---
### Message type: task_add_stream

**Client -> Server**

`type` does not need to be specified. Most parameters are the same as for http tasks (see [task_add](rpc_task_add.md)); the server infers the type from `uri`.

| Field | Type | Description |
|---|---|---|
| `uri` | `string` | Task URI; can be a URL, JSON, a custom protocol, or a supported command-line argument |
| `page_url` | `string` | Web page URL; usually not needed, it is passed by the browser extension |
| `save_path` | `string` | Optional. File save path; if this field is absent, the default save path from the settings is used |
| `file_name` | `string` | File name |
| `user_agent` | `string` | HTTP User-Agent header |
| `headers` | `string` | HTTP headers; multiple lines are separated by \r\n |
| `cookies` | `string` | Cookies |
| `mode` | `uint32` | Optional. Task mode mask, see [Task Mode](rpc.md#task-mode); can be 0 |
| `later` | `bool` | Optional. Whether to start later; defaults to false. If true, the server starts the task only when it receives a [task_resume](rpc_task_resume.md) message |
| `meta` | `string` | Optional. Stream metadata, for example m3u8 string data. If not specified, it is downloaded via `uri`, which may fail if `uri` is inaccurate or a one-time address |
| `catalog` | `string` | Catalog name; it must be an existing name. If empty, no catalog is used |
| `proxy` | `string` | Name of the proxy to use |
| `proxy_mode` | `uint8` | [Proxy Mode](rpc.md#proxy-mode) |
| ... | ... | Other options are copied as defaults from the settings for the corresponding task type in configs, for example `configs.stream_task`; options you specify explicitly override the defaults. See [rpc_configs.md](rpc_configs.md) |

Example:

```json
{
  "@": "task_add_stream",
  "uri": "http://filecxx.com/1.m3u8",
  "save_path": "/tmp/"
}
```
