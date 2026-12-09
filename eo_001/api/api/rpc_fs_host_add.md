# RPC - 添加文件浏览器主机

添加文件浏览器主机

---
### 消息类型: fs_host_add

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|gid|int64| 分组id |
|type|uint16| 类型, 参考 文件系统类型 |
|protocol|string| 协议, 例如 webdav, webdavs, ftp, ftps, ssh |
|name|string| 名称 |
|host|string| ip/域名 |
|port|uint16| 端口 |
|user|string| 用户名 |
|pass|string| 密码 |
|connect_timeout |uint32| 连接超时时间, 毫秒 |
|max_connections |uint32| 最大连接数量, 也就是活动的连接数量，每次操作都复用连接，而不是建立新连接 |
|cache |bool| 启用或禁用缓存 |
|no_task_record |bool| 启用或禁用缓存 |
|attr |object| 属性，例如 webdav 的 user_agent, headers 等 |

示例:
```json
{
  "@": "fs_host_add",
  "gid": 1,
  "type": 2, //WebDAV
  "protocol": "webdav",
  "name": "test"
  "host": "127.0.0.1"
  "port": 10111
  "user": "test"
  "pass": "123"
  "connect_timeout": 5000
  "max_connections": 4
  "cache": true
  "no_task_record": false,
  "attr": {}
}
```


服务端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|id|int64| 创建的id |
|...|...| 包含所有创建时候的字段 |