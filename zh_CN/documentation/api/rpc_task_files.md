# RPC - 查询文件传输任务包含的文件列表

---
### 消息类型: task_files

torrent, stream, 以及文件夹的传输任务通常会包含多个文件, 而task_status只能查询任务本身的状态，而无法查询到这些文件, 必须使用 task_files 方法来查询这些文件的信息.

例如磁力链接等场景，在一开始是不包含文件列表的，只有在元数据下载完成后，也就是 任务状态离开 Downloading_Metadata 后查询才有意义。 

可以通过 offset 和 size 进行分批查询, 在超过1000个文件的场景下能带来性能提升.

客户端查询:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 文件传输任务id |
| type| uint8| 任务类型, 参考 任务类型 |
| offset| uint32| 起始位置|
| size| uint32| 要获取的文件数量  |


示例:
```json
{
  "@": "task_files",
  "id": 1,
  "type": 2, //torrent
  "offset": 0,
  "size": 1000
}
```


服务端返回:


| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 任务id |
| type| uint8| 任务类型, 参考 任务类型 |
| total| uint32| 该任务中包含的文件总数 |
| offset| uint32| 起始位置 |
| size| uint32| 查询到的文件数量，小于等于客户端要求的size |
| items| array| 文件列表 |

项

| 名称   | 值类型  | 描述  |
|---|---|---|
| idx| int32| 文件的编号 |
| progress| float| 进度 0-100 |
| transferred | int64| 已传输的字节数 |
| file_type | uint8| 流媒体任务专属, 参考 流媒体文件类型 |
| file_size | int64| 文件大小字节数 |
| file_name | string| 文件名称 |
| priority | uint8| 文件优先级，如果该值为0, 表示不下载此文件（仅对BT任务有效） |