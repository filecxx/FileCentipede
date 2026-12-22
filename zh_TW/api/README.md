# FileCentipede API

API reference and integration examples for controlling the [FileCentipede](https://github.com/filecxx/FileCentipede) backend.

You can use the API to add and inspect download tasks, control the backend, manage settings, and access other FileCentipede features programmatically.

## Start here

**If you just want to send a download URL to FileCentipede, start with [`filecxx_rpc.js.md`](filecxx_rpc.js.md).** It documents a small JavaScript wrapper that handles the RPC request for you. You do not need to implement the RPC protocol yourself.

The wrapper supports:

- Pushing download tasks with `http_task_push()`.
- Querying task status with `http_task_query()`.
- WebSocket RPC for operations beyond task push and query.

The wrapper documentation includes examples for HTTP downloads, stream downloads, and calling the backend directly with `fetch()`.

## Quick example: add an HTTP download

The following example adds a download task with a URL and a website Cookie:

```html
<script src="https://filecxx.com/script/filecxx_rpc.js"></script>
<script>
// Configure the FileCentipede backend.
filecxx_rpc.config.host = "127.0.0.1";
filecxx_rpc.config.port = 10111;
filecxx_rpc.config.ssl = false;
filecxx_rpc.config.username = "";
filecxx_rpc.config.password = "";

filecxx_rpc.http_task_push("http", {
    uri: "https://example.com/private/file.zip",
    cookies: "session=abc123; token=xyz456",
    headers: "Referer: https://example.com/\r\nAccept: */*",
    user_agent: "Mozilla/5.0",
    file_name: "file.zip",
    without_confirm: true
}, function(result) {
    if (result.error) {
        console.error("Failed to add task:", result.error_text);
        return;
    }

    console.log("Task added:", result.type, result.id);
});
</script>
```

`filecxx_rpc.js` is the runtime JavaScript wrapper. This repository contains its documentation (`filecxx_rpc.js.md`); obtain the actual JavaScript file from the FileCentipede documentation/download page.

### Important details

- For a basic HTTP task, `uri` is the only required option. Other options can be omitted and will use the backend's configured defaults.
- Use `cookies` for the target website's Cookie string, for example `name=value; name2=value2`. You do not need to put it inside `headers`.
- Use `headers` for additional HTTP headers. Separate multiple header lines with `\r\n`.
- `username` and `password` authenticate your client with the FileCentipede backend. They are **not** the target website's Cookie.
- `without_confirm: true` skips the confirmation panel and starts the task immediately.
- On success, the callback result contains `id` and `type`. On failure, check `result.error` and `result.error_text`.

You can use the returned task ID to query the task later:

```js
filecxx_rpc.http_task_query("http", taskId, function(result) {
    if (result.error) {
        console.error(result.error_text);
        return;
    }

    console.log("Task status:", result);
});
```

## Requirements and connection

- FileCentipede backend **2.91 or later** is required by the documented RPC API and JavaScript wrapper.
- Enable the FileCentipede service and RPC/remote access in the application settings.
- The default service port is `10111`. Use the configured port if it has been changed.
- Set `ssl` to `true` when connecting through HTTPS/WSS; otherwise use `false`.
- When backend authentication is enabled, set the corresponding `username` and `password` in the client configuration.

The RPC interface can control substantial parts of the application. Do not expose the service port to untrusted networks or publish backend credentials or website Cookies in client-side code that you do not control.

## Documentation

| Document | Description |
|---|---|
| [`filecxx_rpc.js.md`](filecxx_rpc.js.md) | Recommended starting point. JavaScript wrapper configuration, task push, task query, and WebSocket usage. |
| [`rpc.md`](rpc.md) | Full RPC protocol, authentication, message types, enums, and general conventions. |
| [`rpc_configs.md`](rpc_configs.md) | Backend settings and default options for each task type. |
| `rpc_*.md` | Individual RPC message references, including task operations, status, settings, proxies, file browser, and service management. |

## Which API should I use?

- **Add a download or query its status:** use `filecxx_rpc.js` and follow [`filecxx_rpc.js.md`](filecxx_rpc.js.md).
- **Implement a client in another language, or access the full feature set:** follow [`rpc.md`](rpc.md) and the relevant `rpc_*.md` message references.
- **Inspect or override task defaults:** see [`rpc_configs.md`](rpc_configs.md).

If you only need to push download tasks, use the JavaScript wrapper first. The full RPC protocol is intended for integrations that need more control.
