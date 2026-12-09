# RPC - 通过文件添加文件传输任务

根据本地文件来创建文件传输任务，例如torrent, m3u8, mpd 等本地文件, 如果meta_base64字段 是个有效的base64字符串，那么会直接解析这个字符串，而不用读取本地文件，否则会根据 path 字段从本地文件中读取文件元数据

任务创建成功后服务端会广播 task_status 消息, 创建失败会发送带有 error 的 task_add_file 消息，例如文件不存在.

如果设置中 without confirm 没有勾选，那么如果需要立即开始任务需要 发送 task_confirm 消息, 否则会弹出任务确认面板，或者在消息选项中增加字段 without_confirm: true


---
### 消息类型: task_add_file

不需要指定type, 服务端会根据扩展名类型或者


| 名称   | 值类型  | 描述  |
|---|---|---|
| path| string| 本地文件路径，必填，如果使用 meta_base64 的方式，至少填写一个包含扩展名的不存在的临时路径 |
| meta_base64 | string| 可选项， 元数据文件，如果客户端不是本地运行的，例如webui, 那么通常使用该选项 |
| uri| string| 任务uri，可以是url地址或者json或者或者自定义协议或者支持的命令行参数 |
| save_path| string| 可选项, 文件保存路径, 如果没有该字段，则使用设置中的默认保存路径|
| mode| uint32| 可选项, 任务模式掩码，参考 任务模式，可以为 0 |
| later| bool| 可选项, 决定是否稍后开始，默认为false，如果为true, 服务端会在收到 task_resume 消息时候才开始执行 |
| ... | ... | 其他选项将会从configs中对应任务类型的设置中复制作为默认值例如 configs.stream_task 或者 configs.torrent_task, 如果手动指定了某些选项，会覆盖默认值, 参考 rpc_configs.md |

示例:
```json
{
  "@": "task_add_file",
  "path": "/tmp/1.torrent",
  "save_path": "/tmp/"
}
```
