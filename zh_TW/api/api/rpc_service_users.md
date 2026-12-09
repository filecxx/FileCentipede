# RPC - 获取认证用户列表

获取 设置 -> Service -> 认证 中添加的用户列表, 包含所有信息，用户名密码，权限等

超级用户信息在configs.service中

---
### 消息类型: service_users

发送查询:
```json
{
  "@": "service_users"
}
```

服务端返回:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|xid|int64|客户端生成的临时id, 如果包含该字段，服务端也会返回该字段 |
|users|array|用户列表 |


用户结构
| 字段名称  | 值类型  | 描述  |
|---|---|---|
|id|int64| id|
|username|string| 用户名|
|password|string| 密码|
|www_dir|uint16| http和webdav的本地目录|
|password_encrypt |int8| 为0  |
|access_download_task_push |bool| 下载任务推送权限 |
|access_download_task_query |bool| 下载任务查询权限 |
|access_http |bool| http server权限  |
|access_webdav |bool| webdav权限 |
|access_proxy |bool| 代理权限 |
|webdav_download |bool| 总是为true, 如果webdav不能下载文件，那么存在意义不大 |
|webdav_upload |bool| webdav允许上传 |
|webdav_delete |bool| webdav允许删除 |
|webdav_move |bool| webdav允许移动，重命名 |
|webdav_copy |bool| webdav允许复制 |
|webdav_create_dir |bool| webdav允许创建目录 |
|webdav_chmod |bool| webdav允许改变文件权限 |