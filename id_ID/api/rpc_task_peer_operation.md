# RPC - BT Task Peer Operation

Performs an operation on peers of a BT or ed2k transfer task, such as disconnecting them or banning their IP.

---
### Message Type: task_peer_operation

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type) |
| `operation` | `uint16` | See [peer operations](rpc.md#peer-operations). 0: no operation, 1: disconnect, 2: ban IP |
| `endpoints` | `string` | Endpoint addresses in `ip:port` form, separated by newlines |

Example:
```json
{
  "@": "task_peer_operation",
  "type": 2,
  "id": 1,
  "operation": 1,
  "endpoints": "127.0.0.1:1111\n127.0.0.1:1112"
}
```
