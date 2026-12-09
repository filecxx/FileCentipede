# RPC - 磁力链接转BT种子

---
### 消息类型: magnet_to_torrent

磁力链接转换为bt种子

客户端:

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|uri |string | 磁力链接|
|save_path |string | 要保存到的本地目录路径 |


服务端

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|hash |string | 种子文件hash|
|torrent_name |string | 种子名称 |
|state |uint8 | 任务状态 |


---
### 消息类型: magnet_to_torrent_status

查询磁力链接转换为bt种子的状态，这是所有任务的总状态，而非单个

服务端

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|state |string | 状态, 为0时候值为OK，否则为 waiting |
|unfinished |uint32 | 还未完成的数量 |

