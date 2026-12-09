# RPC API

### 发送数据与回复

不论是向服务端发送消息还是服务端回复消息，格式都为JSON, 消息类型在JSON 中的key 为 "@", value为 类型字符串

例如 `{"@":"status"}`, 当然也支持value为数字类型，但这是一个c++ enum 值，并且不保证未来不会变动，所以只提供字符串值的文档

### 连接和认证
连接成功之后需要给服务端发送第一个消息 ```{"@":"wsc","username":"....","password":"...."}```
其中 wsc 表示是告诉服务端这是一个websocket rpc 连接

发送完之后，接受到的第一个消息也应该是 ``{"@":"wsc","state":""}`` , state 如果是 success 意味着成功连接，那么就可以发送消息了，例如 ``{"@":"version"}``
如果state是 error，那么消息会包含一个 error 字段内容


### 实现与参考

filecxx_rpc.js

提示：应当先明确当前需要哪些功能，在实现的过程中再逐步查询文档.

FileCXX WebUI 是一个使用 RPC API 实现的一个典型例子, 没有完成所有RPC功能，但已经属于生产可用的最佳演示.

地址和源码: http://webui.filecxx.com


---
### 消息类型列表

| 字符串值   | 客户端 | 描述   |
|---|---|---|
| [running_state](rpc_running_state.md)  | 发送/接收 | 当前服务端运行状态  |
| [version](rpc_version.md)  | 发送/接收 | 服务端版本  |
| [ping](rpc_ping.md)  | 发送  | 发送ping时候服务端返回pong, 通常用于测试延迟  |
| pong  | 接收  | 发送ping时候服务端返回pong, 通常用于测试延迟  |
| [heartbeat](rpc_heartbeat.md)  | 发送/接收  | 心跳，服务端原样返回, 通常没什么用, webui甚至没有发送消息  |
| [configs](rpc_configs.md)  | 发送/接收  | 获取当前的设置信息, 返回 key: value 形式 JSON值列表  |
| [proxies](rpc_proxies.md)  | 发送/接收  | 获取设置的代理列表  |
| [http_mirrors](rpc_http_mirrors.md)  | 发送/接收  | 获取http镜像设置列表  |
| [subscribes](rpc_subscribes.md)  | 发送/接收  | 获取torrent trackers等订阅列表  |
| [site_rules](rpc_site_rules.md)  | 发送/接收  | 获取站点规则列表  |
| [catalogs](rpc_catalogs.md)  | 发送/接收  | 获取文件传输任务分类列表  |
| [paths](rpc_paths.md)  | 发送/接收  | 获取所有已经保存的历史任务下载文件保存目录列表,数量上限为设置中的最大历史路径数量  |
| [tasks](rpc_tasks.md)  | 发送  | 获取文件传输任务列表，服务端不会在一个消息中回复全部，而会分批次的逐个回复每个任务的 task_status 消息，当全部回复完成时候会最终回复一个 done 的json消息   |
 | [status](rpc_status.md) | 发送/接收  | 获取服务端状态, 会回复当前全局速度, DHT 等相关一系列状态在一个json中| 
 | [statistics](rpc_statistics.md) | 发送/接收  | 获取统计信息，服务端会回复一个key: value 形式的json, 包含各种任务类型和全局的统计数据，例如总计下载或者上传了多少字节的数据| 
 | [trackers](rpc_trackers.md) | 发送/接收  | 获取已经订阅并且下载的bittorrent trackers列表，也就是subscribes消息是查询已经订阅的列表，而这个消息是查询从订阅列表中下载的内容列表| 
  | [nfs_hosts](rpc_nfs_hosts.md) | 发送/接收  | 获取文件浏览器中的分组和主机列表 |
  | [remote_clients](rpc_remote_clients.md) | 发送/接收  | 获取已经添加的远程客户端列表，也就是客户端中菜单 -> 远程 中的列表|
  | [service_users](rpc_service_users.md) | 发送/接收  | 获取 设置 -> Service -> 认证 中添加的用户列表, 包含所有信息，用户名密码，权限等|
  | [config_update](rpc_config_update.md) | 发送  | 更新设置  key: value 形式 JSON, key 只能是 name 和 config, 如果要更新多个，必须发送多个消息 |
  | [service_user_add](rpc_service_user_add.md) | 发送/接收  | 添加用户|
  | [service_user_edit](rpc_service_user_edit.md) | 发送/接收  | 编辑用户|
  | [service_user_remove](rpc_service_user_remove.md) | 发送/接收  | 删除用户|
  | [proxy_add](rpc_proxies.md) | 发送/接收  | 添加代理|
  | [proxy_update](rpc_proxies.md) | 发送/接收  | 更新代理|
  | [proxy_remove](rpc_proxies.md) | 发送/接收  | 删除代理|
  | [proxy_test](rpc_proxies.md) | 发送/接收  | 通过指定http url 地址测试所有代理真实延迟，客户端会收到来自代理列表数量的多个消息测试结果|
  | [proxy_extractor](rpc_proxies.md) | 发送/接收  | 从普通字符串或者json字符串中批量提取代理，并且测试延迟，无效代理或者测试失败的会被过滤掉，客户端会收到多条消息结果|
  | [http_mirror_add](rpc_http_mirrors.md) | 发送/接收  | 添加http镜像服务器|
  | [http_mirror_update](rpc_http_mirrors.md) | 发送/接收  | 更新http镜像服务器|
  | [http_mirror_remove](rpc_http_mirrors.md) | 发送/接收  | 删除http镜像服务器|
  | [site_rule_add](rpc_site_rules.md) | 发送/接收   | 添加站点规则|
  | [site_rule_update](rpc_site_rules.md) | 发送/接收   | 编辑站点规则|
  | [site_rule_remove](rpc_site_rules.md) | 发送/接收   | 删除站点规则|
  | [subscribe_add](rpc_subscribes.md)  | 发送/接收  | 添加订阅tracker|
  | [subscribe_update](rpc_subscribes.md)  | 发送/接收  | 更新订阅tracker|
  | [subscribe_remove](rpc_subscribes.md)  | 发送/接收  | 删除订阅tracker|
  | [subscribe_update_trackers](rpc_subscribe_update_trackers.md) | 发送/接收  | 更新指定id订阅的tracker，如果没有id或者id不是数字则为所有的并且会触发服务端发送subscribe_update_trackers广播 |
  | [catalog_add](rpc_catalogs.md) | 发送/接收  | 添加文件传输任务分类|
  | [catalog_update](rpc_catalogs.md) | 发送/接收  | 更新文件传输任务分类|
  | [catalog_remove](rpc_catalogs.md) | 发送/接收  | 删除文件传输任务分类|
  | [catalog_merge](rpc_catalogs.md) | 发送  | 将多个分类合并为1个，在合并之后服务端会广播被移除的分类消息|
  | [task_status](rpc_task_status.md) | 发送/接收  | 查询文件传输任务状态和信息|
  | [task_progress](rpc_task_progress.md) | 发送/接收  | 查询文件传输任务的进度, 虽然task_status包含进度，但是这个消息只会返回非常少量的信息, 适用于非常频繁的查询，例如每秒10次以上|
  | [task_files](rpc_task_files.md) | 发送/接收  | 查询文件传输任务中包含的所有文件列表, bittorrent任务或者流媒体m3u8, mpd等下载任务可能包含多个文件，对于文件夹上传和下载的任务也会包含多个文件|
  | [task_details](rpc_task_details.md) | 发送/接收  | 文件传输任务细节信息，不同任务类型有不同的subsets, 通常用于任务详情面板|
  | [task_config](rpc_task_config.md) | 发送/接收  | 任务完整配置，通常在task_edit之前使用该方法先查询|
  | [task_files_enable](rpc_task_files_enable.md) | 发送  | 启用或者禁用包含多个文件的文件传输任务中的子文件, 例如当ui中勾选框状态发生变化时候需要用到|
  | [task_add](rpc_task_add.md) | 发送  | 创建新的文件传输任务, 可以是下载或者上传，取决于参数, 服务端也可能会发送task_add消息给客户端，但通常只会在任务错误的时候才发送|
  | [task_add_stream](rpc_task_add_stream.md) | 发送  | 添加流媒体文件传输任务, 例如 m3u8, mpd 等如果使用 task_add 那么只会下载元数据文件，而这个方法会下载元数据中的媒体文件|
  | [task_add_file](rpc_task_add_file.md) | 发送  | 根据本地文件来创建文件传输任务，例如torrent, m3u8, mpd 等本地文件, 如果meta_base64字段 是个有效的base64字符串，那么会直接解析这个字符串，而不用读取本地文件，否则会根据 path 字段从本地文件中读取文件元数据|
  | [task_stop](rpc_task_stop.md) | 发送  | 停止某个正在传输中的任务，如果任务已经停止，那么什么也不会做|
  | [task_resume](rpc_task_resume.md) | 发送  | 恢复某个已经停止或者发生错误的文件传输任务, 例如 stop 之后 再 resume 会继续下载|
  | [task_remove](rpc_task_remove.md) | 发送/接收  | 删除文件传输任务|
  | [task_move](rpc_task_move.md) | 发送  | 移动文件传输任务的保存路径|
  | [task_rename](rpc_task_rename.md) | 发送/接收  | 重命名文件传输任务|
  | [task_redownload](rpc_task_redownload.md) | 发送  | 重新下载|
  | [task_edit](rpc_task_edit.md) | 发送/接收  | 编辑文件传输任务，单独更新该任务的设置，并不需要传递该任务的所有设置，只有包含的设置才会被修改, 同时服务端会广播 task_config 消息|
  | [task_set_catalog](rpc_task_set_catalog.md) | 发送  | 设置文件传输任务的分类，服务端会广播 task_config 消息|
  | [task_confirm](rpc_task_confirm.md) | 发送  | 当设置中的 without_confirm 没有被勾选的时候，或者创建文件传输任务中不包含 task_confirm 时候，该任务在创建之后还需要被确认才会真正下载，例如客户端中会弹出确认面板用户可以修改设置和文件名等，然后点击立即下载时候会发送这个消息，和 task_edit 一样，也会编辑任务设置|
