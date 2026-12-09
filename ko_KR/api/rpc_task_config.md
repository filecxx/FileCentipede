# RPC - File Transfer Task Configuration

Queries the full configuration of a task. Usually used to query before [task_edit](rpc_task_edit.md).

---
### Message type: task_config

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the task to query |

Example:

```json
{
  "@": "task_config",
  "id": 1
}
```
