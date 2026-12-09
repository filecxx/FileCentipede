# RPC - Proxy Management

List, add, update and remove proxies, test proxies, and extract proxies from text.

**Notes**

- All operations use the proxy name `name` as the primary key.
- Valid values of the proxy `type`: `none`, `SOCKS5`, `HTTP`, `HTTPS`, `SOCKS5S`.

---
### Message type: proxies

List all proxies.

**Client -> Server**

```json
{
  "@": "proxies"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `items` | `object` | Proxy list, `{name: item, ....}` |

Item:

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | ID index |
| `type` | `string` | Proxy type: none, SOCKS5, HTTP, HTTPS, SOCKS5S |
| `host` | `string` | Domain/IP |
| `port` | `uint16` | Port |
| `user` | `string` | Username |
| `pass` | `string` | Password |

---
### Message type: proxy_add

Add a proxy. The name is the primary key.

**Client -> Server**

```json
{
  "@": "proxy_add",
  "name": "test1",
  "type": "SOCKS5",
  "host": "127.0.0.1",
  "port": 1080,
  "user": "",
  "pass": ""
}
```

---
### Message type: proxy_update

Update a proxy. The name is the primary key.

**Client -> Server**

```json
{
  "@": "proxy_update",
  "name": "test1",
  "type": "SOCKS5",
  "host": "127.0.0.1",
  "port": 1080,
  "user": "",
  "pass": ""
}
```

---
### Message type: proxy_remove

Remove a proxy.

**Client -> Server**

```json
{
  "@": "proxy_remove",
  "name": "test1"
}
```

---
### Message type: proxy_test

Test proxies. When the test finishes, the server returns a proxy_test message.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Name of the proxy to test. If this field is omitted, all proxies are tested |
| `target` | `string` | URL used for the test |

```json
{
  "@": "proxy_test",
  "name": "test1",
  "target": "http://xxxxxx/"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Name of the proxy that was tested |
| `success` | `bool` | Whether the test succeeded |
| `received_length` | `int64` | Length of the data received, used to detect fake proxies |
| `elapse` | `int64` | Total time from the start to the end of the HTTP test request, in microseconds |

```json
{
  "@": "proxy_test",
  "name": "test1",
  "success": true,
  "received_length": 123,
  "elapse": 11111
}
```

---
### Message type: proxy_extractor

Extract proxies from a string and test them.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `content` | `string` | Plain string containing proxy information, or a JSON-formatted string |
| `target` | `string` | URL used for the test |

```json
{
  "@": "proxy_extractor",
  "target": "http://xxxxxx/",
  "content": "socks5://127.0.0.1:1080 http://127.0.0.1:1081 ........"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `task_id` | `int64` | Task id |
| `status` | `string` | Status: list or test |
| `total` | `int64` | Number of proxies extracted from the string; only present when status is list |
| `type` | `string` | Proxy type |
| `host` | `string` | IP address |
| `port` | `uint16` | Port number |
| `success` | `bool` | Whether the test succeeded |
| `received_length` | `int64` | Length of the data received, used to detect fake proxies |
| `elapse` | `int64` | Total time from the start to the end of the HTTP test request, in microseconds |