| task_confirm_links | 发送/接收  | 这个功能通常是从浏览器扩展等发送来的消息，包含了一大堆链接，也就是在浏览器扩展中那个 '下载全部' 发送来的消息, 服务端收到这个消息之后会广播转发至所有本地客户端和RPC连接, 之后需要客户端循环逐个发送 task_add 来添加文件传输任务| 
| [task_export_torrent](rpc_task_export_torrent.md) | 发送  | 将某个BT传输任务的种子文件导出到本地某个路径| 
| [task_tracker_add](rpc_task_tracker_add.md) | 发送  | 给某个BT传输任务动态添加tracker| 
| [task_tracker_edit](rpc_task_tracker_edit.md) | 发送  | 编辑某个BT传输任务的tracker list中的某个项| 
| [task_tracker_remove](rpc_task_tracker_remove.md)| 发送  | 从BT任务中删除某个tracker| 
| [task_tracker_force_reannounce](rpc_task_tracker_force_reannounce.md)| 发送  | 让某个BT传输任务强制将自己汇报到某个tracker, 或者所有tracker| 
| [task_web_seed_add](rpc_task_web_seed_add.md)| 发送 | 给BT或者ed2k任务添加web seed地址, 也就是这个任务会同时以http方式从这个url中下载文件，而非只从其他peer| 
| [task_web_seed_edit](rpc_task_web_seed_edit.md)| 发送  | 编辑web seed| 
| [task_web_seed_remove](rpc_task_web_seed_remove.md)| 发送  | 删除web seed| 
| [task_peer_add](rpc_task_peer_add.md)| 发送  | 给BT或者ed2k传输任务添加peer， 并且立即连接| 
| [task_peer_operation](rpc_task_peer_operation.md)| 发送  | 对BT或者ed2k传输任务的某个peer进行操作，例如断开连接，或者封锁ip等| 
| [magnet_to_torrent](rpc_magnet_to_torrent.md)| 发送/接收  | 磁力链接转换为bt种子| 
| [magnet_to_torrent_status](rpc_magnet_to_torrent.md)| 发送/接收  | 磁力链接转换为bt种子的任务状态| 
| [torrent_to_magnet](rpc_torrent_to_magnet.md)| 发送/接收  | bt种子转磁力链接| 
| [torrent_create](rpc_torrent_create.md)| 发送/接收  | 创建种子, 也就是把本地某个文件或者目录创建为一个bt种子保存在某个路径，并且将该文件或者目录会被添加至任文件传输列表中，状态为 做种中, 其他人可以用过这个bt种子或者磁力链接下载该文件| 
| [torrent_ip_filter](rpc_torrent_ip_filter.md)| 发送/接收  | 获取torrent 引擎的 ip过滤器列表，也就是那些被封锁的ip段列表| 
| [torrent_ip_filter_add](rpc_torrent_ip_filter_add.md)| 发送  | 封peer ip段|| 
| [torrent_ip_filter_clear](rpc_torrent_ip_filter_clear.md)| 发送/接收  | 清空torrent ip filter| 
| [update_check](rpc_update_check.md)| 发送  | 检查更新, 服务端回复update_status消息| 
| [update_upgrade](rpc_update_upgrade.md)| 发送  | 下载并且应用更新, 服务端回复update_status消息| 
| [update_status](rpc_update_status.md)| 发送/接收  | 获取更新状态| 
| fs| 发送/接收  | 文件浏览器行为操作，所有的action全部统一使用这个方法，客户端也有可能会接收到这个消息，但是接收到的消息将会是操作的状态| 
| [fs_group_add](rpc_fs_group_add.md)| 发送/接收  | 文件浏览器分组添加| 
| [fs_group_edit](rpc_fs_group_edit.md)| 发送/接收  | 文件浏览器分组编辑| 
| [fs_group_remove](rpc_fs_group_remove.md)| 发送/接收  | 删除文件浏览器分组| 
| [fs_host_add](rpc_fs_host_add.md)| 发送/接收  | 添加文件浏览器主机| 
| [fs_host_edit](rpc_fs_host_edit.md)| 发送/接收  | 编辑文件浏览器主机| 
| [fs_host_remove](rpc_fs_host_remove.md)| 发送/接收  | 删除文件浏览器主机| 
| [remote_client_add](rpc_remote_client_add.md)| 发送/接收  | 添加远程主机，也就是客户端中菜单 -> 远程| 
| [remote_client_edit](rpc_remote_client_edit.md)| 发送/接收  | 编辑远程主机| 
| [remote_client_remove](rpc_remote_client_remove.md)| 发送/接收  | 删除远程主机| 
| echo| 发送/接收  | 服务端原样回复消息中的text字段，通常用于测试| 
| [ports](rpc_ports.md)| 发送/接收  | 获取服务端 service, torrent, ed2k 等端口| 
| [log](rpc_log.md)| 发送/接收  | 获取服务端 日志，如 ip_filter| 
| [log_clear](rpc_log_clear.md)| 发送/接收  | 清空日志，如 ip_filter| 
| done| 接收  | 服务器发送多条连续类型消息结束时候会发送done消息| 
| [transcoding_media](rpc_transcoding_media.md)| 发送/接收  | 将ts媒体文件转换为mkv| 
| [av_merge](rpc_av_merge.md)| 发送/接收  | 多媒体文件合并，例如视频和音频，允许多个不同文件 |
| bind_service_port_error| 接收  | 服务端绑定服务端口失败时候会发送这个消息, 通常是由于防火墙或者端口被占用才会失败, 那么意味着客户端根本连接不到服务端，这个可能只有filecxx客户端自身才会收到.|

