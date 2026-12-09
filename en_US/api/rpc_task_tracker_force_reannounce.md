# RPC - Force Tracker Re-announce

Forces a BT transfer task to re-announce itself to a specific tracker or to all trackers.

- If `url` is an empty string, the task announces to all trackers.

---
### Message Type: task_tracker_force_reannounce

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` or `array` | A tracker URL, an array of URLs, or an empty string |

Example:
```json
{
  "@": "task_tracker_force_reannounce",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```
