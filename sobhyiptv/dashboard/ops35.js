(function(){
'use strict';
const node=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
function put(root,t,s,c){const e=node(t,s,c);root.append(e);return e}
function btn(root,label,fn){const b=put(root,'button',label,'btn sm');b.type='button';b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn()}catch(e){alert('تعذّر إتمام الإجراء. راجع الصلاحية والبيانات والاتصال.')}finally{b.disabled=false}};return b}
function select(root,items,label){const s=put(root,'select');s.setAttribute('aria-label',label);for(const [key,title] of items)s.add(new Option(title,key));return s}
function list(root,heads,rows){
 if(!rows.length){put(root,'p','لا توجد سجلات مطابقة','mut');return}
 const t=put(put(root,'div',null,'opsScroll'),'table');const h=put(t,'tr');heads.forEach(k=>put(h,'th',k));
 for(const row of rows){const tr=put(t,'tr');for(const x of row){const td=put(tr,'td');if(x instanceof Node)td.append(x);else td.textContent=x??'—'}}
}
const date=x=>x?new Date(x).toLocaleString('ar-EG',{timeZone:'Africa/Cairo',dateStyle:'short',timeStyle:'short'}):'—';
const num=x=>x==null?'—':Number(x).toLocaleString('ar-EG',{maximumFractionDigits:2});
const money=x=>num(x.amount)+' '+x.currency;
async function call(db,name,args={}){const r=await db.rpc(name,args);if(r.error)throw r.error;return r.data}
function block(root,title){const c=put(root,'section',null,'card');put(c,'h3',title);return c}
const roles={support:'موظف دعم',analyst:'محلل تقارير'};
async function team(root,db){
 const result=await call(db,'ops_access');root.replaceChildren();
 const access=block(root,'فريق العمل والصلاحيات');
 put(access,'p','الموظف ينشئ حسابًا ويؤكد بريده أولًا. الدعم يقرأ نصوص طلبات الدعم ويرد على الجهاز ويحدد القراءة. المحلل يطّلع على المؤشرات المالية والتشغيلية المجمّعة فقط. لا تمنح أي منهما صلاحيات المالك.','mut');
 const row=put(access,'div',null,'opsControls'),email=put(row,'input');email.type='email';email.placeholder='بريد الموظف المؤكد';email.dir='ltr';email.required=true;
 const sel=select(row,Object.entries(roles),'الصلاحية');
 async function save(mail,role){if(!confirm((roles[role]||'إلغاء الوصول')+' · '+mail+'؟'))return;await call(db,'ops_access',{p_email:mail,p_role:role});await team(root,db)}
 btn(row,'حفظ الصلاحية',()=>email.reportValidity()&&save(email.value.trim(),sel.value));
 list(access,['الحساب','الدور','الإجراء'],(result.team||[]).map(([mail,role])=>[mail,roles[role],btn(node('div'),'سحب الصلاحية',()=>save(mail,'remove'))]));
 const log=block(root,'سجل التعديلات · آخر ١٠٠ إجراء');
 put(log,'p','يبدأ السجل التفصيلي من إطلاق هذا الإصدار. يبيّن اسم الحقل دون القيم الخاصة. إجراءات الإدارة على الخادم مرتبطة بمعرّف الحساب.','mut');
 list(log,['وقت القاهرة','المسؤول','الجدول','العملية','السجل','الحقول'],(result.history||[]).map(x=>[date(x.ts),x.email||'حساب سابق',x.entity,({INSERT:'إضافة',UPDATE:'تعديل',DELETE:'حذف'})[x.op],x.ref,(x.fields||[]).join(' · ')]))
}
async function inbox(root,db){
 const items=await call(db,'ops_inbox'),cases=await call(db,'center_queue')||{};
 items?.sort((a,b)=>Number(!!cases[b.id]?.mine)-Number(!!cases[a.id]?.mine)||Number(cases[b.id]?.priority==='urgent')-Number(cases[a.id]?.priority==='urgent'));root.replaceChildren();
 put(root,'h2','وارد الدعم');put(root,'p','حتى ١٠٠ رسالة نصية · غير المقروء أولًا · القراءة مشتركة مع المالك');
 for(const f of items||[]){
 const card=block(root,date(f.created_at)+' · '+(f.handled?'مقروءة':'جديدة'));
 const ci=cases[f.id];if(ci)put(card,'small',[ci.mine?'مُسند إليك':ci.assigned?'مُسند لزميل':'غير مُسند',ci.priority==='urgent'?'عاجل':'عادي',ci.kind,ci.memo].filter(Boolean).join(' · '));put(card,'p',f.comment);
 if(f.first_reply)put(card,'small','أول رد مسجّل · '+date(f.first_reply));
 if(!f.handled)btn(card,'تحديد كمقروءة',async()=>{await call(db,'ops_inbox',{p_id:f.id,p_action:'read'});await inbox(root,db)});
 if(f.can_reply){const group=put(card,'details');put(group,'summary','الرد على الجهاز');const text=put(group,'textarea');text.maxLength=600;text.placeholder='نص الرد';
 btn(group,'إرسال الرد',async()=>{if(!text.value.trim()||!confirm('إرسال الرد إلى جهاز صاحب الرسالة؟'))return;await call(db,'ops_inbox',{p_id:f.id,p_action:'reply',p_text:text.value});await inbox(root,db)})}
 }
 if(!items?.length)put(root,'p','لا توجد رسائل نصية')
}
function delta(a,b){if(a==null||b==null)return '—';return (a>b?'+':'')+num(a-b)}
function compare(root,j){
 const a=j.current,b=j.previous;
 put(root,'p','القاهرة · الفترة الحالية تشمل اليوم الجاري. التغير فرق عددي. مصدر الردود والتجارب وقياس السوق بدأ '+date(j.since)+'، والفترات الأسبق لا تملك تغطية كاملة.','mut');
 const range=x=>x.from+' ← '+x.until;
 const card=block(root,'مقارنة الأداء');
 const metric=(name,key)=>[name,num(a[key]),num(b[key]),delta(a[key],b[key])];
 const since=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo'}).format(new Date(j.since));
 const partial=(name,key)=>[name,...[a,b].map(x=>x.until<since?'غير متاح':num(x[key])+(x.from<=since?' *':'')),b.from<=since?'—':delta(a[key],b[key])];
 const conversion=x=>x.trials?num(x.converted*100/x.trials)+'٪ · '+x.converted+' / '+x.trials:'بيانات غير كافية';
 list(card,['المؤشر',range(a),range(b),'الفارق'],[metric('أجهزة ظهرت لأول مرة','newDevices'),metric('أجهزة لها دقائق مشاهدة','devices'),metric('دقائق المشاهدة','minutes'),['تحويل خلال ٣٠ يومًا',conversion(a),conversion(b),'—'],partial('رسائل دعم نصية','tickets'),partial('تلقت ردًا مرتبطًا','answered'),partial('بلا رد لأكثر من يوم','waiting'),partial('وسيط أول رد بالدقائق','median'),partial('زمن رد ٩٠٪ بالدقائق','p90'),metric('تقييم التطبيق من ٥','rating'),metric('عدد التقييمات','ratings')]);
 put(card,'p','* تغطية جزئية. أزمنة الرد تخص الرسائل التي تم الرد عليها من الوارد فقط. تقييم التطبيق مستقل عن جودة الرد. الشرطة تعني عدم توفر قيمة.','mut');
 put(card,'p','دفعة التجارب الحالية '+a.cohortFrom+' إلى '+a.cohortTo+' · السابقة '+b.cohortFrom+' إلى '+b.cohortTo+'. نحسب الجهاز مرة واحدة عند بدء تجربة مرصودة، ونربطه بأول اشتراك محصّل لنفس الجهاز خلال أول ٣٠ يومًا تقويميًا بعد اكتمال نافذة القياس. لا يُحسب تفعيل الكود كدفع.','mut');
 const cash=block(root,'التحصيل والصافي حسب العملة');
 const currencies=new Set([...(a.money||[]),...(b.money||[])].map(x=>x.currency));
 list(cash,['العملة','اشتراكات حالية','صافي حالي','صافي سابق','التغير'],Array.from(currencies,c=>{const x=a.money?.find(m=>m.currency===c),y=b.money?.find(m=>m.currency===c);return [c,num(x?.subscriptions),num(x?.net),num(y?.net),delta(x?.net,y?.net)]}));
 put(cash,'p','الحركات المحصّلة فقط بعد خصم المصاريف المدفوعة. راجع مركز الأرباح لتسجيل حركاتك.','mut')
}
function market(root,j,db,owner,reload){
 const card=block(root,'سوق جرينتا · من الظهور إلى العمولة');
 const names=new Map((j.campaigns||[]).filter(c=>c.id).map(c=>[c.id,c.title]));
 for(const x of [j.current,j.previous])for(const m of [...(x.market||[]),...(x.sales||[])])if(!names.has(m.campaign))names.set(m.campaign,'عرض سابق · '+m.campaign.slice(-6));
 const rows=[];
 for(const [id,title] of names)for(const [label,x] of [['الحالية',j.current],['السابقة',j.previous]]){
 const r=x.market?.find(m=>m.campaign===id),sales=x.sales?.filter(s=>s.campaign===id)||[];
 rows.push([title,label,num(r?.views),num(r?.clicks),r?.views?num(r.clicks/r.views*100)+'٪':'—',num(r?.qr),sales.length?num(sales.reduce((n,s)=>n+Number(s.orders),0)):'—',sales.map(s=>num(s.commission)+' '+s.currency).join(' · ')||'—'])
 }
 list(card,['العرض','الفترة','ظهور ويب','ضغط ويب','نسبة الضغط','فتح QR','طلبات مثبتة','عمولة محصّلة'],rows);
 put(card,'p','الظهور عند رؤية نصف بطاقة العرض في سوق الويب. الضغط وفتح QR حدثان منفصلان، لا يثبتان الشراء. الطلبات تُربط من تقرير الشريك بتاريخ القيد، ولا تُنسب لزائر محدد. لا يتم تتبع الخروج من موقع الشريك.','mut');
 if(!owner)return;
 btn(card,'ربط تقرير بيع بعمولة',async()=>{
 const entries=await call(db,'ops_sales');const zone=put(card,'div',null,'opsControls');
 if(!entries?.length){zone.textContent='سجّل عمولة تسويق محصّلة في مركز الأرباح أولًا.';return}
 const rev=select(zone,entries.map(x=>[x.id,x.booked+' · '+x.reference+' · '+money(x)]),'حركة العمولة');
 const campaign=select(zone,[['','اختر العرض'],...names],'العرض');const count=put(zone,'input');count.type='number';count.min=1;count.max=100000;count.required=true;count.placeholder='عدد الطلبات حسب التقرير';
 rev.onchange=()=>{const r=entries.find(x=>x.id===rev.value);campaign.value=r.campaign||'';count.value=r.orders||''};rev.onchange();
 async function save(unlink){if(!unlink&&(!campaign.value||!count.reportValidity()))return;if(!confirm(unlink?'إلغاء نسبة هذه العمولة للعرض؟':'تأكيد عدد الطلبات حسب التقرير وربط الحركة بالكامل بهذا العرض؟'))return;await call(db,'ops_sales',{p_rev:rev.value,p_campaign:unlink?null:campaign.value,p_qty:unlink?null:+count.value});await reload()}
 btn(zone,'تأكيد الربط',()=>save(false));btn(zone,'إلغاء الربط',()=>save(true))
 })
}
window.GrintaOps=async function(root,db,role,openLicense){
 root.replaceChildren();const panel=put(root,'div',null,'opsDash');
 const staff=role!=='owner';
 if(staff){put(panel,'h2',roles[role]);btn(panel,'→ رجوع',()=>window.grOpsBack.stepBack());btn(panel,'تبديل الثيم',()=>document.getElementById('grTheme').click());btn(panel,'تسجيل الخروج',async()=>{await db.auth.signOut();location.reload()})}
 const toolbar=put(panel,'div',null,'opsControls');
 const content=put(panel,'div');let tab=role==='support'?'support':'report',serial=0;
 if(!db){put(content,'p','معاينة محلية · لم يتم الاتصال ببيانات الإنتاج');return}
 const period=select(toolbar,[[7,'٧ أيام'],[30,'٣٠ يومًا'],[90,'٩٠ يومًا']],'فترة المقارنة');period.value='30';
 async function refresh(){
 const seq=++serial;const target=node('div');content.replaceChildren(target);period.hidden=!['report','market'].includes(tab);
 target.textContent='جارٍ جلب البيانات…';
 try{
 if(tab==='support')return await inbox(target,db);
 if(tab==='team')return await team(target,db);
 const j=await call(db,'ops_report',{p_days:Number(period.value)});if(seq!==serial)return;
 target.replaceChildren();put(target,'small','آخر قراءة · '+date(j.asOf));
 if(tab==='market'){market(target,j,db,!staff,refresh);return}
 compare(target,j);
 const risk=block(target,'متابعة التجديد · ١٤ يومًا قادمة');
 put(risk,'p','تراخيص تقترب من الانتهاء ولم يظهر أي من أجهزتها منذ ٧ أيام · '+num(j.riskCount)+' . مؤشرات للمتابعة وليست تنبؤًا مؤكدًا بالإلغاء.');
 if(!staff)list(risk,['العميل','الانتهاء','آخر اتصال','سبب المتابعة'],(j.risk||[]).map(x=>[btn(node('div'),x.label||x.id.slice(0,8),()=>openLicense(x.id)),date(x.expires_at),date(x.seen),({inactive:'انقطاع ٧ أيام',unknown:'لا يوجد اتصال مسجّل',soon:'خلال ٧٢ ساعة',later:'خلال أسبوعين'})[x.risk]]))
 }catch(e){target.textContent='تعذّر جلب البيانات. تأكد من الاتصال والصلاحية ثم أعد المحاولة.'}
 }
 if(role!=='support'){for(const [id,title] of [['report','الأداء والتجديد'],['market','نتائج السوق'],...(!staff?[['team','الموظفون وسجل التعديلات']]:[])]){
 const b=btn(toolbar,title,()=>{const before=tab,old=toolbar.querySelector('.pri');if(before!==id)window.grOpsBack?.remember(()=>{if(!toolbar.isConnected)return;tab=before;toolbar.querySelectorAll('button').forEach(x=>x.classList.toggle('pri',x===old));refresh()});tab=id;toolbar.querySelectorAll('button').forEach(x=>x.classList.toggle('pri',x===b));return refresh()});if(id===tab)b.classList.add('pri')
 }}
 btn(toolbar,'تحديث التقرير',refresh);period.onchange=refresh;await refresh()
}
})();