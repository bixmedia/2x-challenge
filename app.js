const SUPABASE_URL = "https://kiacfkclzlkfnqcqkwud.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Qs4LP-jumVpBnWkBscOPKg_baeBY3nQ";
const supabaseReady = window.supabase && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_");
const sb = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const translations = {
  kaa: {
    login:"Кириў",register:"Тіркелiw",logout:"Шығыў",platform:"TRADING SKILLS PLATFORM",
    heroLine1:"ӨЗИҢДИ ЖЕҢ.",heroLine2:"ТӘЎЕКЕЛШИЛИКТИ БАСҚАР.",heroText:"7 есик. 7 сынақ. Бир мақсет — тәртипли трейдинг.",
    start:"Баслаў",explore:"Есиклерди көриў",disclaimer:"Бул оқыў платформасы. Пайдаға кепиллик бермейди.",
    progress:"Прогресс",discipline:"Тәртип",personalSpace:"PERSONAL SPACE",dashboard:"Жеке кабинет",
    guestMode:"Қонақ режимі",startingCapital:"Басланғыш капитал",capitalHint:"Мысал ушын. Бул кирис кепиллиги емес.",
    doorsPassed:"Өтилген есиклер",examResults:"Имтихан нәтийжелери",examHint:"Ҳәзирше нәтийже жоқ",
    yourPath:"YOUR TRAINING PATH",sevenDoors:"7 есик — 7 басқыш",doorHint:"Ҳәр бир басқышта билим, практика ҳәм имтихан.",
    riskTitle:"Тәўекелди басқарыў",riskText:"Ҳәр бир мәмиле алдында тәўекелди есапла.",
    learnTitle:"Үйрениў ҳәм практика",learnText:"Теорияны тапсырмалар менен беккемле.",
    trackTitle:"Өсиўди бақлаў",trackText:"Өз нәтийжелеріңди ҳәм тәртибиңди бақла.",
    footer:"Тәртип — ең үлкен артықшылық.",fullName:"Аты-жөни",username:"Username",
    emailOrUser:"Email ямаса username",password:"Қупыя сөз",authNote:"Email менен тастыйықлаў талап етиледи. Пароль Supabase арқалы қәўипсиз сақланады.",
    loginSubtitle:"Email ямаса username арқалы кириң.",registerSubtitle:"Өз аккаунтыңызды ашың.",switchToRegister:"Аккаунтыңыз жоқ па? Тиркелиң",
    switchToLogin:"Аккаунтыңыз бар ма? Кириң",save:"Сақлаў",saved:"Сақланды.",localSaved:"Бул қурылмада сақланды. Бултлы сақлаў ушын Supabase қосың.",
    supabaseMissing:"Supabase ҳәзирше қосылмаған. Алды менен жобаның URL ҳәм anon key мәлимлемелерин киритиң.",
    authError:"Кириў орынланбады. Email/парольди тексериң.",registerSuccess:"Тастыйықлаў хаты email адресиңизге жиберилди.",
    loggedIn:"Аккаунтқа кирдиңиз.",loggedOut:"Аккаунттан шықтыңыз.",needLogin:"Бул есикти өтиў ушын аккаунтқа кириң.",
    locked:"ЖАБЫҚ",available:"БАСЛАЎҒА ТАЙЫН",door:"ЕСИК",assets:"Инструментлер",stage:"Оқыў басқышы",
    doorIntro:"Бул басқышта стратегияны үйренесиз, практика тапсырмаларын орындайсыз ҳәм билимди имтиханда тексересиз.",
    close:"Жабыў",depositSaved:"Капитал сақланды."
  },
  ru: {
    login:"Войти",register:"Регистрация",logout:"Выйти",platform:"ПЛАТФОРМА ТОРГОВЫХ НАВЫКОВ",
    heroLine1:"ПОБЕДИ СЕБЯ.",heroLine2:"УПРАВЛЯЙ РИСКОМ.",heroText:"7 дверей. 7 испытаний. Одна цель — дисциплинированная торговля.",
    start:"Начать",explore:"Посмотреть этапы",disclaimer:"Это обучающая платформа. Она не гарантирует прибыль.",
    progress:"Прогресс",discipline:"Дисциплина",personalSpace:"ЛИЧНОЕ ПРОСТРАНСТВО",dashboard:"Личный кабинет",
    guestMode:"Гостевой режим",startingCapital:"Стартовый капитал",capitalHint:"Учебный пример. Это не обещание дохода.",
    doorsPassed:"Пройдено дверей",examResults:"Результаты экзаменов",examHint:"Пока нет результатов",
    yourPath:"ВАШ УЧЕБНЫЙ ПУТЬ",sevenDoors:"7 дверей — 7 этапов",doorHint:"На каждом этапе: знания, практика и экзамен.",
    riskTitle:"Управление риском",riskText:"Рассчитывайте риск до каждой сделки.",
    learnTitle:"Обучение и практика",learnText:"Закрепляйте теорию практическими заданиями.",
    trackTitle:"Отслеживание прогресса",trackText:"Следите за результатами и дисциплиной.",
    footer:"Дисциплина — главное преимущество.",fullName:"Имя",username:"Имя пользователя",
    emailOrUser:"Email или имя пользователя",password:"Пароль",authNote:"Для регистрации требуется подтверждение email. Пароль безопасно обрабатывает Supabase.",
    loginSubtitle:"Войдите по email или имени пользователя.",registerSubtitle:"Создайте свой аккаунт.",switchToRegister:"Нет аккаунта? Зарегистрироваться",
    switchToLogin:"Уже есть аккаунт? Войти",save:"Сохранить",saved:"Сохранено.",localSaved:"Сохранено на этом устройстве. Для облачного хранения подключите Supabase.",
    supabaseMissing:"Supabase пока не подключён. Сначала укажите URL проекта и публичный anon key.",
    authError:"Не удалось войти. Проверьте email и пароль.",registerSuccess:"Письмо для подтверждения отправлено на ваш email.",
    loggedIn:"Вы вошли в аккаунт.",loggedOut:"Вы вышли из аккаунта.",needLogin:"Войдите в аккаунт, чтобы открыть этот этап.",
    locked:"ЗАКРЫТО",available:"ГОТОВ К ИЗУЧЕНИЮ",door:"ДВЕРЬ",assets:"Инструменты",
    stage:"Учебный этап",doorIntro:"Изучите стратегию, выполните практические задания и проверьте знания на экзамене.",
    close:"Закрыть",depositSaved:"Капитал сохранён."
  },
  uz: {
    login:"Kirish",register:"Ro‘yxatdan o‘tish",logout:"Chiqish",platform:"TRADING KO‘NIKMALARI PLATFORMASI",
    heroLine1:"O‘ZINGIZNI YENG.",heroLine2:"XAVFNI BOSHQARING.",heroText:"7 eshik. 7 sinov. Bitta maqsad — intizomli savdo.",
    start:"Boshlash",explore:"Bosqichlarni ko‘rish",disclaimer:"Bu o‘quv platformasi. Foydani kafolatlamaydi.",
    progress:"Jarayon",discipline:"Intizom",personalSpace:"SHAXSIY MAYDON",dashboard:"Shaxsiy kabinet",
    guestMode:"Mehmon rejimi",startingCapital:"Boshlang‘ich kapital",capitalHint:"O‘quv misoli. Bu daromad va’dasi emas.",
    doorsPassed:"O‘tilgan eshiklar",examResults:"Imtihon natijalari",examHint:"Hozircha natija yo‘q",
    yourPath:"SIZNING TA’LIM YO‘LINGIZ",sevenDoors:"7 eshik — 7 bosqich",doorHint:"Har bir bosqichda bilim, amaliyot va imtihon.",
    riskTitle:"Riskni boshqarish",riskText:"Har bir bitimdan oldin riskni hisoblang.",
    learnTitle:"Ta’lim va amaliyot",learnText:"Nazariyani amaliy topshiriqlar bilan mustahkamlang.",
    trackTitle:"Rivojlanishni kuzatish",trackText:"Natijalar va intizomingizni kuzating.",
    footer:"Intizom — eng katta ustunlik.",fullName:"Ism",username:"Foydalanuvchi nomi",
    emailOrUser:"Email yoki foydalanuvchi nomi",password:"Parol",authNote:"Ro‘yxatdan o‘tish uchun email tasdiqlanishi kerak. Parolni Supabase xavfsiz boshqaradi.",
    loginSubtitle:"Email yoki foydalanuvchi nomi bilan kiring.",registerSubtitle:"Hisobingizni yarating.",switchToRegister:"Hisobingiz yo‘qmi? Ro‘yxatdan o‘ting",
    switchToLogin:"Hisobingiz bormi? Kiring",save:"Saqlash",saved:"Saqlandi.",localSaved:"Ushbu qurilmada saqlandi. Bulutli saqlash uchun Supabase ulang.",
    supabaseMissing:"Supabase hali ulanmagan. Avval loyiha URL manzili va ochiq anon keyni kiriting.",
    authError:"Kirish amalga oshmadi. Email va parolni tekshiring.",registerSuccess:"Tasdiqlash xati emailingizga yuborildi.",
    loggedIn:"Hisobga kirdingiz.",loggedOut:"Hisobdan chiqdingiz.",needLogin:"Bosqichni ochish uchun hisobga kiring.",
    locked:"YOPIQ",available:"BOSHLASHGA TAYYOR",door:"ESHIK",assets:"Instrumentlar",
    stage:"O‘quv bosqichi",doorIntro:"Strategiyani o‘rganing, amaliy topshiriqlarni bajaring va bilimni imtihonda tekshiring.",
    close:"Yopish",depositSaved:"Kapital saqlandi."
  }
};

