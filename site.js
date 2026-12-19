const translations = {
 'zh-Hans':['下载','OneStep 一步记账','记一笔，','就这么简单。','首页点分类，输入金额，点 ✓ 保存。','在 App Store 下载','探索功能','钱花在哪，一看就懂。','看每天的收支走势，按分类查明细。切到年报，比较每月的结余。','固定收支，按期记。','给房租、工资设好周期。再打开 App，到期的账目会自动补记。','收到提醒，顺手记。','预设午餐分类和提醒时间。长按通知，输入金额就能保存。','从今天的第一笔开始。','技术支持','隐私政策'],
 ja:['ダウンロード','OneStep 家計簿','毎日の記録を、','もっと手軽に。','ホームでカテゴリを選び、金額を入力。✓ で保存できます。','App Store で入手','機能を見る','使い道がひと目でわかる。','日々の収支の推移やカテゴリ別の内訳を確認。年間レポートでは月ごとの収支を比べられます。','固定費の記録はおまかせ。','家賃や給与の周期を設定。アプリを開くと、期日を迎えた分が自動で記録されます。','通知からそのまま記録。','昼食のカテゴリと通知時刻を設定。通知を長押しして金額を入力すれば、そのまま保存できます。','今日の一件から始めよう。','サポート','プライバシーポリシー'],
 en:['Download','OneStep for iPhone','Track spending.','Keep it simple.','Tap a category on the home screen, enter the amount and tap ✓ to save.','Download on the App Store','Explore features','See where it goes.','Follow daily trends and check spending by category. Switch to the annual report to compare monthly balances.','Set it once.','Schedule rent or payday. When you reopen OneStep, it adds any entries that have come due.','Log it from a reminder.','Set a lunch reminder with a default category. Press and hold the notification to enter the amount and save.','Start with one expense.','Support','Privacy policy']
};
const $ = s => document.querySelector(s);
const select = $('select'), slides = [...document.querySelectorAll('#slides img')];
const steps = [...document.querySelectorAll('#steps button')];
function translate(lang){
 const t=translations[lang];
 select.value=document.documentElement.lang=lang;
 document.title=t[1];
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t[el.dataset.i]);
 [$('#home'),...slides].forEach((img,i)=>{
   img.src='screens/'+['1-home','2-report','4-repeat','5-alert'][i]+'-'+lang+'.png';
   img.alt=t[[4,7,9,11][i]];
 });
}
const locales={'zh':'zh-Hans',ja:'ja',en:'en'};
const requested=new URLSearchParams(location.search).get('lang');
translate(locales[requested] || (requested==='zh-Hans'?'zh-Hans':locales[navigator.language.slice(0,2)]) || 'en');
select.onchange=()=>{
 translate(select.value);
 const url=new URL(location.href);
 url.searchParams.set('lang',select.value);
 history.replaceState(null,'',url);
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
