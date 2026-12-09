# RPC - 设置

---
### 消息类型：configs

(获取或者修改设置)

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| general  | object  | 常规设置  |
| general_clipboard  | object  | 剪贴板监听, 包含enable_* 等字段和 suffixes字段  |
| upgrade | object | 软件更新设置, auto_update_major，auto_update_minor，auto_check_update 3个全部为false 时候则完全禁用更新 |
| upgrade_source | object | 软件更新源，从哪里检测更新信息 |
| network | object | 网络设置 |
| nfs | object | 文件浏览器的默认设置 |
| service | object | 服务设置|
| leeches_anti | object | 公共BT种子反吸血设置|
| leeches_pt | object | 私有BT种子反吸血设置|
| leeches_rc | object | 反吸血风险控制设置|
| leeches_rules | array | 反吸血自定义规则列表|
| trackers | object | trackers 设置|
| filters | object | 过滤器设置|
| http_task | object | http任务默认属性值|
| http_user_agents | object | HTTP user agent 列表|
| ftp_task | object | http任务默认属性值|
| ssh_task | object | ssh任务默认属性值|
| torrent_task | object | BT任务默认属性值|
| ed2k_task | object | ed2k任务默认属性值|
| stream_task | object | 流媒体任务默认属性值, m3u8, mpd 等|

---
- upgrade:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| latest_version  | float  |   |
| last_check_time  | uint64 timestamp  |   |
| uptime  | uint64 timestamp  |   |
| auto_update_major  | bool  |   |
| auto_update_minor  | bool  |   |
| auto_check_update  | bool  |   |
| check_interval  | uint32  | 更新检查间隔时间  |


---
- upgrade_source:

| 字段名称  | 值类型  | 默认值  |
|---|---|---|
| url  | string  | http://download.filecxx.com/update.json  |


---
- network:

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| client_name  | string  | 客户端名称，用于显示  |
| client_fingerprint  | string  | 客户端指纹  |
| client_fingerprint_type  | uint8  | 客户端指纹类型，0为默认, 1为自定义  |
| proxy  | string  | 默认任务代理  |
| proxy_mode  | uint8  | 代理模式  |
| speed_limit_http_upload  | uint32  | http, stream 引擎每秒总上传速度限制, KB  |
| speed_limit_http_download  | uint32  | http, stream 引擎每秒总下载速度限制, KB  |
| speed_limit_ftp_upload  | uint32  | ftp引擎每秒总上传速度限制, KB  |
| speed_limit_ftp_download  | uint32  | ftp引擎每秒总下载速度限制, KB  |
| speed_limit_ssh_upload  | uint32  | ssh引擎每秒总上传速度限制, KB  |
| speed_limit_ssh_download  | uint32  | ssh引擎每秒总下载速度限制, KB  |
| speed_limit_torrent_upload  | uint32  | torrent引擎每秒总上传速度限制, KB  |
| speed_limit_torrent_download  | uint32  | torrent引擎每秒总下载速度限制, KB  |
| speed_limit_ed2k_upload  | uint32  | ed2k引擎每秒总上传速度限制, KB  |
| speed_limit_ed2k_download  | uint32  | ed2k引擎每秒总下载速度限制, KB  |
| max_downloading_tasks  | uint32  | 最大同时下载的任务数量  |
| max_uploading_tasks  | uint32  | 最大同时上传的任务数量  |
| encrypt_mode  | uint8  | 加密模式  |
| anonymous_mode  | bool  | 匿名模式  |
| upload_algorithm  | uint8  | 上传算法  |
| torrent_port  | uint16  | torrent引擎的端口，默认为0, 随机端口  |
| torrent_enable_proxy  | bool  | torrent是否启用代理, tracker等，不适用于peers |
| enable_DHT  | bool  | 启用DHT |
| enable_LSP  | bool  | 启用LSP |
| enable_upnp  | bool  | 启用upnp, 路由端口映射|
| enable_natpmp  | bool  | 启用natpmp, 路由端口映射|
| default_torrent_DHT_nodes  | string  | 默认torrent DHT节点列表，用于初始化DHT, 每行一个，用换行符\n分割 |


---
- nfs：

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| no_task_record  | bool  | 不在文件传输列表中留下任务记录  |
| cache  | bool  | 缓存文件列表  |
| connect_timeout  | uint32  | 连接超时, 毫秒  |
| max_connections  | uint16  | 最大连接数量 |