const doors = [
  {id:1,name:"TREND MASTER",assets:["XAUUSD"],color:"#4f7cff"},
  {id:2,name:"BREAKOUT MASTER",assets:["XAUUSD","USDJPY"],color:"#18b98d",note:"USDJPY: 2 учебные попытки"},
  {id:3,name:"PULLBACK MASTER",assets:["XAUUSD","USDJPY","EURUSD"],color:"#9466e9",note:"EURUSD: 2 учебные попытки"},
  {id:4,name:"REVERSAL MASTER",assets:["XAUUSD","USDJPY","EURUSD","GBPUSD","GBPJPY"],color:"#f39a4a",note:"GBPUSD: 1; GBPJPY: 1 учебная попытка"},
  {id:5,name:"RANGE MASTER",assets:["XAUUSD","BTCUSD"],color:"#e86fa6"},
  {id:6,name:"MIXED TRADING",assets:["Смешанный набор инструментов"],color:"#19a9bb"},
  {id:7,name:"FINAL MASTER",assets:["Все изученные инструменты"],color:"#6372d9"}
];

let lang = localStorage.getItem("2xc_lang") || "kaa";
let authMode = "login";
let currentUser = null;
let profile = {deposit:1000,completed_doors:[],exam_count:0};
const $ = id => document.getElementById(id);
const t = key => translations[lang][key] || translations.ru[key] || key;

