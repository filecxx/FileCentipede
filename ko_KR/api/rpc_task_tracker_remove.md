# RPC - Remove a Tracker from a BT Task

Removes a tracker from a BT task.

---
### Message Type: task_tracker_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` | URL to remove |

Example:
```json
{
  "@": "task_tracker_remove",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```
