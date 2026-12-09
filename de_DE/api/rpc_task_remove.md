# RPC - Remove File Transfer Task

Removes a file transfer task. After it runs, the server broadcasts the same message, but without the `delete_file` field.

---
### Message type: task_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `delete_file` | `bool` | Whether to delete the files; defaults to false if the field is absent |

Example:

```json
{
  "@": "task_remove",
  "type": 0,
  "id": 1,
  "delete_file": false
}
```
