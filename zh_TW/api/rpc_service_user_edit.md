# RPC - Edit User

Edit an authenticated user. The primary key is `username`.

---
### Message type: service_user_edit

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `username` | `string` | Username; cannot be changed |
| `password` | `string` | Password |
| `www_dir` | `string` | Local directory for http and webdav |
| `password_encrypt` | `int8` | Is 0 |
| `access_download_task_push` | `bool` | Permission to push download tasks |
| `access_download_task_query` | `bool` | Permission to query download tasks |
| `access_http` | `bool` | http server permission |
| `access_webdav` | `bool` | webdav permission |
| `access_proxy` | `bool` | Proxy permission |
| `webdav_download` | `bool` | Always true; webdav is of little use if it cannot download files |
| `webdav_upload` | `bool` | webdav allows upload |
| `webdav_delete` | `bool` | webdav allows delete |
| `webdav_move` | `bool` | webdav allows move and rename |
| `webdav_copy` | `bool` | webdav allows copy |
| `webdav_create_dir` | `bool` | webdav allows creating directories |
| `webdav_chmod` | `bool` | webdav allows changing file permissions |

```json
{
  "@": "service_user_edit",
  "username": "test",
  "password": "123",
  "www_dir": "/var/www/",
  "password_encrypt": 0,
  "access_download_task_push": true,
  "access_download_task_query": true,
  "access_http": true,
  "access_webdav": true,
  "access_proxy": true,
  "webdav_download": true,
  "webdav_upload": true,
  "webdav_delete": false,
  "webdav_move": true,
  "webdav_copy": true,
  "webdav_create_dir": true,
  "webdav_chmod": true
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `...` | `...` | All the field values sent by the client |
