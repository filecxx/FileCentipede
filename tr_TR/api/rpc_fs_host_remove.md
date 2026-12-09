# RPC - Remove File Browser Host

Remove a file browser host.

---
### Message type: fs_host_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the host to remove |

```json
{
  "@": "fs_host_remove",
  "id": 1
}
```
