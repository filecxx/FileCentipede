# RPC - Query Ports

Gets the server's service, torrent, ed2k and other ports.

---
### Message Type: ports

**Fields**

| Field | Type | Description |
|---|---|---|
| `torrent` | `uint16` | Torrent engine port |
| `service` | `uint16` | Service port |

Query example:
```json
{
  "@": "ports"
}
```
