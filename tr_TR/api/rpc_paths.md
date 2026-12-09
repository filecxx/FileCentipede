# RPC - Manage the Save Path List

Gets the list of file save paths.

- The maximum number depends on the `configs.general.max_history_paths` field.

---
### Message Type: paths

**Fields**

| Field | Type | Description |
|---|---|---|
| `items` | `array` | List of all paths |

`items` entries:

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | id |
| `path` | `string` | Path |

Query example:
```json
{
  "@": "paths"
}
```
