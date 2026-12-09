# RPC - Stop File Transfer Task

Stops a task that is currently transferring. If the task is already stopped, nothing happens.

---
### Message type: task_stop

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |

Example:

```json
{
  "@": "task_stop",
  "type": 0,
  "id": 1
}
```
