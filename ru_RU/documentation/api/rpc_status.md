# RPC - 全局状态

---
### 消息类型: status

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|torrent_DHT_peers | uint32| torrent DHT peer 总数 |
|global_speed_download | int64| 全局总下载速度 KB/s |
|global_speed_upload| int64| 全局总上传速度 KB/s |
|tasks_speed_download| array| 各引擎当前总下载速度 KB/s, index 为任务类型 |
|tasks_speed_upload| array| 各引擎当前总上传速度 KB/s, index 为任务类型|

发送:
```json
{
  "@": "status"
}
```

