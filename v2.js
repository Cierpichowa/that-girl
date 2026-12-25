/* That Girl 2.0 — rozszerzenie istniejącego kodu. Dane v1 pozostają bez zmian. */
const START='2026-12-25', legacyRoutine=routine, legacyChecklist=checklist, legacyHome=home, legacyOpen=openMod, legacyMark=mark, legacySkip=skip, legacyHide=hideTask, legacyCustom=customTask, legacyProgress=progress;
const iso=d=>d.toLocaleDateString('sv-SE'), parseDay=d=>new Date(d+'T12:00:00'), shift=(d,n)=>{let x=parseDay(d);x.setDate(x.getDate()+n);return iso(x)}, weekday=d=>parseDay(d).getDay(), week=d=>shift(d,-(weekday(d)+6)%7), month=d=>d.slice(0,7), endMonth=d=>month(shift(d,1))!==month(d), daysBetween=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
const validDay=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d));
const catalog=[];
function task(id,cat,label,freq='daily',opts={}){catalog.push({id,cat,label,freq,...opts});}
function many(cat,prefix,labels,freq='daily',opts={}){labels.forEach((label,i)=>task(prefix+(i+1),cat,label,freq,opts));}
many('planner','plan',['Rano • Przejrzyj plan dnia','Rano • Wybierz trzy najważniejsze zadania','Wieczorem • Sprawdź plan na jutro','Wieczorem • Przygotuj ubrania na jutro']);task('plan-window','planner','Rano • Przewietrz mieszkanie','daily',{min:true});
many('glow','am',['Rano • Umyj zęby','Rano • Umyj twarz','Rano • Nałóż krem nawilżający','Rano • Nałóż SPF','Rano • Nałóż dezodorant','Rano • Nałóż balsam do ust']);
many('glow','pm',['Wieczorem • Umyj zęby','Wieczorem • Użyj nici dentystycznej','Wieczorem • Zmyj makijaż, jeśli był','Wieczorem • Oczyść twarz','Wieczorem • Nałóż krem na noc','Wieczorem • Nałóż krem do rąk','Wieczorem • Nałóż balsam do ust']);
task('cuticle','glow','Nałóż oliwkę na skórki','week',{count:2});task('mask','glow','Nałóż maseczkę nawilżającą','week',{count:2});task('manicure','glow','Opiłuj paznokcie i zrób manicure','week',{hint:'sobota'});task('pedicure','glow','Sprawdź i w razie potrzeby opiłuj paznokcie stóp','week',{hint:'niedziela'});
many('hair','hair',['Rozczesz włosy','Nałóż serum na końcówki']);task('hairwash','hair','Umyj włosy, nałóż odżywkę i użyj termoochrony przy suszeniu','week',{count:3,hint:'pon., śr., sob.'});task('brush','hair','Umyj szczotkę do włosów','week');task('hairstock','hair','Sprawdź zapas kosmetyków do włosów','month');
many('shower','shower',['Weź prysznic lub umyj ciało','Nałóż balsam do ciała']);task('peel','shower','Wykonaj delikatny peeling ciała, jeśli skóra go toleruje','week',{count:2});task('depil','shower','Wykonaj depilację, jeśli jej potrzebujesz','week');
many('style','style',['Ubierz czyste, wygodne ubrania','Dobierz dodatki do stylizacji, jeśli masz ochotę']);task('stylereset','style','Przygotuj trzy zestawy ubrań na kolejny tydzień','week',{hint:'niedziela'});task('wardrobe','style','Przejrzyj jedną część garderoby','month');
task('weight','body','Zapisz wagę, jeśli chcesz','week');many('body','measure',['Zmierz talię','Zmierz biodra','Zmierz brzuch','Zmierz udo','Zmierz ramię','Zrób zdjęcia porównawcze','Zapisz zmiany w samopoczuciu i kondycji'],'month');
many('fitness','fitness',['Zapisz liczbę kroków','Wybierz spacer lub bieżnię, jeśli czujesz się dobrze','Wykonaj delikatną mobilizację bez bólu']);
many('food','food',['Śniadanie','Drugie śniadanie','Obiad','Kolacja','Dodaj warzywa lub owoce','Zaplanuj posiłek na jutro']);
many('clean','clean',['Pościel łóżko','Umyj naczynia lub załaduj zmywarkę','Przetrzyj blat kuchenny','Przetrzyj stół','Odłóż zabawki na miejsce','Włóż brudne ubrania do kosza','Sprawdź, czy trzeba wynieść śmieci']);
[['vacuum','Odkurz podłogi',2,'pon., pt.'],['floor','Umyj podłogi',2,'pon., sob.'],['dust','Zetrzyj kurz z mebli i parapetów',1,'wtorek'],['bath','Umyj WC, umywalkę i wannę',1,'środa'],['mirror','Umyj lustra',1,'czwartek'],['front','Przetrzyj fronty kuchenne',1,'czwartek'],['towels','Zmień ręczniki',1,'piątek'],['sheets','Zmień pościel',1,'sobota'],['fridgecheck','Sprawdź zawartość lodówki',1,'niedziela']].forEach(([id,label,count,hint])=>task(id,'clean',label,'week',{count,hint}));
['Umyj lodówkę','Wyczyść piekarnik i mikrofalówkę','Przetrzyj drzwi, klamki i listwy','Wyczyść pralkę i filtry odkurzacza'].forEach((label,i)=>task('cleanmonth'+i,'clean',label,'month',{hint:'tydzień '+(i+1)}));
many('mom','basia',['Basia • Umyj zęby rano','Basia • Przeczytaj książeczkę','Basia • Pobaw się bez telefonu','Basia • Umyj zęby wieczorem']);
many('mom','agata',['Agatka • Zaproponuj leżenie na brzuszku podczas czuwania i pod nadzorem','Agatka • Pokaż obrazki kontrastowe','Agatka • Śpiewaj lub rozmawiaj','Agatka • Umyj używane butelki i części laktatora']);
const basia=['Wspólnie obejrzyjcie książkę','Układajcie klocki','Rysujcie kredkami','Nazywajcie zwierzęta','Dopasowujcie kształty','Tańczcie do muzyki','Pobawcie się piłką'];
const agata=['Czytaj na głos','Pokaż kontrastowy obrazek','Zaśpiewaj piosenkę','Naśladuj mimikę','Pokaż zabawkę do śledzenia wzrokiem','Porozmawiaj twarzą w twarz','Delikatnie pogłaszcz'];
for(let i=0;i<7;i++){task('bplay'+i,'mom','Basia • '+basia[i],'fixed',{dow:i});task('aplay'+i,'mom','Agatka • '+agata[i],'fixed',{dow:i});}
task('kidstock','mom','Sprawdź zapas pieluch, chusteczek i kosmetyków','week');task('kidsize','mom','Przejrzyj ubranka dziewczynek pod kątem rozmiaru','month');
task('expense','budget','Zapisz dzisiejsze wydatki');task('budgetweek','budget','Podsumuj wydatki tygodnia i sprawdź saldo','week',{hint:'niedziela'});task('budgetplan','budget','Zaplanuj wydatki, rachunki i oszczędności','month',{hint:'początek miesiąca'});task('budgetend','budget','Podsumuj przychody, wydatki i oszczędności','last');
many('habits','habit',['Przeczytaj 5 stron książki','Poświęć 5 minut na własne hobby']);many('journal','journal',['Zaznacz dzisiejszy nastrój','Zapisz dobre wydarzenie dnia','Zapisz, za co jesteś wdzięczna','Zapisz jeden sukces','Zapisz, co jutro chcesz zrobić inaczej']);
many('mind','mind',['Posłuchaj przez 5 minut spokojnej muzyki','Wykonaj 5 spokojnych oddechów','Odpocznij 10 minut bez obowiązków, jeśli możesz']);
const study=['Zaplanuj temat nauki na kolejny tydzień','Naucz się 5 angielskich słów','Poświęć 15 minut na kurs','Przeczytaj artykuł edukacyjny','Poświęć 15 minut na kurs','Powtórz poznane informacje','Obejrzyj materiał edukacyjny'];
study.forEach((label,i)=>task('learn'+i,'learn',label,'fixed',{dow:i}));
many('sleep','sleep',['Przewietrz sypialnię przed snem','Przygotuj łóżko','Zapisz orientacyjną liczbę godzin snu','Zapisz jakość snu']);
task('partner','relations','Porozmawiaj z mężem 10 minut bez telefonu, jeśli możecie');task('friend','relations','Odezwij się do przyjaciółki','week',{hint:'środa'});task('family','relations','Zaplanuj wspólną rodzinną aktywność','week',{hint:'sobota'});task('chores','relations','Omówcie podział obowiązków na kolejny tydzień','week',{hint:'niedziela'});
many('digital','digital',['Odłóż telefon podczas posiłków','Spędź 30 minut bez mediów społecznościowych','Odłóż telefon przed snem, jeśli nie jest potrzebny przy dzieciach']);task('screen','digital','Sprawdź tygodniowy czas ekranowy','week',{hint:'niedziela'});
many('sunday','sunday',['Sprawdź kalendarz na nadchodzący tydzień','Zapisz wizyty i ważne terminy','Przygotuj listę zakupów','Sprawdź zapas produktów domowych','Przygotuj torbę na najbliższe wyjście'],'fixed',{dow:0});
many('monthly','monthly',['Przejrzyj miesięczne statystyki','Zapisz trzy największe osiągnięcia','Wybierz trzy cele na kolejny miesiąc','Sprawdź ważne terminy','Przejrzyj listę nawyków','Usuń niepotrzebne zadania'],'last');
const challenge2=['Zrób zdjęcie w ulubionej stylizacji','Przeczytaj 10 stron książki','Zrób domowy manicure','Uporządkuj torebkę','Przygotuj ulubiony posiłek','Wybierz się na spokojny spacer','Napisz list do przyszłej siebie','Uporządkuj kosmetyczkę','Wypróbuj nową fryzurę','Usuń 20 niepotrzebnych zdjęć z telefonu','Zadzwoń do bliskiej osoby','Przygotuj trzy stylizacje','Zrób sobie domowe SPA','Wypisz pięć swoich zalet','Uporządkuj jedną szufladę','Posłuchaj podcastu','Zrób zdjęcie rodzinne','Wypróbuj nowy przepis','Oddaj niepotrzebną rzecz','Zrób sobie wieczór filmowy','Stwórz playlistę ulubionych piosenek','Zjedz śniadanie bez telefonu','Wypisz dziesięć marzeń','Naucz się czegoś nowego','Zaplanuj wymarzone wyjście','Zrób sobie ulubioną herbatę i odpocznij','Uporządkuj dokumenty','Zrób coś kreatywnego','Zapisz pięć zmian, które zauważasz','Podsumuj wyzwanie i doceń swoje osiągnięcia'];
challenge2.forEach((label,i)=>task('challenge'+i,'challenge',label,'once',{on:shift(START,i)}));
const minimumIDs=new Set(['plan-window','am1','am2','pm1','shower1','food1','food2','food3','food4','basia1','basia4','agata4','mind3']);
const frequency={daily:'Codziennie',week:'Raz w tygodniu',month:'Raz w miesiącu',fixed:'Wyznaczony dzień',last:'Ostatni dzień miesiąca',once:'Jednorazowo'};
function initV2(){
  if(data.v2?.schema===2)return data.v2;
  const today=day(), hasToday=[...Object.entries(data.checks||{}),...Object.entries(data.skipped||{})].some(([k,v])=>v&&k.startsWith(today+'|'));
  // Rozpocznij po zakończeniu bieżącego dnia, jeśli ma już odhaczenia v1.
  const effective=hasToday?shift(today,1):today;
  const v={schema:2,effective:effective<START?START:effective,custom:[],hidden:[],done:{},skips:{},modes:{},dayNotes:{},bodyRecords:{},visionCategories:{}};
  for(const [cat,labels] of Object.entries(data.customTasks||{})) if(Array.isArray(labels)) labels.forEach((label,i)=>{if(typeof label==='string')v.custom.push({id:'old-'+cat+'-'+i,cat,label,freq:'daily',from:v.effective,custom:true});});
  // Stare ukrycia o tym samym tytule zachowujemy, bez zgadywania odpowiedników.
  catalog.forEach(t=>{if((data.hiddenTasks||[]).includes(t.cat+'|'+t.label))v.hidden.push({id:t.id,from:v.effective});});
  // Przenosimy tylko jednoznaczne, ukończone zadania cykliczne z oficjalnego okresu.
  const legacyCycles={'clean|Sobota • Zmiana pościeli':'sheets','clean|Piątek • Zmiana ręczników':'towels','clean|Wtorek • Odkurzanie':'vacuum','clean|Poniedziałek • Łazienka':'bath','hair|Umyj włosy i nałóż odżywkę':'hairwash','shower|Umyj włosy':'hairwash'};
  const seen=new Set();
  for(const [key,done] of Object.entries(data.checks||{}).sort(([a],[b])=>a.localeCompare(b))){
    const d=key.slice(0,10),t=catalog.find(t=>t.id===legacyCycles[key.slice(11)]);
    if(!done||!validDay(d)||d<START||d>=v.effective||!t)continue;
    const token=t.id+'|'+d;if(seen.has(token))continue;seen.add(token);
    for(let i=1;i<=(t.count||1);i++){const k=occurrence(t,d,i);if(!v.done[k]){v.done[k]={id:t.id,cat:t.cat,label:t.label,freq:t.freq,date:d,slot:i,legacy:true};break;}}
  }
  data.v2=v;return v;
}
function v2(){return initV2();}
function active(d=date){return d>=v2().effective;}
function currentMode(d){return d===day()?!!data.minimum:!!v2().modes[d];}
function definitions(d){return [...catalog,...v2().custom.filter(t=>t.from<=d&&(!t.until||d<t.until))].filter(t=>t.freq!=='once'||t.on===d);}
function occurrence(t,d,slot=1){const period=t.freq==='week'?week(d):t.freq==='month'?month(d):t.freq==='once'?t.on:d;return t.id+'|'+period+'|'+slot;}
function hidden(t,d){return v2().hidden.some(h=>h.id===t.id&&h.from<=d&&(!h.until||d<h.until));}
function available(t,d){return (t.freq!=='fixed'||weekday(d)===t.dow)&&(t.freq!=='last'||endMonth(d))&&(t.freq!=='once'||t.on===d);}
function rowsFor(cat,d,minimum=currentMode(d)){
 if(!active(d))return [];
 const v=v2(), out=[];
 for(const t of definitions(d).filter(t=>t.cat===cat&&available(t,d))){
   const count=t.count||1;
   let shown=false;
   for(let i=1;i<=count;i++){
     const k=occurrence(t,d,i), event=v.done[k], completed=event?.date;
     if(completed&&completed<d)continue;
     if(shown)break;
     const done=completed===d, skipped=!done&&!!v.skips[d+'|'+k];
     if((hidden(t,d)||minimum&&!minimumIDs.has(t.id)&&!t.custom)&&!done&&!skipped)break;
     out.push({...t,k,slot:i,done,skipped,locked:!!completed&&completed>d});shown=true;
   }
 }
 // Ukończone pozycje wycofane z katalogu / edytowane pozostają w historii.
 for(const [k,e] of Object.entries(v.done)){
   if(e.date===d&&e.cat===cat&&!out.some(r=>r.k===k))out.push({...e,k,done:true,skipped:false,archived:true});
 }
 return out;
}
function legacyRows(cat,d){
 const selected=date;date=d;
 try{const pre=d+'|'+cat+'|';const labels=new Set((data.schedules||{})[d+'|'+cat]||legacyRoutine(cat));
  for(const k of Object.keys({...data.checks,...data.skipped}))if(k.startsWith(pre)&&(data.checks?.[k]||data.skipped?.[k]))labels.add(k.slice(pre.length));
  return [...labels].map(label=>({label,k:pre+label,done:!!data.checks?.[pre+label],skipped:!!data.skipped?.[pre+label],cat}));}finally{date=selected;}
}
function rows(cat,d=date){return active(d)?rowsFor(cat,d):legacyRows(cat,d);}
function snapshot(){
 if(date>day())return;
 if(active(date)){if(date===day())v2().modes[date]=!!data.minimum;save();return;}
 // Nigdy nie nadpisuj istniejących list z v1, w tym historii okresu próbnego.
 if(date===day()){for(const m of mods)(data.schedules??={})[date+'|'+m[0]]??=legacyRoutine(m[0]);save();}
}
routine=function(cat){return active()?rowsFor(cat,date).map(r=>r.label):legacyRoutine(cat);};
checks=function(cat){return rows(cat).map(r=>({t:r.label,done:r.done,skipped:r.skipped}));};
function refresh(){current?openMod(current):home();}
function setV2(cat,k,action){
 if(date>day())return;
 const r=rowsFor(cat,date).find(x=>x.k===k);if(!r||r.locked)return;
 const v=v2();
 if(action==='mark'){if(r.done)delete v.done[k];else{v.done[k]={id:r.id,cat,label:r.label,freq:r.freq,date,slot:r.slot};delete v.skips[date+'|'+k];}}
 else if(!r.done){const s=date+'|'+k;if(v.skips[s])delete v.skips[s];else v.skips[s]=true;}
 save();refresh();
}
const fLabel=r=>{
 if(!(r.count>1))return frequency[r.freq]||'';
 let completed=0;
 for(let slot=1;slot<=r.count;slot++){
  const event=v2().done[occurrence(r,date,slot)];
  if(event?.date<=date)completed++;
 }
 return r.count+'× w tygodniu • Wykonano '+completed+' z '+r.count+(completed===r.count?' ✓':'');
};
function v2Line(r,cat,i){
 const readonly=date>day()||r.locked;
 return '<div class="line"><input type="checkbox" aria-label="'+esc(r.label)+'" '+(r.done?'checked ':'')+(readonly||r.skipped?'disabled ':'')+'onchange="rowAction(\''+cat+'\','+i+',\'mark\')"><div style="'+(r.done?'text-decoration:line-through;opacity:.65':'')+'">'+esc(r.label)+'<br><small>'+esc(fLabel(r))+(r.hint?' • sugerowany termin: '+esc(r.hint):'')+(r.locked?' • wykonane później':'')+'</small></div>'+(readonly?'':(!r.done?'<button onclick="rowAction(\''+cat+'\','+i+',\'skip\')">'+(r.skipped?'Przywróć':'Pomiń')+'</button>':'')+(r.custom?'<button aria-label="Edytuj zadanie" onclick="rowAction(\''+cat+'\','+i+',\'edit\')">✎</button>':'')+(!r.archived?'<button aria-label="Ukryj zadanie" onclick="rowAction(\''+cat+'\','+i+',\'hide\')">×</button>':''))+'</div>';
}
function rowAction(cat,i,action){const r=rowsFor(cat,date)[i];if(!r)return;if(action==='mark'||action==='skip')return setV2(cat,r.k,action);if(date!==day())return alert('Zadania można edytować dla bieżącego dnia.');if(action==='edit')return editCustom(r);if(confirm('Ukryć zadanie od dzisiaj? Historia pozostanie.')){v2().hidden.push({id:r.id,from:day()});save();refresh();}}
function taskForm(cat){return '<details><summary>+ Własne zadanie</summary><label>Nazwa<input id="taskTitle-'+cat+'" maxlength="160"></label><label>Częstotliwość<select id="taskFreq-'+cat+'"><option value="daily">Codziennie</option><option value="week">Raz w tygodniu</option><option value="week2">2 razy w tygodniu</option><option value="week3">3 razy w tygodniu</option><option value="month">Raz w miesiącu</option><option value="fixed">W konkretny dzień tygodnia</option><option value="once">Jednorazowo dzisiaj</option></select></label><label>Dzień dla zadań w konkretnym dniu<select id="taskDow-'+cat+'">'+['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'].map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></label><button onclick="addV2Task(\''+cat+'\')">Dodaj zadanie</button></details>';}
function newID(){return 'custom-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);}
function freqOpts(f,dow,on){return f==='week2'||f==='week3'?{freq:'week',count:Number(f.slice(-1))}:f==='fixed'?{freq:f,dow:Number(dow)}:f==='once'?{freq:f,on}: {freq:f};}
function addV2Task(cat){const label=document.getElementById('taskTitle-'+cat).value.trim(),f=document.getElementById('taskFreq-'+cat).value,dow=document.getElementById('taskDow-'+cat).value;if(!label)return;v2().custom.push({id:newID(),cat,label,from:day(),custom:true,...freqOpts(f,dow,day())});save();refresh();}
function editCustom(r){const label=prompt('Nazwa zadania',r.label);if(!label?.trim())return;const code=prompt('Częstotliwość: daily (codziennie), week (tydzień), week2, week3, month (miesiąc), fixed (dzień tygodnia), once (jednorazowo)',r.count>1?'week'+r.count:r.freq);if(!['daily','week','week2','week3','month','fixed','once'].includes(code))return;let dow=r.dow||0;if(code==='fixed'){let d=prompt('Dzień tygodnia: 0 niedziela, 1 poniedziałek, ... 6 sobota',dow);if(d===null||!/^[0-6]$/.test(d))return;dow=Number(d);}
 const old=v2().custom.find(t=>t.id===r.id&&(!t.until||t.until>day())&&t.from<=day());if(!old)return;const from=shift(day(),1),opt=freqOpts(code,dow,from),changed=opt.freq!==old.freq||(opt.count||1)!==(old.count||1)||opt.dow!==old.dow;v2().custom=v2().custom.filter(t=>!(t.from===from&&t.cat===old.cat&&(t.id===old.id||t.replaces===old.id)));old.until=from;v2().custom.push({id:changed?newID():old.id,replaces:old.id,cat:r.cat,label:label.trim(),from,custom:true,...opt});save();alert('Zmiana zacznie obowiązywać jutro. Historia pozostaje bez zmian.');refresh();}
checklist=function(cat){
 if(!active())return legacyChecklist(cat);
 const list=rowsFor(cat,date);
 return '<article><h2>Gotowa lista zadań</h2>'+(['daily','fixed','week','month','last','once'].map(f=>{let group=list.map((r,i)=>({r,i})).filter(x=>x.r.freq===f);return group.length?'<h3 class="muted">'+esc(f==='week'?'Zadania tygodniowe':f==='month'?'Zadania miesięczne':frequency[f])+'</h3>'+group.map(({r,i})=>v2Line(r,cat,i)).join(''):'';}).join('')||'<p class="muted">Brak zadań do wykonania w tym dniu.</p>')+(date===day()?taskForm(cat):'')+'</article>';
};
resetTasks=function(){if(!confirm('Przywrócić ukryte zadania od dzisiaj?'))return;for(const h of v2().hidden)if(!h.until||h.until>day())h.until=day();data.hiddenTasks=[];save();home();};
mode=function(){data.minimum=!data.minimum;if(date===day())v2().modes[date]=data.minimum;save();home();};
function progressGroup(r){
 if(r.freq==='month'||r.freq==='last')return 'month';
 if(r.freq==='week'||(r.freq==='fixed'&&(r.cat==='sunday'||r.custom)))return 'week';
 return 'day';
}
function summarize(start,end,group=null){
 const byCat={},quota=new Map();for(const m of mods)byCat[m[0]]=new Map();
 for(let d=start;d<=end;d=shift(d,1)){
  for(const m of mods){const cat=m[0];if(cat==='water')continue;for(const r of rows(cat,d)){
    if(group&&progressGroup(r)!==group)continue;
    const map=byCat[cat],prior=map.get(r.k);
    if(active(d)&&r.count>1){const group=r.id+'|'+week(d);const q=quota.get(group)||{r,cat,first:r.slot,days:new Set()};q.first=Math.min(q.first,r.slot);q.days.add(d);quota.set(group,q);}
    map.set(r.k,{done:!!(prior?.done||r.done),skipped:!r.done&&!prior?.done&&!!r.skipped&&(prior?.skipped??true)});
  }}
 }
 // W podsumowaniu okresu częstotliwości 2×/3× liczymy kolejne realne okazje,
 // nawet gdy poprzednia nie została wykonana. Nie doliczamy przyszłych dni.
 for(const [group,q] of quota){for(let slot=q.first;slot<=Math.min(q.r.count,q.first+q.days.size-1);slot++){const k=group+'|'+slot;if(!byCat[q.cat].has(k))byCat[q.cat].set(k,{done:false,skipped:false});}}
 return Object.fromEntries(Object.entries(byCat).map(([cat,map])=>{let list=[...map.values()],skip=list.filter(x=>x.skipped).length,done=list.filter(x=>x.done).length;return [cat,{n:list.length-skip,done,skip}];}));
}
const progressTitles={day:'Zadania dzienne',week:'Zadania tygodniowe',month:'Zadania miesięczne'};
function totalProgress(results){return Object.values(results).reduce((a,r)=>({n:a.n+r.n,done:a.done+r.done,skip:a.skip+r.skip}),{n:0,done:0,skip:0});}
function pctProgress(r){return r.n?Math.round(r.done/r.n*100):0;}
function chartProgress(r,label,range=''){
 return (range?'<small>'+esc(range)+'</small>':'')+'<h2 style="margin:8px 0">'+esc(label)+'</h2><p style="font-size:20px;margin:6px 0"><b>'+ (r.n?pctProgress(r)+'%':'—')+'</b></p><p>'+r.done+' / '+r.n+' wykonanych • '+(r.n-r.done)+' pozostałych • '+r.skip+' pominiętych</p><div class="bar"><i style="width:'+pctProgress(r)+'%"></i></div>';
}
function periodStart(d,p){return p==='week'?week(d):p==='month'?month(d)+'-01':d;}
function clampStart(start,end){return end>=START&&start<START?START:start;}
function progressRanges(end,p){
 const start=clampStart(periodStart(end,p),end);
 return {day:[start,end],week:[clampStart(p==='month'?start:periodStart(end,'week'),end),end],month:[clampStart(periodStart(end,'month'),end),end]};
}
progress=function(p=period){
 if(!['day','week','month'].includes(p))p='day';period=p;current='';
 if(!validDay(date))date=day();
 const selected=date,end=selected>day()?day():selected,ranges=progressRanges(end,p),start=ranges.day[0],trial=end<START;
 const groups=Object.fromEntries(Object.entries(ranges).map(([g,[a,b]])=>[g,summarize(a,b,g)]));
 let waterTotal=0,waterDays=0,days=0;for(let d=start;d<=end;d=shift(d,1)){const v=data['water:'+d]||0;waterTotal+=v;waterDays+=v>=(data.waterGoal||2000)?1:0;days++;}
 const controls=[['day','Dzień'],['week','Tydzień'],['month','Miesiąc']].map(([v,t])=>'<button style="'+(v===p?'outline:2px solid #ad7189':'')+'" onclick="progress(\''+v+'\')">'+t+'</button>').join(' ');
 const cards=Object.keys(progressTitles).map(g=>'<article>'+chartProgress(totalProgress(groups[g]),progressTitles[g],ranges[g].join(' – ')+(trial?' • okres próbny':''))+'</article>').join('');
 const details=mods.map(m=>{
  if(m[0]==='water')return '<article><b>'+m[3]+' '+m[1]+'</b><p>'+waterTotal+' ml • cel osiągnięty: '+waterDays+'/'+days+' dni</p></article>';
  const list=Object.keys(progressTitles).map(g=>({g,r:groups[g][m[0]]})).filter(({r})=>r.n||r.skip);
  return '<article><b>'+m[3]+' '+esc(m[1])+'</b>'+(list.length?list.map(({g,r})=>'<p style="margin:12px 0 6px"><small>'+progressTitles[g]+'</small><br>'+r.done+' / '+r.n+' wykonanych • '+(r.n?pctProgress(r)+'%':'Brak zadań')+' • pominięto: '+r.skip+'</p><div class="bar"><i style="width:'+pctProgress(r)+'%"></i></div>').join(''):'<p class="muted">Brak zadań w tym okresie.</p>')+'</article>';
 }).join('');
 app.innerHTML='<button onclick="home()">‹ Powrót</button><h1>Moje postępy</h1><label>Data odniesienia<input type="date" value="'+selected+'" max="'+day()+'" onchange="date=this.value;progress()"></label><p>'+controls+'</p>'+cards+'<p class="muted">Każdy rodzaj zadań ma własny wynik. Zadania tygodniowe i miesięczne nie obniżają wyniku dziennego. Cykle liczymy tylko raz na każde wymagane wykonanie, do wybranej daty. Wcześniejsze zadania z wersji 1 zachowują archiwalny wynik w zadaniach dziennych.</p><h2>Według zakładek</h2>'+details;
};
const fieldSpec={
 body:[['weight','Waga (kg)','number'],['waist','Talia (cm)','number'],['hips','Biodra (cm)','number'],['belly','Brzuch (cm)','number'],['thigh','Udo (cm)','number'],['arm','Ramię (cm)','number'],['wellbeing','Samopoczucie i kondycja','text']],
 fitness:[['steps','Kroki','number'],['minutes','Czas aktywności (min)','number'],['activity','Rodzaj aktywności','text']],
 sleep:[['hours','Orientacyjna liczba godzin snu','number'],['quality','Jakość snu','text']],
 journal:[['good','Co dobrego wydarzyło się dzisiaj?','textarea'],['thanks','Za co jestem wdzięczna?','textarea'],['success','Z czego jestem dumna?','textarea'],['tomorrow','Co chciałabym jutro zrobić inaczej?','textarea']]
};
function valueFields(id){
 const spec=fieldSpec[id];if(!spec)return '';
 const store=id==='body'?v2().bodyRecords:v2().dayNotes;const k=id==='body'?date:id+'|'+date;const vals=store[k]||{};const dis=date>day()?' disabled':'';
 return '<article><h2>'+({body:'Pomiary',fitness:'Zapis aktywności',sleep:'Zapis snu',journal:'Twój dziennik'}[id])+'</h2>'+spec.map(([key,label,type])=>'<label>'+esc(label)+(type==='textarea'?'<textarea id="record-'+key+'"'+dis+'>'+esc(vals[key]||'')+'</textarea>':'<input id="record-'+key+'" type="'+type+'" '+(type==='number'?'min="0" step="any" ':'')+'value="'+esc(vals[key]??'')+'"'+dis+'>')+'</label>').join('')+(dis?'':'<button onclick="saveFields(\''+id+'\')">Zapisz wpis</button>')+'</article>';
}
function saveFields(id){
 if(date>day())return;
 const vals={};for(const [k,label,type] of fieldSpec[id]){const raw=document.getElementById('record-'+k).value.trim();if(type==='number'&&raw!==''&&(!Number.isFinite(Number(raw))||Number(raw)<0)){alert('Sprawdź pole: '+label);return;}vals[k]=raw;}
 if(id==='body')v2().bodyRecords[date]=vals;else v2().dayNotes[id+'|'+date]=vals;
 const links={body:{weight:'weight',waist:'measure1',hips:'measure2',belly:'measure3',thigh:'measure4',arm:'measure5',wellbeing:'measure7'},fitness:{steps:'fitness1'},sleep:{hours:'sleep3',quality:'sleep4'},journal:{good:'journal2',thanks:'journal3',success:'journal4',tomorrow:'journal5'}};
 for(const [k,t] of Object.entries(links[id]||{})){const r=rowsFor(id,date,false).find(x=>x.id===t);if(vals[k]!==''&&r&&!r.done&&!r.locked){v2().done[r.k]={id:r.id,cat:id,label:r.label,freq:r.freq,date,slot:r.slot};delete v2().skips[date+'|'+r.k];}}
 save();openMod(id);
}
function weightHistory(){
 const map={};
 for(const x of entries('body')){const n=Number(String(x.a).replace(',','.'));if(validDay(x.date)&&n>0)map[x.date]=n;}
 for(const [d,v] of Object.entries(v2().bodyRecords)){const n=Number(v.weight);if(n>0)map[d]=n;}
 const values=Object.entries(map).sort(([a],[b])=>a.localeCompare(b));
 if(!values.length)return '<article><h2>Historia pomiarów</h2><p class="muted">Jeszcze nie ma zapisanych pomiarów wagi.</p></article>';
 return '<article><h2>Historia pomiarów</h2><canvas id="weightChart" width="600" height="200" style="width:100%;height:auto" role="img" aria-label="Wykres zapisanej wagi"></canvas><details><summary>Wartości pomiarów</summary>'+values.slice().reverse().map(([d,w])=>'<p>'+esc(d)+' • '+w+' kg</p>').join('')+'</details><details><summary>Historia pozostałych pomiarów</summary>'+Object.entries(v2().bodyRecords).sort(([a],[b])=>b.localeCompare(a)).map(([d,v])=>'<p><b>'+esc(d)+'</b><br>'+fieldSpec.body.filter(([k])=>k!=='weight'&&v[k]).map(([k,l])=>esc(l)+': '+esc(v[k])).join('<br>')+'</p>').join('')+'</details></article>';
}
function drawWeight(){
 const el=document.getElementById('weightChart');if(!el)return;const map={};for(const x of entries('body')){const n=Number(String(x.a).replace(',','.'));if(validDay(x.date)&&n>0)map[x.date]=n;}for(const [d,v] of Object.entries(v2().bodyRecords)){const n=Number(v.weight);if(n>0)map[d]=n;}
 let a=Object.entries(map).sort(([x],[y])=>x.localeCompare(y)).slice(-30),ctx=el.getContext('2d');if(!a.length||!ctx)return;let min=Math.min(...a.map(x=>x[1]))-1,max=Math.max(...a.map(x=>x[1]))+1,x=i=>45+(a.length===1?260:i*520/(a.length-1)),y=v=>155-(v-min)/(max-min)*125;ctx.font='14px system-ui';ctx.fillStyle='#775563';ctx.strokeStyle='#ead4dd';for(let i=0;i<=3;i++){let v=min+(max-min)*i/3;ctx.fillText(v.toFixed(1),0,y(v)+4);ctx.beginPath();ctx.moveTo(45,y(v));ctx.lineTo(570,y(v));ctx.stroke();}
 ctx.strokeStyle='#b67d95';ctx.lineWidth=3;ctx.beginPath();a.forEach((v,i)=>i?ctx.lineTo(x(i),y(v[1])):ctx.moveTo(x(i),y(v[1])));ctx.stroke();ctx.fillStyle='#955b75';a.forEach((v,i)=>{ctx.beginPath();ctx.arc(x(i),y(v[1]),4,0,Math.PI*2);ctx.fill();});ctx.fillText(a[0][0],45,184);if(a.length>1)ctx.fillText(a.at(-1)[0],482,184);
}
function challengeCalendar(){
 const list=challenge2.map((label,i)=>{let d=shift(START,i),r=rows('challenge',d),completed=r.some(t=>t.done);return '<button style="min-width:42px;'+(completed?'background:#a96d87;color:white;':d===date?'outline:2px solid #ad7189;':'')+'" onclick="date=\''+d+'\';openMod(\'challenge\')" aria-label="Dzień '+(i+1)+(completed?' wykonany':'')+'">'+(i+1)+(completed?' ✓':'')+'</button>';});return '<article><h2>30 dni • 25.12 – 23.01</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">'+list.join('')+'</div><p class="muted">Wybierz dzień, aby zobaczyć zadanie.</p></article>';
}
const oldMood=mood;
mood=function(v){if(date>day())return;(data.moods??={})[date]=v;if(active()){let r=rowsFor('journal',date,false).find(x=>x.id==='journal1');if(r&&!r.done&&!r.locked){v2().done[r.k]={id:r.id,cat:'journal',label:r.label,freq:r.freq,date,slot:r.slot};delete v2().skips[date+'|'+r.k];}}save();openMod('journal');};
const oldCheck=checklist;
checklist=function(cat){if(active())return oldCheck(cat);if(date===day())return legacyChecklist(cat);let list=legacyRows(cat,date);return '<article><h2>Zadania z poprzedniej wersji</h2>'+list.map(r=>'<div class="line"><input type="checkbox" disabled '+(r.done?'checked':'')+'><div>'+esc(r.label)+(r.skipped?'<br><small>Pominięto</small>':'')+'</div></div>').join('')+'</article>';};
const names={food:['Posiłki','Odhacz zjedzone posiłki'],glow:['Pielęgnacja i uroda','Poranna, wieczorna i cykliczna'],shower:['Prysznic i pielęgnacja ciała','Codzienna pielęgnacja i zabiegi'],mind:['Spokój','Odpoczynek'],learn:['Nauka i rozwój','Nauka i czytanie'],vision:['Tablica marzeń','Cele i inspiracje'],hair:['Włosy','Pielęgnacja włosów']};
mods.forEach(m=>{if(names[m[0]]){m[1]=names[m[0]][0];m[2]=names[m[0]][1];}});
function insertBeforeDetails(html){let anchor=app.querySelector(':scope > details');if(anchor)anchor.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('beforeend',html);}
openMod=function(id){
 legacyOpen(id);
 if(active()){
  if(fieldSpec[id])insertBeforeDetails(valueFields(id));
  if(id==='body'){insertBeforeDetails(weightHistory());drawWeight();}
  if(id==='challenge')insertBeforeDetails(challengeCalendar());
  if(id==='food'){let extra=app.querySelector(':scope > details');if(extra)extra.remove();if(!entries(id).length)app.lastElementChild?.remove();}
  if(id==='vision'){
   const extra=app.querySelector(':scope > details');if(extra){extra.open=true;const a=extra.querySelector('#a');if(a)a.insertAdjacentHTML('afterend','<label>Kategoria<select id="visionCategory">'+['Zdrowie','Wygląd','Rodzina','Finanse','Podróże','Rozwój zawodowy','Dom','Marzenia osobiste'].map(x=>'<option>'+x+'</option>').join('')+'</select></label>');}
  }
 }
 if(date>day()){app.querySelectorAll('input,textarea,select,button').forEach(el=>{if(el.type==='date'||el.textContent.includes('Powrót')||el.getAttribute('onclick')?.includes("openMod('challenge')"))return;el.disabled=true;});}
};
const legacyAdd=add;
add=async function(){if(date>day())return;if(current==='vision'&&active()){let title=document.getElementById('a'),b=document.getElementById('b'),category=document.getElementById('visionCategory');if(title?.value.trim()&&b&&category)b.value='Kategoria: '+category.value+'\n'+b.value;}return legacyAdd();};
home=function(){
 legacyHome();const n=daysBetween(START,day())+1,first=app.querySelector('article');
 if(first&&active()){
  const counts=totalProgress(summarize(date,date,'day'));
  first.innerHTML='<small>MOJA NAJLEPSZA WERSJA</small>'+chartProgress(counts,'Twój dzień')+'<p class="muted">Tylko zadania dzienne. Zadania tygodniowe i miesięczne mają osobne liczniki w Postępach.</p>';
 }
 if(first&&n>0)first.insertAdjacentHTML('beforebegin','<article style="background:#eed6e1;text-align:center"><small>MY BEST SELF ♡</small><h2 style="margin:8px 0">Dzień '+n+' ♡</h2><div>Moja przemiana</div></article>');
 if(!active()&&date===day())app.querySelector('h1')?.insertAdjacentHTML('afterend','<p class="muted">Aktualizacja 2.0 zacznie się '+v2().effective+', aby zachować dzisiejsze odhaczenia w poprzednim harmonogramie.</p>');
 if(date>day())app.querySelectorAll('.line input,.line button').forEach(e=>e.disabled=true);
};
document.querySelectorAll('nav button')[2].setAttribute('onclick','progress()');
initV2();home();
