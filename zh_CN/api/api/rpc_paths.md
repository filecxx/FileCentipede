# RPC - 管理文件保存路径列表

最大数量取决于 configs.general.max_history_paths 字段


---
### 消息类型: paths

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
| items| array | 所有路径列表 |

项

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
| id| int64 | id |
| path| string | 路径 |


示例查询:
```json
{
  "@": "paths"
}
```