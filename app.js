// i18n
const i18n = {
  ar:{badge:"أدوية علاج الأطفال الشائعة",ageWeight:"العمر والوزن المثالي",ageLabel:"العمر",
      weightKnown:"الوزن (اختياري إن لم يكن معروفًا نحسبه تقديريًا)",estimate:"احسب الوزن المثالي",
      months:"شهور",years:"سنوات",
      ageNote:"*الحساب تقديري بالمعادلات المعتمدة للأطفال (يفضل إدخال الوزن الحقيقي إن كان متاحًا).",
      doseCalc:"حاسبة الجرعات حسب الوزن",category:"الفئة",drug:"الدواء",
      concentration:"تركيز الشراب (mg/mL)",freq:"عدد الجرعات/اليوم (إن وجد)",
      calcBtn:"احسب الجرعة",reset:"إعادة الضبط",
      concHints:"قيم تركيزات شائعة للشراب (للتسهيل ويمكن تغييرها): باراسيتامول 120mg/5mL ⇒ 24 mg/mL • إيبوبروفين 100mg/5mL ⇒ 20 mg/mL • أموكسيسيلين 250mg/5mL ⇒ 50 mg/mL.",
      allMeds:"قائمة الأدوية (حسب الفئة)",thGeneric:"الاسم العلمي",thBrand:"الاسم التجاري",
      thUse:"الاستخدام",thDose:"الجرعة حسب الوزن",disclaimerTitle:"تنبيه طبي مهم",
      disclaimer:"هذه الأداة تعليمية لمساعدة الحساب فقط ولا تغني عن تقييم الطبيب. يرجى مراجعة التحذيرات، موانع الاستعمال، والحساسية، وضبط الجرعة في حالات الكلى/الكبد. لا تُعطى الأسبرين للأطفال. لا يُعطى إيبوبروفين لمن هم دون 6 أشهر إلا بتوجيه طبي. في الرضع وحديثي الولادة والجرعات العالية أو الحقن الوريدي يجب الرجوع لإرشادات متخصصة.",
      source:"المصدر: دليل الأدوية الشائعة للأطفال"},
  en:{badge:"Common Pediatric Medicines",ageWeight:"Age & Ideal Weight",ageLabel:"Age",
      weightKnown:"Weight (optional; estimated if blank)",estimate:"Estimate ideal weight",
      months:"Months",years:"Years",
      ageNote:"*Estimated using pediatric formulas. Prefer actual measured weight when available.",
      doseCalc:"Weight-based Dose Calculator",category:"Category",drug:"Drug",
      concentration:"Syrup concentration (mg/mL)",freq:"Doses/day (if applicable)",
      calcBtn:"Calculate dose",reset:"Reset",
      concHints:"Typical syrup concentrations (editable): Paracetamol 120mg/5mL ⇒ 24 mg/mL • Ibuprofen 100mg/5mL ⇒ 20 mg/mL • Amoxicillin 250mg/5mL ⇒ 50 mg/mL.",
      allMeds:"Medicines list (by category)",thGeneric:"Generic name",thBrand:"Brand name",
      thUse:"Indication",thDose:"Weight-based dosing",disclaimerTitle:"Medical Disclaimer",
      disclaimer:"This tool is educational and does not replace medical judgment. Review warnings, contraindications, allergies, and adjust in renal/hepatic impairment. Avoid aspirin in children. Ibuprofen generally not for <6 months unless directed by a clinician. For neonates/high doses/IV use follow specialist guidance.",
      source:"Source: Common pediatric medicines guide"}
}
let currentLang='ar'
function setLang(lang){
  currentLang=lang;
  document.documentElement.dir = lang==='ar' ? 'rtl':'ltr'
  document.documentElement.lang = lang
  document.getElementById('site-title').textContent = lang==='ar'?
   'أدوية علاج الأطفال الشائعة بالجرعات حسب السن والوزن':'Common Pediatric Medicines – Dosing by Age & Weight'
  document.getElementById('site-sub').textContent =
   'إعداد دكتور أحمد فوزي عبدالعال – Pediatric common medicines with dosing by age & weight'
  document.getElementById('site-badge').children[1].textContent = i18n[lang].badge
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n'); el.textContent = i18n[lang][key]
  })
  renderTabs(); renderMedicineList();
}
// Weight estimate
function estimateWeight(){
  const val=parseFloat(document.getElementById('ageValue').value);
  const unit=document.getElementById('ageUnit').value;
  if(isNaN(val)||val<0){
    document.getElementById('weightResult').innerHTML = `<strong class="danger">${currentLang==='ar'?'أدخل عمرًا صحيحًا':'Enter a valid age'}</strong>`;
    return
  }
  let kg;
  if(unit==='months'){
    if(val<=12){kg=4+0.5*val}
    else{const yrs=val/12; kg = yrs<=6 ? 8+2*yrs : 7+3*yrs}
  }else{
    if(val<=1){kg=4+0.5*(val*12)}
    else if(val<=6){kg=8+2*val}
    else{kg=7+3*val}
  }
  kg=Math.max(kg,2.5)
  document.getElementById('weightKg').value = kg.toFixed(1)
  document.getElementById('weightResult').innerHTML =
   `<div class="flex"><span class="pill">⚖️ ${currentLang==='ar'?'الوزن التقديري':'Estimated weight'}: <strong>${kg.toFixed(1)} kg</strong></span>
    <span class="pill">👶 ${currentLang==='ar'?'العمر':'Age'}: ${val} ${currentLang==='ar'?(unit==='months'?'شهور':'سنوات'):(unit==='months'?'months':'years')}</span></div>`
}

