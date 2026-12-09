# RPC - BT任务添加peer

给某个BT传输任务动态添加peer

---
### 消息类型: task_peer_add


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|endpoints |string | 端点地址 ip:端口，多个地址用换行分割 |

发送:
```json
{
  "@": "task_peer_add",
  "type": 0,
  "id": 1,
  "endpoints": "127.0.0.1:1111\n127.0.0.1:1112"
}
```