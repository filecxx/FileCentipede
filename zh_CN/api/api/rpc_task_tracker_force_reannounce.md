# RPC - 强制重新汇报tracker

让某个BT传输任务强制将自己汇报到某个tracker, 或者所有tracker，如果url 为空，则汇报到多少有的tracker

---
### 消息类型: task_tracker_force_reannounce


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|url |string 或者 array | tracker url地址, 或者url 地址数组，或者空字符串 |


发送:
```json
{
  "@": "task_tracker_force_reannounce",
  "type": 0,
  "id": 1,
  "url": "http://xxxxxxxxx/1.txt"
}
```