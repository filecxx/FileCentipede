# RPC - Convert a Magnet Link to a BT Torrent

Converts a magnet link to a BT torrent file.

---
### Message Type: magnet_to_torrent

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `uri` | `string` | Magnet link |
| `save_path` | `string` | Local directory path to save to |

Example:
```json
{
  "@": "magnet_to_torrent",
  "uri": "magnet:?xt=urn:btih:0000000000000000000000000000000000000000",
  "save_path": "/home/test/torrents"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `hash` | `string` | Torrent file hash |
| `torrent_name` | `string` | Torrent name |
| `state` | `uint8` | Task state |

---
### Message Type: magnet_to_torrent_status

Queries the status of magnet-to-torrent conversion. This is the overall status of all conversions, not of a single one.

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `state` | `string` | State; `OK` when 0, otherwise `waiting` |
| `unfinished` | `uint32` | Number of unfinished conversions |
