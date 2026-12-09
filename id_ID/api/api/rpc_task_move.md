# RPC - 移动文件传输任务

移动文件传输任务的保存路径

---
### 消息类型: task_move


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|path |string | 要移动到的目标文件夹 |


发送:
```json
{
  "@": "task_move",
  "type": 0,
  "id": 1,
  "path": "/tmp/"
}
```