---
- service：

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| enable  | bool  | 服务总开关  |
| port  | uint16  | 服务端口号  |
| remote_access  | bool  | 允许远程访问, 开启或者关闭RPC  |
| webserver  | bool  | http server开关 |
| webserver_dir_listing  | bool  | 允许webserver列出目录文件列表 |
| webdav  | bool  | webdav开关 |
| webdav_download  | bool  | 允许webdav下载, 总是为true, 修改该项无效 |
| webdav_upload  | bool  | 允许webdav上传 |
| webdav_delete  | bool  | 允许webdav删除文件|
| webdav_move  | bool  | 允许webdav移动，重命名|
| webdav_copy  | bool  | 允许webdav复制文件|
| webdav_create_dir  | bool  | 允许webdav创建目录|
| webdav_chmod  | bool  | 允许webdav修改文件权限|
| skip_localhost_pass  | bool  | 跳过本地访问时候的密码认证|
| skip_http_server_auth  | bool  | 跳过http server访问时候的密码认证|
| skip_webdav_server_auth  | bool  | 跳过webdav访问时候的密码认证|
| www_dir  | bool  | webdav和http server的目录|


---
- leeches_anti:

Public torrent (leeches_anti是为了兼容老版本客户端所以名字没改)

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| upload_size_exceeds_filesize   |bool   | 检测上传的数据量超过了文件自身大小  |
| progress_always_0   |bool| 检测进度总是为0  |
| malicious_behavior   |bool| 检测恶意行为  |
| operation_always   |uint16| client_names 字段中的客户端名称列表的操作,0: 无操作, 1:断开，2:封IP  |
| operation_seeding   |uint16| client_names2 字段中的客户端名称列表的操作  |
| client_names   |string| 黑名单客户端名称列表，支持正则表达式，换行符分割  |
| client_names2   |string| 黑名单客户端名称列表，支持正则表达式，换行符分割，这个列表只会才任务状态处于做种中的时候才会进行匹配  |


---
- leeches_pt:

Private torrent

| 字段名称  | 值类型  | 描述   |
|---|---|---|
| pt_enable_white_list   | bool  | 启用白名单   |
| pt_white_list_client_names   | string  | 白名单客户端名称列表，换行符分割  |
| pt_white_list_client_fingerprints   | string  | 白名单客户端指纹列表，uri_encode编码, 换行符分割 |


---
- leeches_rc:

风险控制设置

|   字段名称  | 值类型  | 描述  |
|---|---|---|
| choke_new_connection_enable  | bool  | 是否对新连接进行扼制一小段时间，暂时限速   |
| choke_new_connection_duration  | uint64  | 对新连接暂时限速的时间，默认为10秒  |
| choke_new_connection_upload_length  | uint32  | 对新连接暂时限速时间内最大允许上传的字节量，默认为1MB  |
| progress_always_0_uploaded  | uint32  | 判断对方进度是否总是为0的最小上传字节依据，默认为16MB  |
| progress_always_0_uploaded_percent  | uint32  | 判断对方进度是否总是为0的最小上传字节总百分比的依据，默认为总文件大小的5%，例如已经上传超过16MB，并且占比超过了5%时候，对方进度还是0, 那么判断逻辑成立, 对方在吸血  |
| malicious_behavior_disconnected_count  | uint32  | 判断恶意行为依据条件，连接断开次数，默认为5  |
| malicious_behavior_time_range  | int64  | 判断恶意行为依据条件，总时间范围，单位是分钟，默认是2   |
| malicious_behavior_connection_duration  | uint64  | 判断恶意行为依据条件，每次建立连接后到断开持续的时间，单位是秒，默认5|
| malicious_behavior_uploaded  | uint64  | 判断恶意行为依据条件，总计上传了多少字节，单位是MB, 默认为1  |
| malicious_behavior_downloaded  | uint64  | 判断恶意行为依据条件，总计从对方那里下载了多少字节，单位是KB, 默认是32  |


---
- leeches_rules:

