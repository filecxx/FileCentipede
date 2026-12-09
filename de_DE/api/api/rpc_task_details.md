# RPC - 任务详情

---
### 消息类型: task_details


查询任务详情

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要查询的任务id |
| type| uint8| 任务类型 |
| subset| string| 详情的类型, 参考 任务详情类型 |
| try_status| bool| 可选项, 如果为true, 对于一个已经完全完成不属于活跃的任务会从数据库中查询 |

查询:
```json
{
  "@": "task_details",
  "id": 1,
  "type": 0,
  "subset": "attributes"
}
```

服务端返回

| 名称   | 值类型  | 描述  |
|---|---|---|
| id| int64| 要查询的任务id |
| type| uint8| 任务类型 |
| subset| string| 详情的类型, 参考 任务详情类型 |
| ...| ...| 对应subset的一系列字段, 每种任务返回每个subset返回的字段合集都不相同, 请手动调试查看返回结果 |


备注：由于任务类型加上subset组合起来字段数量太多了，开发者不太想花时间来写完，所以让用户自己调试