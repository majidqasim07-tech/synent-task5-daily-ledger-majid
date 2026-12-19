const STORAGE_KEY="daybook.tasks.v1";
const $=s=>document.querySelector(s);
let tasks=[],filter="all";
function announce(message){$("#notice").textContent=message}
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));return true}catch{announce("This browser could not save the list. Check its storage settings.");return false}}
function read(){try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");tasks=Array.isArray(value)?value.filter(t=>t&&typeof t.id==="string"&&typeof t.text==="string"&&typeof t.done==="boolean"):[]}catch{tasks=[];announce("Saved tasks could not be read. A fresh list is ready.")}}
function render(){
 const open=tasks.filter(t=>!t.done).length,done=tasks.length-open;
 $("#count").textContent=open+" OPEN / "+tasks.length+" TOTAL";
 $("#all-count").textContent=tasks.length;$("#open-count").textContent=open;$("#done-count").textContent=done;
 $("#clear-done").disabled=done===0;
 document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)));
 const visible=tasks.filter(t=>filter==="all"||(filter==="open"&&!t.done)||(filter==="done"&&t.done));
 const list=$("#task-list");list.replaceChildren();$("#empty").hidden=visible.length>0;
 if(!visible.length){$("#empty").textContent=tasks.length===0?"Nothing on the page yet. Add the first thing you need to do.":filter==="open"?"No open tasks. That part of the list is clear.":"No finished tasks in this view."}
 visible.forEach(task=>{
  const row=document.createElement("li");row.className="task-row"+(task.done?" completed":"");row.dataset.id=task.id;
  const check=document.createElement("input");check.type="checkbox";check.checked=task.done;check.setAttribute("aria-label",(task.done?"Reopen: ":"Mark complete: ")+task.text);check.dataset.action="toggle";
  const text=document.createElement("span");text.className="task-text";text.textContent=task.text;
  const date=document.createElement("time");date.className="task-date";date.textContent=task.created?new Date(task.created).toLocaleDateString(undefined,{day:"numeric",month:"short"}):"";
  const remove=document.createElement("button");remove.type="button";remove.className="delete";remove.textContent="Remove";remove.dataset.action="delete";remove.setAttribute("aria-label","Remove "+task.text);
  row.append(check,text,date,remove);list.append(row);
 });
}
$("#task-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#task-input"),text=input.value.trim();if(!text){input.focus();return}tasks.unshift({id:globalThis.crypto?.randomUUID?.()||String(Date.now())+"-"+Math.random().toString(36).slice(2),text,done:false,created:new Date().toISOString()});save();filter="all";input.value="";announce("Added to the register.");render();input.focus()});
$("#task-list").addEventListener("change",e=>{if(e.target.dataset.action!=="toggle")return;const row=e.target.closest("[data-id]"),task=tasks.find(t=>t.id===row?.dataset.id);if(!task)return;task.done=e.target.checked;save();render()});
$("#task-list").addEventListener("click",e=>{const button=e.target.closest('[data-action="delete"]');if(!button)return;const id=button.closest("[data-id]")?.dataset.id;tasks=tasks.filter(t=>t.id!==id);save();announce("Task removed.");render()});
document.querySelector(".filters").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(!button)return;filter=button.dataset.filter;render()});
$("#clear-done").addEventListener("click",()=>{tasks=tasks.filter(t=>!t.done);save();announce("Finished tasks cleared.");render()});
$("#today").textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());
$("#year").textContent=new Date().getFullYear();read();render();