(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const loginPanel=$("login-panel"), dashboard=$("dashboard"), dialog=$("editor-dialog"), form=$("editor-form");
  let activeType="products", toastTimer;
  const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(n)||0);
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300);}
  function setLoggedIn(value){loginPanel.classList.toggle("hidden",value);dashboard.classList.toggle("hidden",!value);if(value)renderAll();}
  $("login-form").addEventListener("submit",e=>{e.preventDefault();const u=$("username").value.trim(),p=$("password").value;if(u==="admin"&&p==="greena123"){sessionStorage.setItem("greenale_demo_session","1");setLoggedIn(true);}else alert("Incorrect demo username or password.");});
  $("logout-button").addEventListener("click",()=>{sessionStorage.removeItem("greenale_demo_session");setLoggedIn(false);});
  function renderAll(){renderProducts();renderPosts();$("product-count").textContent=GreenaStore.getProducts().length;$("post-count").textContent=GreenaStore.getPosts().length;}
  function row(item,type){const title=type==="products"?item.name:item.title;const sub=type==="products"?`${money(item.price)} · ${item.category||"Product"}`:`${item.category||"Journal"} · ${item.excerpt}`;return `<div class="admin-row"><div><h3>${esc(title)}</h3><p>${esc(sub)}</p></div><div class="admin-row-actions"><button class="small-action" data-edit="${esc(item.id)}" data-type="${type}">Edit</button><button class="small-action delete" data-delete="${esc(item.id)}" data-type="${type}">Delete</button></div></div>`;}
  function renderProducts(){const items=GreenaStore.getProducts();$("products-admin-list").innerHTML=items.length?items.map(i=>row(i,"products")).join():'<p class="muted">No products yet. Add your first product.</p>';}
  function renderPosts(){const items=GreenaStore.getPosts();$("posts-admin-list").innerHTML=items.length?items.map(i=>row(i,"posts")).join():'<p class="muted">No articles yet. Add your first journal note.</p>';}
  document.querySelectorAll(".tab-button").forEach(btn=>btn.addEventListener("click",()=>{activeType=btn.dataset.tab;document.querySelectorAll(".tab-button").forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});$("products-panel").classList.toggle("hidden",activeType!=="products");$("posts-panel").classList.toggle("hidden",activeType!=="posts");}));
  $("add-product").addEventListener("click",()=>openEditor("products"));
  $("add-post").addEventListener("click",()=>openEditor("posts"));
  function openEditor(type,item=null){activeType=type;form.reset();$("item-id").value=item?.id||"";$("editor-error").textContent="";$("product-fields").classList.toggle("hidden",type!=="products");$("post-fields").classList.toggle("hidden",type!=="posts");$("editor-kicker").textContent=type==="products"?"CATALOGUE EDITOR":"JOURNAL EDITOR";$("editor-title").textContent=(item?"Edit ":"Add ")+(type==="products"?"product":"article");
    if(type==="products"&&item){$("item-name").value=item.name;$("item-price").value=item.price;$("item-description").value=item.description;$("item-category").value=item.category;$("item-tone").value=item.tone||"sage";}
    if(type==="posts"&&item){$("post-title").value=item.title;$("post-category").value=item.category;$("post-excerpt").value=item.excerpt;}
    dialog.showModal();}
  $("close-dialog").addEventListener("click",()=>dialog.close());$("cancel-editor").addEventListener("click",()=>dialog.close());
  form.addEventListener("submit",e=>{e.preventDefault();const id=$("item-id").value||("item-"+Date.now());let items=activeType==="products"?GreenaStore.getProducts():GreenaStore.getPosts(),record;
    if(activeType==="products"){record={id,name:$("item-name").value.trim(),price:Number($("item-price").value),description:$("item-description").value.trim(),category:$("item-category").value.trim(),tone:$("item-tone").value};if(!record.name||!record.description||!Number.isFinite(record.price)||record.price<0){$("editor-error").textContent="Please enter a name, valid price, and description.";return;}}
    else{record={id,title:$("post-title").value.trim(),category:$("post-category").value.trim(),excerpt:$("post-excerpt").value.trim()};if(!record.title||!record.excerpt){$("editor-error").textContent="Please enter an article title and short excerpt.";return;}}
    const index=items.findIndex(x=>x.id===id);if(index>=0)items[index]=record;else items.unshift(record);
    const saved=activeType==="products"?GreenaStore.saveProducts(items):GreenaStore.savePosts(items);if(!saved){$("editor-error").textContent="Could not save. Browser storage may be full or disabled.";return;}dialog.close();renderAll();toast(index>=0?"Changes saved":"New item added");});
  document.addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const type=edit.dataset.type,items=type==="products"?GreenaStore.getProducts():GreenaStore.getPosts();openEditor(type,items.find(i=>i.id===edit.dataset.edit));}if(del){const type=del.dataset.type;if(!confirm("Delete this item? This cannot be undone."))return;const items=(type==="products"?GreenaStore.getProducts():GreenaStore.getPosts()).filter(i=>i.id!==del.dataset.delete);const saved=type==="products"?GreenaStore.saveProducts(items):GreenaStore.savePosts(items);if(saved){renderAll();toast("Item deleted");}else toast("Could not delete item");}});
  if(sessionStorage.getItem("greenale_demo_session")==="1")setLoggedIn(true);
})();