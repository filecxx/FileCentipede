# filecxx_rpc.js

Version: 1.0

Minimum filecxx backend version: 2.91

`filecxx_rpc.js` is a basic wrapper for HTTP task push, task query and WebSocket RPC. Copy the sample code in this document to get basic file download and query functionality.

For the complete message protocol, see [rpc.md](rpc.md).

## Table of Contents

- [Basic Configuration](#basic-configuration)
- [HTTP API](#http-api)
  - [Task Push http_task_push](#task-push)
  - [Task Query http_task_query](#task-query)
- [WebSocket](#websocket)

---

## Basic Configuration

```js
filecxx_rpc.config.host     = "localhost";
filecxx_rpc.config.port     = 10111;
filecxx_rpc.config.ssl      = false; // false: http/ws, true: https/wss
filecxx_rpc.config.username = "";
filecxx_rpc.config.password = "";
```

| Field | Type | Default example | Description |
|---|---|---|---|
| host | string | localhost | Backend address |
| port | number | 10111 | Backend service port |
| ssl | bool | false | Whether to use https / wss |
| username | string | "" | Authentication username |
| password | string | "" | Authentication password |

---

## HTTP API

The `result` callback argument of every HTTP API is the JSON object returned by the backend. On failure, `result.error` has a value and the error description is in `result.error_text`.

### Task Push

Pushes a new download task.

#### Method

```js
http_task_push(String type, Object options, Function callback = null)
```

| Parameter | Type | Description |
|---|---|---|
| type | string | Task type: `"http"`, `"ftp"`, `"torrent"`, `"ed2k"` or `"stream"`, `"ssh"`|
| options | Object | Task options, see below |
| callback | Function | Optional; its argument is `result`; on success it contains `result.id` and `result.type` |

#### http task options

The options of an `http` task are listed below. For the options available to other types, see the corresponding `*_task` section in [rpc_configs.md](rpc_configs.md). All options have default values, see [rpc_configs.md](rpc_configs.md). By default, only `uri` is needed for it to work.

| Field | Value type | Description |
|---|---|---|
| uri | string | Task uri; can be a url, json, a custom protocol or a supported command-line argument |
| mode | uint32 | Optional; task mode mask, see "Task Mode" in [rpc.md](rpc.md); can be 0 |
| later | bool | Optional; whether to start later, default false. When true, the server starts the task only after receiving a `task_resume` message |
| page_url | string | Web page url; usually not needed, it is passed by the browser extension |
| save_path | string | Optional; file save path; if omitted, the default save path from the settings is used |
| file_name | string | File name |
| catalog | string | Catalog name; must be an existing catalog; if empty, no catalog is used |
| method | string | http and stream tasks only: HTTP request method, default GET |
| content_type | string | http and stream tasks only: extra content type for POST |
| data | string | http and stream tasks only: extra data for POST |
| connect_timeout | uint32 | Connect timeout, in milliseconds |
| max_connections | uint32 | Maximum number of connections per task |
| max_redirect | uint32 | Maximum number of redirects |
| max_retry | uint32 | Maximum number of retries when an error occurs |
| speed_limit_upload | int64 | Upload speed limit, KB/s; 0 means unlimited |
| speed_limit_download | int64 | Download speed limit, KB/s; 0 means unlimited |
| user_agent | string | http and stream tasks only: HTTP User-Agent |
| headers | string | http and stream tasks only: HTTP headers; separate multiple lines with `\r\n` |
| cookies | string | http and stream tasks only: Cookies |
| attr_last_modified | uint8 | http tasks only: 0 or 1; when 1, the file's last modified time is taken from the file time on the HTTP server |
| parallel | uint8 | Parallel option, see "File Transfer Task Parallel Type" in [rpc.md](rpc.md) |
| auto_rename_file | bool | Automatically rename the file |
| without_confirm | bool | Without confirmation: the confirmation panel is not shown and the task starts directly |
| no_task_record | bool | Do not save a task record; it is not persisted to the database |
| proxy | string | Name of the proxy to use |
| proxy_mode | uint8 | Proxy mode, see "Proxy Mode" in [rpc.md](rpc.md) |
| mirrors_mode | uint8 | http tasks only: mirror mode |
| mirrors_path | uint8 | http tasks only: mirror path |
| mirrors_proxy | uint8 | http tasks only: mirror proxy |
| mirror_hosts | string | http tasks only: mirror list |
| ... | ... | Other options are copied as defaults from the settings of the corresponding task type in configs (for example `configs.http_task`); options you specify override the defaults, see [rpc_configs.md](rpc_configs.md) |

#### Example: download an http file

```js
filecxx_rpc.http_task_push("http", {
    uri: "http://127.0.0.1/1.txt"
}, function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        console.log("OK");
        console.log(result.type);
        console.log(result.id);
    }
});
```

#### Example: use fetch directly, without filecxx_rpc.js

The request method is the custom `FILEC`, the body is JSON, and the message type is written in the `"@"` field (here `task_add`). The `authorization` header is optional; when authentication is required, use Basic authentication.

```js
const headers = {
    // authorization is optional
    authorization: (function(){
        const str = Array.from(new TextEncoder().encode("username:password"), (byte) => String.fromCodePoint(byte)).join("");
        return "Basic " + btoa(str);
    })()
};
const options = {
    "@": "task_add",
    "uri": "http://127.0.0.1/1.txt"
};
fetch("http://127.0.0.1:10111/request", {
    method: "FILEC",
    headers: headers,
    body: JSON.stringify(options)
}).then(function(response)
{
    if(response.status !== 200){
        // error
    }
    return response.text();
}).then(data => {
    const result = JSON.parse(data);
    // result: the JSON status message returned by the backend
}).catch(function(e){
    // error
});
```

#### stream (multimedia) task options

When downloading multimedia files (for example m3u8, mpd), use `"stream"` as the `type`. All options have default values, see [rpc_configs.md](rpc_configs.md). Most options are the same as for http tasks, and by default only `uri` is needed for it to work.

| Name | Value type | Description |
|---|---|---|
| uri | string | Task uri; can be a url, json, a custom protocol or a supported command-line argument |
| meta | string | Optional; stream metadata, for example m3u8 string data. If not specified, it is downloaded via the uri; if the uri is inaccurate or is a one-time address, this may fail |
| page_url | string | Web page url; usually not needed, it is passed by the browser extension |
| save_path | string | Optional; file save path; if omitted, the default save path from the settings is used |
| file_name | string | File name |
| user_agent | string | HTTP User-Agent |
| headers | string | HTTP headers; separate multiple lines with `\r\n` |
| cookies | string | Cookies |
| mode | uint32 | Optional; task mode mask, see "Task Mode" in [rpc.md](rpc.md); can be 0 |
| later | bool | Optional; whether to start later, default false. When true, the server starts the task only after receiving a `task_resume` message |
| catalog | string | Catalog name; must be an existing catalog; if empty, no catalog is used |
| proxy | string | Name of the proxy to use; if empty or not set, no proxy is used |
| proxy_mode | uint8 | Proxy mode, see "Proxy Mode" in [rpc.md](rpc.md) |
| ... | ... | Other options are copied as defaults from the settings of the corresponding task type in configs (for example `configs.stream_task`); options you specify override the defaults, see [rpc_configs.md](rpc_configs.md) |

#### Example: download a multimedia file

```js
filecxx_rpc.http_task_push("stream", {
    uri: "http://127.0.0.1/1.m3u8"
}, function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        console.log("OK");
        console.log(result.id);
        console.log(result.type);
    }
});
```

---

### Task Query

Queries the task status by task type and id.

#### Method

```js
http_task_query(String type, Number task_id, Function callback = null)
```

| Parameter | Type | Description |
|---|---|---|
| type | string | Task type; same values as for `http_task_push` |
| task_id | number | Task id, i.e. the `result.id` returned when the task was pushed |
| callback | Function | Optional; its argument is `result`, which on success is the task status |

#### Example

```js
filecxx_rpc.http_task_query("http", 1, function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        // task status
        console.log(result);
    }
});
```

---

## WebSocket

Over WebSocket you can use the full set of RPC messages; for message types and fields see [rpc.md](rpc.md).

### Method List

| Method | Description |
|---|---|
| connect() | Connects to the backend using the settings in config |
| close() | Closes the connection |
| send(String message_type, Object options) | Sends a message to the backend after the connection succeeds |

### Event List (static function variables)

| Name | Callback argument | Description |
|---|---|---|
| on_open | None | The connection is established |
| on_connect | Object | The message the backend sends after successful authentication; can usually be ignored |
| on_close | None | The connection is closed |
| on_message | Object | JSON data sent by the backend |
| on_error | String | Error text |

### Example

```js
filecxx_rpc.on_connect = function()
{
    // messages can be sent after successful authentication
    filecxx_rpc.send("version", {});
};
filecxx_rpc.on_message = function(message)
{
    console.log(message);
};
filecxx_rpc.on_error = function(text)
{
    console.log(text);
};
filecxx_rpc.connect();
```
