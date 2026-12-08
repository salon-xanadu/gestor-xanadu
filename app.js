
/* ===== CAPA DE DATOS: aquí se conecta su base de datos =====
   Hoy guarda en el navegador. Para su base, reemplace load() y save()
   por llamadas a su API (fetch a su servidor) sin tocar el resto. */
const SB_URL=(window.XANADU||{}).url||'',SB_KEY=(window.XANADU||{}).key||''; // se configuran en js/config.js
let sb=null,sbErr='';try{if(SB_URL&&SB_KEY){if(window.supabase)sb=supabase.createClient(SB_URL,SB_KEY);else sbErr='No cargó la librería de Supabase.'}}catch(e){sbErr=e.message}
function setStatus(k,m){const el=document.getElementById('st');if(!el)return;el.className='st '+k;el.textContent=k=='ok'?'Conectado a Supabase':k=='error'?'Error de Supabase: '+(m||''):'Modo local: sin base de datos'}
const DB={key:'xanadu-v1',
 load(){try{return JSON.parse(localStorage.getItem(this.key))}catch(e){return null}},
 save(s){try{localStorage.setItem(this.key,JSON.stringify(s))}catch(e){}
  if(sb)sb.from('xanadu_state').upsert({id:'main',data:s}).then(r=>setStatus(r.error?'error':'ok',r.error&&r.error.message))},
 async pull(){if(!sb)return null;const r=await sb.from('xanadu_state').select('data').eq('id','main').maybeSingle();if(r.error){setStatus('error',r.error.message);return null}setStatus('ok');return r.data?r.data.data:null}};
const IC={cot:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',evs:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',gan:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',ok:'<path d="M5 12l5 5L20 7"/>',money:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',box:'<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
const I=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const HERO={cot:['Cotiza un evento inolvidable','Arma el paquete con el cliente y deja el documento listo para imprimir.'],cal:['Calendario','Fechas libres y apartadas de un vistazo.'],evs:['Eventos y pagos','Contratos, abonos, recibos y proveedores en un solo lugar.'],gan:['Ganancias','Lo vendido, lo cobrado y lo que realmente te queda.']};
const hero=()=>{const h=HERO[tab]||[];return `<div class="ph"><h1>${tab=='ini'?'Hola, '+esc(who):h[0]}</h1><p>${tab=='ini'?'Esto es lo que necesita tu atención hoy.':h[1]}</p></div>`};

const CAT=[['salon','Salón de eventos',15000,'evento'],['mob','Mobiliario básico',3000,'evento'],['mesa','Mesa principal',1500,'evento'],['mes','Servicio de meseros',100,'persona'],['dec','Decoraciones',2500,'evento'],['vaj','Vajilla',25,'persona'],['banq','Banquetería',180,'persona'],['snk','Carrito de snacks',1200,'evento'],['man','Mantelería',20,'persona'],['let','Letras gigantes',1800,'evento']].map(([id,name,price,per])=>({id,name,price,per}));
const ST={Cotizado:'#b8901f',Apartado:'#6B4F9E',Pagado:'#0F5E4D',Realizado:'#7a8a85',Cancelado:'#b23a48'};
const $=s=>document.querySelector(s),esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $m=n=>'$'+(Math.round(n*100)/100).toLocaleString('es-MX');
const fd=d=>d?new Date(d+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}):'por definir';
let S=DB.load();
const lines=(ids,g,cat)=>ids.map(id=>{const c=cat.find(x=>x.id==id),q=c.per=='persona'?g:1;return{name:c.name,qty:q,unit:c.price,sub:q*c.price}});
const sub=l=>l.reduce((a,x)=>a+x.sub,0),tot=e=>sub(e.lines)*(1-e.disc/100),paid=e=>e.pays.reduce((a,x)=>a+x.a,0),pc=e=>e.provs.reduce((a,x)=>a+x.c,0);
if(!S){S={cat:CAT,n:3,ev:[
 {id:1,client:'María López',phone:'5512345678',date:'2026-12-12',type:'XV años',guests:150,status:'Apartado',disc:0,lines:lines(['salon','mob','mesa','man'],150,CAT),pays:[{d:'2026-11-20',a:10000,n:'Anticipo'}],provs:[{n:'DJ Sonido Pro',c:4000,paid:false}]},
 {id:2,client:'Carlos Ruiz',phone:'5598765432',date:'2026-12-20',type:'Boda',guests:200,status:'Cotizado',disc:5,lines:lines(['salon','mob','banq','mes'],200,CAT),pays:[],provs:[]}]};}
