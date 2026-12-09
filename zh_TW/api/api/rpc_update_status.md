# RPC - 查询更新状态

查询更新状态

---
### 消息类型: update_status

查询:
```json
{
  "@": "update_status"
}
```


服务端返回:

| 名称   | 值类型  | 描述  |
|---|---|---|
| state| string| 状态 |
| latest_version| float| 最新版本 |
| downloaded| int64| 已下载的字节长度 |
| progress| int32| 进度 0-100 |
| file_size| int64| 文件大小 |
| details| string| 更新日志细节 |