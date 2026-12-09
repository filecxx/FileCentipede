# RPC - 代理管理

---
### 消息类型: proxies

增删改查基于 名称 为主键

| 名称   | 值类型  | 描述  |
|---|---|---|
| items| object| 代理信息列表, {名称: 项, ....} |

项:

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| ID 索引 |
| type| string| 代理的类型, none, SOCKS5, HTTP, HTTPS, SOCKS5S |
| host| string| 域名/IP |
| port| uint16| 端口|
| user| string| 用户名|
| pass| string| 密码|


查询全部:
```json
{
  "@": "proxies"
}
```

---
### 消息类型: proxy_add

添加代理, 名称为主键

```json
{
  "@": "proxy_add",
  "name": "test1",
  "type" "SOCKS5",
  "host": "127.0.0.1",
  "port": 1080,
  "user": "",
  "pass": ""
}

```

---
### 消息类型: proxy_update

更新代理, 名称为主键

```json
{
  "@": "proxy_update",
  "name": "test1",
  "type" "SOCKS5",
  "host": "127.0.0.1",
  "port": 1080,
  "user": "",
  "pass": ""
}

```

---
### 消息类型: proxy_remove

删除代理

```json
{
  "@": "proxy_remove",
  "name": "test1"
}

```

---
### 消息类型: proxy_test

发送格式
| 名称   | 值类型  | 描述  |
|---|---|---|
| name| string| 要测试的代理名称, 如果不包含这个字段则测试所有代理 |
| target| string| 用于测试的URL地址 |

服务端测试完成后返回的 proxy_test 消息格式

| 名称   | 值类型  | 描述  |
|---|---|---|
| name| string| 已经测试的代理名称 |
| success| bool| 是否成功 |
| received_length | int64| 接收到的数据长度, 用于判断是否假代理 |
| elapse | int64| 发起http测试请求开始到结束的总时间差, 微秒   |


发送:
```json
{
  "@": "proxy_test",
  "name": "test1",
  "target": "http://xxxxxx/"
}
```

接收:
```json
{
  "@": "proxy_test",
  "name": "test1",
  "success": true,
  "received_length": 123,
  "elapse": 11111,
}
```

---
### 消息类型: proxy_extractor
| 名称   | 值类型  | 描述  |
|---|---|---|
| content| string| 包含代理信息的纯字符串，或者json格式的字符串 |
| target| string| 用于测试的URL地址 |

发送:
```json
{
  "@": "proxy_extractor",
  "target": "http://xxxxxx/",
  "content": "socks5://127.0.0.1:1080 http://127.0.0.1:1081 ........"
}
```

服务端返回
| 名称   | 值类型  | 描述  |
|---|---|---|
| task_id| int64| 任务id |
| status| string| 状态: list 或者 test |
| total| int64| 从字符串中提取到的代理数量, status为list时候才会有这字段 |
| type| string| 代理类型 |
| host| string| IP地址 |
| port| uint16| 端口号 |
| success| bool| 是否测试成功 |
| received_length| int64| 接收到的数据长度， 用于判断是否假代理 |
| elapse| int64| 发起http测试请求开始到结束的总时间差, 微秒 |

-------------------------------------