const save=()=>DB.save(S);
const LG='assets/logo.webp';
Object.assign(IC,{ini:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',pro:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 20a7 7 0 0 0-3-5.7"/>',con:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',ctr:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>'});
Object.assign(HERO,{pro:['Prospectos de redes','Quién preguntó, por dónde llegó y en qué quedó.'],con:['Contenido de redes','Planea qué publicar y cuándo, y guarda tus ideas.'],ctr:['Contrato','Redáctalo a tu manera; se llena solo con los datos de cada evento.']});
const CT0=`CONTRATO DE RENTA DE SALÓN

Que celebran Salón Xanadú (“el Salón”) y {{cliente}} (“el Cliente”), para un evento de tipo {{tipo}} el día {{fecha}}, con {{invitados}} invitados.

SERVICIOS CONTRATADOS
{{servicios}}

PRECIO Y FORMA DE PAGO
El total del evento es {{total}}. Se recibe un anticipo de {{anticipo}} y el saldo de {{saldo}} se liquida antes del evento.

CLÁUSULAS
1. El apartado de la fecha se confirma con el primer pago y no es reembolsable.
2. El Cliente responde por los daños al inmueble y al mobiliario durante el evento.
3. El horario y las reglas de uso del salón se acuerdan por escrito con el Salón.

Teléfono del Cliente: {{telefono}}`;
function fix(){S.posts=S.posts||[];S.leads=S.leads||[];S.contract=S.contract||CT0}fix();
let who='equipo',role='admin',tab='ini',sel=null,mo=new Date();mo.setDate(1);
let Q={client:'',phone:'',date:'',type:'XV años',guests:100,sel:['salon'],disc:0,adv:0};
const adm=()=>role=='admin';
const TABS=()=>[['ini','Inicio'],['cot','Cotizador'],['cal','Calendario'],['evs','Eventos y pagos'],['pro','Prospectos'],['con','Contenido'],['ctr','Contrato'],...(adm()?[['gan','Ganancias']]:[])];
function go(t,id){document.body.classList.remove('open');tab=t;if(id)sel=id;render();scrollTo(0,0)}
function render(){
 $('#nav').innerHTML=TABS().map(([k,n])=>`<button class="${tab==k?'on':''}" onclick="go('${k}')">${I(k)}${n}</button>`).join('');
 $('#main').innerHTML=hero()+{ini:vIni,cot:vCot,cal:vCal,evs:vEvs,pro:vPro,con:vCon,ctr:vCtr,gan:vGan}[tab]();if(tab=='cot')calc();}
/* ---- Cotizador ---- */
const qLines=()=>lines(Q.sel,+Q.guests||0,S.cat),qEv=()=>({id:'—',client:Q.client||'(sin nombre)',phone:Q.phone,date:Q.date,type:Q.type,guests:+Q.guests||0,lines:qLines(),disc:+Q.disc||0,pays:Q.adv>0?[{d:'',a:+Q.adv,n:'Anticipo'}]:[],provs:[]});

