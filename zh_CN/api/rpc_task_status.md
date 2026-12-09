# RPC - Query File Transfer Task Status

Queries the status of a single file transfer task. To query all tasks, see [tasks](rpc_tasks.md).

---
### Message type: task_status

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id, greater than 0. A value less than 0 means a temporary task, which is not persisted to the database |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `extended` | `bool` | Optional. Whether to query extended fields |

Example:

```json
{
  "@": "task_status",
  "type": 0,
  "id": 1
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `type` | `uint8` | Task type |
| `mode` | `uint32` | Mode, see [Task Mode](rpc.md#task-mode) |
| `state` | `uint8` | Task state |
| `substate` | `uint8` | Task sub-state, see [Task Sub-state](rpc.md#task-sub-state) |
| `error` | `int32` | Error number; 0 means no error |
| `error_text` | `string` | Error text; present only when the error number is not 0 |
| `catalog` | `string` | Task catalog name |
| `file_size` | `int64` | |
| `progress` | `float` | 0-100 |
| `downloaded` | `int64` | |
| `uploaded` | `int64` | |
| `speed_limit_download` | `uint32` | |
| `speed_limit_upload` | `uint32` | |
| `time_left` | `int64` | Seconds remaining |
| `time_create` | `int64` | |
| `time_start` | `int64` | |
| `time_end` | `int64` | |
| `save_path` | `string` | |
| `file_name` | `string` | |
| `connections` | `uint32` | Current number of connections |
| `peers` | `uint32` | 0 |
| `seeds` | `uint32` | 0 |

**Server extended fields**

Included only when the client query specified `extended` as true.

| Field | Type | Description |
|---|---|---|
| `uri` | `string` | The task's URI. This field exists only when `extended` was true in the query, and the `__extended__` field is then also true |
| `ratio` | `float` | torrent tasks only: current upload/download ratio of the torrent |
| `files` | `uint32` | torrent tasks only: number of files in the torrent |
| `magnet` | `string` | torrent tasks only: magnet link |
| `hash` | `string` | torrent tasks only: hash |
