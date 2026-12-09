# filecxx_rpc.js

更新时间: 2026/11/24

版本: 1.0

最低filecxx版本要求: 2.91


---
## 基础配置

```js
filecxx_rpc.config.host     = "localhost";
filecxx_rpc.config.port     = 10111;
filecxx_rpc.config.ssl      = false; //false: http, true: https
filecxx_rpc.config.username = "";
filecxx_rpc.config.password = "";
```

---

## HTTP 接口

### 任务推送

推送新的下载任务

#### 方法
```
http_task_push(String type, Function options, Function callback = null)
```


#### 使用例子

下载一个http文件

```js
//using http_task_push function

filecxx_rpc.http_task_push("http",{
    uri:"http://127.0.0.1/1.txt"
},function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        console.log("OK");
        console.log(result.type);
        console.log(result.id);
    }
});
```

```js

//or using fetch

const headers = {
    //authorization is optional
    authorization: (function(){
        const str = Array.from(new TextEncoder().encode("username:password"),(byte) => String.fromCodePoint(byte)).join("");
        return "Basic " + btoa(str);
    })()
};

const options = {
    "@": "task_add",
    "uri": "http://127.0.0.1/1.txt"
};

fetch("http://127.0.0.1:10111/request",{
    method: "FILEC",
    headers: headers,
    body:JSON.stringify(options)
}).then(function(response)
{
    if(response.status !== 200){
        //error
    }
    return response.text();
}).then(data =>{
    var result = JSON.parse(data);
    //result: the json format state message from the backend
}).catch(function(e){
    //error
});

```

下载一个多媒体文件
```js
//using http_task_query function

filecxx_rpc.http_task_push("stream",{
    uri:"http://127.0.0.1/1.m3u8"
},function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        console.log("OK");
        console.log(result.id);
        console.log(result.type);
    }
});

```


---
### 任务查询

根据任务类型和id查询任务状态

#### 方法
```
http_task_query(String type, Function options, Function callback = null)
```

#### 使用例子

```js
filecxx_rpc.http_task_query("http",1,function(result)
{
    if(result.error){
        console.log(result.error_text);
    }else{
        //task status
        console.log(result);
    }
});

```

---

## Websocket

### 方法列表

|   |   |
|---|---|
| connect()  | 根据config中的配置，连接到后端  |
| close() | 关闭连接  |
| send(String message_type,Object options)  | 在建立连接成功之后, 发送消息给后端 |
|   |   |

### 事件列表, 静态函数变量


| 名称  | 回调参数  |   |
|---|---|---|
| on_open  |   |   |
| on_connect  | Object   | 当认证成功之后后端发送来的消息，通常可以直接忽略   |
| on_close  |   |   |
| on_message  | Object  | 后端发送来的JSON格式数据  |
| on_error  | String  | 错误文本  |
|   |   |   |