function vIni(){const t=new Date().toISOString().slice(0,10),act=S.ev.filter(e=>e.status!='Cancelado'),
 up=act.filter(e=>e.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5),
 pend=act.filter(e=>e.status!='Cotizado'&&tot(e)-paid(e)>0.5),
 mes=act.filter(e=>e.date.slice(0,7)==t.slice(0,7)),
 fol=S.leads.filter(l=>['Nuevo','Contactado','Visita agendada'].includes(l.s)),
 pub=S.posts.filter(p=>p.s=='Programado'&&p.d>=t).sort((a,b)=>a.d.localeCompare(b.d)).slice(0,5);
 const row=(a,b,c,g)=>`<div class="ev" onclick="${g}"><span><b>${esc(a)}</b><br><span class="note">${b}</span></span>${c||''}</div>`,
 empty=m=>`<p class="note">${m}</p>`;
 return `<div class="stats"><div class="stat s2">${I('cal')}<b>${mes.length}</b><span>Eventos este mes</span></div><div class="stat s3">${I('money')}<b>${$m(pend.reduce((a,e)=>a+tot(e)-paid(e),0))}</b><span>Por cobrar</span></div><div class="stat s4">${I('pro')}<b>${fol.length}</b><span>Prospectos por atender</span></div><div class="stat s1">${I('con')}<b>${pub.length}</b><span>Publicaciones programadas</span></div></div>
<div class="card"><h2>Próximos eventos</h2>${up.map(e=>row(e.client,fd(e.date)+' · '+esc(e.type)+' · '+e.guests+' invitados',`<span class="pill" style="background:${ST[e.status]};align-self:center">${e.status}</span>`,`go('evs',${e.id})`)).join('')||empty('No hay eventos próximos.')}</div>
<div class="card"><h2>Pagos pendientes</h2>${pend.map(e=>row(e.client,fd(e.date),`<b style="align-self:center">${$m(tot(e)-paid(e))}</b>`,`go('evs',${e.id})`)).join('')||empty('Ningún evento tiene saldo pendiente.')}</div>
<div class="card"><h2>Prospectos por atender</h2>${fol.slice(0,5).map(l=>row(l.n,l.net+' · '+l.s+(l.f?' · llamar el '+fd(l.f):''),'',"go('pro')")).join('')||empty('No hay prospectos pendientes.')}</div>
<div class="card"><h2>Próximas publicaciones</h2>${pub.map(p=>row(p.t,fd(p.d)+' · '+p.net,'',"go('con')")).join('')||empty('No hay publicaciones programadas.')}</div>`}

function vCot(){return `<div class="card"><h2>Nueva cotización</h2><div class="g">
<div><label>Cliente</label><input value="${esc(Q.client)}" oninput="Q.client=this.value"></div>
<div><label>Teléfono</label><input value="${esc(Q.phone)}" oninput="Q.phone=this.value"></div>
<div><label>Fecha del evento</label><input type="date" value="${Q.date}" oninput="Q.date=this.value"></div>
<div><label>Tipo de evento</label><select onchange="Q.type=this.value">${['XV años','Boda','Cumpleaños','Bautizo','Graduación','Otro'].map(t=>`<option ${t==Q.type?'selected':''}>${t}</option>`).join('')}</select></div>
<div><label>Invitados</label><input type="number" min="1" value="${Q.guests}" oninput="Q.guests=this.value;calc()"></div></div>
<h3>Paquete</h3><div class="row"><button class="btn o" onclick="pk(['salon'])">Solo salón</button><button class="btn o" onclick="pk(['salon','mob'])">Salón + mobiliario</button><button class="btn o" onclick="pk(['salon','mob','mesa','man','vaj'])">Salón + mobiliario + mantelería</button></div>
<h3>Servicios${adm()?'':' <span class="note">(solo el administrador cambia precios)</span>'}</h3>
${S.cat.map(c=>`<div class="it"><input type="checkbox" ${Q.sel.includes(c.id)?'checked':''} onchange="tg('${c.id}')"><span>${c.name}</span><span><input type="number" value="${c.price}" ${adm()?'':'disabled'} onchange="cp('${c.id}',this.value)" aria-label="Precio"><span class="note">por ${c.per}</span></span><span class="s" id="s_${c.id}"></span></div>`).join('')}
<div class="g" style="margin-top:12px"><div><label>Descuento % ${adm()?'':'(máx. 10 sin autorización)'}</label><input type="number" min="0" value="${Q.disc}" oninput="Q.disc=this.value;calc()"></div><div><label>Anticipo</label><input type="number" min="0" value="${Q.adv}" oninput="Q.adv=this.value;calc()"></div></div>
<div id="qt" style="margin-top:12px"></div>
<div class="row" style="margin-top:12px"><button class="btn p" onclick="showDoc('cot',qEv())">${I('print')}Imprimir cotización</button><button class="btn" onclick="saveQ()">${I('ok')}Guardar como evento</button></div></div>`}
function pk(a){Q.sel=a;render()}
function tg(id){Q.sel=Q.sel.includes(id)?Q.sel.filter(x=>x!=id):[...Q.sel,id];calc()}
function cp(id,v){S.cat.find(c=>c.id==id).price=+v||0;save();calc()}
function calc(){if(!adm()&&Q.disc>10)Q.disc=10;const e=qEv();
 S.cat.forEach(c=>{const l=e.lines.find(x=>x.name==c.name),el=$('#s_'+c.id);if(el)el.textContent=l?$m(l.sub):''});
 const t=tot(e);$('#qt').innerHTML=`<div class="tot"><span>Subtotal</span><span>${$m(sub(e.lines))}</span></div><div class="tot"><span>Descuento (${e.disc}%)</span><span>−${$m(sub(e.lines)-t)}</span></div><div class="tot b"><span>Total</span><span>${$m(t)}</span></div><div class="tot"><span>Anticipo</span><span>${$m(+Q.adv||0)}</span></div><div class="tot"><span>Saldo</span><span>${$m(t-(+Q.adv||0))}</span></div>`}