---
### 任务类型

在消息中, 任务类型必须为数字，不能为字符串, 并非所有的消息都支持字符串.

enum uint16

| 名称   | 值  |
|---|---|
| http  |  0 |
| ftp  |  1 |
| torrent  |  2 |
| ed2k  |  3 |
| stream  |  4 |
| ssh  |  5 |


### 任务详情类型

task_details 消息中 subset 指定这些字符串

HTTP:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|request| 请求 |
|blocks| 区块 |
|connections | 连接信息 |
|mirrors | 连接列表 |


FTP:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|request| 请求 |
|blocks| 区块 |
|connections | 连接列表 |

Torrent:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|information| 种子信息 |
|trackers| 追踪器列表 |
|web_seeds| 网页种子列表 |
|blocks| 区块 |
|peers | peers列表|

ED2K:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|peers | peers列表|

Stream:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|request| 请求 |
|blocks| 区块 |
|connections | 连接列表 |

SSH:

| 名称     | 描述  |
|--|---|
|attributes | 任务属性|
|request| 请求 |
|blocks| 区块 |
|connections | 连接列表 |


--- 
### 文件传输任务状态
| 名称   | 值  | 描述  |
|---|---|---|
| Invalid  |  0  | 无效  |
| Later   |  1| 稍后下载/上传  |
| Queuing  |  2 | 队列中  |
| Restoring  |  3| 恢复中，正在从数据库中恢复到任务列表时候的状态  |
| Starting  |  4| 任务开始中  |
| Resuming  |  5| 任务恢复中, 任务停止或者错误时候收到开始消息时候的状态  |
| Checking  |  6| 检查本地文件中  |
| Downloading_Metadata  |  7| 正在下载元数据  |
| Downloading  |  8| 下载中  |
| Uploading  |  9| 上传中  |
| Merging  |  10| 文件合并中  |
| Stopping  |  11| 任务停止中  |
| Removing  |  12| 任务删除中  |
| Restarting  |  13| 重新开始中，该状态已经废弃  |
| Seeding  |  14| 任务已经完成本地文件就绪，正在做种时候的状态  |
| Stopped  |  15| 任务已经停止  |
| Completed  |  16| 任务完成  |
| Error  |  17| 错误  |
| Completing  |  18| 文件已经下载或者上传完成，正在持久化到数据库时候的状态  |
| Waiting  |  19| 等待中，例如下载直播时候每次下载完数据需要等待几秒继续拉取新的元数据  |


