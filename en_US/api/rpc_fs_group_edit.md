# RPC - Edit File Browser Group

Edit a file browser group.

---
### Message type: fs_group_edit

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Group id |
| `name` | `string` | New group name |

```json
{
  "@": "fs_group_edit",
  "id": 1,
  "name": "group1"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Group id |
