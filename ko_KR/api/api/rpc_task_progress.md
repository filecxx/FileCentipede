# RPC - 查询文件传输任务进度


---
### 消息类型: task_progress

客户端查询:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 任务id |
| type| uint8| 任务类型, 参考 任务类型 |


服务端返回:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 任务id, 大于0, 如果是一个小于0的值，表示这是一个临时任务, 不会持久到数据库中 |
| type| uint8| 任务类型 |
| download_speed | int64| 下载速度, KB/s |
| upload_speed| int64| 上传速度, KB/s |
| progress| float| 进度 0-100|
| downloaded| int64| 已下载的字节数|
| uploaded| int64| 已上传的字节数|


查询:
```json
{
  "@": "task_progress",
  "type": 0,
  "id": 1
}
```