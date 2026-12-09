# RPC - 清空日志

清空日志，如 ip_filter

---
### 消息类型: log_clear

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|type|string| 日志类型，值: ip_filter |


示例:
```json
{
  "@": "log_clear",
  "type": "ip_filter"
}
```