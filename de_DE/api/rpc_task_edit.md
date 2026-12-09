# RPC - Edit File Transfer Task

Edits a file transfer task by updating only that task's settings.

**Notes**

- You do not need to pass all of the task's settings; only the settings included are modified. The server also broadcasts a `task_config` message.
- `file_name` and `save_path` cannot be edited this way; use [task_rename](rpc_task_rename.md) and [task_move](rpc_task_move.md) separately.

---
### Message type: task_edit

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| ... | ... | Other options are copied as defaults from the settings for the corresponding task type in configs, for example `configs.http_task`; options you specify explicitly override the defaults. See [rpc_configs.md](rpc_configs.md) |
