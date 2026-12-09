# RPC - 获取已经添加的远程客户端列表

获取已经添加的远程客户端列表，也就是客户端中菜单 -> 远程 中的列表

---
### 消息类型: remote_clients

发送查询:
```json
{
  "@": "remote_clients"
}
```

服务端返回:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|hosts|array|主机列表 |

项
| 字段名称  | 值类型  | 描述  |
|---|---|---|
|id|int64| id|
|name|string| 名称|
|host|string| ip/域名|
|port|uint16| 端口号|
|attr|object| 其他配置信息，例如webdav 的 user_agent |