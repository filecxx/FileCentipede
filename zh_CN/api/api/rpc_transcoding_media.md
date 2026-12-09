# RPC - 将ts媒体文件转换为mkv

将ts媒体文件转换为mkv

---
### 消息类型: transcoding_media

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|xid|int64| 客户端生成的临时id, 服务端在返回时候会携带该值 |
|delete_origin_file |bool| 完成后是否删除原始文件 |
|path |string| 要转换的ts文件路径 |
|save_as |string| 转换后的文件保存路径|
|task_id |int64| 文件传输任务id, delete_origin_file 为true的时候才需要指定该值 |
|task_type |uint8| 文件传输任务类型, delete_origin_file 为true的时候才需要指定该值|
|idx |int32| 文件传输任务子文件索引，如果是单文件任务，指定为-1, delete_origin_file 为true的时候才需要指定该值|

服务端

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|xid|int64| 客户端生成的临时id |
|error |int32| 错误号, 没有错误则为0|
|error_str |string| 错误文本，如果错误号为0, 将不会包含这个字段|
|... |...| 服务端返回包含所有客户端传来的字段和值|