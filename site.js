const translations = {
 'zh-Hans':['下载','OneStep 一步记账','记一笔，','就这么简单。','首页点分类，输入金额，点 ✓ 保存。','在 App Store 下载','探索功能','钱花在哪，一看就懂。','看每天的收支走势，按分类查明细。切到年报，比较每月的结余。','固定收支，按期记。','给房租、工资设好周期。再打开 App，到期的账目会自动补记。','收到提醒，顺手记。','预设午餐分类和提醒时间。长按通知，输入金额就能保存。','从今天的第一笔开始。','技术支持','隐私政策','轻松记账的三个理由。'],
 ja:['ダウンロード','OneStep for iPhone','家計簿を、','もっと手軽に。','ホームでカテゴリを選んで、金額を入力。\nチェックマークをタップすれば、記録完了。','App Storeで入手','機能を見る','何に、いくら使った？','毎日の支出をグラフで、内訳をカテゴリ別に。年間レポートでは、月ごとの収支を比べられます。','毎月の家賃も、自動で記録。','家賃の支払日や給料日を設定。アプリを開くと、期日を迎えた分がまとめて記録されます。','通知から、そのまま記録。','ランチの時間に合わせて、食費のリマインダーを設定。通知を長押しすると、金額を入力して保存できます。','今日の買い物から、始めよう。','サポート','プライバシーポリシー','家計簿が続く、3つの理由。'],
 en:['Download','OneStep for iPhone','Track spending.','Keep it simple.','Tap a category on the home screen, enter the amount and tap ✓ to save.','Download on the App Store','Explore features','See where it goes.','Follow daily trends and check spending by category. Switch to the annual report to compare monthly balances.','Set it once.','Schedule rent or payday. When you reopen OneStep, it adds any entries that have come due.','Log it from a reminder.','Set a lunch reminder with a default category. Press and hold the notification to enter the amount and save.','Start with one expense.','Support','Privacy policy','Three ways to stay on track.']
};
const $ = s => document.querySelector(s);
const select = $('select'), slides = [...document.querySelectorAll('#slides img')];
const steps = [...document.querySelectorAll('#steps button')];
function translate(lang){
 const t=translations[lang];
 select.value=document.documentElement.lang=lang;
 document.title=lang==='ja'?'OneStep | iPhoneのための家計簿':t[1];
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t[el.dataset.i]);
 [$('#home'),...slides].forEach((img,i)=>{
   img.src='screens/'+['1-home','2-report','4-repeat','5-alert'][i]+'-'+lang+'.png';
   img.alt=t[[4,7,9,11][i]];
 });
}
const preferenceKey='onestep.language';
function language(value){
 switch(value?.toLowerCase()){
  case 'zh': case 'zh-hans': case 'zh-cn': return 'zh-Hans';
  case 'ja': case 'ja-jp': return 'ja';
  case 'en': case 'en-us': return 'en';
 }
}
function initialLanguage(){
 const requested=language(new URLSearchParams(location.search).get('lang'));
 if(requested)return requested;
 try{return language(localStorage.getItem(preferenceKey)) || 'ja'}catch{return 'ja'}
}
translate(initialLanguage());
document.documentElement.classList.remove('loading');
select.onchange=()=>{
 translate(select.value);
 try{localStorage.setItem(preferenceKey,select.value)}catch{}
 const url=new URL(location.href);
 url.searchParams.set('lang',select.value);
 try{history.replaceState(null,'',url)}catch{}
};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const story=$('#features');
let active=-1;
function show(i){
 if(i===active)return;
 active=i;
 steps.forEach((button,j)=>{
  button.setAttribute('aria-pressed',i===j);
  slides[j].setAttribute('aria-hidden',i!==j);
 });
}
const distance=()=>story.offsetHeight-$('.sticky').offsetHeight;
steps.forEach((button,i)=>button.onclick=()=>{
 if(motion.matches || !distance())show(i);
 else window.scrollTo({top:story.offsetTop-60+distance()*i/2,behavior:'smooth'});
});
function render(){
 const reveal=Math.min(1,Math.max(0,(innerHeight-story.getBoundingClientRect().top)/(innerHeight*.65)));
 story.style.setProperty("--reveal",reveal);
 const p=motion.matches?0:Math.min(1,Math.max(0,scrollY/$('.hero').offsetHeight));
 $('.scene').style.transform='translateY('+p*140+'px) rotate('+p*9+'deg) scale('+(1-p*.17)+')';
 $('.sky').style.transform='translateY('+p*65+'px)';
 if(!motion.matches && distance()>0)show(Math.max(0,Math.min(2,Math.floor((60-story.getBoundingClientRect().top)/distance()*3))));
}
show(0);
render();
addEventListener('scroll',render,{passive:true});
addEventListener('resize',render);
motion.addEventListener('change',render);
