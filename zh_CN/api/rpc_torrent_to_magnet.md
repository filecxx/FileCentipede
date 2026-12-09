# RPC - Convert a BT Torrent to a Magnet Link

Converts a BT torrent file to a magnet link.

---
### Message Type: torrent_to_magnet

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `path` | `string` | Local path of the BT torrent file |
| `no_trackers` | `bool` | If `true`, the magnet link excludes trackers |
| `no_web_seeds` | `bool` | If `true`, the magnet link excludes web seeds |

Example:
```json
{
  "@": "torrent_to_magnet",
  "path": "/home/test/1.torrent",
  "no_trackers": false,
  "no_web_seeds": false
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `path` | `string` | Local path of the BT torrent file |
| `torrent_name` | `string` | Torrent name |
| `state` | `string` | State text; only `error` and `completed` are possible. If `error`, the `uri` field is not included |
| `uri` | `string` | The resulting magnet link |