---
### 文件传输任务子状态

| 名称  | 值  | 描述  |
|---|---|---|
| None  | 0  | 无  |
| Confirming  | 1  | 等待用户确认中，这个时候客户端会弹出任务确认面板，用于编辑任务属性或者重命名等  |
| Deleting  | 2  | 删除任务中  |
| Deleting_File  | 3  | 删除任务文件中  |
| Moving  | 4  | 移动文件中  |
| Renaming  | 5  | 重命名文件中  |
| Renaming_Directory  | 6  | 重命名文件夹中  |
| Redownloading  | 7  | 重新下载文件中  |

---
### worker_states

工作者的状态，例如文件传输任务详情面板可以看到的每个连接当前的状态

| 名称  | 值  | 描述  |
|---|---|---|
| Starting | 0| 开始中|
| Connecting | 1| 建立连接中 |
| Querying | 2| 查询中，例如查询文件大小, 判断是否支持分块等 |
| Login | 3| 登陆中，ftp, ssh 等需要登陆 |
| Preparing | 4| 准备中 |
| Pending | 5| 内部状态, 例如io跨线程同步时候的临时状态 |
| Downloading | 6| 数据下载中 |
| Uploading | 7| 数据上传中|
| Completed | 8| 工作完成，该worker即将被销毁|
| Closed | 9| 工作完成，连接已关闭，下一步状态可能是Connecting 或者 Completed，或者worker被销毁，取决于场景 |
| Error | 10| 发生错误，例如http 404, 所有所有worker都遇到这个状态, 并且重试多次依然错误，那么整个任务的状态就会变成错误 |
| Done | 11| 工作完成，即将被销毁，或者被分配新的工作|


