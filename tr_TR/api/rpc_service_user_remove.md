# RPC - Remove User

Remove an authenticated user. The primary key is `username`.

**Notes**

- The server broadcasts after removal.

---
### Message type: service_user_remove

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `username` | `string` | Username to remove |

```json
{
  "@": "service_user_remove",
  "username": "test"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `...` | `...` | All the field values sent by the client |
