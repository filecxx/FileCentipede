# RPC - 删除BT中的某个web seed

从BT任务中删除某个web seed url

---
### 消息类型: task_web_seed_remove


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|url |string | 要删除的url |

发送:
```json
{
  "@": "task_web_seed_remove",
  "type": 0,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```