// Dataset
const MEDS={
  categories:{
    antibiotics:{ar:'مضادات حيوية',en:'Antibiotics'},
    antipyretics:{ar:'أدوية سخونية',en:'Antipyretics'},
    cough:{ar:'أدوية سعال',en:'Cough/Respiratory'},
    antiemetic:{ar:'أدوية ترجيع',en:'Antiemetics'},
    diarrhea:{ar:'أدوية إسهال',en:'Diarrhea'},
    allergy:{ar:'أدوية حساسية',en:'Allergy'},
    cold:{ar:'أدوية للبرد',en:'Cold remedies'},
    analgesic:{ar:'أدوية مسكنات',en:'Analgesics'},
    colic:{ar:'أدوية مغص',en:'Colic'},
    constipation:{ar:'أدوية إمساك',en:'Constipation'}
  },
  items:[
    {generic:'Amoxicillin',brand:'Amoxil / Moxillin',use_ar:'التهابات تنفسية / أذن وسطى',use_en:'Respiratory / Otitis media',category:'antibiotics',dose:{type:'per_kg_per_day_split',mg_per_kg:60,min:40,max:90,doses_per_day:2},notes:'حسب شدة العدوى 40–90 mg/kg/day ÷ 2–3'},
    {generic:'Amoxicillin + Clavulanate',brand:'Augmentin / Curam',use_ar:'التهابات بكتيرية متنوعة',use_en:'Various bacterial infections',category:'antibiotics',dose:{type:'per_kg_per_day_split',mg_per_kg:60,min:40,max:90,doses_per_day:2},notes:'حسب الأموكسيسيلين 40–90 mg/kg/day ÷ 2–3'},
    {generic:'Cefalexin',brand:'Keflex',use_ar:'التهابات جلد/مسالك/تنفس',use_en:'Skin/UTI/Respiratory',category:'antibiotics',dose:{type:'per_kg_per_day_split',mg_per_kg:40,min:25,max:50,doses_per_day:3},notes:'25–50 mg/kg/day q6–8h'},
    {generic:'Ceftriaxone',brand:'Rocephin',use_ar:'التهابات شديدة / حمى',use_en:'Severe infections / Fever',category:'antibiotics',dose:{type:'per_kg_per_day',mg_per_kg:60,min:50,max:75},notes:'حد أقصى 2 جم/يوم'},
    {generic:'Azithromycin',brand:'Zithromax / Azro',use_ar:'التهابات صدر / لوز',use_en:'Chest / Tonsillitis',category:'antibiotics',dose:{type:'azithro'},notes:'اليوم الأول 10 mg/kg ثم 5 mg/kg/يوم × 4 أيام'},
    {generic:'Paracetamol',brand:'Sital / Calpol / Panadol',use_ar:'خافض حرارة وألم',use_en:'Antipyretic/Analgesic',category:'antipyretics',dose:{type:'per_kg_per_dose',mg_per_kg:15,min:10,max:15,interval:'q6–8h',max_mg_per_kg_day:60},defaultConc:24},
    {generic:'Ibuprofen',brand:'Brufen / Advil / Nurofen',use_ar:'خافض حرارة ومضاد التهاب',use_en:'Antipyretic/Anti-inflammatory',category:'antipyretics',dose:{type:'per_kg_per_dose',mg_per_kg:10,min:5,max:10,interval:'q6–8h',max_mg_per_kg_day:40},defaultConc:20},
    {generic:'Salbutamol',brand:'Ventolin / Salamol',use_ar:'موسع شعب هوائية (ربو/كحة)',use_en:'Bronchodilator',category:'cough',dose:{type:'range_note',text_ar:'شراب 0.1–0.2 mg/kg كل 8 ساعات أو جلسات تبخير حسب التوجيه',text_en:'Syrup 0.1–0.2 mg/kg every 8h or nebulization as directed'}},
    {generic:'Ambroxol',brand:'Mucosolvan',use_ar:'مذيب بلغم',use_en:'Mucolytic',category:'cough',dose:{type:'per_kg_per_day_split',mg_per_kg:1,doses_per_day:2},notes:'1 mg/kg/day ÷ 2–3'},
    {generic:'Dextromethorphan',brand:'Tussivan / Robitussin',use_ar:'مهدئ سعال',use_en:'Antitussive',category:'cough',dose:{type:'per_kg_per_day_split',mg_per_kg:1,doses_per_day:3,max_mg_day:60}},
    {generic:'Domperidone',brand:'Motilium',use_ar:'ترجيع',use_en:'Vomiting',category:'antiemetic',dose:{type:'per_kg_per_dose',mg_per_kg:0.25,interval:'q8h'}},
    {generic:'Ondansetron',brand:'Zofran',use_ar:'ترجيع شديد',use_en:'Severe vomiting',category:'antiemetic',dose:{type:'per_kg_per_dose',mg_per_kg:0.15,interval:'q8h',max_mg_dose:8}},
    {generic:'ORS',brand:'Oral Rehydration',use_ar:'إسهال وجفاف',use_en:'Diarrhea/dehydration',category:'diarrhea',dose:{type:'note_only',text_ar:'يعطى حسب الفقد والعمر وفق محاليل معالجة الجفاف',text_en:'Give per dehydration plan and age'}},
    {generic:'Zinc sulfate',brand:'Zincat / Zinconorm',use_ar:'إسهال',use_en:'Diarrhea',category:'diarrhea',dose:{type:'age_fixed',rule:(months)=> months<6?10:20,unit:'mg/day',duration:'× 14 يوم'}},
    {generic:'Nitazoxanide',brand:'Kidazide',use_ar:'إسهال طفيلي',use_en:'Protozoal diarrhea',category:'diarrhea',dose:{type:'age_bracket_fixed',brackets:[{fromY:4,toY:11,mg:100,times:2},{fromY:12,toY:99,mg:200,times:2}]},notes:'(أقراص/معلق حسب العمر)'},
    {generic:'Cetirizine',brand:'Zyrtec / Alerid',use_ar:'حساسية / رشح',use_en:'Allergic rhinitis',category:'allergy',dose:{type:'per_kg_per_day',mg_per_kg:0.25,max_mg_day:10,frequency_hint:'once daily'}},
    {generic:'Loratadine',brand:'Clarityne',use_ar:'حساسية / عطس',use_en:'Allergic rhinitis',category:'allergy',dose:{type:'weight_cut',cuts:[{ltKg:30,mg:5},{geKg:30,mg:10}],frequency_hint:'once daily'}},
    {generic:'Montelukast',brand:'Singulair',use_ar:'ربو / حساسية صدر',use_en:'Asthma/Allergy',category:'allergy',dose:{type:'age_fixed_tabs',rules:[{maxYears:6,mg:4},{maxYears:14,mg:5},{maxYears:99,mg:10}],frequency_hint:'once daily'}},
    {generic:'Paracetamol',brand:'Sital / Calpol',use_ar:'خافض حرارة مع البرد',use_en:'Fever with cold',category:'cold',dose:{type:'per_kg_per_dose',mg_per_kg:15,min:10,max:15,interval:'q6–8h',max_mg_per_kg_day:60},defaultConc:24},
    {generic:'Saline drops',brand:'Nasal saline',use_ar:'انسداد الأنف',use_en:'Nasal blockage',category:'cold',dose:{type:'note_only',text_ar:'2–3 قطرات بكل فتحة عند اللزوم',text_en:'2–3 drops/nostril as needed'}},
    {generic:'Vitamin C',brand:'Cevarol / C-Retard',use_ar:'داعم مناعة',use_en:'Immune support',category:'cold',dose:{type:'age_range_fixed',ranges:[{min:0,max:2,mg:100},{min:3,max:12,mg:250}]}},
    {generic:'Paracetamol',brand:'Sital / Calpol',use_ar:'مسكن خفيف',use_en:'Mild pain',category:'analgesic',dose:{type:'per_kg_per_dose',mg_per_kg:15,min:10,max:15,interval:'q6–8h',max_mg_per_kg_day:60},defaultConc:24},
    {generic:'Ibuprofen',brand:'Brufen',use_ar:'مسكن متوسط',use_en:'Moderate pain',category:'analgesic',dose:{type:'per_kg_per_dose',mg_per_kg:10,min:5,max:10,interval:'q6–8h',max_mg_per_kg_day:40},defaultConc:20},
    {generic:'Simethicone',brand:'Colic EZ / Disflatyl',use_ar:'مغص وانتفاخ',use_en:'Infantile colic',category:'colic',dose:{type:'fixed_note',text_ar:'20 mg بالفم بعد الرضاعة (حد أقصى 240 mg/يوم)',text_en:'20 mg PO after feeds (max 240 mg/day)'}},
    {generic:'Hyoscine butylbromide',brand:'Buscopan',use_ar:'مغص معوي',use_en:'Intestinal colic',category:'colic',dose:{type:'per_kg_per_day_split',mg_per_kg:0.3,doses_per_day:3,max_mg_day:20}},
    {generic:'Lactulose',brand:'Duphalac',use_ar:'إمساك',use_en:'Constipation',category:'constipation',dose:{type:'ml_per_kg_per_day_split',ml_per_kg:1.5,min:1,max:2,doses_per_day:2},notes:'1–2 mL/kg/day ÷ 2'},
    {generic:'Glycerin suppository',brand:'Glycerin',use_ar:'إمساك',use_en:'Constipation',category:'constipation',dose:{type:'note_only',text_ar:'تحميلة حسب العمر عند اللزوم',text_en:'Suppository PRN per age'}},
    {generic:'Polyethylene glycol (PEG)',brand:'Movicol',use_ar:'إمساك مزمن',use_en:'Chronic constipation',category:'constipation',dose:{type:'g_per_kg_per_day',g_per_kg:0.4}}
  ]
}

