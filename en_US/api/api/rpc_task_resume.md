# RPC - 恢复文件传输任务

恢复某个已经停止或者发生错误的文件传输任务, 例如 stop 之后 再 resume 会继续下载

---
### 消息类型: task_resume


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |


示例:
```json
{
  "@": "task_resume",
  "type": 0,
  "id": 1
}
```