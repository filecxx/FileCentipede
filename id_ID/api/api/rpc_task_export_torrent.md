# RPC - 导出文件传输任务种子文件

将某个BT传输任务的种子文件导出到本地某个路径


---
### 消息类型: task_export_torrent

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
| id| int64 | id |
| type| uint8 | 任务类型, 值2 为 BT任务 |
| path| string | 要导出到的本地文件完整路径 |