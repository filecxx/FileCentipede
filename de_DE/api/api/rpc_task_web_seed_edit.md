# RPC - BT任务编辑web seed

编辑某个BT传输任务的web seed list中的某个项

---
### 消息类型: task_web_seed_edit


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|url |string | 原始URL地址 |
|url_new |string | 新URL地址 |

发送:
```json
{
  "@": "task_web_seed_edit",
  "type": 0,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
  "url_new": "http://xxxxxxxxx/2.txt"
}
```