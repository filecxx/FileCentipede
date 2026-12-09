# RPC - Server Running State

---
### Message Type: running_state

| Field | Type | Description |
|---|---|---|
| `engine_states` | `object` | Current running state of each engine (http, ftp, ...), in `name: bool` form |
| `engines_state` | `bool` | Overall running state of the engines |
