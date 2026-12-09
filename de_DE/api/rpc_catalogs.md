# RPC - Task Catalog Management

List, add, edit, remove and merge task catalogs.

**Notes**

- A catalog is identified by its name `name`. When adding, the name must not be empty and must be unique.

---
### Message type: catalogs

List all catalogs.

**Client -> Server**

```json
{
  "@": "catalogs"
}
```

**Server -> Client**

| Field | Type | Description |
|---|---|---|
| `items` | `object` | All catalogs, `{name: item, ....}` |

Item:

| Field | Type | Description |
|---|---|---|
| `path` | `string` | Default save directory for task files in the catalog |
| `icon` | `string` | Catalog icon path, used for display |
| `matches_file_extension` | `bool` | Whether to match by file extension |
| `matches_creation_time` | `bool` | Whether to match by file creation time |
| `file_extensions` | `string` | List of file extensions, comma-separated |
| `creation_time_begin` | `int64` | Start of the creation time range |
| `creation_time_end` | `int64` | End of the creation time range |

---
### Message type: catalog_add

Add a catalog.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Catalog name; must not be empty and must be unique |
| `path` | `string` | Default save directory for task files in the catalog |
| `icon` | `string` | Catalog icon path, used for display |
| `matches_file_extension` | `bool` | Whether to match by file extension |
| `matches_creation_time` | `bool` | Whether to match by file creation time |
| `file_extensions` | `string` | List of file extensions, comma-separated |
| `creation_time_begin` | `int64` | Start of the creation time range |
| `creation_time_end` | `int64` | End of the creation time range |

```json
{
  "@": "catalog_add",
  "name": "catalog1",
  "file_extensions": "exe,zip,rar"
}
```

---
### Message type: catalog_update

Edit a catalog.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Name of the catalog to update; required |
| `path` | `string` | Default save directory for task files in the catalog |
| `icon` | `string` | Catalog icon path, used for display |
| `matches_file_extension` | `bool` | Whether to match by file extension |
| `matches_creation_time` | `bool` | Whether to match by file creation time |
| `file_extensions` | `string` | List of file extensions, comma-separated |
| `creation_time_begin` | `int64` | Start of the creation time range |
| `creation_time_end` | `int64` | End of the creation time range |

```json
{
  "@": "catalog_update",
  "name": "catalog1",
  "path": "/tmp/test"
}
```

---
### Message type: catalog_remove

Remove a catalog.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Name of the catalog to remove; required |
| `operation` | `uint16` | Value 1: remove only the catalog and clear the catalog name of its tasks. Value 2: remove the catalog and all tasks in it. Value 3: remove the catalog, all tasks in it, and their files |

```json
{
  "@": "catalog_remove",
  "name": "catalog1",
  "operation": 1
}
```

---
### Message type: catalog_merge

Merge multiple catalogs into one.

**Client -> Server**

| Field | Type | Description |
|---|---|---|
| `target` | `string` | Target catalog |
| `names` | `array` | Array of the names of the catalogs to merge |

```json
{
  "@": "catalog_merge",
  "target": "catalog1",
  "names": ["test1", "test2", "test3"]
}
```
