# RPC - 创建种子

创建种子, 也就是把本地某个文件或者目录创建为一个bt种子保存在某个路径，并且将该文件或者目录会被添加至任文件传输列表中，状态为 做种中, 其他人可以用过这个bt种子或者磁力链接下载该文件

---
### 消息类型: torrent_create

客户端:

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|xid |int64 | 临时id, 服务端返回的消息也会包含这个值 |
|path |string | 本地文件或文件夹的路径 |
|save_path |string | 种子文件要保存的路径，是输出文件的完整路径，非目录 |
|magnet |bool | 服务端是否要返回magnet_uri字段 |
|create_task |bool | 是否要创建任务做种，通常为true, 否则只是创建一个种子文件 |


示例:
```json
{
  "@": "torrent_create",
  "xid": 1,
  "path": "/home/test/seeding/1.zip",
  "save_path": "/home/test/seeding/1.torrent",
  "create_task": true,
  "magnet": true
}
```


服务端
create_task 为 true 时

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|xid |int64 | 来自客户端消息中的id |
|magnet_uri |string | 磁力链接地址，当客户端消息中magnet为true的时候才会包含 |
|result |int32 | 错误号，结果为0时候表示创建成功 |

create_task 为 false 时

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|xid |int64 | 来自客户端消息中的id |
|error |int32 | 错误号，结果为0时候表示创建成功 |