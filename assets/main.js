(function(){
  "use strict";
  var BP = 900;
  var root = document.documentElement;
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var burger = document.getElementById("hamburger");
  var closeBtn = document.getElementById("mob-close");
  function openDrawer(){
    if(!drawer){return;}
    drawer.classList.add("on");
    overlay.classList.add("on");
    burger.setAttribute("aria-expanded","true");
    root.style.overflow = "hidden";
  }
  function closeDrawer(){
    if(!drawer){return;}
    drawer.classList.remove("on");
    overlay.classList.remove("on");
    burger.setAttribute("aria-expanded","false");
    root.style.overflow = "";
  }
  if(burger){burger.addEventListener("click",openDrawer);}
  if(closeBtn){closeBtn.addEventListener("click",closeDrawer);}
  if(overlay){overlay.addEventListener("click",closeDrawer);}
  if(drawer){
    var links = drawer.querySelectorAll("a");
    for(var i=0;i<links.length;i++){links[i].addEventListener("click",closeDrawer);}
  }
  document.addEventListener("keydown",function(e){
    if(e.key === "Escape"){
      closeDrawer();
      var opens = document.querySelectorAll(".nav-links > li.open");
      for(var k=0;k<opens.length;k++){opens[k].classList.remove("open");}
    }
  });
  window.addEventListener("resize",function(){
    if(window.innerWidth > BP){closeDrawer();}
  });
  var triggers = document.querySelectorAll(".nav-trigger");
  for(var t=0;t<triggers.length;t++){
    triggers[t].addEventListener("click",function(e){
      var li = e.currentTarget.parentNode;
      var isOpen = li.classList.contains("open");
      var all = document.querySelectorAll(".nav-links > li.open");
      for(var a=0;a<all.length;a++){all[a].classList.remove("open");}
      if(!isOpen){li.classList.add("open");}
      e.currentTarget.setAttribute("aria-expanded", String(!isOpen));
    });
  }
  document.addEventListener("click",function(e){
    if(!e.target.closest(".nav-links")){
      var all = document.querySelectorAll(".nav-links > li.open");
      for(var a=0;a<all.length;a++){all[a].classList.remove("open");}
    }
  });
  var qs = document.querySelectorAll(".faq-q");
  for(var q=0;q<qs.length;q++){
    qs[q].addEventListener("click",function(e){
      var item = e.currentTarget.parentNode;
      var panel = item.querySelector(".faq-a");
      var open = item.classList.contains("open");
      if(open){
        item.classList.remove("open");
        panel.style.maxHeight = "0px";
        e.currentTarget.setAttribute("aria-expanded","false");
      } else {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        e.currentTarget.setAttribute("aria-expanded","true");
      }
    });
  }
})();
