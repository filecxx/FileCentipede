# RPC - 编辑用户

编辑用户，主键基于username

---
### 消息类型: service_user_edit

客户端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|username|string| 用户名，无法修改|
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


服务端:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
|...|...| 包含所有客户端发送的字段值 |