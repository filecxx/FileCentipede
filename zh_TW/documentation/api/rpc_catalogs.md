# RPC - 任务分类管理

---
### 消息类型: catalogs

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
| items| object | 所有分类，{名称: 项, ....} |

项
| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|path |string |分类下的任务文件默认保存目录 |
|icon |string |分类图标路径, 用于显示 |
|matches_file_extension |bool |是否匹配文件扩展名|
|matches_creation_time |bool |是否匹配文件创建时间|
|file_extensions |string |文件扩展名列表，逗号分割|
|creation_time_begin |int64 |起始创建时间|
|creation_time_end |int64 |结束创建时间|


发送查询:
```json
{
  "@": "catalogs"
}
```


---
### 消息类型: catalog_add

添加分类

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|name |string | 分类名称，不能为空，不能重复 |
|path |string | 分类下的任务文件默认保存目录|
|icon |string | |
|matches_file_extension |bool ||
|matches_creation_time |bool ||
|file_extensions |string ||
|creation_time_begin |int64 ||
|creation_time_end |int64 ||


示例:
```json
{
  "@": "catalog_add",
  "name": "catalog1",
  "file_extensions": "exe,zip,rar"
}
```

---
### 消息类型: catalog_update

编辑分类

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|name |string | 要更新的分类名称, 必填 |
|path |string | |
|icon |string | |
|matches_file_extension |bool ||
|matches_creation_time |bool ||
|file_extensions |string ||
|creation_time_begin |int64 ||
|creation_time_end |int64 ||


示例:
```json
{
  "@": "catalog_update",
  "name": "catalog1",
  "path": "/tmp/test"
}
```


---
### 消息类型: catalog_remove

删除分类

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|name |string | 要更新的分类名称, 必填 |
|operation |uint16 | 值1: 只删除该分类清空对应任务的分类名称, 值2: 删除该分类和分类下的所有任务, 值3: 删除该分类和分类下的所有任务和文件 |


示例:
```json
{
  "@": "catalog_remove",
  "operation": 1,
}
```


---
### 消息类型: catalog_merge

将多个分类合并成一个

| 名称   | 值类型  | 描述  |
|--- |--- |--- |
|target |string |目标分类 |
|names |array |包含要合并的分类名称数组 |


例子:
```json
{
  "@": "catalog_merge",
  "target": "catalog1",
  "names": ["test1","test2","test3"]
}
```