# RPC - Add File Browser Group

Add a file browser group.

---
### Message type: fs_group_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Group name |

```json
{
  "@": "fs_group_add",
  "name": "group1"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the created group |
| `name` | `string` | Group name |
