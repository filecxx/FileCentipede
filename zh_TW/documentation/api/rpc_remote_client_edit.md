# RPC - 编辑远程主机

编辑远程主机，也就是客户端中菜单 -> 远程

编辑后服务端会广播相同消息

---
### 消息类型: remote_client_edit

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|id|int64| 要编辑的项id |
|name|string| 名称 |
|host|string| 主机地址 |
|port|uint16| 端口 |


示例:
```json
{
  "@": "remote_client_edit",
  "id": 1,
  "host": "127.0.0.1",
  "port": 10112
}
```