# RPC - 查询端口

获取服务端 service, torrent, ed2k 等端口

---
### 消息类型: ports

| 名称   | 值类型  | 描述  |
|---|---|---|
| torrent| uint16| torrent引擎端口 |
| service | float| 服务端口 |


查询:
```json
{
  "@": "ports"
}
```
