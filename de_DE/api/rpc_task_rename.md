# RPC - Rename File Transfer Task

Renames a file transfer task or a sub-file in the task.

**Notes**

- After it succeeds, the server broadcasts a message.
- If it fails, the server replies with a `task_rename` message containing `error` and `error_text`.

---
### Message type: task_rename

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `name` | `string` | New name |
| `idx` | `int32` | File index within the task; set to -1 when renaming the task itself rather than a sub-file |

Example:

```json
{
  "@": "task_rename",
  "type": 0,
  "id": 1,
  "idx": -1,
  "name": "new_name"
}
```
