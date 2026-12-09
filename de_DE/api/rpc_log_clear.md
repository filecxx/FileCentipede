# RPC - Clear Logs

Clears logs, such as `ip_filter`.

---
### Message Type: log_clear

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `type` | `string` | Log type; value: `ip_filter` |

Example:
```json
{
  "@": "log_clear",
  "type": "ip_filter"
}
```
