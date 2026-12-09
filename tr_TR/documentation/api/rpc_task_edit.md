# RPC - 编辑文件传输任务

编辑文件传输任务，单独更新该任务的设置，并不需要传递该任务的所有设置，只有包含的设置才会被修改, 同时服务端会广播 task_config 消息

file_name 和 save_path 是不可编辑项，需要单独使用task_rename 和 task_move

---
### 消息类型: task_edit

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
| ... | ... | 其他选项将会从configs中对应任务类型的设置中复制作为默认值例如 configs.http_task, 如果手动指定了某些选项，会覆盖默认值, 参考 rpc_configs.md |


