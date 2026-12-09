# RPC - Add Remote Host

Add a remote host, i.e. Menu -> Remote in the client.

**Notes**

- Remote access must be enabled on the target host under Settings -> Service; it is disabled by default.
- After adding, the server broadcasts the same message, with the `id` field included.

---
### Message type: remote_client_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Name |
| `host` | `string` | Host address |
| `port` | `uint16` | Port |

```json
{
  "@": "remote_client_add",
  "name": "test",
  "host": "127.0.0.1",
  "port": 10111
}
```
