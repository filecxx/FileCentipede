# RPC - Remove Remote Host

Remove a remote host, i.e. Menu -> Remote in the client.

**Notes**

- After removing, the server broadcasts the same message.

---
### Message type: remote_client_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id to remove |

```json
{
  "@": "remote_client_remove",
  "id": 1
}
```
