# RPC - Confirm Task

Confirms a created file transfer task; the task only actually starts downloading after it is confirmed.

**Notes**

- When `without_confirm` is not checked in the settings, or `without_confirm: true` was not set when the file transfer task was created, the task must still be confirmed after creation.
- For example, the client shows a confirmation panel where the user can change settings, the file name, and so on; this message is sent when the user clicks to download immediately.
- Like [task_edit](rpc_task_edit.md), it also edits the task settings.

---
### Message type: task_confirm

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the task to confirm |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| ... | ... | Other options are copied as defaults from the settings for the corresponding task type in configs, for example `configs.http_task`; options you specify explicitly override the defaults. See [rpc_configs.md](rpc_configs.md) |
