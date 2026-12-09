# RPC - 站点规则管理

---
### 消息类型: site_rules

增删改查基于 名称 为主键

| 名称   | 值类型  | 描述  |
|---|---|---|
| items| array| 站点规则列表 |

项:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 规则id |
| type| uint8| 规则类型, 值 0: 文件传输任务 |
| subtype| uint8| 规则类型, type为0时，该值为任务类型 |
| name| string| 名称 |
| host| string| 主机地址 |
| subdomains| bool| 是否匹配子域名主机 |
| port| uint16| 端口，如果为0, 匹配所有端口|
| config| object| 任务属性配置|


示例查询:
```json
{
  "@": "site_rules"
}
```

---
### 消息类型: site_rule_add

添加规则

| 名称   | 值类型  | 描述  |
|---|---|---|
| type| uint8| 规则类型, 值 0: 文件传输任务 |
| subtype| uint8| 规则类型, type为0时，该值为任务类型 |
| name| string| 名称 |
| host| string|  |
| subdomains| bool|  |
| port| uint16|  |
| config| object|  |


---
### 消息类型: site_rule_update

更新规则

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要更新的规则id, 必须指定该项 |
| type| uint8| 规则类型, 值 0: 文件传输任务 |
| subtype| uint8| 规则类型, type为0时，该值为任务类型 |
| name| string| 名称 |
| host| string|  |
| subdomains| bool|  |
| port| uint16|  |
| config| object|  |


---
### 消息类型: site_rule_remove

删除规则

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要删除的规则id, 必须指定该项 |
