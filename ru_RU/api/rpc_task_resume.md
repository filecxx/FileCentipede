# RPC - Resume File Transfer Task

Resumes a file transfer task that has stopped or hit an error. For example, resuming after [task_stop](rpc_task_stop.md) continues the download.

---
### Message type: task_resume

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |

Example:

```json
{
  "@": "task_resume",
  "type": 0,
  "id": 1
}
```
