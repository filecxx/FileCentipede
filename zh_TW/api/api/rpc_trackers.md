
# RPC - 获取已经订阅并且下载的trackers列表

获取已经订阅并且下载的torrent trackers列表，也就是subscribes消息是查询已经订阅的列表，而这个消息是查询从订阅列表中下载的内容列表


---
### 消息类型: trackers

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|content |string | tracker列表, 以换行符分割 |


发送查询:
```json
{
  "@": "trackers"
}
```

