# RPC - Export the Torrent File of a Transfer Task

Exports the torrent file of a BT transfer task to a local path.

---
### Message Type: task_export_torrent

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task type](rpc.md#task-type); the value 2 means a BT task |
| `path` | `string` | Full local file path to export to |

Example:
```json
{
  "@": "task_export_torrent",
  "type": 2,
  "id": 1,
  "path": "/home/test/1.torrent"
}
```
