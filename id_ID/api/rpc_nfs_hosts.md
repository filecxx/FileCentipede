# RPC - Get File Browser Groups and Hosts

Get the list of groups and hosts in the file browser.

---
### Message type: nfs_hosts

**Client -> Server**

```json
{
  "@": "nfs_hosts"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `groups` | `array` | Group list |
| `hosts` | `array` | Host list |
