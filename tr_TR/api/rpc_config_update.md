# RPC - Update Settings

Updates settings as key: value JSON; the only keys are `name` and `config`.

- To update multiple settings, send multiple messages.
- For the config fields, see [rpc_configs.md](rpc_configs.md).

---
### Message Type: config_update

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Setting name |
| `config` | `object` | Configuration |

Example (updating the general settings; the `config` content is omitted):
```json
{
  "@": "config_update",
  "name": "general",
  "config": {}
}
```
