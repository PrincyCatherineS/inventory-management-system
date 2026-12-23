const seed=[{id:1,name:"Notebook",category:"Stationery",price:45,qty:32,reorder:10},{id:2,name:"Wireless Mouse",category:"Electronics",price:599,qty:4,reorder:8},{id:3,name:"Water Bottle",category:"Accessories",price:199,qty:0,reorder:5},{id:4,name:"A4 Paper Pack",category:"Stationery",price:220,qty:14,reorder:6},{id:5,name:"USB Drive 32GB",category:"Electronics",price:399,qty:6,reorder:8}];
let items=JSON.parse(localStorage.getItem("ims_items")||"null")||seed;let editId=null;
const $=id=>document.getElementById(id), money=n=>"₹"+Number(n).toLocaleString("en-IN",{maximumFractionDigits:2});
function save(){localStorage.setItem("ims_items",JSON.stringify(items));render()}
function status(p){return p.qty===0?"out":p.qty<=p.reorder?"low":"healthy"}
function render(){let visible=items.filter(p=>(p.name+" "+p.category).toLowerCase().includes($("search").value.toLowerCase())).filter(p=>$("filter").value==="all"||status(p)===$("filter").value);
$("rows").innerHTML=visible.map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.category)}</td><td>${money(p.price)}</td><td>${p.qty}</td><td><span class="status ${status(p)}">${status(p)==="out"?"Out of stock":status(p)==="low"?"Low stock":"Healthy"}</span></td><td><button class="mini" onclick="change(${p.id},1)" aria-label="Increase ${esc(p.name)}">＋</button><button class="mini" onclick="change(${p.id},-1)" aria-label="Decrease ${esc(p.name)}">−</button></td></tr>`).join("")||'<tr><td colspan="6">No matching products.</td></tr>';
$("total").textContent=items.length;$("units").textContent=items.reduce((a,p)=>a+p.qty,0);$("low").textContent=items.filter(p=>status(p)!=="healthy").length;$("value").textContent=money(items.reduce((a,p)=>a+p.qty*p.price,0));
$("watch").innerHTML=items.filter(p=>status(p)!=="healthy").map(p=>`<li><b>${esc(p.name)}</b> — ${p.qty} left (reorder at ${p.reorder})</li>`).join("")||"<li>All products are above reorder levels.</li>"}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function change(id,d){let p=items.find(x=>x.id===id);p.qty=Math.max(0,p.qty+d);save()}
$("addBtn").onclick=()=>{editId=null;$("productForm").reset();$("formTitle").textContent="Add product";$("modal").showModal()};
$("cancel").onclick=()=>$("modal").close();$("search").oninput=render;$("filter").onchange=render;
$("productForm").onsubmit=e=>{e.preventDefault();let p={id:editId||Date.now(),name:$("name").value.trim(),category:$("category").value.trim(),price:Number($("price").value),qty:Number($("qty").value),reorder:Number($("reorder").value)};if(!p.name||!p.category||p.price<0||p.qty<0||p.reorder<0)return;if(editId){items=items.map(x=>x.id===editId?p:x)}else items.push(p);$("modal").close();save()};
render();