---
### 任务模式

enum uint32 掩码

可以为0 

可以同时组合多个，例如 Upload | Directory

在正常文件下载任务中可以忽略这个选项，或者 保持为0

| 名称   | 值  | 描述  |
|---|---|---|
| Encrypted_URI  |  1 << 0  | 加密的URI地址  |
| Custom_Protocol  |  1 << 1| 自定义协议  |
| Upload  |  1 << 2 | 文件上传任务  |
| Has_Meta  |  1 << 3 | 添加任务中拥有meta数据，不需要额外下载  |
| Temp  |  1 << 4 | 这是个临时的任务, 不会插入数据库中, 任务一旦完成就消失，保留文件但是不保留记录|
| Internal  |  1 << 5 | 内部任务，不会出现在任务列表中  |
| Upgrade  |  1 << 6 | 应用升级任务，不会出现在任务列表中|
| Filesystem  |  1 << 7 | 从文件浏览器中添加的任务  |
| Directory  |  1 << 8 | 当前文件传输任务是一个文件夹，而非文件  |


---
### 文件传输 任务并行类型

| 名称   | 值  | 描述  |
|---|---|---|
| Smooth  |  0  |  平滑, 逐个连接每秒递增，如果增加连接后速度没有提升，则下一次递增等待时间翻倍, 直到达到最大连接数   |
| Fastest  |  1|  最快的，任务开始时候直接分配最大连接数 |


