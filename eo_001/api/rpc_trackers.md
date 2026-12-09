# RPC - Get the Subscribed and Downloaded Trackers List

Gets the torrent trackers list downloaded from the subscription list. Note the difference from [subscribes](rpc_subscribes.md): `subscribes` queries the list of subscriptions, while this message queries the content downloaded from those subscriptions.

---
### Message Type: trackers

**Fields**

| Field | Type | Description |
|---|---|---|
| `content` | `string` | Tracker list, separated by newlines |

Query example:
```json
{
  "@": "trackers"
}
```
