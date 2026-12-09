# RPC - BT任务添加tracker

给某个BT传输任务动态添加tracker

---
### 消息类型: task_tracker_add


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|url |string | URL地址 |

发送:
```json
{
  "@": "task_tracker_add",
  "type": 0,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```