# RPC - Query Statistics

---
### Message Type: statistics

| Field | Type | Description |
|---|---|---|
| `total_downloaded_bytes` | `int64` | Total bytes downloaded to date |
| `total_downloaded_tasks` | `int64` | Total number of tasks downloaded to date |
| `total_uploaded_bytes` | `int64` | Total bytes uploaded to date |
| `total_uploaded_tasks` | `int64` | Total number of tasks uploaded to date |
| `total_share_ratio` | `float` | Total upload/download ratio to date |
| `total_http_downloaded_bytes` | `int64` | Total bytes downloaded over http to date |
| `total_http_downloaded_tasks` | `int64` | Total number of tasks downloaded over http to date |
| `total_http_uploaded_bytes` | `int64` | Total bytes uploaded over http to date |
| `total_http_uploaded_tasks` | `int64` | Total number of tasks uploaded over http to date |
| `total_ftp_downloaded_bytes` | `int64` | Total bytes downloaded over ftp to date |
| `total_ftp_downloaded_tasks` | `int64` | Total number of tasks downloaded over ftp to date |
| `total_ftp_uploaded_bytes` | `int64` | Total bytes uploaded over ftp to date |
| `total_ftp_uploaded_tasks` | `int64` | Total number of tasks uploaded over ftp to date |
| `total_ssh_downloaded_bytes` | `int64` | Total bytes downloaded over ssh to date |
| `total_ssh_downloaded_tasks` | `int64` | Total number of tasks downloaded over ssh to date |
| `total_ssh_uploaded_bytes` | `int64` | Total bytes uploaded over ssh to date |
| `total_ssh_uploaded_tasks` | `int64` | Total number of tasks uploaded over ssh to date |
| `total_torrent_downloaded_bytes` | `int64` | Total bytes downloaded over torrent to date |
| `total_torrent_downloaded_tasks` | `int64` | Total number of tasks downloaded over torrent to date |
| `total_torrent_uploaded_bytes` | `int64` | Total bytes uploaded over torrent to date |
| `total_ed2k_downloaded_bytes` | `int64` | Total bytes downloaded over ed2k to date |
| `total_ed2k_downloaded_tasks` | `int64` | Total number of tasks downloaded over ed2k to date |
| `total_ed2k_uploaded_bytes` | `int64` | Total bytes uploaded over ed2k to date |
| `total_stream_downloaded_bytes` | `int64` | Total bytes downloaded over stream to date |
| `total_stream_downloaded_tasks` | `int64` | Total number of tasks downloaded over stream to date |

Example:
```json
{
  "@": "statistics"
}
```
