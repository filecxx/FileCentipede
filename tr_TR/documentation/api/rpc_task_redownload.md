# RPC - 重新下载文件

---
### 消息类型: task_redownload


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |

发送:
```json
{
  "@": "task_redownload",
  "type": 0,
  "id": 1
}
```