function saveQ(){if(!Q.client||!Q.date){alert&&0;toast('Falta el nombre del cliente y la fecha.');return}
 if(S.ev.some(e=>e.date==Q.date&&e.status!='Cancelado'&&e.status!='Cotizado')){toast('Esa fecha ya está apartada.');return}
 const e=qEv();e.id=S.n++;e.status=e.pays.length?'Apartado':'Cotizado';e.pays.forEach(p=>p.d=new Date().toISOString().slice(0,10));S.ev.push(e);save();
 Q={client:'',phone:'',date:'',type:'XV años',guests:100,sel:['salon'],disc:0,adv:0};go('evs',e.id)}
function toast(m){const t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;bottom:30px;transform:translateX(-50%);background:#6B4F9E;color:#fff;padding:10px 18px;border-radius:20px;z-index:30';document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
/* ---- Calendario ---- */
function vCal(){const y=mo.getFullYear(),m=mo.getMonth(),off=(mo.getDay()+6)%7,n=new Date(y,m+1,0).getDate();
 let c=['L','M','M','J','V','S','D'].map(d=>`<div class="h">${d}</div>`).join('')+'<div style="background:none"></div>'.repeat(off);
 for(let d=1;d<=n;d++){const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  c+=`<div><b>${d}</b>${S.ev.filter(e=>e.date==k&&e.status!='Cancelado').map(e=>`<span class="chip" style="background:${ST[e.status]}" onclick="go('evs',${e.id})">${esc(e.client)}</span>`).join('')}</div>`}
 return `<div class="card"><div class="row" style="justify-content:space-between"><button class="btn o" onclick="mv(-1)">‹</button><h2 style="margin:0">${mo.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</h2><button class="btn o" onclick="mv(1)">›</button></div><div class="cal" style="margin-top:12px">${c}</div>
 <p class="note">${Object.entries(ST).map(([k,v])=>`<span class="pill" style="background:${v}">${k}</span>`).join(' ')} Los días sin etiqueta están libres.</p></div>`}
function mv(d){mo.setMonth(mo.getMonth()+d);render()}
/* ---- Eventos, pagos, proveedores ---- */
function vEvs(){const L=[...S.ev].sort((a,b)=>a.date.localeCompare(b.date));
 const list=`<div class="card"><h2>Eventos</h2>${L.length?L.map(e=>`<div class="ev" onclick="sel=${e.id};render()"><span><b>${esc(e.client)}</b><br><span class="note">${fd(e.date)} · ${esc(e.type)} · ${e.guests} invitados</span></span><span class="pill" style="background:${ST[e.status]};align-self:center">${e.status}</span></div>`).join(''):'<p class="note">Aún no hay eventos. Arme una cotización y guárdela.</p>'}</div>`;
 const e=S.ev.find(x=>x.id==sel);if(!e)return list;
 return list+`<div class="card"><h2>${esc(e.client)} · ${fd(e.date)}</h2>
 <div class="g"><div><label>Estatus</label><select onchange="stt(${e.id},this.value)">${Object.keys(ST).map(s=>`<option ${s==e.status?'selected':''}>${s}</option>`).join('')}</select></div><div><label>Total</label><b>${$m(tot(e))}</b></div><div><label>Pagado</label><b>${$m(paid(e))}</b></div><div><label>Saldo</label><b>${$m(tot(e)-paid(e))}</b></div></div>
 <div class="row" style="margin-top:12px"><button class="btn p" onclick="showDoc('cot',byId(${e.id}))">Imprimir cotización</button><button class="btn p" onclick="showDoc('con',byId(${e.id}))">Imprimir contrato</button></div>
 <h3>Pagos</h3><div class="sc"><table>${e.pays.map((p,i)=>`<tr><td>${fd(p.d)}</td><td>${esc(p.n)}</td><td>${$m(p.a)}</td><td><button class="btn o" onclick="showDoc('rec',byId(${e.id}),${i})">Recibo</button></td></tr>`).join('')||'<tr><td class="note">Sin pagos todavía.</td></tr>'}</table></div>
 <div class="row"><input id="pa" type="number" placeholder="Monto" style="width:130px"><input id="pn" placeholder="Concepto (abono, liquidación)" style="flex:1;min-width:150px"><button class="btn" onclick="addPay(${e.id})">Registrar pago</button></div>
 ${adm()?`<h3>Proveedores externos</h3><div class="sc"><table>${e.provs.map((p,i)=>`<tr><td>${esc(p.n)}</td><td>${$m(p.c)}</td><td><label style="display:flex;gap:6px;color:inherit;font-size:14px"><input type="checkbox" ${p.paid?'checked':''} onchange="pp(${e.id},${i})">Pagado</label></td></tr>`).join('')||'<tr><td class="note">Sin proveedores.</td></tr>'}</table></div>
 <div class="row"><input id="vn" placeholder="Proveedor (DJ, flores…)" style="flex:1;min-width:150px"><input id="vc" type="number" placeholder="Costo" style="width:130px"><button class="btn" onclick="addProv(${e.id})">Agregar</button></div>`:''}</div>`}
const byId=id=>S.ev.find(e=>e.id==id);
function stt(id,v){if(!adm()&&v=='Cancelado'){toast('Solo el administrador cancela eventos.');render();return}byId(id).status=v;save();render()}
function addPay(id){const a=+$('#pa').value;if(!a)return toast('Escriba el monto.');const e=byId(id);e.pays.push({d:new Date().toISOString().slice(0,10),a,n:$('#pn').value||'Abono'});if(paid(e)>=tot(e))e.status='Pagado';else if(e.status=='Cotizado')e.status='Apartado';save();render()}
function addProv(id){const c=+$('#vc').value,n=$('#vn').value;if(!n||!c)return toast('Falta nombre y costo.');byId(id).provs.push({n,c,paid:false});save();render()}
function pp(id,i){const p=byId(id).provs[i];p.paid=!p.paid;save()}
/* ---- Ganancias (solo administrador) ---- */
function vGan(){const L=S.ev.filter(e=>e.status!='Cancelado'&&e.status!='Cotizado'),T=L.reduce((a,e)=>a+tot(e),0),C=L.reduce((a,e)=>a+pc(e),0),P=L.reduce((a,e)=>a+paid(e),0);
 return `<div class="card"><h2>Ganancias</h2><div class="stats"><div class="stat s2">${I('cot')}<b>${$m(T)}</b><span>Vendido</span></div><div class="stat s1">${I('money')}<b>${$m(P)}</b><span>Cobrado</span></div><div class="stat s3">${I('box')}<b>${$m(C)}</b><span>Costo de proveedores</span></div><div class="stat s4">${I('star')}<b>${$m(T-C)}</b><span>Ganancia</span></div></div>
 <div class="sc"><table><tr><th>Evento</th><th>Fecha</th><th>Total</th><th>Proveedores</th><th>Ganancia</th></tr>${L.map(e=>`<tr><td>${esc(e.client)}</td><td>${e.date}</td><td>${$m(tot(e))}</td><td>${$m(pc(e))}</td><td>${$m(tot(e)-pc(e))}</td></tr>`).join('')}</table></div>
 <p class="note">Incluye eventos apartados, pagados y realizados.</p><button class="btn p" onclick="showDoc('rep',L=null)">Imprimir reporte</button></div>`}
/* ---- Documentos imprimibles ---- */
function showDoc(k,e,i){const H=`<div class="dh"><img src="${LG}" alt="Xanadú"><div style="text-align:right">Salón Xanadú<br>WhatsApp 5535837574</div></div>`;
 const F=`<div class="df">Facebook: Salón Xanadú · Instagram: @salon_xanadu_ · WhatsApp: 5535837574</div>`;
 const tb=e=>e?`<table><tr><th>Concepto</th><th>Cant.</th><th>Precio</th><th>Importe</th></tr>${e.lines.map(l=>`<tr><td>${l.name}</td><td>${l.qty}</td><td>${$m(l.unit)}</td><td>${$m(l.sub)}</td></tr>`).join('')}</table><p style="text-align:right">Subtotal ${$m(sub(e.lines))} · Descuento ${e.disc}%<br><b>Total ${$m(tot(e))}</b></p>`:'';
 const info=e=>e?`<p><b>Cliente:</b> ${esc(e.client)} · <b>Tel.:</b> ${esc(e.phone)}<br><b>Evento:</b> ${esc(e.type)} · <b>Fecha:</b> ${fd(e.date)} · <b>Invitados:</b> ${e.guests}</p>`:'';
 let b='';
 if(k=='cot')b=`<h1>Cotización</h1>${info(e)}${tb(e)}<p>Anticipo recibido: ${$m(paid(e))} · Saldo: ${$m(tot(e)-paid(e))}</p><p style="font-size:11px">Vigencia de 15 días. La fecha se aparta con el primer pago.</p>`;
 if(k=='con')b=`<h1 style="display:none"></h1>${cTxt(e)}`;if(0)b=`<h1>Contrato de renta de salón</h1><p>Contrato que celebran Salón Xanadú (“el Salón”) y ${esc(e.client)} (“el Cliente”), para el evento de tipo ${esc(e.type)} el ${fd(e.date)}, con ${e.guests} invitados.</p>${tb(e)}<p><b>Pagos:</b> anticipo ${$m(paid(e))}; saldo pendiente ${$m(tot(e)-paid(e))}, que se liquida antes del evento.</p><ol style="padding-left:18px"><li>El apartado de la fecha se confirma con el primer pago y no es reembolsable.</li><li>El Cliente responde por los daños al inmueble y al mobiliario durante el evento.</li><li>El horario y las reglas de uso del salón se acuerdan por escrito con el Salón.</li><li>Los servicios de proveedores externos se contratan según lo pactado en este documento.</li></ol><p style="font-size:11px">Texto de ejemplo: revíselo con su abogado antes de usarlo.</p><div class="sg"><div>El Salón</div><div>El Cliente</div></div>`;
 if(k=='rec'){const p=e.pays[i];b=`<h1>Recibo de pago</h1>${info(e)}<p>Recibimos la cantidad de <b>${$m(p.a)}</b> por concepto de <b>${esc(p.n)}</b> el ${fd(p.d)}.</p><p>Total del evento: ${$m(tot(e))} · Pagado a la fecha: ${$m(paid(e))} · <b>Saldo: ${$m(tot(e)-paid(e))}</b></p><div class="sg"><div>Recibió</div></div>`}
 if(k=='rep'){const L=S.ev.filter(x=>x.status!='Cancelado'&&x.status!='Cotizado');b=`<h1>Reporte de ganancias</h1><table><tr><th>Evento</th><th>Fecha</th><th>Total</th><th>Prov.</th><th>Ganancia</th></tr>${L.map(x=>`<tr><td>${esc(x.client)}</td><td>${x.date}</td><td>${$m(tot(x))}</td><td>${$m(pc(x))}</td><td>${$m(tot(x)-pc(x))}</td></tr>`).join('')}</table><p><b>Ganancia total: ${$m(L.reduce((a,x)=>a+tot(x)-pc(x),0))}</b></p>`}
 $('#doc').innerHTML=`<div class="bar noprint"><button class="btn" onclick="$('#doc').hidden=true">Cerrar</button><button class="btn p" onclick="window.print()">Imprimir</button></div><div class="sheet">${H}<div class="sb">${b}</div>${F}</div>`;$('#doc').hidden=false;$('#doc').scrollTo(0,0)}
const opt=(a,v)=>a.map(x=>`<option ${x==v?'selected':''}>${x}</option>`).join('');
const LST=['Nuevo','Contactado','Visita agendada','Cotizado','Cerrado','Perdido'],LN=['Instagram','Facebook','WhatsApp','Recomendación'],ET=['XV años','Boda','Cumpleaños','Bautizo','Graduación','Otro'],NETS=['Instagram','Facebook','TikTok','WhatsApp'],PST=['Idea','Programado','Publicado'],CV=['cliente','telefono','fecha','tipo','invitados','servicios','total','anticipo','saldo'];
/* ---- Prospectos ---- */
function vPro(){const L=S.leads;return `<div class="stats"><div class="stat s2">${I('pro')}<b>${L.length}</b><span>Prospectos</span></div><div class="stat s1">${I('ok')}<b>${L.filter(l=>l.s=='Cerrado').length}</b><span>Cerrados</span></div>${LN.slice(0,3).map((n,i)=>`<div class="stat s${[3,4,2][i]}"><b>${L.filter(l=>l.net==n).length}</b><span>Por ${n}</span></div>`).join('')}</div>
<div class="card"><h2>Nuevo prospecto</h2><div class="g"><div><label>Nombre</label><input id="ln"></div><div><label>Teléfono</label><input id="lp"></div><div><label>Llegó por</label><select id="lr">${opt(LN)}</select></div><div><label>Fecha tentativa</label><input id="ld" type="date"></div><div><label>Evento</label><select id="lt">${opt(ET)}</select></div><div><label>Invitados</label><input id="lg" type="number"></div><div><label>Dar seguimiento el</label><input id="lf" type="date"></div></div><label style="margin-top:8px">Notas</label><input id="lo"><div class="row" style="margin-top:12px"><button class="btn" onclick="addLead()">${I('ok')}Guardar prospecto</button></div></div>
<div class="card"><h2>Seguimiento</h2>${L.length?L.map(l=>`<div class="ev" style="flex-wrap:wrap"><span><b>${esc(l.n)}</b> <span class="note">${esc(l.p)}</span><br><span class="note">${l.net} · ${esc(l.t)}${l.g?' · '+l.g+' invitados':''} · fecha ${l.d?fd(l.d):'por definir'}${l.f?' · llamar el '+fd(l.f):''}${l.o?' · '+esc(l.o):''}</span></span><span class="row"><select style="width:auto" onchange="ls(${l.id},this.value)">${opt(LST,l.s)}</select><button class="btn p" onclick="lq(${l.id})">Cotizar</button><button class="btn o" onclick="lx(${l.id})">Quitar</button></span></div>`).join(''):'<p class="note">Cuando alguien pregunte por redes, regístralo aquí para no perderlo.</p>'}</div>`}
function addLead(){const n=$('#ln').value;if(!n)return toast('Falta el nombre.');S.leads.unshift({id:S.n++,n,p:$('#lp').value,net:$('#lr').value,d:$('#ld').value,t:$('#lt').value,g:+$('#lg').value||0,f:$('#lf').value,o:$('#lo').value,s:'Nuevo'});save();render()}
const lead=id=>S.leads.find(x=>x.id==id);
function ls(id,v){lead(id).s=v;save()}
function lx(id){S.leads=S.leads.filter(x=>x.id!=id);save();render()}
function lq(id){const l=lead(id);Q={client:l.n,phone:l.p,date:l.d||'',type:l.t,guests:l.g||100,sel:['salon'],disc:0,adv:0};if(['Nuevo','Contactado','Visita agendada'].includes(l.s))l.s='Cotizado';save();go('cot')}
/* ---- Contenido de redes ---- */
function vCon(){const P=[...S.posts].sort((a,b)=>(a.d||'9').localeCompare(b.d||'9'));return `<div class="card"><h2>Nueva publicación o idea</h2><div class="g"><div><label>Título o idea</label><input id="pt"></div><div><label>Red</label><select id="pr">${opt(NETS)}</select></div><div><label>Fecha de publicación</label><input id="pd" type="date"></div><div><label>Estatus</label><select id="pe">${opt(PST)}</select></div></div><label style="margin-top:8px">Texto o notas</label><input id="pk"><div class="row" style="margin-top:12px"><button class="btn" onclick="addPost()">${I('ok')}Agregar</button></div></div>
<div class="card"><h2>Calendario de contenido</h2>${P.length?P.map(p=>`<div class="ev" style="flex-wrap:wrap"><span><b>${esc(p.t)}</b><br><span class="note">${p.d?fd(p.d):'Sin fecha'} · ${p.net}${p.o?' · '+esc(p.o):''}</span></span><span class="row"><select style="width:auto" onchange="pst(${p.id},this.value)">${opt(PST,p.s)}</select><button class="btn o" onclick="px(${p.id})">Quitar</button></span></div>`).join(''):'<p class="note">Aún no hay publicaciones. Agrega la primera idea arriba.</p>'}</div>`}
function addPost(){const t=$('#pt').value;if(!t)return toast('Escribe el título o la idea.');S.posts.push({id:S.n++,t,net:$('#pr').value,d:$('#pd').value,s:$('#pe').value,o:$('#pk').value});save();render()}
function pst(id,v){S.posts.find(x=>x.id==id).s=v;save()}
function px(id){S.posts=S.posts.filter(x=>x.id!=id);save();render()}
/* ---- Contrato editable ---- */
const vars=e=>({cliente:e.client,telefono:e.phone,fecha:fd(e.date),tipo:e.type,invitados:e.guests,total:$m(tot(e)),anticipo:$m(paid(e)),saldo:$m(tot(e)-paid(e)),servicios:e.lines.map(l=>'• '+l.name+(l.qty>1?' × '+l.qty:'')+' — '+$m(l.sub)).join('\n')});
const cTxt=(e,t=S.contract)=>{const v=vars(e);return esc(t).replace(/\{\{(\w+)\}\}/g,(m,k)=>v[k]!=null?esc(v[k]):m).split('\n').map(l=>l.trim()?(l===l.toUpperCase()&&l.length>3?`<h3 style="color:#0F5E4D">${l}</h3>`:`<p style="margin:4px 0">${l}</p>`):'').join('')+'<div class="sg"><div>El Salón</div><div>El Cliente</div></div>'};
const sampleEv=()=>S.ev.find(x=>x.id==sel)||S.ev[0]||{client:'Nombre del cliente',phone:'5500000000',date:'2026-12-31',type:'XV años',guests:100,lines:lines(['salon','mob'],100,S.cat),disc:0,pays:[],provs:[]};
function pv(){const el=$('#cpv');if(el)el.innerHTML=cTxt(sampleEv())}
function vCtr(){setTimeout(pv,0);return `<div class="card"><h2>Redactar contrato</h2><p class="note">Escribe el texto como lo quieres. Los datos entre llaves, como {{cliente}}, se llenan solos con cada evento. ${adm()?'Toca uno para insertarlo donde está el cursor.':'Solo el administrador puede editarlo.'}</p><div class="row" style="margin-bottom:10px">${CV.map(v=>`<button class="chipb" ${adm()?'':'disabled'} onclick="insV('${v}')">{{${v}}}</button>`).join('')}</div><textarea id="ct" ${adm()?'':'disabled'} oninput="S.contract=this.value;pv()" onchange="save()">${esc(S.contract)}</textarea><div class="row" style="margin-top:12px"><button class="btn p" onclick="showDoc('con',sampleEv())">${I('print')}Imprimir con datos de ejemplo</button>${adm()?`<button class="btn o" onclick="S.contract=CT0;save();render()">Restaurar texto original</button>`:''}</div></div><div class="card"><h2>Vista previa</h2><div id="cpv" style="font-size:13px"></div></div>`}
function insV(v){const t=$('#ct'),s=t.selectionStart;t.value=t.value.slice(0,s)+'{{'+v+'}}'+t.value.slice(t.selectionEnd);S.contract=t.value;save();pv();t.focus()}
$('#logo').src=LG;
async function start(ses){who=(ses.user.email||'equipo').split('@')[0];role=((ses.user.app_metadata||{}).role)=='admin'?'admin':'ventas';$('#role').hidden=true;$('#out').hidden=false;$('#login').hidden=true;render();
 const d=await DB.pull();if(d){S=d;fix();render()}else if(adm())DB.save(S)}
async function doLogin(){const m=$('#lem').value.trim(),pw=$('#lpw').value,e=$('#lerr');e.textContent='';
 const r=await sb.auth.signInWithPassword({email:m,password:pw});if(r.error){e.textContent='No se pudo entrar: '+r.error.message;return}start(r.data.session)}
async function boot(){
 if(!sb){setStatus('local');if(SB_URL||SB_KEY){setStatus('error',sbErr||'revise js/config.js')}render();return}
 const r=await sb.auth.getSession();if(r.data&&r.data.session)start(r.data.session);else{$('#role').hidden=true;$('#login').hidden=false;setStatus('ok')}}
boot();
