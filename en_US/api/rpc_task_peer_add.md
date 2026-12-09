# RPC - Add a Peer to a BT Task

Dynamically adds peers to a BT transfer task.

---
### Message Type: task_peer_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `endpoints` | `string` | Endpoint addresses in `ip:port` form, separated by newlines |

Example:
```json
{
  "@": "task_peer_add",
  "type": 2,
  "id": 1,
  "endpoints": "127.0.0.1:1111\n127.0.0.1:1112"
}
```
