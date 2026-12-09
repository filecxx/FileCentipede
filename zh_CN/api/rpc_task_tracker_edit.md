# RPC - Edit a Tracker of a BT Task

Edits one entry in the tracker list of a BT transfer task.

---
### Message Type: task_tracker_edit

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` | Original URL |
| `url_new` | `string` | New URL |

Example:
```json
{
  "@": "task_tracker_edit",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt",
  "url_new": "http://xxxxxxxxx/2.txt"
}
```
