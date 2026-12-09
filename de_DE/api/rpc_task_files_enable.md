# RPC - Enable or Disable Files in a Task

Enables or disables a sub-file in a file transfer task that contains multiple files, for example when a checkbox state changes in the UI.

---
### Message type: task_files_enable

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `idx` | `uint32` | File index |
| `type` | `uint16` | Task type, see [Task Type](rpc.md#task-type) |
| `enable` | `uint8` | 0 to disable, 1 to enable |

Example:

```json
{
  "@": "task_files_enable",
  "id": 1,
  "idx": 1,
  "type": 2,
  "enable": 1
}
```
