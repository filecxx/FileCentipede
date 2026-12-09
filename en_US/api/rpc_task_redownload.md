# RPC - Redownload File

Redownloads a file transfer task.

---
### Message type: task_redownload

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |

Example:

```json
{
  "@": "task_redownload",
  "type": 0,
  "id": 1
}
```
