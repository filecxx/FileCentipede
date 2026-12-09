# RPC - BT任务peer操作

对BT或者ed2k传输任务的某个peer进行操作，例如断开连接，或者封锁ip等

---
### 消息类型: task_peer_operation


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|operation |uint16 | 参考 peer operations， 0: 无操作, 1:断开，2:封IP |
|endpoints |string | 端点地址 ip:端口，多个地址用换行分割 |


发送:
```json
{
  "@": "task_peer_operation",
  "type": 0,
  "id": 1,
  "endpoints": "127.0.0.1:1111\n127.0.0.1:1112"
}
```