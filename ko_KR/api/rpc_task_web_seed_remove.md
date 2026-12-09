# RPC - Remove a Web Seed from a BT Task

Removes a web seed URL from a BT task.

---
### Message Type: task_web_seed_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` | URL to remove |

Example:
```json
{
  "@": "task_web_seed_remove",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```
