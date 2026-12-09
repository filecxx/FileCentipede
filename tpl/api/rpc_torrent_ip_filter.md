# RPC - Torrent Engine IP Filter

Gets the torrent engine's IP filter list, i.e. the list of blocked IP ranges.

---
### Message Type: torrent_ip_filter

| Field | Type | Description |
|---|---|---|
| `items` | `array` | List of blocked IP ranges |

`items` entries:

| Field | Type | Description |
|---|---|---|
| `begin` | `string` | Start IP |
| `end` | `string` | End IP |
| `blocked` | `uint32` | 1 means the range is blocked |
