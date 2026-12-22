# RPC API

Minimum filecxx version: 2.91

## Table of Contents

- [Quick Start](#quick-start)
- [General Conventions](#general-conventions)
- [Message Type List](#message-type-list)
- [Enums and Constants](#enums-and-constants): task type, task detail type, task state, task sub-state, worker_states, task mode, parallel type, proxy, mirror, file browser, connectivity, tracker, peer operations, anti-leech rules, etc.

> If you only need to push download tasks or query task status, you can use the wrapper in [filecxx_rpc.js.md](filecxx_rpc.js.md) directly, without worrying about the protocol details in this document.

---

## Quick Start

1. Connect via WebSocket to `ws://host:port/wsc` (`wss://host:port/wsc` when ssl is enabled). The default port is 10111.
2. After the connection is established, the first message you send must be the authentication message `{"@":"wsc","username":"....","password":"...."}`.
3. The first message you receive is also `wsc`; a `state` of `success` means authentication succeeded, after which you can send other messages, for example `{"@":"version"}`.

```js
const ws = new WebSocket("ws://localhost:10111/wsc");

ws.onopen = function()
{
    ws.send(JSON.stringify({"@": "wsc", "username": "", "password": ""}));
};

ws.onmessage = function(event)
{
    const message = JSON.parse(event.data);
    if(message["@"] === "wsc"){
        if(message.state === "success"){
            ws.send(JSON.stringify({"@": "version"}));
        }else{
            console.log(message.error);
        }
    }else{
        console.log(message);
    }
};
```

---

## General Conventions

### Message Format

Whether sent to the server or replied by the server, messages are JSON. The message type is placed in the field whose key is `"@"`, and the value is the type string.

For example, `{"@":"status"}`. The value of `"@"` can also be a number, but that is a C++ enum value and is not guaranteed to stay unchanged in the future, so this document only provides string values.

### Authentication

After the connection is established, the first message you send must be `{"@":"wsc","username":"....","password":"...."}`, where `wsc` indicates that this is a websocket rpc connection.

The first message received after sending it is also a `wsc` message, in the format `{"@":"wsc","state":""}`:

| state | Meaning |
|---|---|
| success | Authentication succeeded; you can start sending messages, for example `{"@":"version"}` |
| error | Authentication failed; the message contains an `error` field |

### Task Identifiers, Errors, xid and Broadcasts

- **Task identifier**: a file transfer task is identified by `type` (the task type, see [Task Type](#task-type); it must be a number in messages) together with `id`. Most `task_*` messages require both fields.
- **Error replies**: when an operation fails, the server usually replies with a message of the same type that contains error information. The exact fields differ by message, for example `error` and `error_text` (`task_add`, `task_rename`), or `error` and `error_str` (`transcoding_media`, `av_merge`); see the documentation of each message.
- **xid (temporary id)**: some messages (such as `torrent_create`, `transcoding_media`, `av_merge`, `service_users`) allow the client to carry an `xid`, which the server returns unchanged in its reply, so that replies can be matched to requests.
- **Batched replies**: for example, `tasks` replies with the `task_status` of each task one by one, and after all of them are sent, replies with a final `done` message.
- **Server broadcasts**: after many modifying operations (such as `task_remove`, `task_edit`, `remote_client_add`) succeed, the server broadcasts a message, so clients should be able to handle these messages triggered by other clients.
- **Incomplete documentation**: the subset fields of `task_details`, `subscribes`, `fs`, etc. are not fully provided yet; please debug and inspect the returned results yourself.

### Implementations and References

These APIs can implement all the features of the filecxx desktop client, except features such as opening a local folder or selecting files, which cannot be done through the API.

FileCXX WebUI is a typical example built with the RPC API. It does not implement all the features of the desktop client, but it is already the best production-ready demonstration.

URL and source code: http://webui.filecxx.com


---
## Message Type List

The "Client" column of the table indicates what the client does with the message: send, receive, or both.

| String value | Client | Description |
|---|---|---|
| [running_state](rpc_running_state.md) | Send/Receive | Current server running state |
| [version](rpc_version.md) | Send/Receive | Server version |
| [ping](rpc_ping.md) | Send | The server returns pong when ping is sent; usually used to test latency |
| pong | Receive | The server returns pong when ping is sent; usually used to test latency |
| [heartbeat](rpc_heartbeat.md) | Send/Receive | Heartbeat; the server returns it unchanged; usually not useful, and the webui does not even send it |
| [configs](rpc_configs.md) | Send/Receive | Get the current settings, returned as a list of JSON values in key: value form |
| [proxies](rpc_proxies.md) | Send/Receive | Get the configured proxy list |
| [http_mirrors](rpc_http_mirrors.md) | Send/Receive | Get the http mirror settings list |
| [subscribes](rpc_subscribes.md) | Send/Receive | Get subscription lists such as torrent trackers |
| [site_rules](rpc_site_rules.md) | Send/Receive | Get the site rules list |
| [catalogs](rpc_catalogs.md) | Send/Receive | Get the file transfer task catalog list |
| [paths](rpc_paths.md) | Send/Receive | Get the list of all saved download directories of historical tasks; the maximum count is the maximum number of history paths in the settings |
| [tasks](rpc_tasks.md) | Send | Get the file transfer task list. The server does not reply with everything in one message; it replies with the task_status message of each task one by one in batches, and when all are done it finally replies with a json message of `done` |
| [status](rpc_status.md) | Send/Receive | Get the server status; the server replies with a series of states such as the current global speed and DHT in one json |
| [statistics](rpc_statistics.md) | Send/Receive | Get statistics; the server replies with a key: value json containing statistics for the various task types and global statistics, for example the total number of bytes downloaded or uploaded |
| [trackers](rpc_trackers.md) | Send/Receive | Get the list of bittorrent trackers that have been subscribed and downloaded. That is, the subscribes message queries the list of subscriptions, while this message queries the content downloaded from the subscription lists |
| [nfs_hosts](rpc_nfs_hosts.md) | Send/Receive | Get the groups and hosts list in the file browser |
| [remote_clients](rpc_remote_clients.md) | Send/Receive | Get the list of added remote clients, i.e. the list under Menu -> Remote in the client |
| [service_users](rpc_service_users.md) | Send/Receive | Get the list of users added under Settings -> Service -> Authentication, including all information such as username, password and permissions |
| [config_update](rpc_config_update.md) | Send | Update settings, as key: value JSON; the key can only be name and config; to update several, you must send several messages |
| [service_user_add](rpc_service_user_add.md) | Send/Receive | Add a user |
| [service_user_edit](rpc_service_user_edit.md) | Send/Receive | Edit a user |
| [service_user_remove](rpc_service_user_remove.md) | Send/Receive | Delete a user |
| [proxy_add](rpc_proxies.md) | Send/Receive | Add a proxy |
| [proxy_update](rpc_proxies.md) | Send/Receive | Update a proxy |
| [proxy_remove](rpc_proxies.md) | Send/Receive | Delete a proxy |
| [proxy_test](rpc_proxies.md) | Send/Receive | Test the real latency of all proxies through a specified http url; the client receives multiple messages with test results, as many as there are proxies in the list |
| [proxy_extractor](rpc_proxies.md) | Send/Receive | Extract proxies in bulk from a plain string or a json string and test their latency; invalid proxies or ones that fail the test are filtered out; the client receives multiple result messages |
| [http_mirror_add](rpc_http_mirrors.md) | Send/Receive | Add an http mirror server |
| [http_mirror_update](rpc_http_mirrors.md) | Send/Receive | Update an http mirror server |
| [http_mirror_remove](rpc_http_mirrors.md) | Send/Receive | Delete an http mirror server |
| [site_rule_add](rpc_site_rules.md) | Send/Receive | Add a site rule |
| [site_rule_update](rpc_site_rules.md) | Send/Receive | Edit a site rule |
| [site_rule_remove](rpc_site_rules.md) | Send/Receive | Delete a site rule |
| [subscribe_add](rpc_subscribes.md) | Send/Receive | Add a tracker subscription |
| [subscribe_update](rpc_subscribes.md) | Send/Receive | Update a tracker subscription |
| [subscribe_remove](rpc_subscribes.md) | Send/Receive | Delete a tracker subscription |
| [subscribe_update_trackers](rpc_subscribe_update_trackers.md) | Send/Receive | Update the trackers of the subscription with the specified id; if there is no id or the id is not a number, all subscriptions are updated and the server sends a subscribe_update_trackers broadcast |
| [catalog_add](rpc_catalogs.md) | Send/Receive | Add a file transfer task catalog |
| [catalog_update](rpc_catalogs.md) | Send/Receive | Update a file transfer task catalog |
| [catalog_remove](rpc_catalogs.md) | Send/Receive | Delete a file transfer task catalog |
| [catalog_merge](rpc_catalogs.md) | Send | Merge multiple catalogs into one; after merging, the server broadcasts messages for the removed catalogs |
| [task_status](rpc_task_status.md) | Send/Receive | Query the status and information of a file transfer task |
| [task_progress](rpc_task_progress.md) | Send/Receive | Query the progress of a file transfer task. Although task_status also contains progress, this message returns only a very small amount of information, suitable for very frequent queries, for example more than 10 times per second |
| [task_files](rpc_task_files.md) | Send/Receive | Query the list of all files contained in a file transfer task. Bittorrent tasks and stream tasks such as m3u8 and mpd may contain multiple files, and folder upload and download tasks also contain multiple files |
| [task_details](rpc_task_details.md) | Send/Receive | Detailed information of a file transfer task; different task types have different subsets; usually used for the task details panel |
| [task_config](rpc_task_config.md) | Send/Receive | The complete configuration of a task; usually queried with this message before task_edit |
| [task_files_enable](rpc_task_files_enable.md) | Send | Enable or disable a sub-file in a file transfer task that contains multiple files, for example when the state of a checkbox in the ui changes |
| [task_add](rpc_task_add.md) | Send | Create a new file transfer task, which can be a download or an upload depending on the parameters. The server may also send a task_add message to the client, but usually only when the task has an error |
| [task_add_stream](rpc_task_add_stream.md) | Send | Add a stream file transfer task, such as m3u8 or mpd. With task_add only the metadata file would be downloaded, while this method downloads the media files listed in the metadata |
| [task_add_file](rpc_task_add_file.md) | Send | Create a file transfer task from a local file, such as a local torrent, m3u8 or mpd file. If the meta_base64 field is a valid base64 string, that string is parsed directly without reading a local file; otherwise the file metadata is read from the local file given by the path field |
| [task_stop](rpc_task_stop.md) | Send | Stop a task that is being transferred; if the task is already stopped, nothing is done |
| [task_resume](rpc_task_resume.md) | Send | Resume a file transfer task that has been stopped or has an error, for example resume after stop continues the download |
| [task_remove](rpc_task_remove.md) | Send/Receive | Delete a file transfer task |
| [task_move](rpc_task_move.md) | Send | Move the save path of a file transfer task |
| [task_rename](rpc_task_rename.md) | Send/Receive | Rename a file transfer task |
| [task_redownload](rpc_task_redownload.md) | Send | Download again |
| [task_edit](rpc_task_edit.md) | Send/Receive | Edit a file transfer task. It updates the settings of that task individually; you do not need to pass all of the task's settings, and only the included settings are modified. The server also broadcasts a task_config message |
| [task_set_catalog](rpc_task_set_catalog.md) | Send | Set the catalog of a file transfer task; the server broadcasts a task_config message |
| [task_confirm](rpc_task_confirm.md) | Send | When without_confirm in the settings is not checked, or when a file transfer task is created without without_confirm: true, the task must still be confirmed after creation before it really downloads. For example, the client shows a confirmation panel where the user can modify settings, the file name, etc., and clicking Download Now sends this message. Like task_edit, it also edits the task settings |
| task_confirm_links | Send/Receive | This message usually comes from a browser extension etc. and contains a large number of links, i.e. the message sent by "Download All" in the browser extension. After the server receives this message, it broadcasts it to all local clients and RPC connections, after which a client needs to send task_add in a loop, one by one, to add the file transfer tasks |
| [task_export_torrent](rpc_task_export_torrent.md) | Send | Export the torrent file of a BT transfer task to a local path |
| [task_tracker_add](rpc_task_tracker_add.md) | Send | Dynamically add a tracker to a BT transfer task |
| [task_tracker_edit](rpc_task_tracker_edit.md) | Send | Edit an item in the tracker list of a BT transfer task |
| [task_tracker_remove](rpc_task_tracker_remove.md) | Send | Delete a tracker from a BT task |
| [task_tracker_force_reannounce](rpc_task_tracker_force_reannounce.md) | Send | Force a BT transfer task to announce itself to a tracker, or to all trackers |
| [task_web_seed_add](rpc_task_web_seed_add.md) | Send | Add a web seed address to a BT or ed2k task, i.e. the task also downloads the file from this url over http, rather than only from other peers |
| [task_web_seed_edit](rpc_task_web_seed_edit.md) | Send | Edit a web seed |
| [task_web_seed_remove](rpc_task_web_seed_remove.md) | Send | Delete a web seed |
| [task_peer_add](rpc_task_peer_add.md) | Send | Add a peer to a BT or ed2k transfer task and connect to it immediately |
| [task_peer_operation](rpc_task_peer_operation.md) | Send | Perform an operation on a peer of a BT or ed2k transfer task, for example disconnect it or ban its ip |
| [magnet_to_torrent](rpc_magnet_to_torrent.md) | Send/Receive | Convert a magnet link to a bt torrent |
| [magnet_to_torrent_status](rpc_magnet_to_torrent.md) | Send/Receive | Task status of converting a magnet link to a bt torrent |
| [torrent_to_magnet](rpc_torrent_to_magnet.md) | Send/Receive | Convert a bt torrent to a magnet link |
| [torrent_create](rpc_torrent_create.md) | Send/Receive | Create a torrent, i.e. create a bt torrent from a local file or directory and save it to a path; the file or directory is also added to the file transfer list with the state Seeding, so others can download it with this bt torrent or magnet link |
| [torrent_ip_filter](rpc_torrent_ip_filter.md) | Send/Receive | Get the ip filter list of the torrent engine, i.e. the list of blocked ip ranges |
| [torrent_ip_filter_add](rpc_torrent_ip_filter_add.md) | Send | Block a peer ip range |
| [torrent_ip_filter_clear](rpc_torrent_ip_filter_clear.md) | Send/Receive | Clear the torrent ip filter |
| [update_check](rpc_update_check.md) | Send | Check for updates; the server replies with an update_status message |
| [update_upgrade](rpc_update_upgrade.md) | Send | Download and apply the update; the server replies with an update_status message |
| [update_status](rpc_update_status.md) | Send/Receive | Get the update status |
| [fs](rpc_fs.md) | Send/Receive | File browser actions. All actions use this one method; the client may also receive this message, in which case it carries the status of the operation |
| [fs_group_add](rpc_fs_group_add.md) | Send/Receive | Add a file browser group |
| [fs_group_edit](rpc_fs_group_edit.md) | Send/Receive | Edit a file browser group |
| [fs_group_remove](rpc_fs_group_remove.md) | Send/Receive | Delete a file browser group |
| [fs_host_add](rpc_fs_host_add.md) | Send/Receive | Add a file browser host |
| [fs_host_edit](rpc_fs_host_edit.md) | Send/Receive | Edit a file browser host |
| [fs_host_remove](rpc_fs_host_remove.md) | Send/Receive | Delete a file browser host |
| [remote_client_add](rpc_remote_client_add.md) | Send/Receive | Add a remote host, i.e. Menu -> Remote in the client |
| [remote_client_edit](rpc_remote_client_edit.md) | Send/Receive | Edit a remote host |
| [remote_client_remove](rpc_remote_client_remove.md) | Send/Receive | Delete a remote host |
| echo | Send/Receive | The server replies with the text field of the message unchanged; usually used for testing |
| [ports](rpc_ports.md) | Send/Receive | Get the server's service, torrent, ed2k and other ports |
| [log](rpc_log.md) | Send/Receive | Get server logs, such as ip_filter |
| [log_clear](rpc_log_clear.md) | Send/Receive | Clear logs, such as ip_filter |
| done | Receive | The server sends a done message when it finishes sending a series of consecutive messages of the same type |
| [transcoding_media](rpc_transcoding_media.md) | Send/Receive | Convert a ts media file to mkv |
| [av_merge](rpc_av_merge.md) | Send/Receive | Merge multimedia files, for example video and audio; multiple different files are allowed |
| bind_service_port_error | Receive | Sent when the server fails to bind the service port, usually because of a firewall or because the port is in use. It means clients cannot connect to the server at all, so probably only the filecxx client itself receives this |

---
## Enums and Constants

### Task Type

In messages, the task type must be a number, not a string; not all messages support strings.

enum uint16

| Name | Value |
|---|---|
| http | 0 |
| ftp | 1 |
| torrent | 2 |
| ed2k | 3 |
| stream | 4 |
| ssh | 5 |


### Task Detail Type

These strings are specified as the subset in the task_details message.

HTTP:

| Name | Description |
|--|---|
|attributes | Task attributes |
|request| Request |
|blocks| Blocks |
|connections | Connection information |
|mirrors | Connection list |


FTP:

| Name | Description |
|--|---|
|attributes | Task attributes |
|request| Request |
|blocks| Blocks |
|connections | Connection list |

Torrent:

| Name | Description |
|--|---|
|attributes | Task attributes |
|information| Torrent information |
|trackers| Tracker list |
|web_seeds| Web seed list |
|blocks| Blocks |
|peers | Peer list |

ED2K:

| Name | Description |
|--|---|
|attributes | Task attributes |
|peers | Peer list |

Stream:

| Name | Description |
|--|---|
|attributes | Task attributes |
|request| Request |
|blocks| Blocks |
|connections | Connection list |

SSH:

| Name | Description |
|--|---|
|attributes | Task attributes |
|request| Request |
|blocks| Blocks |
|connections | Connection list |


---
### Task State

| Name | Value | Description |
|---|---|---|
| Invalid | 0 | Invalid |
| Later | 1 | Download/upload later |
| Queuing | 2 | Queuing |
| Restoring | 3 | Restoring; the state while tasks are being restored from the database into the task list |
| Starting | 4 | Task is starting |
| Resuming | 5 | Task is resuming; the state when a start message is received while the task is stopped or has an error |
| Checking | 6 | Checking local files |
| Downloading_Metadata | 7 | Downloading metadata |
| Downloading | 8 | Downloading |
| Uploading | 9 | Uploading |
| Merging | 10 | Merging files |
| Stopping | 11 | Task is stopping |
| Removing | 12 | Task is being removed |
| Restarting | 13 | Restarting; this state is deprecated |
| Seeding | 14 | The state when the task has completed, the local files are ready, and it is seeding |
| Stopped | 15 | Task has stopped |
| Completed | 16 | Task completed |
| Error | 17 | Error |
| Completing | 18 | The state when the file has finished downloading or uploading and is being persisted to the database |
| Waiting | 19 | Waiting; for example, when downloading a live stream, after each batch of data is downloaded it waits a few seconds before fetching new metadata |


---
### Task Sub-state

| Name | Value | Description |
|---|---|---|
| None | 0 | None |
| Confirming | 1 | Waiting for user confirmation; the client shows the task confirmation panel, used to edit task attributes, rename, etc. |
| Deleting | 2 | Deleting the task |
| Deleting_File | 3 | Deleting the task's files |
| Moving | 4 | Moving files |
| Renaming | 5 | Renaming files |
| Renaming_Directory | 6 | Renaming the folder |
| Redownloading | 7 | Redownloading files |

---
### worker_states

The state of a worker, for example the current state of each connection as seen in the file transfer task details panel.

| Name | Value | Description |
|---|---|---|
| Starting | 0 | Starting |
| Connecting | 1 | Establishing connection |
| Querying | 2 | Querying, for example querying the file size or determining whether chunked download is supported |
| Login | 3 | Logging in; ftp, ssh, etc. require login |
| Preparing | 4 | Preparing |
| Pending | 5 | Internal state, for example a temporary state during cross-thread io synchronization |
| Downloading | 6 | Downloading data |
| Uploading | 7 | Uploading data |
| Completed | 8 | Work completed; the worker is about to be destroyed |
| Closed | 9 | Work completed and the connection is closed; the next state may be Connecting or Completed, or the worker is destroyed, depending on the scenario |
| Error | 10 | An error occurred, for example http 404. If all workers hit this state and still fail after multiple retries, the state of the whole task becomes Error |
| Done | 11 | Work completed; the worker is about to be destroyed or assigned new work |


---
### Task Mode

enum uint32 mask

Can be 0.

Multiple values can be combined, for example Upload | Directory.

In normal file download tasks, this option can be ignored or left at 0.

| Name | Value | Description |
|---|---|---|
| Encrypted_URI | 1 << 0 | Encrypted URI |
| Custom_Protocol | 1 << 1 | Custom protocol |
| Upload | 1 << 2 | File upload task |
| Has_Meta | 1 << 3 | The task being added already has meta data, so no extra download is needed |
| Temp | 1 << 4 | A temporary task; it is not inserted into the database and disappears once completed; the files are kept but the record is not |
| Internal | 1 << 5 | Internal task; does not appear in the task list |
| Upgrade | 1 << 6 | Application upgrade task; does not appear in the task list |
| Filesystem | 1 << 7 | Task added from the file browser |
| Directory | 1 << 8 | The current file transfer task is a folder, not a file |


---
### Task Parallel Type

| Name | Value | Description |
|---|---|---|
| Smooth | 0 | Smooth: connections are added one at a time per second; if adding a connection does not improve the speed, the wait before the next increment doubles, until the maximum number of connections is reached |
| Fastest | 1 | Fastest: the maximum number of connections is allocated directly when the task starts |


---
### Proxy Mode

| Name | Value | Description |
|---|---|---|
| Always | 0 | Always use a proxy |
| If_Available | 1 | Use a proxy first if available; if it fails, do not use a proxy |
| As_Backup | 2 | Use as a backup; a proxy is used only when the direct connection fails |
| Round_Robin | 3 | Round-robin proxies; when multiple proxies are added, each connection uses a different proxy in turn |

---
### Proxy Health Type

| Name | Value | Description |
|---|---|---|
| None | 0 | None |
| Unavailable | 1 | Proxy is unavailable |
| Connectable | 2 | Proxy is connectable |
| Available | 3 | Proxy is fully available |


---
### Accelerator - Mirror - Mode

| Name | Value | Description |
|---|---|---|
|Round_Robin |0| Round-robin through all mirror servers in the list; each connection uses a different mirror |


---
### Accelerator - Mirror - Path

| Name | Value | Description |
|---|---|---|
|Replace_Origin_Host |0| Replace the original host. For example, if the original url is http://localhost/1.txt and the mirror server is filecxx.com, the final url becomes http://filecxx.com/1.txt |
|Prepend_Before_Origin_URL |1| Prepend before the original URL. For example, if the original url is http://localhost/1.txt and the mirror server is http://filecxx.com/mirror/, the final url becomes http://filecxx.com/mirror/http://localhost/1.txt |
|Replace_Origin_URL |2| Replace the original URL directly with the mirror url |


---
### Accelerator - Mirror - Proxy

| Name | Value | Description |
|---|---|---|
|Enable |0| Enable the proxy when using the mirror server |
|Disable |1| Disable the proxy when using the mirror server |


---
### Accelerator - Mirror - Status

Used to query the status of the mirror used by a task.

| Name | Value | Description |
|---|---|---|
|Not_Connected |0| Not connected |
|Unavailable |1| Unavailable |
|Available |2| Available or in use |


---
### Stream File Type
Used in the task confirmation panel to distinguish files, showing different groups and icons. TS is an undeterminable generic type that usually contains both video and audio.


| Name | Value |
|---|---|
| TS | 0 |
| Video | 1 |
| Audio | 2 |
| Subtitle | 3 |


---
### File System Type

File browser.

| Name | Value |
|---|---|
| HTTP, HTTPS | 0 |
| FTP, FTPS | 1 |
| WebDAV, WebDAVS | 2 |
| SSH | 3 |


---
### File System Status

File browser.

| Name | Value | |
|---|---|---|
| Starting | 0 | Starting |
| Running | 1 | Running |
| Holding | 2 | Holding |
| Closed | 3 | Closed |
| Connecting | 4 | Connecting |
| Connected | 5 | Connected |
| Closing | 6 | Closing |
| Stopping | 7 | Stopping |
| Error | 8 | Error |
| Failed | 9 | Failed |
| Login | 10 | Logging in |
| Asking_Pass | 11 | Asking for password |
| Logged_In | 12 | Logged in |
| Listing | 13 | Listing files |
| Transfer | 14 | Transferring |
| Working | 15 | Working |
| Canceled | 16 | Canceled |
| Done | 17 | Done |


---
### Connectivity

Used for display, usually in the task details panel.

| Name | Value | Description |
|---|---|---|
| Normal | 0 | Normal |
| Limited | 1 | Limited: the server limits the number of connections, or there are other WAF restrictions; in short, the number of connections cannot be increased freely and connections cannot be dropped arbitrarily |
| Server_Busy | 2 | Server busy: it cannot accept more requests right now, but the resource is available and you only need to wait longer; in this state the download engine does not add more connections until it returns to the default |
| Unreliable | 3 | Server unreliable: the data structures it replies with may be malformed, or it has other non-standard behavior, for example the server explicitly says it supports ranges without compression but returns compressed data. When the download engine encounters this, it usually downloads with a single connection to ensure file correctness |


---
### Tracker Status

Used for display in the Torrent task details panel.

| Name | Value | Description |
|---|---|---|
| Not Contacted | 0 | Not contacted |
| Working | 1 | Working |
| Updating | 2 | Updating |
| Not Working | 3 | Not working |



---
### peer operations

Operations on BT and ed2k peers.

| Name | Value | Description |
|---|---|---|
| None | 0 | None |
| Disconnect | 1 | Disconnect |
| Ban_IP | 2 | Ban the IP |


---
### BT and ed2k Task Behavior
Triggered when the seeding limit conditions are met.

| Name | Value | Description |
|---|---|---|
| None | 0 | None |
| Stop | 1 | Stop the task |
| Upload_Limit | 2 | Limit the upload speed |
| Delete | 3 | Delete the task |
| Delete_Fully | 4 | Delete the task and its files |


---
### Anti-Leech Rule Condition Type
| Name | Value | Description |
|---|---|---|
| None | 0 | None |
| Uploaded_Size | 1 | Size uploaded to the peer, KB |
| Uploaded_Percent | 2 | Size uploaded to the peer as a percentage of the total task file size, % |
| Upload_Speed | 3 | Upload speed, KB/s |
| Downloaded_Size | 4 | Size downloaded, KB |
| Downloaded_Percent | 5 | Size downloaded from the peer as a percentage of the total task file size, % |
| Download_Speed | 6 | Download speed, KB/s |
| Progress | 7 | The peer's progress, % |
| Hash_Fails | 8 | Number of times the hash of a data block sent by the peer failed; used to judge whether the client is malicious |
| Client_Name | 9 | Client name (the client fingerprint and the name can both be forged) |
| Port | 10 | Port number |
| Ratio | 11 | Upload/Download ratio, std::min<float>(std::max<float>(total_upload / total_download,0),9999)|

### Anti-Leech Rule Operator Type
| Name | Value | Description |
|---|---|---|
| Equal | 0 | Equal |
| Not_Equal | 1 | Not equal |
| Less | 2 | Less than |
| Less_Or_Equal | 3 | Less than or equal |
| Greater | 4 | Greater than |
| Greater_Or_Equal | 5 | Greater than or equal |
| Contains | 6 | Contains the string |
| Match | 7 | Regular expression match |


---
### IP Filter Trigger Type

| Name | Value | Description |
|---|---|---|
| Blacklisted_Client | 0 | Blacklisted client name |
| Uploaded_Size_Exceeds_Filesize | 1 | Uploaded bytes exceed the total file size |
| Progress_Always_0 | 2 | Progress is always 0 |
| Malicious_Behavior | 3 | Malicious behavior |
| Not_Whitelisted | 4 | Not in the whitelist |
| Leeches_Rule | 5 | Matched an anti-leech rule |


