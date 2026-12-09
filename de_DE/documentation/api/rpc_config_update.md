# RPC - 更新设置

更新设置  key: value 形式 JSON, key 只能是 name 和 config, 如果要更新多个，必须发送多个消息

字段参考 [rpc_configs.md](rpc_configs.md)


---
### 消息类型: config_update

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| name  | string  | 设置名称  |
| config  | object  | 配置  |


例子:
```json
//更新general设置
{
  "@": "config_update",
  "name": "general",
  "config": {....}
}

```