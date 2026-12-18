(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var cards=$$(".card"),grid=$("#grid"),page=1,orig=cards.slice();
var F={q:$("#q"),sort:$("#sort"),cat:$("#cat"),sub:$("#sub"),lvl:$("#lvl"),per:$("#per")};
function plats(){return $$('input[name=plat]:checked').map(function(i){return i.value})}
function norm(s){return s.toLowerCase().replace(/[\u064b-\u065f\u0670]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")}
function apply(keepPage){
 var q=norm(F.q.value.trim()),pl=plats(),res=[];
 cards.forEach(function(c){
  var ok=true,d=c.dataset;
  if(q&&norm(d.search).indexOf(q)<0)ok=false;
  if(F.cat.value&&d.cat!==F.cat.value)ok=false;
  if(F.sub.value&&d.sub!==F.sub.value)ok=false;
  if(F.lvl.value&&d.level!==F.lvl.value)ok=false;
  if(pl.length){var p=d.plat.split("|");ok=pl.every(function(x){return p.indexOf(x)>=0})}
  c._ok=ok;if(ok)res.push(c);
 });
 var s=F.sort.value,list=orig.slice();
 if(s==="alpha")list.sort(function(a,b){return a.dataset.name.localeCompare(b.dataset.name)});
 if(s==="stars")list.sort(function(a,b){return b.dataset.stars-a.dataset.stars});
 list.forEach(function(c){grid.appendChild(c)});
 res=list.filter(function(c){return c._ok});
 var per=parseInt(F.per.value,10),pages=Math.max(1,Math.ceil(res.length/per));
 if(!keepPage)page=1;if(page>pages)page=pages;
 cards.forEach(function(c){c.hidden=true});
 res.slice((page-1)*per,page*per).forEach(function(c){c.hidden=false});
 $("#count").textContent="عرض "+(res.length?((page-1)*per+1):0)+"-"+Math.min(page*per,res.length)+" من أصل "+res.length+" أداة (من "+cards.length+")";
 $("#empty").hidden=res.length>0;
 var pg=$("#pager");pg.innerHTML="";
 if(pages>1)for(var i=1;i<=pages;i++){(function(i){var b=document.createElement("button");b.textContent=i;b.type="button";if(i===page)b.className="on";b.onclick=function(){page=i;apply(true);window.scrollTo({top:$(".hero").offsetHeight})};pg.appendChild(b)})(i)}
 $$(".tab").forEach(function(t){t.classList.toggle("active",t.dataset.tab===F.cat.value)});
 var u=new URLSearchParams();if(F.q.value)u.set("q",F.q.value);if(F.cat.value)u.set("section",F.cat.value);if(F.sub.value)u.set("type",F.sub.value);if(F.lvl.value)u.set("level",F.lvl.value);if(pl.length)u.set("platform",pl.join(","));
 try{history.replaceState(null,"",location.pathname+(u.toString()?"?"+u:""))}catch(e){}
}
Object.keys(F).forEach(function(k){F[k].addEventListener(k==="q"?"input":"change",function(){apply()})});
$$('input[name=plat]').forEach(function(i){i.addEventListener("change",function(){apply()})});
$$(".tab").forEach(function(t){t.addEventListener("click",function(e){e.preventDefault();F.cat.value=t.dataset.tab;F.sub.value="";apply()})});
F.cat.addEventListener("change",function(){var c=F.cat.value;F.sub.value=F.sub.value})
$("#reset").onclick=function(){F.q.value="";F.sort.value="def";F.cat.value="";F.sub.value="";F.lvl.value="";$$('input[name=plat]').forEach(function(i){i.checked=false});apply()};
$("#fToggle").onclick=function(){$(".filters").classList.toggle("open")};
$("#theme").onclick=function(){var r=document.documentElement,n=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem("et-theme",n)}catch(e){}};
var u=new URLSearchParams(location.search);
if(u.get("q"))F.q.value=u.get("q");if(u.get("section"))F.cat.value=u.get("section");if(u.get("type"))F.sub.value=u.get("type");if(u.get("level"))F.lvl.value=u.get("level");
(u.get("platform")||"").split(",").forEach(function(p){$$('input[name=plat]').forEach(function(i){if(i.value===p)i.checked=true})});
apply();
})();
