# RPC - Query Status of All File Transfer Tasks

Gets the list of file transfer tasks.

**Notes**

- The server does not reply with all tasks in one message; instead it replies in batches, sending a [task_status](rpc_task_status.md) message for each task one by one.
- When all replies are complete, it finally replies with a `done` json message.

---
### Message type: tasks

**Client -> Server**

Query all tasks:

```json
{
  "@": "tasks"
}
```
