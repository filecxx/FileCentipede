# RPC - Global Status

---
### Message Type: status

| Field | Type | Description |
|---|---|---|
| `torrent_DHT_peers` | `uint32` | Total number of torrent DHT peers |
| `global_speed_download` | `int64` | Total global download speed in KB/s |
| `global_speed_upload` | `int64` | Total global upload speed in KB/s |
| `tasks_speed_download` | `array` | Current total download speed of each engine in KB/s; the index is the [task type](rpc.md#task-type) |
| `tasks_speed_upload` | `array` | Current total upload speed of each engine in KB/s; the index is the [task type](rpc.md#task-type) |

Example:
```json
{
  "@": "status"
}
```
