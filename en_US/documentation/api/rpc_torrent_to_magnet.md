# RPC - BT种子转磁力链接

bt种子转磁力链接


---
### 消息类型: torrent_to_magnet

客户端:

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|path |string | bt种子本地文件路径|
|no_trackers |bool | 是否包含trackers |
|no_web_seeds |bool | 是否包含web seeds |


服务端:

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|path |string | bt种子本地文件路径|
|torrent_name |string | 种子名称|
|state |string | 状态文本，只有error和completed两个值, 如果为error则不会包含uri字段 |
|uri |string | 转换后的磁力链接 |