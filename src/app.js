(() => {
"use strict";
const $ = (selector) => document.querySelector(selector);
const canvas = $("#logoCanvas");
const ctx = canvas.getContext("2d");
const state = { width:1000, height:700, background:"#ffffff", objects:[], selectedId:null };
const history = [], future = [];
let nextId=1, dragging=null, propertySnapshotPending=false, toastTimer=null;
const fields = {
 name:$("#propName"), x:$("#propX"), y:$("#propY"), w:$("#propW"), h:$("#propH"),
 fill:$("#propFill"), stroke:$("#propStroke"), strokeWidth:$("#propStrokeWidth"),
 text:$("#propText"), font:$("#propFont"), fontSize:$("#propFontSize"),
 fontWeight:$("#propFontWeight"), align:$("#propAlign"), opacity:$("#propOpacity")
};
const clone = (value) => JSON.parse(JSON.stringify(value));
const selected = () => state.objects.find((item) => item.id===state.selectedId) || null;
const makeId = () => "obj-"+(nextId++);
function refreshNextId(){
 const ids=state.objects.map((item)=>{const match=/^obj-(\d+)$/.exec(String(item.id||""));return match?Number(match[1]):0;});
 nextId=Math.max(nextId,state.objects.length+1,...ids,1);
}
function notify(message){
 const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
 clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}
function snapshot(){
 history.push(clone(state)); if(history.length>60) history.shift();
 future.length=0; updateHistoryButtons();
}
function restore(target){
 state.width=target.width; state.height=target.height; state.background=target.background;
 state.objects=clone(target.objects); state.selectedId=target.selectedId;
 refreshNextId();
 syncCanvasControls(); render();
}
function undo(){
 if(!history.length)return; future.push(clone(state)); restore(history.pop());
 updateHistoryButtons(); notify("آخرین تغییر برگشت داده شد.");
}
function redo(){
 if(!future.length)return; history.push(clone(state)); restore(future.pop());
 updateHistoryButtons(); notify("تغییر دوباره اعمال شد.");
}
function updateHistoryButtons(){
 $("#undoBtn").disabled=history.length===0; $("#redoBtn").disabled=future.length===0;
}
function roundRect(x,y,width,height,radius){
 const r=Math.min(radius,width/2,height/2); ctx.beginPath(); ctx.moveTo(x+r,y);
 ctx.arcTo(x+width,y,x+width,y+height,r); ctx.arcTo(x+width,y+height,x,y+height,r);
 ctx.arcTo(x,y+height,x,y,r); ctx.arcTo(x,y,x+width,y,r); ctx.closePath();
}
function starPath(radiusOuter,radiusInner){
 ctx.beginPath();
 for(let i=0;i<10;i++){
  const radius=i%2===0?radiusOuter:radiusInner, angle=-Math.PI/2+i*Math.PI/5;
  const x=Math.cos(angle)*radius, y=Math.sin(angle)*radius;
  if(i===0)ctx.moveTo(x,y); else ctx.lineTo(x,y);
 }
 ctx.closePath();
}
function drawObject(item){
 ctx.save(); ctx.translate(item.x+item.w/2,item.y+item.h/2);
 ctx.rotate((item.rotation||0)*Math.PI/180);
 ctx.globalAlpha=(item.opacity==null?100:item.opacity)/100;
 ctx.fillStyle=item.fill||"#7257e8"; ctx.strokeStyle=item.stroke||"#202033";
 ctx.lineWidth=Number(item.strokeWidth)||0;
 if(item.type==="text"){
  ctx.fillStyle=item.fill||"#202033";
  ctx.font=(item.fontWeight||"700")+" "+(item.fontSize||72)+"px "+(item.fontFamily||"Arial");
  ctx.textAlign=item.align||"center"; ctx.textBaseline="middle";
  const lines=String(item.text||"").split("\n"), lineHeight=(item.fontSize||72)*1.18;
  const startY=-((lines.length-1)*lineHeight)/2;
  lines.forEach((line,index)=>{
   let x=0; if(item.align==="left")x=-item.w/2; if(item.align==="right")x=item.w/2;
   ctx.fillText(line,x,startY+index*lineHeight,item.w);
  });
 }else if(item.type==="rect"){
  roundRect(-item.w/2,-item.h/2,item.w,item.h,Math.min(24,item.w*.08,item.h*.08));
  if(item.fill!=="transparent")ctx.fill(); if(ctx.lineWidth>0)ctx.stroke();
 }else if(item.type==="circle"){
  ctx.beginPath(); ctx.ellipse(0,0,item.w/2,item.h/2,0,0,Math.PI*2);
  if(item.fill!=="transparent")ctx.fill(); if(ctx.lineWidth>0)ctx.stroke();
 }else if(item.type==="triangle"){
  ctx.beginPath(); ctx.moveTo(0,-item.h/2); ctx.lineTo(item.w/2,item.h/2);
  ctx.lineTo(-item.w/2,item.h/2); ctx.closePath();
  if(item.fill!=="transparent")ctx.fill(); if(ctx.lineWidth>0)ctx.stroke();
 }else if(item.type==="star"){
  starPath(Math.min(item.w,item.h)/2,Math.min(item.w,item.h)/4.4);
  if(item.fill!=="transparent")ctx.fill(); if(ctx.lineWidth>0)ctx.stroke();
 }
 ctx.restore();
}
function render(){
 canvas.width=state.width; canvas.height=state.height;
 ctx.clearRect(0,0,state.width,state.height); ctx.fillStyle=state.background;
 ctx.fillRect(0,0,state.width,state.height); state.objects.forEach(drawObject);
 const item=selected();
 if(item){
  ctx.save(); ctx.translate(item.x+item.w/2,item.y+item.h/2);
  ctx.rotate((item.rotation||0)*Math.PI/180); ctx.strokeStyle="#7b5de7";
  ctx.lineWidth=Math.max(1.5,state.width/650); ctx.setLineDash([8,6]);
  ctx.strokeRect(-item.w/2-5,-item.h/2-5,item.w+10,item.h+10);
  ctx.setLineDash([]); ctx.fillStyle="#7b5de7"; ctx.beginPath();
  ctx.arc(item.w/2+5,item.h/2+5,5,0,Math.PI*2); ctx.fill(); ctx.restore();
 }
 $("#canvasDimensions").textContent=state.width+" × "+state.height;
 $("#stageDimensions").textContent=state.width+" × "+state.height+" px";
 $("#projectName").textContent=window.logoProjectName||"پروژه بدون عنوان";
 $("#selectionStatus").textContent=item?"انتخاب‌شده: "+item.name:"هیچ عنصری انتخاب نشده است";
 $("#emptySelection").classList.toggle("hidden",Boolean(item));
 $("#properties").classList.toggle("hidden",!item);
 $("#textProperties").classList.toggle("hidden",!item||item.type!=="text");
 renderLayers(); if(item)syncProperties(item);
}
function safeColor(value,fallback){
 return /^#[0-9a-f]{6}$/i.test(value||"")?value:fallback;
}
function syncProperties(item){
 const set=(field,value)=>{if(document.activeElement!==field)field.value=value;};
 set(fields.name,item.name||""); set(fields.x,Math.round(item.x)); set(fields.y,Math.round(item.y));
 set(fields.w,Math.round(item.w)); set(fields.h,Math.round(item.h));
 set(fields.fill,safeColor(item.fill,"#7257e8")); set(fields.stroke,safeColor(item.stroke,"#202033"));
 set(fields.strokeWidth,item.strokeWidth||0); set(fields.text,item.text||"");
 set(fields.font,item.fontFamily||"Arial"); set(fields.fontSize,item.fontSize||72);
 set(fields.fontWeight,item.fontWeight||"700"); set(fields.align,item.align||"center");
 set(fields.opacity,item.opacity==null?100:item.opacity);
 $("#opacityValue").textContent=(item.opacity==null?100:item.opacity)+"٪";
}
function renderLayers(){
 const list=$("#layersList"); list.textContent=""; $("#layerCount").textContent=String(state.objects.length);
 if(!state.objects.length){
  const empty=document.createElement("div"); empty.className="layers-empty";
  empty.textContent="لایه‌ای وجود ندارد."; list.appendChild(empty); return;
 }
 state.objects.slice().reverse().forEach((item)=>{
  const button=document.createElement("button"); button.type="button";
  button.className="layer-item"+(item.id===state.selectedId?" selected":"");
  const kind=document.createElement("span"); kind.className="layer-kind";
  const iconId=item.type==="text"?"i-type":item.type==="circle"?"i-circle":item.type==="star"?"i-star":item.type==="triangle"?"i-triangle":"i-rect";
  kind.innerHTML='<svg class="icon" aria-hidden="true"><use href="#'+iconId+'"></use></svg>';
  const name=document.createElement("span"); name.className="layer-name"; name.textContent=item.name||item.type;
  button.append(kind,name); button.addEventListener("click",()=>{state.selectedId=item.id;render();});
  list.appendChild(button);
 });
}
function syncCanvasControls(){
 $("#backgroundColor").value=safeColor(state.background,"#ffffff");
 $("#canvasWidth").value=state.width; $("#canvasHeight").value=state.height;
}
function addObject(type){
 snapshot();
 const item={type,id:makeId(),name:type==="text"?"متن جدید":"شکل جدید",
  x:state.width/2-130,y:state.height/2-75,w:260,h:150,
  fill:type==="text"?"#25213b":"#8c6cf0",stroke:"#29243d",strokeWidth:0,
  opacity:100,rotation:0,text:"نام برند",fontFamily:"Arial",fontSize:72,fontWeight:"700",align:"center"};
 if(type==="circle"){item.w=150;item.h=150;item.name="دایره";}
 if(type==="star"){item.w=145;item.h=145;item.name="ستاره";item.fill="#e5b95f";}
 if(type==="triangle"){item.name="مثلث";item.fill="#55b8a5";}
 if(type==="rect")item.name="مستطیل";
 state.objects.push(item); state.selectedId=item.id; render();
}
function changeSelected(property,value){
 const item=selected(); if(!item)return;
 item[property]=value; if(property==="name"&&!String(value).trim())item.name="بدون نام";
 render();
}
function bindField(input,property,parser){
 input.addEventListener("focus",()=>{
  if(!propertySnapshotPending){snapshot();propertySnapshotPending=true;}
 });
 input.addEventListener("input",()=>{
  const value=parser?parser(input.value):input.value; changeSelected(property,value);
  if(property==="opacity")$("#opacityValue").textContent=value+"٪";
 });
 input.addEventListener("blur",()=>{propertySnapshotPending=false;});
}
bindField(fields.name,"name");
["x","y","w","h","strokeWidth","fontSize"].forEach((key)=>{
 bindField(fields[key],key,(value)=>Math.max(key==="w"||key==="h"||key==="fontSize"?1:0,Number(value)||0));
});
["fill","stroke","text","fontFamily","fontWeight","align"].forEach((key)=>bindField(fields[key],key));
bindField(fields.opacity,"opacity",(value)=>Math.max(10,Math.min(100,Number(value)||100)));

function pointerPosition(event){
 const rect=canvas.getBoundingClientRect();
 return {x:(event.clientX-rect.left)*(state.width/rect.width),y:(event.clientY-rect.top)*(state.height/rect.height)};
}
function hitTest(point){
 for(let i=state.objects.length-1;i>=0;i--){
  const item=state.objects[i];
  if(point.x>=item.x-6&&point.x<=item.x+item.w+6&&point.y>=item.y-6&&point.y<=item.y+item.h+6)return item;
 }
 return null;
}
canvas.addEventListener("pointerdown",(event)=>{
 const point=pointerPosition(event), hit=hitTest(point); state.selectedId=hit?hit.id:null;
 if(hit){snapshot();dragging={id:hit.id,startX:point.x,startY:point.y,originX:hit.x,originY:hit.y};canvas.setPointerCapture(event.pointerId);}
 render();
});
canvas.addEventListener("pointermove",(event)=>{
 if(!dragging)return; const point=pointerPosition(event);
 const item=state.objects.find((object)=>object.id===dragging.id); if(!item)return;
 item.x=Math.round(dragging.originX+point.x-dragging.startX);
 item.y=Math.round(dragging.originY+point.y-dragging.startY); render();
});
function stopDragging(){dragging=null;}
canvas.addEventListener("pointerup",stopDragging);
canvas.addEventListener("pointercancel",stopDragging);
canvas.addEventListener("lostpointercapture",stopDragging);

document.querySelectorAll("[data-add]").forEach((button)=>{
 button.addEventListener("click",()=>{
  document.querySelectorAll("[data-add]").forEach((tool)=>tool.classList.toggle("active",tool===button));
  addObject(button.dataset.add);
 });
});
$("#duplicateBtn").addEventListener("click",()=>{
 const item=selected(); if(!item)return notify("ابتدا یک عنصر انتخاب کنید.");
 snapshot(); const duplicate=clone(item); duplicate.id=makeId(); duplicate.name=(item.name||"عنصر")+" - کپی";
 duplicate.x+=24;duplicate.y+=24;state.objects.push(duplicate);state.selectedId=duplicate.id;render();
});
function deleteSelected(){
 if(!selected())return; snapshot(); state.objects=state.objects.filter((item)=>item.id!==state.selectedId);
 state.selectedId=null; render();
}
$("#deleteBtn").addEventListener("click",deleteSelected);
function moveLayer(direction){
 const index=state.objects.findIndex((item)=>item.id===state.selectedId),target=index+direction;
 if(index<0||target<0||target>=state.objects.length)return;
 snapshot();const moved=state.objects.splice(index,1)[0];state.objects.splice(target,0,moved);render();
}
$("#layerUpBtn").addEventListener("click",()=>moveLayer(1));
$("#layerDownBtn").addEventListener("click",()=>moveLayer(-1));
$("#undoBtn").addEventListener("click",undo);
$("#redoBtn").addEventListener("click",redo);
$("#backgroundColor").addEventListener("input",(event)=>{
 if(!event.target.dataset.started){snapshot();event.target.dataset.started="1";}
 state.background=event.target.value;render();
});
$("#backgroundColor").addEventListener("change",(event)=>{delete event.target.dataset.started;});
$("#applyCanvasSizeBtn").addEventListener("click",()=>{
 const width=Math.max(200,Math.min(3000,Number($("#canvasWidth").value)||1000));
 const height=Math.max(200,Math.min(3000,Number($("#canvasHeight").value)||700));
 snapshot();state.width=width;state.height=height;render();notify("اندازه بوم تغییر کرد.");
});
function downloadBlob(blob,filename){
 const url=URL.createObjectURL(blob),link=document.createElement("a");
 link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function cleanFilename(value){
 return String(value||"logo-maker-project").toLowerCase().replace(/[^a-z0-9-_]+/g,"-").replace(/^-+|-+$/g,"")||"logo-maker-project";
}
function projectData(){
 return {app:"Logo Maker Pro",schemaVersion:1,savedAt:new Date().toISOString(),width:state.width,height:state.height,background:state.background,objects:state.objects};
}
function saveProject(download){
 const data=JSON.stringify(projectData(),null,2); let stored=true;
 try{localStorage.setItem("logo-maker-pro-project",data);}catch(error){stored=false;}
 if(download)downloadBlob(new Blob([data],{type:"application/json"}),cleanFilename(window.logoProjectName)+".json");
 notify(download?"فایل پروژه دانلود شد.":stored?"پروژه در مرورگر ذخیره شد.":"ذخیره محلی در دسترس نیست؛ از دانلود JSON استفاده کنید.");
}
$("#saveProjectBtn").addEventListener("click",()=>saveProject(false));
$("#downloadProjectBtn").addEventListener("click",()=>saveProject(true));
$("#openProjectBtn").addEventListener("click",()=>$("#projectFileInput").click());
$("#projectFileInput").addEventListener("change",async(event)=>{
 const file=event.target.files&&event.target.files[0];if(!file)return;
 try{
  const parsed=JSON.parse(await file.text());
  if(!parsed||!Array.isArray(parsed.objects)||!Number.isFinite(parsed.width)||!Number.isFinite(parsed.height))throw new Error("invalid project");
  snapshot();state.width=Math.max(200,Math.min(3000,parsed.width));state.height=Math.max(200,Math.min(3000,parsed.height));
  state.background=safeColor(parsed.background,"#ffffff");
  state.objects=parsed.objects.filter((item)=>item&&typeof item==="object"&&["text","rect","circle","triangle","star"].includes(item.type)).map((item)=>({...item,id:item.id||makeId()}));
  refreshNextId(); state.selectedId=null;window.logoProjectName=file.name.replace(/\.json$/i,"");
  syncCanvasControls();render();notify("پروژه با موفقیت باز شد.");
 }catch(error){notify("فایل پروژه معتبر نیست یا قابل خواندن نیست.");}
 event.target.value="";
});
$("#newProjectBtn").addEventListener("click",()=>{
 if(state.objects.length&&!window.confirm("پروژه فعلی پاک شود؟ اگر ذخیره نکرده‌اید، ابتدا ذخیره کنید."))return;
 snapshot();state.objects=[];state.selectedId=null;state.background="#ffffff";state.width=1000;state.height=700;
 window.logoProjectName="پروژه بدون عنوان";syncCanvasControls();render();notify("پروژه جدید آماده است.");
});
function escapeXml(value){
 return String(value).replace(/[&<>"']/g,(char)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[char]));
}
function objectToSvg(item){
 const transform="translate("+(item.x+item.w/2)+" "+(item.y+item.h/2)+") rotate("+(item.rotation||0)+")";
 const fill=safeColor(item.fill,"#7257e8"),stroke=safeColor(item.stroke,"#202033");
 const strokeAttr=Number(item.strokeWidth)>0?' stroke="'+escapeXml(stroke)+'" stroke-width="'+Number(item.strokeWidth)+'"':"";
 const opacity=(item.opacity==null?100:item.opacity)/100;let shape="";
 if(item.type==="rect")shape='<rect x="'+(-item.w/2)+'" y="'+(-item.h/2)+'" width="'+item.w+'" height="'+item.h+'" rx="12" fill="'+escapeXml(fill)+'"'+strokeAttr+'/>';
 if(item.type==="circle")shape='<ellipse cx="0" cy="0" rx="'+(item.w/2)+'" ry="'+(item.h/2)+'" fill="'+escapeXml(fill)+'"'+strokeAttr+'/>';
 if(item.type==="triangle")shape='<polygon points="0,'+(-item.h/2)+' '+(item.w/2)+','+(item.h/2)+' '+(-item.w/2)+','+(item.h/2)+'" fill="'+escapeXml(fill)+'"'+strokeAttr+'/>';
 if(item.type==="star"){
  const points=[],outer=Math.min(item.w,item.h)/2,inner=outer/2.2;
  for(let i=0;i<10;i++){const radius=i%2===0?outer:inner,angle=-Math.PI/2+i*Math.PI/5;points.push((Math.cos(angle)*radius).toFixed(2)+","+(Math.sin(angle)*radius).toFixed(2));}
  shape='<polygon points="'+points.join(" ")+'" fill="'+escapeXml(fill)+'"'+strokeAttr+'/>';
 }
 if(item.type==="text"){
  const lines=String(item.text||"").split("\n"),lineHeight=item.fontSize||72;
  const start=-((lines.length-1)*lineHeight*1.18)/2,anchor=item.align==="left"?"start":item.align==="right"?"end":"middle";
  const x=item.align==="left"?-item.w/2:item.align==="right"?item.w/2:0;
  const tspans=lines.map((line,index)=>'<tspan x="'+x+'" y="'+(start+index*lineHeight*1.18)+'">'+escapeXml(line)+'</tspan>').join("");
  shape='<text text-anchor="'+anchor+'" dominant-baseline="middle" font-family="'+escapeXml(item.fontFamily||"Arial")+'" font-size="'+lineHeight+'" font-weight="'+escapeXml(item.fontWeight||"700")+'" fill="'+escapeXml(fill)+'">'+tspans+"</text>";
 }
 return '<g transform="'+transform+'" opacity="'+opacity+'">'+shape+"</g>";
}
$("#exportSvgBtn").addEventListener("click",()=>{
 const contents=state.objects.map(objectToSvg).join("");
 const svg='<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="'+state.width+'" height="'+state.height+'" viewBox="0 0 '+state.width+" "+state.height+'"><rect width="100%" height="100%" fill="'+state.background+'"/>'+contents+"</svg>";
 downloadBlob(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}),cleanFilename(window.logoProjectName)+".svg");
 notify("خروجی برداری SVG آماده شد.");
});
$("#exportPngBtn").addEventListener("click",()=>{
 const item=selected();state.selectedId=null;render();
 canvas.toBlob((blob)=>{
  if(blob)downloadBlob(blob,cleanFilename(window.logoProjectName)+".png");else notify("ساخت فایل PNG ناموفق بود.");
  state.selectedId=item?item.id:null;render();
 },"image/png");
});
document.addEventListener("keydown",(event)=>{
 const target=event.target,typing=target&&["INPUT","TEXTAREA","SELECT"].includes(target.tagName);
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="z"){event.preventDefault();undo();return;}
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="y"){event.preventDefault();redo();return;}
 if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="s"){event.preventDefault();saveProject(false);return;}
 if(!typing&&(event.key==="Delete"||event.key==="Backspace")){event.preventDefault();deleteSelected();}
 if(event.key==="Escape"){state.selectedId=null;render();}
});
try{
 const saved=localStorage.getItem("logo-maker-pro-project");
 if(saved){
  const parsed=JSON.parse(saved);
  if(parsed&&Array.isArray(parsed.objects)){
   state.width=Math.max(200,Math.min(3000,parsed.width||1000));state.height=Math.max(200,Math.min(3000,parsed.height||700));
   state.background=safeColor(parsed.background,"#ffffff");
   state.objects=parsed.objects.filter((item)=>item&&["text","rect","circle","triangle","star"].includes(item.type));
   refreshNextId();window.logoProjectName="پروژه ذخیره‌شده";
  }
 }
}catch(error){/* Ignore damaged local drafts and start clean. */}
syncCanvasControls();updateHistoryButtons();render();
})();