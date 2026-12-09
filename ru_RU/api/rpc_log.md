# RPC - Query Logs

Gets server logs, such as `ip_filter`.

- The maximum is 256 entries; when exceeded, the oldest entries are dropped.

---
### Message Type: log

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `type` | `string` | Log type; value: `ip_filter` |

Example:
```json
{
  "@": "log",
  "type": "ip_filter"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `type` | `string` | Log type |
| `items` | `array` | Log list |

`items` entries for `ip_filter`:

| Field | Type | Description |
|---|---|---|
| `task_id` | `int64` | Transfer task id |
| `task_type` | `uint8` | [Task type](rpc.md#task-type) |
| `time` | `uint64` | Time the log entry was recorded |
| `ip` | `string` | Blocked IP address |
| `client_name` | `string` | Blocked client name |
| `operation` | `uint8` | Operation: disconnect or ban IP; see [peer operations](rpc.md#peer-operations) |
| `trigger_type` | `uint8` | Trigger type; see [IP Filter Trigger Type](rpc.md#ip-filter-trigger-type) |
| `content` | `string` | Detailed content; currently empty |
