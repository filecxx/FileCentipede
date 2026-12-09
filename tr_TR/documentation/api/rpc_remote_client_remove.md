# RPC - 删除远程主机

删除远程主机，也就是客户端中菜单 -> 远程

删除后服务端会广播相同消息

---
### 消息类型: remote_client_remove

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|id|int64| 要删除的id |


示例:
```json
{
  "@": "remote_client_remove",
  "id": 1
}
```