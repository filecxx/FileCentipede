# RPC - HTTP镜像管理

---
### 消息类型: http_mirrors

| 名称   | 值类型  | 描述  |
|---|---|---|
| items| array| 代理信息列表 |

项:
| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| ID 索引 |
| name| string|  |
| host| string|  |
| servers| string|  |
| mode| uint8| 代理模式|
| proxy| uint8| 启用或者禁用代理, 取值 0 或者 1  |
| path| uint8| 路径 |


发送查询:
```json
{
  "@": "http_mirrors"
}
```

### 消息类型: http_mirror_add

| 名称   | 值类型  | 描述  |
|---|---|---|
| name| string|  |
| host| string|  |
| servers| string|  |
| mode| uint8|  |
| proxy| uint8|  |
| path| uint8|  |


```json
{
  "@": "http_mirror_add",
  "name": "test",
  "host": "filecxx.com",
  "servers": "test1.com\ntest2.com\ntest3.com",
  "mode": 0,
  "proxy": 0,
  "path": 0
}
```

### 消息类型: http_mirror_update

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要更新的项id |
| name| string|  |
| host| string|  |
| servers| string|  |
| mode| uint8|  |
| proxy| uint8|  |
| path| uint8|  |

```json
{
  "@": "http_mirror_update",
  "id": 1,
  "name": "test",
  "host": "filecxx.com",
  "servers": "test1.com\ntest2.com\ntest3.com",
  "mode": 0,
  "proxy": 0,
  "path": 0
}
```

### 消息类型: http_mirror_remove

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要删除的id |

```json
{
  "@": "http_mirror_remove",
  "id": 1
}
```