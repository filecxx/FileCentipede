# RPC - Add File Browser Host

Add a file browser host.

---
### Message type: fs_host_add

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `gid` | `int64` | Group id |
| `type` | `uint16` | Type, see [File System Type](rpc.md#file-system-type) |
| `protocol` | `string` | Protocol, e.g. webdav, webdavs, ftp, ftps, ssh |
| `name` | `string` | Name |
| `host` | `string` | IP/domain |
| `port` | `uint16` | Port |
| `user` | `string` | Username |
| `pass` | `string` | Password |
| `connect_timeout` | `uint32` | Connection timeout, in milliseconds |
| `max_connections` | `uint32` | Maximum number of connections, i.e. active connections; connections are reused for every operation instead of opening new ones |
| `cache` | `bool` | Enable or disable the cache |
| `no_task_record` | `bool` | No task records; they are not persisted to the database |
| `attr` | `object` | Attributes, e.g. user_agent and headers for webdav |

Example (`type` 2 means WebDAV; the comment is only an explanation and cannot appear in actual JSON):

```json
{
  "@": "fs_host_add",
  "gid": 1,
  "type": 2,
  "protocol": "webdav",
  "name": "test",
  "host": "127.0.0.1",
  "port": 10111,
  "user": "test",
  "pass": "123",
  "connect_timeout": 5000,
  "max_connections": 4,
  "cache": true,
  "no_task_record": false,
  "attr": {}
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the created item |
| `...` | `...` | All the fields given at creation |
