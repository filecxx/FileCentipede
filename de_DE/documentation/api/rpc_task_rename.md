# RPC - 删除文件传输任务

重命名文件传输任务， 执行成功之后服务端会广播消息，如果失败会回复包含 error 和 error_text 的 task_rename消息

---
### 消息类型: task_rename


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|name |string | 新名称 |
|idx |int32 | 任务下的文件编号，如果重命名任务而非子文件，该值需要设置为-1 |


发送:
```json
{
  "@": "task_rename",
  "type": 0,
  "id": 1,
  "idx": -1,
  "name": "new_name"
}
```

