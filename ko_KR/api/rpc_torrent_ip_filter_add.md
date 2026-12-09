# RPC - Block IP Ranges of Torrent Task Peers

Blocks IP ranges of torrent task peers.

---
### Message Type: torrent_ip_filter_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `endpoints` | `string` | A string containing multiple lines of IPs or `ip:port` |

Example:
```json
{
  "@": "torrent_ip_filter_add",
  "endpoints": "127.0.0.1\n127.0.0.2:1111"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `begin` | `string` | Start IP |
| `end` | `string` | End IP |