enum值
```C++

enum peer_operations : uint8_t
{
    Peer_None,
	Peer_Disconnect,
    Peer_Ban_IP,
};

enum leech_rule_condition_types : uint8_t
{
	Leech_Rule_Condition_None,
	Leech_Rule_Condition_Total_Uploaded_Bytes,     //KB
	Leech_Rule_Condition_Total_Uploaded_Percent,   //%
	Leech_Rule_Condition_Upload_Speed,			   //KB/s
	Leech_Rule_Condition_Total_Downloaded_Bytes,   //KB
	Leech_Rule_Condition_Total_Downloaded_Percent, //%
	Leech_Rule_Condition_Download_Speed,		   //KB/s
	Leech_Rule_Condition_Progress,				   //%
	Leech_Rule_Condition_Hash_Fails,			   //number
	Leech_Rule_Condition_Client_Name,			   //str
	Leech_Rule_Condition_Port,					   //number
};

enum leech_rule_operator_types : uint8_t
{
	Leech_Rule_Operator_Equal,
	Leech_Rule_Operator_Not_Equal,
	Leech_Rule_Operator_Less,
	Leech_Rule_Operator_Less_Or_Equal,
	Leech_Rule_Operator_Greater,
	Leech_Rule_Operator_Greater_Or_Equal,
	Leech_Rule_Operator_Contains,
	Leech_Rule_Operator_Regex, //regexp
};

```

| 字段名称  | 值类型  | 描述   |
|---|---|---|
| public_torrent  | bool  | 应用到public torrent  |
| private_torrent  | bool  | 应用到private torrent  |
| items  | array  | 规则列表   |

规则
| 字段名称  | 值类型  | 描述   |
|---|---|---|
| operation  | uint16  | 匹配规则时候的操作  |
| condition1  | uint16  | 条件1  |
| condition2  | uint16  | 条件2  |
| condition3  | uint16  | 条件3  |
| operator1  | uint16  | 默认 Leech_Rule_Operator_Equal = 0  |
| operator2  | uint16  | 默认 Leech_Rule_Operator_Equal = 0  |
| operator3  | uint16  | 默认 Leech_Rule_Operator_Equal = 0  |
| value1  | int64, string   | 值1  |
| value2  | int64, string  | 值2  |
| value3  | int64, string  | 值3  |


---
- http_task：

(创建HTTP任务时候的默认值)

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| connect_timeout  | uint32  | 连接超时时间，毫秒  |
| max_connections  | uint32  | 每个任务的最大连接数  |
| max_redirect  | uint32  | 最大重定向次数  |
| max_retry  | uint32  | 发生错误的时候最大重试次数  |
| speed_limit_upload  | int64  | 上传速度限制, KB/s, 0为不限速  |
| speed_limit_download  | int64  | 下载速度限制, KB/s, 0为不限速  |
| user_agent  | string  | HTTP User agent 字段  |
| headers  | string  | HTTP 头，多行用\r\n换行分隔  |
| attr_last_modified  | uint8  | 0或者1, 文件最后修改时间, 如果为1则为HTTP服务器上的文件时间  |
| parallel  | uint8  | 并行选项, 见： 文件传输 任务并行类型  |
| auto_rename_file  | bool  | 自动重命名文件  |
| ignore_remote_modified  | bool  | 忽略远程文件更改，当远程服务器文件时间或者etag变化的时候，不提示错误继续下载, 这不一定可靠，因为多个CDN服务器之间的文件时间不一定相同, 可能是完全相同的文件， 但如果服务器文件真的有变化，那么下载回来的将会是一个错误数据的文件  |
| ignore_server_busy  | bool  | 忽略服务器忙，当服务器忙的时候不提示错误，一直重试|
| ignore_http_error  | bool  | 忽略http错误号，即便不是200或者206时候也当作正常数据接收，这在一些特殊场景下会有意义，因为某些服务器会返回用户自定义http code, 例如 php 中  |
| without_confirm  | bool  | 不需要确认，不会弹出确认面板，任务直接开始  |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库  |
| mirrors_mode  | uint8  | 镜像模式  |
| mirrors_path  | uint8  | 镜像路径  |
| mirrors_proxy  | uint8  | 镜像代理  |


---
- http_user_agents：

| 字段名称  | 值类型  | 描述 |
|---|---|---|
| text  | string | 默认 http user agent 头列表字符串，换行符分割  |

---
- ftp_task:

(创建FTP任务时候的默认值)

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| connect_timeout  | uint32  | 连接超时时间，毫秒  |
| max_connections  | uint32  | 每个任务的默认最大连接数  |
| max_retry  | uint32  | 发生错误的时候最大重试次数   |
| speed_limit_upload  | int64  | 上传速度限制, KB/s, 0为不限速  |
| speed_limit_download  | int64  | 下载速度限制, KB/s, 0为不限速  |
| ignore_server_busy  | bool  | 忽略服务器忙，当服务器忙的时候不提示错误，一直重试 |
| auto_rename_file  | bool  | 自动重命名文件  |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库  |