// Tabs
function renderTabs(){
  const tabs=document.getElementById('tabs'); tabs.innerHTML='';
  Object.entries(MEDS.categories).forEach(([key,val],idx)=>{
    const b=document.createElement('button'); b.className='tab'+(idx===0?' active':''); b.dataset.cat=key;
    b.textContent=currentLang==='ar'?val.ar:val.en;
    b.onclick=()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active')); b.classList.add('active'); renderMedicineList()}
    tabs.appendChild(b);
  })
}
function activeCategory(){ const a=document.querySelector('.tab.active'); return a? a.dataset.cat:Object.keys(MEDS.categories)[0] }
function renderMedicineList(){
  const tbody=document.getElementById('medList');
  const q=(document.getElementById('searchBox').value||'').toLowerCase();
  const cat=activeCategory(); tbody.innerHTML='';
  MEDS.items.filter(m=>m.category===cat).filter(m=>!q || [m.generic,m.brand,m.use_ar,m.use_en].join(' ').toLowerCase().includes(q)).forEach(m=>{
    const tr=document.createElement('tr');
    tr.innerHTML=`<td><strong>${m.generic}</strong></td><td>${m.brand||'-'}</td><td class="muted">${currentLang==='ar'?(m.use_ar||'-'):(m.use_en||'-')}</td><td class="muted">${doseText(m)}</td>`;
    tbody.appendChild(tr);
  })
}
function doseText(m){
  const d=m.dose; if(!d) return '-'
  switch(d.type){
    case 'per_kg_per_day_split': return `${d.min?d.min+'–':''}${d.mg_per_kg}${d.max?'–'+d.max:''} mg/kg/day ÷ ${d.doses_per_day||2}`
    case 'per_kg_per_day': return `${d.min?d.min+'–':''}${d.mg_per_kg}${d.max?'–'+d.max:''} mg/kg/day`
    case 'per_kg_per_dose': return `${d.min?d.min+'–':''}${d.mg_per_kg}${d.max?'–'+d.max:''} mg/kg ${d.interval||''}`
    case 'ml_per_kg_per_day_split': return `${d.min?d.min+'–':''}${d.ml_per_kg}${d.max?'–'+d.max:''} mL/kg/day ÷ ${d.doses_per_day||2}`
    case 'g_per_kg_per_day': return `${d.g_per_kg} g/kg/day`
    case 'azithro': return currentLang==='ar'?'اليوم 1: 10 mg/kg، الأيام 2–5: 5 mg/kg/يوم':'Day 1: 10 mg/kg; Days 2–5: 5 mg/kg/day'
    case 'age_fixed': return currentLang==='ar'?'10 mg (<6 شهور) أو 20 mg (≥6 شهور) يوميًا × 14 يوم':'10 mg (<6 mo) or 20 mg (≥6 mo) daily × 14 days'
    case 'age_bracket_fixed': return currentLang==='ar'?'100 mg مرتين/يوم (4–11 سنة) أو 200 mg مرتين/يوم (≥12 سنة)':'100 mg BID (4–11y) or 200 mg BID (≥12y)'
    case 'age_range_fixed': return currentLang==='ar'?'100–250 mg يوميًا حسب العمر':'100–250 mg daily by age'
    case 'weight_cut': return currentLang==='ar'?'5 mg (<30 كجم) أو 10 mg (≥30 كجم) يوميًا':'5 mg (<30 kg) or 10 mg (≥30 kg) daily'
    case 'age_fixed_tabs': return currentLang==='ar'?'٤ مج (≤6 سنوات) / ٥ مج (≤14) / ١٠ مج (≥15) مرة يوميًا':'4 mg (≤6y) / 5 mg (≤14y) / 10 mg (≥15y) once daily'
    case 'note_only': case 'range_note': case 'fixed_note': default: return currentLang==='ar'? d.text_ar:d.text_en
  }
}

