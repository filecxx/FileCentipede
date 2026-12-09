# RPC - Query the File List of a File Transfer Task

Torrent, stream, and folder transfer tasks usually contain multiple files. [task_status](rpc_task_status.md) can only query the status of the task itself, not these files; use `task_files` to query information about them.

**Notes**

- For cases such as magnet links, the file list is not available at first; querying is meaningful only after the metadata download completes, that is, after the task state leaves `Downloading_Metadata`.
- You can query in batches with `offset` and `size`, which improves performance when there are more than 1000 files.

---
### Message type: task_files

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | File transfer task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `offset` | `uint32` | Start position |
| `size` | `uint32` | Number of files to fetch |

Example (`type` 2 means torrent):

```json
{
  "@": "task_files",
  "id": 1,
  "type": 2,
  "offset": 0,
  "size": 1000
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Task id |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `total` | `uint32` | Total number of files in the task |
| `offset` | `uint32` | Start position |
| `size` | `uint32` | Number of files returned; less than or equal to the `size` requested by the client |
| `items` | `array` | File list |

Each entry in `items`:

| Field | Type | Description |
|---|---|---|
| `idx` | `int32` | File index |
| `progress` | `float` | Progress, 0-100 |
| `transferred` | `int64` | Bytes transferred |
| `file_type` | `uint8` | Stream tasks only, see [Stream File Type](rpc.md#stream-file-type) |
| `file_size` | `int64` | File size in bytes |
| `file_name` | `string` | File name |
| `priority` | `uint8` | File priority; 0 means the file is not downloaded (BT tasks only) |
