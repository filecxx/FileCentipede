# RPC - 查询日志

获取服务端 日志，如 ip_filter， 最大条数为256, 超过时候顶部的日志会被弹出

---
### 消息类型: log

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|type|string| 日志类型，值: ip_filter |


示例:
```json
{
  "@": "log",
  "type": "ip_filter"
}
```


服务端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|type|string| 日志类型 |
|items|array| 日志列表 |

ip_filter: 项

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|task_id|int64| 文件传输任务id |
|task_type|uint8| 任务类型 |
|time|uint64| 记录日志的时间 |
|ip|string| 被屏蔽的ip地址 |
|client_name|string| 被屏蔽的客户端名称 |
|operation|uint8| 操作, 断开连接或者封ip |
|trigger_type|uint8| 触发的类型 |
|content|string| 详细内容，目前为空 |