---
### 代理模式

| 名称   | 值  | 描述  |
|---|---|---|
| Always  |  0  | 总是使用代理  |
| If_Available  |  1| 如果可用，优先使用代理，如果失败则不使用代理  |
| As_Backup  |  2 | 作为备用，当直接连接失败时候才使用代理  |
| Round_Robin  |  3| 轮询代理，当添加了多个代理时候，每个连接轮询使用不同的代理 |

---
### 代理健康度类型

| 名称   | 值  | 描述  |
|---|---|---|
| None  |  0  | 无  |
| Unavailable  |  1| 代理不可用  |
| Connectable  |  2 | 代理可以连接  |
| Available  |  3| 代理完全可用 |


---
### 加速服务器 - 镜像 - 模式

| 名称  | 值  | 描述  |
|---|---|---|
|Round_Robin |0| 轮询所有列表中的镜像服务器, 每个连接使用不同的镜像 |


---
### 加速服务器 - 镜像 - 路径

| 名称  | 值  | 描述  |
|---|---|---|
|Replace_Origin_Host |0| 替换原始主机, 例如原始url为 http://localhost/1.txt, 而镜像服务器为 filecxx.com, 那么最终url将会变为 http://filecxx.com/1.txt |
|Prepend_Before_Origin_URL |1| 在原始URL之前添加, 例如原始url为 http://localhost/1.txt, 而镜像服务器为 http://filecxx.com/mirror/, 那么最终url将会变为 http://filecxx.com/mirror/http://localhost/1.txt |
|Replace_Origin_URL |2| 直接用镜像url替换原始URL |


---
### 加速服务器 - 镜像 - 代理

| 名称  | 值  | 描述  |
|---|---|---|
|Enable |0| 使用镜像服务器时候启用代理 |
|Enable |1| 使用镜像服务器时候禁用代理 |


---
### 加速服务器 - 镜像 - 状态

用于任务镜像使用的状态查询

| 名称  | 值  | 描述  |
|---|---|---|
|Not_Connected |0| 未连接 |
|Unavailable |1| 不可用 |
|Available |2| 可用或者正在使用中 |


---
### 流媒体文件类型
在任务确认面板中用于区分, 显示不同分组和图标, 其中TS是无法确定的通用类型，通常同时包含了视频和音频


| 名称   | 值  |
|---|---|
| TS  |  0  |
| Video  |  1|
| Audio  |  2 |
| Subtitle  |  3|


---
### 文件系统类型 （文件浏览器）

| 名称   | 值  |
|---|---|
| HTTP, HTTPS  |  0  |
| FTP, FTPS  |  1|
| WebDAV, WebDAVS  |  2 |
| SSH  |  3|


---
### 文件系统状态 （文件浏览器）

