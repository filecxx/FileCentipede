# RPC - Torrent引擎 IP 过滤器

获取torrent 引擎的 ip过滤器列表，也就是那些被封锁的ip段列表

---
### 消息类型: torrent_ip_filter

增删改查基于 id 为主键

| 名称   | 值类型  | 描述  |
|---|---|---|
| items| array| 被封锁的ip段列表 |

项:

| 名称   | 值类型  | 描述  |
|---|---|---|
| begin| string| 起始ip |
| end| string| 结束ip |
| blocked| uint32| 为1时候表示已经封锁 |