# RPC - Update Subscribed Trackers

Updates the trackers of the subscription with the given id.

- If `id` is missing or not a number, all subscriptions are updated and the server sends a `subscribe_update_trackers` broadcast.

---
### Message Type: subscribe_update_trackers

**Client -> Server**

Update all subscriptions:
```json
{
  "@": "subscribe_update_trackers"
}
```

Update the subscription with a given id:
```json
{
  "@": "subscribe_update_trackers",
  "id": 1
}
```
