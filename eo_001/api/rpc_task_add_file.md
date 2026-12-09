# RPC - Add File Transfer Task from a File

Creates a file transfer task from a local file, for example a torrent, m3u8, or mpd file.

**Notes**

- If `meta_base64` is a valid base64 string, it is parsed directly without reading a local file; otherwise the file metadata is read from the local file given by `path`.
- After the task is created, the server broadcasts a `task_status` message. If creation fails, it sends a `task_add_file` message with `error`, for example when the file does not exist.
- If `without confirm` is not checked in the settings, you must send a [task_confirm](rpc_task_confirm.md) message to start the task immediately; otherwise the task confirmation panel is shown. You can also add the field `without_confirm: true` to the message options.

---
### Message type: task_add_file

**Client -> Server**

`type` does not need to be specified; the server infers the task type from the file extension in `path`, for example xxx.torrent is a torrent task and m3u8 is a stream task.

| Field | Type | Description |
|---|---|---|
| `path` | `string` | Local file path, required. If you use `meta_base64`, fill in at least a non-existent temporary path that includes the extension |
| `meta_base64` | `string` | Optional. Metadata file content; usually used when the client does not run locally, for example a webui |
| `uri` | `string` | Task URI; can be a URL, JSON, a custom protocol, or a supported command-line argument |
| `save_path` | `string` | Optional. File save path; if this field is absent, the default save path from the settings is used |
| `mode` | `uint32` | Optional. Task mode mask, see [Task Mode](rpc.md#task-mode); can be 0 |
| `later` | `bool` | Optional. Whether to start later; defaults to false. If true, the server starts the task only when it receives a [task_resume](rpc_task_resume.md) message |
| ... | ... | Other options are copied as defaults from the settings for the corresponding task type in configs, for example `configs.stream_task` or `configs.torrent_task`; options you specify explicitly override the defaults. See [rpc_configs.md](rpc_configs.md) |

Example:

```json
{
  "@": "task_add_file",
  "path": "/tmp/1.torrent",
  "save_path": "/tmp/"
}
```