function applyLanguage(){
  document.documentElement.lang = lang;
  $("language").value = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key)});
  $("authTitle").textContent = authMode==="login"?t("login"):t("register");
  $("authSubtitle").textContent = authMode==="login"?t("loginSubtitle"):t("registerSubtitle");
  $("authSubmit").textContent = authMode==="login"?t("login"):t("register");
  $("switchAuth").textContent = authMode==="login"?t("switchToRegister"):t("switchToLogin");
  $("year").textContent = new Date().getFullYear();
  renderDoors(); renderDashboard();
}
function renderDoors(){
  $("doorGrid").innerHTML = doors.map(d=>{
    const done = profile.completed_doors.includes(d.id);
    const locked = d.id>1 && !profile.completed_doors.includes(d.id-1);
    return `<button class="door-card ${locked?"locked":""}" style="--door-color:${d.color}" data-door="${d.id}">
      <span class="door-number">${String(d.id).padStart(2,"0")}</span><span class="door-name">${d.name}</span>
      <span class="door-assets">${d.assets.join(" · ")}</span><span class="door-state">${done?"✓ COMPLETED":locked?t("locked"):t("available")}</span>
    </button>`;
  }).join("");
  document.querySelectorAll("[data-door]").forEach(el=>el.addEventListener("click",()=>openDoor(Number(el.dataset.door))));
}
function renderDashboard(){
  $("depositInput").value = Number(profile.deposit||1000);
  const completed = profile.completed_doors.length;
  $("doorsCount").textContent = `${completed} / 7`;
  $("progressBar").style.width = `${completed/7*100}%`;
  $("examCount").textContent = `${profile.exam_count||0} / 7`;
  $("accountStatus").textContent = currentUser ? (currentUser.email||"ACCOUNT") : t("guestMode");
  $("logoutBtn").classList.toggle("hidden",!currentUser);
  $("loginOpen").classList.toggle("hidden",!!currentUser);
  $("registerOpen").classList.toggle("hidden",!!currentUser);
}
function openDoor(id){
  const d=doors.find(x=>x.id===id);
  const locked=id>1&&!profile.completed_doors.includes(id-1);
  if(locked){$("doorDetail").innerHTML=`<h2>${t("door")} ${id}: ${d.name}</h2><p>${t("locked")}. Сначала завершите предыдущий этап.</p><button class="button button-primary" onclick="document.getElementById('doorDialog').close()">${t("close")}</button>`;}
  else{
    $("doorDetail").innerHTML=`<span class="eyebrow">${t("stage")} ${String(id).padStart(2,"0")}</span><h2>${d.name}</h2><p>${t("doorIntro")}</p><p><b>${t("assets")}:</b><br>${d.assets.map(a=>`<span class="asset-chip">${a}</span>`).join("")}</p>${d.note?`<p>${d.note}</p>`:""}<p class="disclaimer">${t("disclaimer")}</p><button class="button button-primary" id="markComplete">${profile.completed_doors.includes(id)?"Completed":"Отметить этап пройденным (демо)"}</button>`;
    $("markComplete").addEventListener("click",()=>markDoorComplete(id));
  }
  $("doorDialog").showModal();
}
async function markDoorComplete(id){
  if(!currentUser){$("doorDialog").close();openAuth("login");$("authMessage").textContent=t("needLogin");return;}
  if(id>1&&!profile.completed_doors.includes(id-1))return;
  if(!profile.completed_doors.includes(id)){profile.completed_doors.push(id);profile.completed_doors.sort((a,b)=>a-b);await saveProfile();}
  $("doorDialog").close();renderDoors();renderDashboard();
}
async function saveProfile(){
  if(sb&&currentUser){
    const {error}=await sb.from("profiles").upsert({id:currentUser.id,deposit:Number(profile.deposit),completed_doors:profile.completed_doors,exam_count:profile.exam_count,updated_at:new Date().toISOString()});
    if(error){$("saveMessage").textContent=error.message;return;}
  }else if(currentUser){
    $("saveMessage").textContent=t("supabaseMissing");return;
  }else{
    localStorage.setItem("2xc_guest_profile",JSON.stringify(profile));
  }
  $("saveMessage").textContent=currentUser?t("saved"):t("localSaved");
}
async function loadProfile(){
  if(sb&&currentUser){
    const {data,error}=await sb.from("profiles").select("*").eq("id",currentUser.id).maybeSingle();
    if(!error&&data)profile={deposit:data.deposit||1000,completed_doors:data.completed_doors||[],exam_count:data.exam_count||0};
    else if(!error)await sb.from("profiles").insert({id:currentUser.id,deposit:1000,completed_doors:[],exam_count:0});
  }else{
    try{const saved=JSON.parse(localStorage.getItem("2xc_guest_profile")||"null");if(saved)profile=saved;}catch(e){}
  }
  renderDashboard();renderDoors();
}
function openAuth(mode){
  authMode=mode;$("authMessage").textContent="";
  $("nameField").classList.toggle("hidden",mode!=="register");
  $("usernameField").classList.toggle("hidden",mode!=="register");
  $("identity").value="";$("password").value="";
  applyLanguage();$("authDialog").showModal();
}
async function authSubmit(e){
  e.preventDefault();
  const identity=$("identity").value.trim(),password=$("password").value;
  $("authMessage").textContent="";
  if(!sb){$("authMessage").textContent=t("supabaseMissing");return;}
  $("authSubmit").disabled=true;
  try{
    if(authMode==="register"){
      const email=identity;
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){throw new Error("Для регистрации укажите действующий email. Username задаётся отдельно.");}
      const username=$("username").value.trim().toLowerCase();
      if(!/^[a-z0-9_]{3,24}$/.test(username))throw new Error("Username: 3–24 символа, латинские буквы, цифры и _.");
      const {data,error}=await sb.auth.signUp({email,password,options:{data:{username,full_name:$("fullName").value.trim()}}});
      if(error)throw error;
      $("authMessage").textContent=t("registerSuccess");
      if(data.user){await sb.from("profiles").upsert({id:data.user.id,username,full_name:$("fullName").value.trim(),deposit:1000,completed_doors:[],exam_count:0});}
    }else{
      let email=identity;
      if(!identity.includes("@")){
        const {data,error}=await sb.functions.invoke("username-login",{body:{username:identity,password}});
        if(error)throw error;
        if(!data?.email)throw new Error("Не удалось найти аккаунт по username.");
        email=data.email;
      }
      const {error}=await sb.auth.signInWithPassword({email,password});
      if(error)throw error;
      $("authMessage").textContent=t("loggedIn");
      $("authDialog").close();
    }
  }catch(err){$("authMessage").textContent=err.message||t("authError");}
  finally{$("authSubmit").disabled=false;}
}
async function init(){
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
  $("language").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("2xc_lang",lang);applyLanguage();});
  $("loginOpen").addEventListener("click",()=>openAuth("login"));
  $("registerOpen").addEventListener("click",()=>openAuth("register"));
  $("startBtn").addEventListener("click",()=>currentUser?document.querySelector("#doors").scrollIntoView({behavior:"smooth"}):openAuth("register"));
  $("switchAuth").addEventListener("click",()=>openAuth(authMode==="login"?"register":"login"));
  $("authForm").addEventListener("submit",authSubmit);
  $("saveDeposit").addEventListener("click",async()=>{
    const v=Number($("depositInput").value);
    if(!Number.isFinite(v)||v<=0){$("saveMessage").textContent="Введите сумму больше нуля.";return;}
    profile.deposit=v;await saveProfile();
  });
  $("logoutBtn").addEventListener("click",async()=>{if(sb)await sb.auth.signOut();currentUser=null;profile={deposit:1000,completed_doors:[],exam_count:0};renderDashboard();renderDoors();$("saveMessage").textContent=t("loggedOut");});
  if(sb){
    const {data}=await sb.auth.getSession();currentUser=data.session?.user||null;
    sb.auth.onAuthStateChange((_event,session)=>{currentUser=session?.user||null;loadProfile();});
  }
  await loadProfile();applyLanguage();
}
init();
