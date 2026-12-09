# RPC - 更新订阅的tracker

更新指定id订阅的tracker，如果没有id或者id不是数字则为所有的并且会触发服务端发送subscribe_update_trackers广播

---
### 消息类型: subscribe_update_trackers

发送查询:
```json
{
  "@": "subscribe_update_trackers"
}
```

```json
{
  "@": "subscribe_update_trackers",
  "id": 1
}
```