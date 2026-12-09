# RPC - Query Update Status

Queries the update status. The replies to [update_check](rpc_update_check.md) and [update_upgrade](rpc_update_upgrade.md) are also this message.

---
### Message Type: update_status

**Client -> Server**

```json
{
  "@": "update_status"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `state` | `string` | State |
| `latest_version` | `float` | Latest version |
| `downloaded` | `int64` | Bytes downloaded |
| `progress` | `int32` | Progress, 0-100 |
| `file_size` | `int64` | File size |
| `details` | `string` | Release notes |
