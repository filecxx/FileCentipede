# RPC - Set File Transfer Task Catalog

Sets the catalog of a file transfer task. The server broadcasts a `task_config` message, but it contains only the `id`, `type`, and `catalog` fields.

---
### Message type: task_set_catalog

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `catalog` | `string` | Catalog name; must be an existing catalog name |

Example:

```json
{
  "@": "task_set_catalog",
  "type": 0,
  "id": 1,
  "catalog": "catalog"
}
```
