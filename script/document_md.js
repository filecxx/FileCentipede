
Std.ui("Window").opts({
    on:{
        create:function()
        {
            let that = this;

            that[0].css({opacity:0.5, transform:"scale(0.6)"}).animateTo({
                opacity:1,
                transform:"scale(1.0)"
            },{
                duration:65,
                timingFunction:"ease-in",
                on:{
                    complete:function(){
                        that[0].removeStyle("opacity");
                    }
                }
            });
        }
    },
    animation: {
        maximize:function(callback,e)
        {
            let that         = this;
            let offsetParent = that[0].offsetParent();

            if(offsetParent.contains("body")){
                offsetParent = Std.dom(window);
            }
            that[0].css("visibility","hidden");

            let shadow = newDiv("StdUI StdUI_Panel StdUI_Window").css({
                left: e.left,
                top: e.top,
                width: e.width,
                height: e.height,
                opacity: 0.6,
                zIndex: ++Std.ui.status.zIndex,
                position: "fixed",
            }).appendTo(that[0].parent());

            shadow.animateTo({
                left:0,
                top:0,
                opacity: 0.9,
                width: offsetParent.outerWidth(),
                height: offsetParent.outerHeight(),
            },{
                duration:100,
                timingFunction:"ease",
                on:{
                    complete:function(){
                        that[0].removeStyle("visibility");
                        that[0].focus();

                        shadow.remove();
                        callback();
                    }
                }
            });
        },
        restore:function(callback,e)
        {
            let that   = this;
            let scaleX = e.width / this[0].width();
            let scaleY = e.height / this[0].height();

            that[0].css({filter:"blur(10px)",transform:"scale(1,1)"}).animateTo({
                filter:"blur(5px)",
                transform: `scale(${scaleX}, ${scaleY})`
            },{
                duration:100,
                timingFunction:"ease",
                on:{
                    complete:function(){
                        that[0].removeStyle(["filter","transform"]);
                        callback();
                    }
                }
            });
        },
        close:function(callback)
        {
            this[0].css({opacity:1, transform:"scale(1)"}).animateTo({
                opacity:0,
                transform:"scale(0.8)"
            },{
                duration:80,
                timingFunction:"ease-out",
            },callback);
        }
    }
});


(function()
{
    function highlight_code(element)
    {
        var codes = element.querySelectorAll("code");

        for(var i=0;i<codes.length;++i){
            hljs.highlightBlock(codes[i]);
        }
    }
    function create_markdown_view(i,parent,title,url)
    {
        let http = new XMLHttpRequest;
        http.open("GET",url,true);
        http.timeout = 15000;
        http.onreadystatechange = function(e)
        {
            if(http.readyState === 4)
            {
                var html    = marked.parse(http.responseText);
                var output  = "<div class='markdown_view_body'>" + marked.parse(html) + "</div>";
                var element = document.createElement("div");
                element.className = "markdown_view";
                element.innerHTML = output;
                parent.appendChild(element);
                highlight_code(element);
            }
        };
        http.send(null);
    }
    function show_dialog(src)
    {
        var locker = Std.ui("locker",{
            renderTo:"body",
            visible:true,
            cursor:"wait",
            opacity:0
        });

        let dialog = Std.ui("Window",{
            title:src,
            renderTo:"body",
            width:Math.min(700, Std.dom(window).width()),
            height:Math.min(500, Std.dom(window).height()),
            acceptEsc:true,
            maximizable:true,
            titleMenu:false,
            css:{position:"fixed"},
        })
        Std.ajax.get(src,function(data){
            let html = "<div class='markdown_view'><div class='markdown_view_body'>" + marked.parse(data) + "</div></div>"
            dialog.html(html);
            locker.remove();
            highlight_code(dialog[0].dom)
        })
    }

    var entries = document.getElementsByClassName("document_entry");

    for(var i=entries.length-1;i>=0;i--)
    {
        var entry = entries[i];
        var title = entry.getAttribute("title");
        var src   = entry.getAttribute("href");

        create_markdown_view(i,entry.parentNode,title,src);
    }

    Std.dom(document).on("click","a",function(e){

        var href = this.attr("href");
        var url  = null;

        try{
            url = new URL(href,document.location.href);

            if(url.pathname.endsWith(".md")){
                show_dialog(href);
                return false;
            }
        }catch (e){}

    });
})();