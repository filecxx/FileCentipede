# RPC - Add a Tracker to a BT Task

Dynamically adds a tracker to a BT transfer task.

---
### Message Type: task_tracker_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` | URL |

Example:
```json
{
  "@": "task_tracker_add",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```
