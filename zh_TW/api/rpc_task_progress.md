# RPC - Query File Transfer Task Progress

Queries the progress of a file transfer task. Although [task_status](rpc_task_status.md) also contains progress, this message returns only a very small amount of information, which suits very frequent queries, for example more than 10 times per second.

---
### Message type: task_progress

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |

Example:

```json
{
  "@": "task_progress",
  "type": 0,
  "id": 1
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id, greater than 0. A value less than 0 means a temporary task, which is not persisted to the database |
| `type` | `uint8` | Task type |
| `download_speed` | `int64` | Download speed, KB/s |
| `upload_speed` | `int64` | Upload speed, KB/s |
| `progress` | `float` | Progress, 0-100 |
| `downloaded` | `int64` | Bytes downloaded |
| `uploaded` | `int64` | Bytes uploaded |
