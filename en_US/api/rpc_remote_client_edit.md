# RPC - Edit Remote Host

Edit a remote host, i.e. Menu -> Remote in the client.

**Notes**

- After editing, the server broadcasts the same message.

---
### Message type: remote_client_edit

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the item to edit |
| `name` | `string` | Name |
| `host` | `string` | Host address |
| `port` | `uint16` | Port |

```json
{
  "@": "remote_client_edit",
  "id": 1,
  "host": "127.0.0.1",
  "port": 10112
}
```
