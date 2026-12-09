# RPC - 查询文件传输任务状态

---
### 消息类型: task_status

客户端查询:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 任务id, 大于0, 如果是一个小于0的值，表示这是一个临时任务, 不会持久到数据库中 |
| type| uint8| 任务类型, 参考 任务类型 |
| extended| bool| 可选项, 是否查询扩展字段 |


服务端返回:

| 名称   | 值类型  | 描述  |
|---|---|---|
| type| uint8| 任务类型 |
| mode| uint8| 模式, 参考 任务模式 |
| state| uint8| 任务状态|
| substate| uint8| 任务子状态， 参考 文件传输任务子状态|
| error| int32| 错误号, 0 表示没有错误|
| error_text| string| 错误号为本，只有错误号不为0的时候才字段才会出现|
| catalog| string| 任务分类名称|
| file_size| int64| |
| progress| float| 0-100|
| downloaded| int64| |
| uploaded| int64| |
| speed_limit_download| uint32| |
| speed_limit_upload| uint32| |
| time_left| int64| 剩余多少秒|
| time_create| int64| |
| time_start| int64| |
| time_end| int64| |
| save_path| string| |
| file_name| string| |
| connections| uint32| 当前的连接数量|
| peers| uint32| 0|
| seeds| uint32| 0|

服务端扩展字段:

仅在extended为true时候才包含,

| 名称   | 值类型  | 描述  |
|---|---|---|
| uri| string| 任务的uri地址, 只有在查询时候指定了extended为true的时候才会有该字段，同时__extended__字段会为true |
| ratio| float| torrent任务专属, 种子当前上传和下载的比例  |
| files| uint32| torrent任务专属, 种子中包含的文件数量|
| magnet| string| torrent任务专属, 磁力链接  |
| hash| string| torrent任务专属, hash |


查询:
```json
{
  "@": "task_status",
  "type": 0,
  "id": 1
}
```

