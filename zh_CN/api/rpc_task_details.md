# RPC - Task Details

Queries task details.

---
### Message type: task_details

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the task to query |
| `type` | `uint8` | [Task Type](rpc.md#task-type) |
| `subset` | `string` | Type of details, see [Task Detail Type](rpc.md#task-detail-type) |
| `try_status` | `bool` | Optional. If true, a task that has fully completed and is no longer active is looked up from the database |

Example:

```json
{
  "@": "task_details",
  "id": 1,
  "type": 0,
  "subset": "attributes"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the queried task |
| `type` | `uint8` | Task type |
| `subset` | `string` | Type of details, see [Task Detail Type](rpc.md#task-detail-type) |
| ... | ... | The fields for the given `subset`. The set of fields differs for each `subset` of each task type; please debug and inspect the returned results yourself |

**Note**: There are many combinations of task type and `subset`, and the fields of each `subset` are not listed individually; please debug and inspect the returned results yourself.
