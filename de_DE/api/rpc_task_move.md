# RPC - Move File Transfer Task

Moves the save path of a file transfer task.

---
### Message type: task_move

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `path` | `string` | Destination folder to move to |

Example:

```json
{
  "@": "task_move",
  "type": 0,
  "id": 1,
  "path": "/tmp/"
}
```