// selectors
function populateSelectors(){
  const catSel=document.getElementById('category');
  catSel.innerHTML=Object.entries(MEDS.categories).map(([k,v])=>`<option value="${k}">${currentLang==='ar'?v.ar:v.en}</option>`).join('')
  populateDrugs()
}
function populateDrugs(){
  const cat=document.getElementById('category').value;
  const dSel=document.getElementById('drug');
  const items=MEDS.items.filter(m=>m.category===cat);
  dSel.innerHTML=items.map(m=>`<option value="${m.generic}">${m.generic} – ${m.brand}</option>`).join('')
  if(items.length){ document.getElementById('drug').value=items[0].generic; prepareDrug() }
}
function prepareDrug(){
  const drugName=document.getElementById('drug').value;
  const med=MEDS.items.find(m=>m.generic===drugName);
  const conc=document.getElementById('concentration');
  const freq=document.getElementById('freq');
  conc.value=med?.defaultConc||'';
  const d=med?.dose;
  if(d && d.type==='per_kg_per_day_split') freq.value=d.doses_per_day||2
  else if(d && d.type==='per_kg_per_dose') freq.value=4
  else if(d && d.type==='ml_per_kg_per_day_split') freq.value=d.doses_per_day||2
  else freq.value='';
  document.getElementById('doseResult').innerHTML=''
}
function resetCalc(){ document.getElementById('concentration').value=''; document.getElementById('freq').value=''; document.getElementById('doseResult').innerHTML='' }
function calculateDose(){
  const w=parseFloat(document.getElementById('weightKg').value);
  if(isNaN(w)||w<=0){ document.getElementById('doseResult').innerHTML=`<strong class="danger">${currentLang==='ar'?'أدخل وزن الطفل أولًا':'Enter child weight first'}.</strong>`; return }
  const drugName=document.getElementById('drug').value;
  const med=MEDS.items.find(m=>m.generic===drugName);
  if(!med) return;
  const d=med.dose||{};
  const conc=parseFloat(document.getElementById('concentration').value);
  const freq=parseInt(document.getElementById('freq').value);
  let html=`<div class="section-title">${med.generic} – ${med.brand}</div>`;
  html+=`<div class="muted">${currentLang==='ar'?med.use_ar:med.use_en}</div>`;
  function vol(mg){ if(!conc||conc<=0) return null; return mg/conc }
  switch(d.type){
    case 'per_kg_per_dose':{
      const mg_per_dose=d.mg_per_kg*w; const ml_per_dose=vol(mg_per_dose);
      html+=`<p>• ${currentLang==='ar'?'جرعة واحدة':'Per dose'}: <strong>${mg_per_dose.toFixed(0)} mg</strong>${ml_per_dose?` (${ml_per_dose.toFixed(2)} mL)`:''} ${d.interval?` – ${d.interval}`:''}</p>`;
      if(d.max_mg_per_kg_day){ const maxDay=d.max_mg_per_kg_day*w; html+=`<p class="note">${currentLang==='ar'?'الحد الأقصى/يوم':'Max/day'}: ${maxDay.toFixed(0)} mg</p>`}
      break;
    }
    case 'per_kg_per_day_split':{
      const doses=freq>0?freq:(d.doses_per_day||2);
      const mg_day=d.mg_per_kg*w; const mg_per_dose=mg_day/doses; const ml_per_dose=vol(mg_per_dose);
      html+=`<p>• ${currentLang==='ar'?'إجمالي اليوم':'Total/day'}: <strong>${mg_day.toFixed(0)} mg</strong> (${d.mg_per_kg} mg/kg/day)</p>`;
      html+=`<p>• ${currentLang==='ar'?'لكل جرعة':'Per dose'} × ${doses}: <strong>${mg_per_dose.toFixed(0)} mg</strong>${ml_per_dose?` (${ml_per_dose.toFixed(2)} mL)`:''}</p>`;
      if(d.min||d.max){ html+=`<p class="note">${currentLang==='ar'?'النطاق المعتاد':'Typical range'}: ${d.min||''}${d.min&&d.max?'–':''}${d.max||''} mg/kg/day</p>`}
      break;
    }
    case 'per_kg_per_day':{
      const mg_day=d.mg_per_kg*w; html+=`<p>• ${currentLang==='ar'?'إجمالي اليوم':'Total/day'}: <strong>${mg_day.toFixed(0)} mg</strong> (${d.mg_per_kg} mg/kg/day)</p>`;
      if(d.max_mg_day){ html+=`<p class="note">${currentLang==='ar'?'حد أقصى':'Max'}: ${d.max_mg_day} mg/day</p>`}
      if(med.notes) html+=`<p class="note">${med.notes||''}</p>`
      break;
    }
    case 'azithro':{
      const day1=10*w; const days2_5=5*w; const v1=vol(day1), v2=vol(days2_5);
      html+=`<p>• Day 1: <strong>${day1.toFixed(0)} mg</strong>${v1?` (${v1.toFixed(2)} mL)`:''}</p>`;
      html+=`<p>• Days 2–5: <strong>${days2_5.toFixed(0)} mg</strong>${v2?` (${v2.toFixed(2)} mL)`:''} ${currentLang==='ar'?'يوميًا':'daily'}</p>`;
      break;
    }
    case 'ml_per_kg_per_day_split':{
      const doses=freq>0?freq:(d.doses_per_day||2);
      const ml_day=(d.ml_per_kg)*w; const ml_dose=ml_day/doses;
      html+=`<p>• ${currentLang==='ar'?'إجمالي اليوم':'Total/day'}: <strong>${ml_day.toFixed(1)} mL</strong> (${d.ml_per_kg} mL/kg/day)</p>`;
      html+=`<p>• ${currentLang==='ar'?'لكل جرعة':'Per dose'} × ${doses}: <strong>${ml_dose.toFixed(1)} mL</strong></p>`;
      break;
    }
    case 'g_per_kg_per_day':{
      const g_day=d.g_per_kg*w; html+=`<p>• ${currentLang==='ar'?'إجمالي اليوم':'Total/day'}: <strong>${g_day.toFixed(2)} g</strong> (${d.g_per_kg} g/kg/day)</p>`;
      break;
    }
    case 'age_fixed':{
      const months=readAgeInMonths(); const mg=d.rule(months);
      html+=`<p>• ${currentLang==='ar'?'الجرعة اليومية':'Daily dose'}: <strong>${mg} mg</strong> ${d.duration||''}</p>`; break;
    }
    case 'age_bracket_fixed':{
      const years=readAgeInYears(); const b=d.brackets.find(x=> years>=x.fromY && years<=x.toY);
      if(b){ html+=`<p>• ${currentLang==='ar'?'الجرعة':'Dose'}: <strong>${b.mg} mg</strong> × ${b.times} ${currentLang==='ar'?'مرات/يوم':'times/day'}</p>` } else { html+=`<p class="danger">${currentLang==='ar'?'العمر خارج النطاق':'Age out of range'}</p>`}
      break;
    }
    case 'weight_cut':{
      const wkg=parseFloat(document.getElementById('weightKg').value);
      const rule=d.cuts.find(c=> (c.ltKg && wkg < c.ltKg) || (c.geKg && wkg >= c.geKg));
      if(rule){ html+=`<p>• ${currentLang==='ar'?'الجرعة اليومية':'Daily dose'}: <strong>${rule.mg} mg</strong> ${d.frequency_hint||''}</p>`}
      break;
    }
    case 'age_fixed_tabs':{
      const years=readAgeInYears(); let mg=10;
      for(const r of d.rules){ if(years<=r.maxYears){ mg=r.mg; break } }
      html+=`<p>• ${currentLang==='ar'?'الجرعة اليومية':'Daily dose'}: <strong>${mg} mg</strong> ${d.frequency_hint||''}</p>`; break;
    }
    default: html+=`<p>${doseText(med)}</p>`
  }
  if(med.notes){ html+=`<p class="note">${med.notes}</p>` }
  document.getElementById('doseResult').innerHTML=html;
}
function readAgeInMonths(){ const v=parseFloat(document.getElementById('ageValue').value||'0'); const unit=document.getElementById('ageUnit').value; return unit==='months'?v:v*12 }
function readAgeInYears(){ const v=parseFloat(document.getElementById('ageValue').value||'0'); const unit=document.getElementById('ageUnit').value; return unit==='years'?v:v/12 }
renderTabs(); renderMedicineList(); populateSelectors(); setLang('ar');