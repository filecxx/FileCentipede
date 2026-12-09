# RPC - Get Remote Client List

Get the list of added remote clients, i.e. the list under Menu -> Remote in the client.

---
### Message type: remote_clients

**Client -> Server**

```json
{
  "@": "remote_clients"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `hosts` | `array` | Host list |

Item:

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | id |
| `name` | `string` | Name |
| `host` | `string` | IP/domain |
| `port` | `uint16` | Port number |
| `attr` | `object` | Other configuration, e.g. user_agent for webdav |
