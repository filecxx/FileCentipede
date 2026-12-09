# RPC - 重命名文件传输任务

删除文件传输任务, 执行之后服务端会广播相同的消息, 但不会包含delete_file字段

---
### 消息类型: task_remove


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|delete_file |bool | 是否删除文件, 如果不包含该字段，默认为false |


发送:
```json
{
  "@": "task_remove",
  "type": 0,
  "id": 1,
  "delete_file": false
}
```

