# RPC - BT任务添加web seed

给BT或ed2k任务添加web seed地址, 也就是这个任务会同时以http方式从这个url中下载文件，而非只从其他peer

---
### 消息类型: task_web_seed_add


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|url |string | URL地址 |

发送:
```json
{
  "@": "task_web_seed_add",
  "type": 0,
  "id": 1,
  "url": "http://xxxxxxxxx/1.dat"
}
```