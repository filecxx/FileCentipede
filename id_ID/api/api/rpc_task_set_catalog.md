# RPC - 设置文件传输任务的分类

设置文件传输任务的分类，服务端会广播 task_config 消息，但是只包含id, type, catalog 字段

---

### 消息类型: task_set_catalog


| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|id |int64 | 任务id|
|type |uint8 | 任务类型 |
|catalog |string | 分类名称, 必须是已经存在的分类名称 |


示例:
```json
{
  "@": "task_set_catalog",
  "type": 0,
  "id": 1,
  "catalog": "catalog"
}
```