# RPC - Site Rule Management

List, add, update and remove site rules.

**Notes**

- The primary key of a rule is `id`, not `name`; `id` is required only for update and remove.
- When `type` is 0, `subtype` is a [Task Type](rpc.md#task-type).

---
### Message type: site_rules

List all site rules.

**Client -> Server**

```json
{
  "@": "site_rules"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `items` | `array` | Site rule list |

Item:

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Rule id |
| `type` | `uint8` | Rule type. Value 0: file transfer task |
| `subtype` | `uint8` | Rule type; when type is 0, this value is the task type |
| `name` | `string` | Name |
| `host` | `string` | Host address |
| `subdomains` | `bool` | Whether to also match subdomain hosts |
| `port` | `uint16` | Port; if 0, all ports are matched |
| `config` | `object` | Task property configuration |

---
### Message type: site_rule_add

Add a rule.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `type` | `uint8` | Rule type. Value 0: file transfer task |
| `subtype` | `uint8` | Rule type; when type is 0, this value is the task type |
| `name` | `string` | Name |
| `host` | `string` | Host address |
| `subdomains` | `bool` | Whether to also match subdomain hosts |
| `port` | `uint16` | Port; if 0, all ports are matched |
| `config` | `object` | Task property configuration |

---
### Message type: site_rule_update

Update a rule.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the rule to update; required |
| `type` | `uint8` | Rule type. Value 0: file transfer task |
| `subtype` | `uint8` | Rule type; when type is 0, this value is the task type |
| `name` | `string` | Name |
| `host` | `string` | Host address |
| `subdomains` | `bool` | Whether to also match subdomain hosts |
| `port` | `uint16` | Port; if 0, all ports are matched |
| `config` | `object` | Task property configuration |

---
### Message type: site_rule_remove

Remove a rule.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `id` | `int64` | Id of the rule to remove; required |

```json
{
  "@": "site_rule_remove",
  "id": 1
}
```
