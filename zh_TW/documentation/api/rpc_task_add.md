# RPC - 添加文件传输任务

创建新的文件传输任务, 可以是下载或者上传，取决于参数, 服务端也可能会发送task_add消息给客户端，但通常只会在任务错误的时候才发送

任务创建成功后服务端会广播 task_status 消息, 创建失败会发送带有 error 的 task_add 消息，例如由于权限不足写入数据库失败.

如果设置中 without confirm 没有勾选，那么如果需要立即开始任务需要 发送 task_confirm 消息, 否则会弹出任务确认面板，或者在消息选项中增加字段 without_confirm: true

---
### 消息类型: task_add

不需要指定type, 服务端会根据uri推断

| 名称   | 值类型  | 描述  |
|---|---|---|
| uri| string| 任务uri，可以是url地址或者json或者或者自定义协议或者支持的命令行参数 |
| save_path| string| 可选项, 文件保存路径, 如果没有该字段，则使用设置中的默认保存路径|
| mode| uint32| 可选项, 任务模式掩码，参考 任务模式，可以为 0 |
| later| bool| 可选项, 决定是否稍后开始，默认为false，如果为true, 服务端会在收到 task_resume 消息时候才开始执行 |
 | ... | ... | 其他选项将会从configs中对应任务类型的设置中复制作为默认值例如 configs.http_task, 如果手动指定了某些选项，会覆盖默认值, 参考 rpc_configs.md |


示例:
```json
{
  "@": "task_add",
  "uri": "http://filecxx.com/index.html",
  "save_path": "/tmp/"
}
```