| 名称   | 值  |   |
|---|---|---|
| Starting  |  0  | 开始中  |
| Running  |  1| 运行中  |
| Holding  |  2 | 等待中  |
| Closed  |  3| 已关闭  |
| Connecting  |  4| 连接中  |
| Connected  |  5| 已连接  |
| Closing  |  6| 关闭中  |
| Stopping  |  7| 停止中  |
| Error  |  8| 错误  |
| Failed  |  9| 失败  |
| Login  |  10| 登陆  |
| Asking_Pass  |  11| 询问密码  |
| Logged_In  |  12| 已登陆  |
| Listing  |  13| 列出文件中  |
| Transfer  |  14| 传输中  |
| Working  |  15| 工作中  |
| Canceled  |  16| 已取消  |
| Done  |  17| 完成  |


--- 
### 连接性

用于显示，通常用于任务详情面板

| 名称   | 值  | 描述  |
|---|---|---|
| Normal  |  0  |  正常  |
| Limited  |  1|  受限制的, 服务器限制了连接数量，以及其他WAF限制，总之不能自由的增加连接数量以及不能随便断开连接 |
| Server_Busy  |  2 |  服务器忙，当前无法接受更多请求，但是资源可用，只需要等待更久，下载引擎在这个状态下不会继续增加连接，直到恢复默认 |
| Unreliable  |  3 |  服务器不可靠，回复的数据结构可能是畸形的, 或者其他非标准的实现, 例如服务器明确返回支持分段不使用压缩, 但是返回的数据是压缩过的, 下载引擎通常遇到时候只会用单个连接来下载来保证文件正确性|


---
### Tracker 状态

用于Torrent任务详情面板中显示

| 名称   | 值  | 描述  |
|---|---|---|
| Not Contacted   |  0  |  未连接  |
| Working  |  1|  工作中 |
| Updating  |  2 |  更新中 |
| Not Working  |  3 |  未工作 |



---
### peer operations

对BT和ed2k的peer的操作

| 名称   | 值  | 描述  |
|---|---|---|
| None  |  0  |  无  |
| Disconnect  |  1 |  断开连接 |
| Ban_IP  |  2|  封IP |


---
### BT 和 ed2k 任务行为
当做种限制条件满足的时候触发

| 名称   | 值  | 描述  |
|---|---|---|
| None  |  0  |  无  |
| Stop  |  1|  停止任务 |
| Upload_Limit  |  2 |  限制上传速度 |
| Delete  |  3 |  删除任务 |
| Delete_Fully  |  4 |  删除任务和文件 |


---
### 反吸血规则条件类型
| 名称   | 值  | 描述  |
|---|---|---|
| None  |  0  |  无  |
| Uploaded_Size  |  1 |  已上传大小, KB |
| Upload_Speed  |  2 |  上传速度. KB/s |
| Downloaded_Size  |  3 |  已下载大小, KB |
| Download_Speed  |  4 |  下载速度, KB/s |
| Progress  |  5 |  对方进度, %|
| Hash_Fails  |  6 |  发送来的数据块 hash 失败的次数，用于判断是否恶意客户端 |
| Client_Name  |  7 |  客户端名称（客户端指纹和名称一样，都可以伪造） |
| Port  |  8 |  端口号 |

### 反吸血规则运算符类型
| 名称   | 值  | 描述  |
|---|---|---|
| Equal  |  0  |  相等  |
| Not_Equal  |  1  |  不相等  |
| Less  |  2  |  小于  |
| Less_Or_Equal  |  3  |  小于等于  |
| Greater  |  4  |  大于  |
| Greater_Or_Equal  |  5  |  大于等于  |
| Contains  |  6  |  包含字符串  |
| Match  |  7  |  正则表达式匹配  |


---
### IP 过滤器触发类型

| 名称   | 值  | 描述  |
|---|---|---|
| Blacklisted_Client   |  0  |  黑名单客户端名称  |
| Uploaded_Size_Exceeds_Filesize  |  1|  上传字节大于了文件总大小 |
| Progress_Always_0  |  2 |  进度总是为0 |
| Not_Whitelisted  |  3 |  不在白名单内 |
| Leeches_Rule  |  4 |  匹配到反吸血规则 |


