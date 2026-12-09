# RPC - Add a Web Seed to a BT Task

Adds a web seed URL to a BT or ed2k task. The task then also downloads the file over HTTP from this URL, instead of only from other peers.

---
### Message Type: task_web_seed_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `url` | `string` | URL |

Example:
```json
{
  "@": "task_web_seed_add",
  "type": 2,
  "id": 1,
  "url": "http://xxxxxxxxx/1.dat"
}
```
