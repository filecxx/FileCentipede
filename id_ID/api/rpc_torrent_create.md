# RPC - Create a Torrent

Creates a BT torrent from a local file or directory and saves it to the given path. Others can then download the file through this torrent or its magnet link.

- If `create_task` is `true`, the file or directory is also added to the transfer list in the seeding state.
- The server's reply includes the `xid` sent by the client.

---
### Message Type: torrent_create

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `xid` | `int64` | Temporary id; the server's reply also contains this value |
| `path` | `string` | Path of the local file or directory |
| `save_path` | `string` | Path to save the torrent file to; the full output file path, not a directory |
| `magnet` | `bool` | Whether the server should return the `magnet_uri` field |
| `create_task` | `bool` | Whether to create a task for seeding; normally `true`, otherwise only a torrent file is created |

Example:
```json
{
  "@": "torrent_create",
  "xid": 1,
  "path": "/home/test/seeding/1.zip",
  "save_path": "/home/test/seeding/1.torrent",
  "create_task": true,
  "magnet": true
}
```

**Server -> Client**

When `create_task` is `true`:

| Field | Type | Description |
|---|---|---|
| `xid` | `int64` | The `xid` from the client message |
| `magnet_uri` | `string` | Magnet link; only included when `magnet` was `true` in the client message |
| `result` | `int32` | Error number; 0 means the torrent was created successfully |

When `create_task` is `false`:

| Field | Type | Description |
|---|---|---|
| `xid` | `int64` | The `xid` from the client message |
| `error` | `int32` | Error number; 0 means the torrent was created successfully |
