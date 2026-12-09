# RPC - HTTP Mirror Management

List, add, update and remove HTTP mirrors.

**Notes**

- The primary key is `id`; update and remove identify the target item by `id`.
- For the values of `mode`, `path` and `proxy`, see [Mirror Mode](rpc.md#accelerator---mirror---mode), [Mirror Path](rpc.md#accelerator---mirror---path) and [Mirror Proxy](rpc.md#accelerator---mirror---proxy).

---
### Message type: http_mirrors

List all mirrors.

**Client -> Server**

```json
{
  "@": "http_mirrors"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `items` | `array` | Mirror list |

Item:

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | ID index |
| `name` | `string` | Mirror name |
| `host` | `string` | Original host being accelerated |
| `servers` | `string` | Mirror server list, separated by newlines |
| `mode` | `uint8` | Mirror mode |
| `proxy` | `uint8` | Enable or disable the proxy; value 0 or 1 |
| `path` | `uint8` | Mirror path |

---
### Message type: http_mirror_add

Add a mirror.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Mirror name |
| `host` | `string` | Original host being accelerated |
| `servers` | `string` | Mirror server list, separated by newlines |
| `mode` | `uint8` | Mirror mode |
| `proxy` | `uint8` | Enable or disable the proxy; value 0 or 1 |
| `path` | `uint8` | Mirror path |

```json
{
  "@": "http_mirror_add",
  "name": "test",
  "host": "filecxx.com",
  "servers": "test1.com\ntest2.com\ntest3.com",
  "mode": 0,
  "proxy": 0,
  "path": 0
}
```

---
### Message type: http_mirror_update

Update a mirror.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the item to update |
| `name` | `string` | Mirror name |
| `host` | `string` | Original host being accelerated |
| `servers` | `string` | Mirror server list, separated by newlines |
| `mode` | `uint8` | Mirror mode |
| `proxy` | `uint8` | Enable or disable the proxy; value 0 or 1 |
| `path` | `uint8` | Mirror path |

```json
{
  "@": "http_mirror_update",
  "id": 1,
  "name": "test",
  "host": "filecxx.com",
  "servers": "test1.com\ntest2.com\ntest3.com",
  "mode": 0,
  "proxy": 0,
  "path": 0
}
```

---
### Message type: http_mirror_remove

Remove a mirror.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the item to remove |

```json
{
  "@": "http_mirror_remove",
  "id": 1
}
```