---
- ssh_task:

(创建SSH任务时候的默认值)
| 字段名称  | 值类型  | 描述  |
|---|---|---|
| connect_timeout  | uint32  | 连接超时时间，毫秒  |
| max_connections  | uint32  | 每个任务的默认最大连接数  |
| max_retry  | uint32  | 发生错误的时候最大重试次数   |
| speed_limit_upload  | int64  | 上传速度限制, KB/s, 0为不限速  |
| speed_limit_download  | int64  | 下载速度限制, KB/s, 0为不限速  |
| parallel  | uint8  | 并行选项, 见： 文件传输 任务并行类型   |
| ignore_server_busy  | bool  | 忽略服务器忙，当服务器忙的时候不提示错误，一直重试 |
| auto_rename_file  | bool  | 自动重命名文件  |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库  |


---
- torrent_task:

(创建BT任务时候的默认值)

| 字段名称  | 值类型  | 描述  |
|---|---|---|
| max_connections  | uint32  | 每个任务的默认最大连接数|
| speed_limit_upload  | int64  | 默认上传速度限制, KB/s, 0为不限速|
| speed_limit_download  | int64  | 默认下载速度限制, KB/s, 0为不限速|
| seeding_limit_ratio_enable  | bool  | 做种限制, 启用比例|
| seeding_limit_minutes_enable  | bool  | 做种限制, 启用做种时间限制|
| seeding_limit_size_enable  | bool  | 做种限制, 启用上传量控制|
| seeding_limit_ratio  | float  | 做种限制, 比例大小|
| seeding_limit_minutes  | uint32  | 做种限制, 多少分钟|
| seeding_limit_size  | uint32  | 做种限制, 多少MB|
| seeding_limit_act  | uint32  | 达到限制时候的行为操作, 值参考 BT 和 ed2k 任务行为|
| seeding_limit_speed_limit  | uint32  | 达到限制时候的行为操作, 限制的速度具体值, KB|
| auto_rename_file  | bool  | 自动重命名文件|
| sequential  | bool  | 包含多个文件时候按照顺序下载|
| without_confirm  | bool  | 不需要确认，不会弹出确认面板，任务直接开始 |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库|


---
- ed2k_task:

(创建SSH任务时候的默认值)
| 字段名称  | 值类型  | 描述  |
|---|---|---|
| connect_timeout  | uint32  | 连接超时时间，毫秒  |
| max_connections  | uint32  | 每个任务的默认最大连接数  |
| speed_limit_upload  | int64  | 上传速度限制, KB/s, 0为不限速  |
| speed_limit_download  | int64  | 下载速度限制, KB/s, 0为不限速  |
| auto_rename_file  | bool  | 自动重命名文件  |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库  |


---
- stream_task:

(创建流媒体任务时候的默认值)
| 字段名称  | 值类型  | 描述  |
|---|---|---|
| connect_timeout  | uint32  | 连接超时时间，毫秒  |
| max_connections  | uint32  | 每个任务的默认最大连接数  |
| max_redirect  | uint32  | 最大重定向次数  |
| max_retry  | uint32  | 发生错误的时候最大重试次数  |
| speed_limit_upload  | int64  | 上传速度限制, KB/s, 0为不限速  |
| speed_limit_download  | int64  | 下载速度限制, KB/s, 0为不限速   |
| user_agent  | string  | HTTP User agent 字段  |
| headers  | string  | HTTP 头，多行用\r\n换行分隔  |
| parallel  | uint8  | 并行选项, 见： 文件传输 任务并行类型  |
| auto_rename_file  | bool  | 自动重命名文件   |
| ignore_server_busy  | bool  | 忽略服务器忙，当服务器忙的时候不提示错误，一直重试   |
| video_audio_merge  | bool  | 自动合并视频音频为一个文件   |
| auto_merge  | bool  | 自动合并片段为一个文件   |
| without_confirm  | bool  | 不需要确认，不会弹出确认面板，任务直接开始 |
| no_task_record  | bool  | 没有任务记录，不会持久到数据库|
| preferred_video_quality  | uint8  | 偏好的视频质量, 对于多分辨率的流媒体元数据，下载大于或者等于指定分辨率的文件, 0: 下载所有分辨率文件, 1: 240P, 2: 360P, 3: 480P, 4: 720P, 5: 1080P, 6: 1440P, 7: 2K, 8: 4K, 9: 最高分辨率 |


示例:

查询所有设置

```json
{
  "@": "configs",
}
```
