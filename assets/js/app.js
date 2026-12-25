/* ═══════════════ QUMASH FABRICS — app ═══════════════ */
'use strict';
const FALLBACK = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80';
const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fa = n => Math.round(n).toLocaleString('fa-IR');
const faNum = n => Number(n).toLocaleString('fa-IR', {maximumFractionDigits: 1});
const toEnDigits = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ─────────────────────── DATA ─────────────────────── */
const SEED_PRODUCTS = [
  {id:'p1', name:'مخمل رویال زمردی', latin:'Royal Velvet Emerald', cat:'مخمل', price:389000, oldPrice:450000, colors:[{n:'زمردی',h:'#14532D'},{n:'یاقوتی',h:'#7F1D2D'},{n:'سرمه‌ای',h:'#1E3350'}], width:140, comp:'٪۱۰۰ پلی‌استر ویسکوز', martindale:'۴۰٬۰۰۰ دور', usage:'مبل خانگی · پرده ضخیم', rating:4.9, reviews:214, sales:9200, badge:'پرفروش‌ترین', exportable:true, stock:1450, img:U('photo-1586023492125-27b2c045efd7'), pattern:'velvet', created:12},
  {id:'p2', name:'لینن بافت طبیعی کرم', latin:'Natural Linen Cream', cat:'لینن', price:245000, oldPrice:null, colors:[{n:'کرم طبیعی',h:'#E9DFC9'},{n:'خاکی',h:'#B7A67F'},{n:'سفید',h:'#F4EFE2'}], width:145, comp:'٪۵۵ لینن · ٪۴۵ پنبه', martindale:'۲۲٬۰۰۰ دور', usage:'مبل مدرن · کوسن', rating:4.7, reviews:143, sales:6100, badge:null, exportable:true, stock:820, img:U('photo-1555041469-a586c61ea9bc'), pattern:'linen', created:9},
  {id:'p3', name:'بوکله ابری صدفی', latin:'Cloud Bouclé Pearl', cat:'بوکله', price:465000, oldPrice:520000, colors:[{n:'صدفی',h:'#EDE6DA'},{n:'بژ روشن',h:'#D8C6A8'},{n:'دودی',h:'#9A9186'}], width:140, comp:'پشم و اکریلیک حلقه‌ای', martindale:'۳۰٬۰۰۰ دور', usage:'مبل اسکاندیناوی · پاف', rating:4.8, reviews:187, sales:7400, badge:'پرفروش‌ترین', exportable:true, stock:460, img:U('photo-1616486338812-3dadae4b4ace'), pattern:'boucle', created:11},
  {id:'p4', name:'چرم مصنوعی ناپا شکلاتی', latin:'Nappa PU Chocolate', cat:'چرم مصنوعی', price:520000, oldPrice:null, colors:[{n:'شکلاتی',h:'#5C3A26'},{n:'مشکی',h:'#211D1B'},{n:'کاراملی',h:'#A96F3E'}], width:140, comp:'PU روی میکروفایبر', martindale:'۶۰٬۰۰۰ دور', usage:'چستر · دفترکار', rating:4.8, reviews:156, sales:5800, badge:null, exportable:true, stock:640, img:U('photo-1493663284031-b7e3aefcae8e'), pattern:'leather', created:7},
  {id:'p5', name:'شانل ژاکارد طلایی کلاسیک', latin:'Gold Jacquard Chenille', cat:'شانل', price:430000, oldPrice:495000, colors:[{n:'طلایی',h:'#B08A3E'},{n:'کرم سلطنتی',h:'#E3D3AC'},{n:'رزگلد',h:'#B07A62'}], width:145, comp:'شانل ژاکارد طرح داماس', martindale:'۳۵٬۰۰۰ دور', usage:'مبل سلطنتی · پرده', rating:4.6, reviews:98, sales:3900, badge:null, exportable:true, stock:310, img:U('photo-1618221195710-dd6b41faaea6'), pattern:'jacquard', created:5},
  {id:'p6', name:'میکروفایبر ضدلک خاکستری', latin:'Stain-proof Microfiber', cat:'میکروفایبر', price:198000, oldPrice:240000, colors:[{n:'خاکستری',h:'#8B8B8F'},{n:'کرم‌خاکی',h:'#C2B299'},{n:'آبی دودی',h:'#5D7183'}], width:150, comp:'٪۱۰۰ میکروفایبر ضدآب', martindale:'۵۰٬۰۰۰ دور', usage:'خانه با کودک و حیوان', rating:4.7, reviews:231, sales:8800, badge:'جدید', exportable:true, stock:1200, img:U('photo-1592078615290-033ee584e267'), pattern:'plain', created:15},
  {id:'p7', name:'گونی‌بافت کنفی روستیک', latin:'Rustic Jute Weave', cat:'کنفی', price:172000, oldPrice:null, colors:[{n:'کنفی بژ',h:'#C8B088'},{n:'طبیعی روشن',h:'#DDC9A3'}], width:140, comp:'کنف طبیعی · بافت درشت', martindale:'۱۸٬۰۰۰ دور', usage:'مبل روستیک · صندلی حصیری', rating:4.4, reviews:64, sales:2100, badge:null, exportable:false, stock:540, img:U('photo-1533090481720-856c6ea3c1f7'), pattern:'linen', created:3},
  {id:'p8', name:'مخمل مات تراکوٹا', latin:'Matte Velvet Terracotta', cat:'مخمل', price:359000, oldPrice:410000, colors:[{n:'تراکوٹا',h:'#B85C38'},{n:'هلویی',h:'#D99A73'},{n:'آجری',h:'#93391F'}], width:140, comp:'مخمل مات بدون برق', martindale:'۴۲٬۰۰۰ دور', usage:'مبل مینیمال · دیوارکوب', rating:4.8, reviews:112, sales:4700, badge:'جدید', exportable:true, stock:285, img:U('photo-1519947486511-46149fa0a254'), pattern:'velvet', created:14},
  {id:'p9', name:'لینن راه‌راه تابستانی', latin:'Summer Striped Linen', cat:'لینن', price:228000, oldPrice:null, colors:[{n:'آبی آسمانی',h:'#7E9CB8'},{n:'سبز مریم‌گلی',h:'#9CAF94'}], width:145, comp:'لینن پنبه راه‌راه', martindale:'۲۰٬۰۰۰ دور', usage:'مبل تابستانی · روکش', rating:4.5, reviews:77, sales:2600, badge:null, exportable:false, stock:390, img:U('photo-1524758631624-e2822e304c36'), pattern:'linen', created:6},
  {id:'p10', name:'چرم چستر مشکی لوکس', latin:'Luxury Chester Black', cat:'چرم مصنوعی', price:640000, oldPrice:720000, colors:[{n:'مشکی',h:'#211D1B'},{n:'قهوه‌ای سوخته',h:'#4A2D1B'}], width:140, comp:'ناپای ضخیم · لمس طبیعی', martindale:'۸۰٬۰۰۰ دور', usage:'چستر لمسه‌کاری', rating:4.9, reviews:89, sales:3200, badge:null, exportable:true, stock:180, img:U('photo-1600607687939-ce8a6c25118c'), pattern:'leather', created:8},
  {id:'p11', name:'ولوِت پتینه آبی نفتی', latin:'Petrol Patina Velvet', cat:'مخمل', price:405000, oldPrice:null, colors:[{n:'آبی نفتی',h:'#1F4A52'},{n:'سبزآبی',h:'#2E6B5E'}], width:140, comp:'ولوِت پتینه چاپی', martindale:'۳۸٬۰۰۰ دور', usage:'مبل مدرن · هتل', rating:4.7, reviews:95, sales:4100, badge:'جدید', exportable:true, stock:22, img:U('photo-1567016432779-094069958ea5'), pattern:'velvet', created:16},
  {id:'p12', name:'کتان پنبه ارگانیک سبز', latin:'Organic Cotton Sage', cat:'کتان', price:265000, oldPrice:295000, colors:[{n:'سبز مریم‌گلی',h:'#9CAF94'},{n:'کرم ارگانیک',h:'#EDE3CC'}], width:150, comp:'٪۱۰۰ کتان پنبه ارگانیک', martindale:'۲۵٬۰۰۰ دور', usage:'مبل کودک · سبک نچرال', rating:4.6, reviews:58, sales:1900, badge:null, exportable:true, stock:720, img:U('photo-1600210492486-724fe5c67fb0'), pattern:'plain', created:10},
];

const LAB_FABRICS = [
  {id:'l1', name:'مخمل زمردی رویال', color:'#14532D', color2:'#1E6B3C', pattern:'velvet', price:389000, comp:'مخمل ویسکوز', mart:'۴۰٬۰۰۰', care:'خشکشویی ملایم'},
  {id:'l2', name:'لینن کرم طبیعی', color:'#E9DFC9', color2:'#CBB ast', pattern:'linen', price:245000, comp:'لینن پنبه', mart:'۲۲٬۰۰۰', care:'شستشوی ≤۳۰°'},
  {id:'l3', name:'بوکله ابری صدفی', color:'#EDE6DA', color2:'#D9CBB2', pattern:'boucle', price:465000, comp:'بوکله حلقه‌ای', mart:'۳۰٬۰۰۰', care:'خشکشویی ملایم'},
  {id:'l4', name:'چرم ناپا شکلاتی', color:'#5C3A26', color2:'#7A5136', pattern:'leather', price:520000, comp:'PU ناپا', mart:'۶۰٬۰۰۰', care:'دستمال مرطوب'},
  {id:'l5', name:'مخمل تراکوٹا مات', color:'#B85C38', color2:'#CE7A55', pattern:'velvet', price:359000, comp:'مخمل مات', mart:'۴۲٬۰۰۰', care:'خشکشویی ملایم'},
  {id:'l6', name:'شانل طلایی ژاکارد', color:'#B08A3E', color2:'#8F6C2A', pattern:'jacquard', price:430000, comp:'شانل ژاکارد', mart:'۳۵٬۰۰۰', care:'خشکشویی'},
  {id:'l7', name:'آبی نفتی پتینه', color:'#1F4A52', color2:'#2B6671', pattern:'velvet', price:405000, comp:'ولوِت پتینه', mart:'۳۸٬۰۰۰', care:'خشکشویی ملایم'},
  {id:'l8', name:'کتان سبز مریم‌گلی', color:'#8FA583', color2:'#75896B', pattern:'plain', price:265000, comp:'کتان پنبه', mart:'۲۵٬۰۰۰', care:'شستشوی ≤۴۰°'},
];


const PROVINCE_ZONES = [
  ['تهران','البرز','قم'], ['قزوین','مرکزی','سمنان','مازندران','گیلان'],
  ['اصفهان','یزد','فارس','کرمان','خراسان رضوی'], ['آذربایجان شرقی','آذربایجان غربی','اردبیل','زنجان','کردستان','کرمانشاه','همدان','لرستان','ایلام'],
  ['خوزستان','بوشهر','هرمزگان','چهارمحال و بختیاری','کهگیلویه و بویراحمد'], ['گلستان','خراسان شمالی','خراسان جنوبی','سیستان و بلوچستان']
];
const PROVINCES = PROVINCE_ZONES.flat().map((name,i)=>{
  if(i<3) return {name, days:'۱ تا ۲ روز کاری', base:45000, perM:1200};
  if(i<8) return {name, days:'۲ تا ۳ روز کاری', base:68000, perM:1800};
  if(i<27) return {name, days:'۲ تا ۴ روز کاری', base:85000, perM:2200};
  return {name, days:'۳ تا ۵ روز کاری', base:105000, perM:2600};
});

const CITIES = [
  {name:'تهران', prov:'تهران', x:292, y:152, hub:true, days:'همان روز / روز بعد', cost:'۴۵ هزار تومان + متری ۱٬۲۰۰', note:'انبار مرکزی و شوروم قوماش. تحویل حضوری و پیک فوری درون‌شهری ممکن است.', cover:'انبار مرکزی · شوروم'},
  {name:'مشهد', prov:'خراسان رضوی', x:478, y:138, hub:true, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'هاب شرق کشور؛ ارسال روزانه با تیپاکس و باربری به سراسر خراسان.', cover:'انبار منطقه‌ای شرق'},
  {name:'اصفهان', prov:'اصفهان', x:302, y:228, hub:true, days:'۱ تا ۲ روز کاری', cost:'۶۸ هزار تومان + متری ۱٬۸۰۰', note:'کارخانه قوماش در اصفهان است؛ ارزان‌ترین و سریع‌ترین ارسال از اینجا انجام می‌شود.', cover:'کارخانه و انبار'},
  {name:'شیراز', prov:'فارس', x:322, y:318, hub:true, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'پوشش کامل جنوب با انبار واسط شیراز برای فارس، بوشهر و هرمزگان.', cover:'انبار منطقه‌ای جنوب'},
  {name:'تبریز', prov:'آذربایجان شرقی', x:158, y:92, hub:true, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'هاب شمال‌غرب، دروازه‌ی صادرات به ترکیه و قفقاز از مرز بازرگان.', cover:'انبار منطقه‌ای شمال‌غرب'},
  {name:'اهواز', prov:'خوزستان', x:212, y:298, hub:false, days:'۳ تا ۵ روز کاری', cost:'۱۰۵ هزار تومان + متری ۲٬۶۰۰', note:'ارسال با باربری اهواز و پست پیشتاز؛ مسیر صادرات به عراق از شلمچه.', cover:'نمایندگی ارسال'},
  {name:'کرمان', prov:'کرمان', x:402, y:292, hub:false, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'پوشش کرمان و سیستان‌وبلوچستان از انبار اصفهان و کرمان.', cover:'نمایندگی ارسال'},
  {name:'یزد', prov:'یزد', x:358, y:238, hub:false, days:'۱ تا ۲ روز کاری', cost:'۶۸ هزار تومان + متری ۱٬۸۰۰', note:'به‌خاطر نزدیکی به کارخانه، ارسال یزد معمولاً فردای ثبت سفارش است.', cover:'نمایندگی ارسال'},
  {name:'رشت', prov:'گیلان', x:232, y:104, hub:false, days:'۲ تا ۳ روز کاری', cost:'۶۸ هزار تومان + متری ۱٬۸۰۰', note:'ارسال روزانه به گیلان و مازندران با باربری رشت.', cover:'نمایندگی ارسال'},
  {name:'ارومیه', prov:'آذربایجان غربی', x:122, y:86, hub:false, days:'۳ تا ۵ روز کاری', cost:'۱۰۵ هزار تومان + متری ۲٬۶۰۰', note:'نزدیک‌ترین نقطه به مرزهای ترکیه و عراق؛ مناسب سفارش‌های عمده مرزی.', cover:'نمایندگی ارسال'},
  {name:'بندرعباس', prov:'هرمزگان', x:388, y:372, hub:false, days:'۳ تا ۵ روز کاری', cost:'۱۰۵ هزار تومان + متری ۲٬۶۰۰', note:'بندر صادرات دریایی قوماش؛ ارسال داخلی و ترانزیت به امارات و عمان.', cover:'نمایندگی ارسال'},
  {name:'زاهدان', prov:'سیستان و بلوچستان', x:462, y:318, hub:false, days:'۴ تا ۶ روز کاری', cost:'۱۰۵ هزار تومان + متری ۲٬۶۰۰', note:'دورترین مسیر داخلی؛ مسیر صادرات زمینی به افغانستان و پاکستان.', cover:'نمایندگی ارسال'},
  {name:'کرمانشاه', prov:'کرمانشاه', x:182, y:176, hub:false, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'هاب غرب و دروازه صادرات به عراق از خسروی و پرویزخان.', cover:'نمایندگی ارسال'},
  {name:'گرگان', prov:'گلستان', x:362, y:92, hub:false, days:'۲ تا ۴ روز کاری', cost:'۸۵ هزار تومان + متری ۲٬۲۰۰', note:'پوشش گلستان و خراسان شمالی از مسیر تهران و مشهد.', cover:'نمایندگی ارسال'},
];

const EXPORT_DESTS = [
  {name:'عراق — بغداد', en:'Iraq · Baghdad', road:0.85, airDays:'۳ تا ۵ روز', roadDays:'۴ تا ۷ روز', seaDays:'—'},
  {name:'عراق — بصره', en:'Iraq · Basra', road:0.95, airDays:'۳ تا ۵ روز', roadDays:'۵ تا ۸ روز', seaDays:'—'},
  {name:'افغانستان — هرات', en:'Afghanistan · Herat', road:0.75, airDays:'۴ تا ۶ روز', roadDays:'۵ تا ۹ روز', seaDays:'—'},
  {name:'افغانستان — کابل', en:'Afghanistan · Kabul', road:1.05, airDays:'۵ تا ۷ روز', roadDays:'۷ تا ۱۲ روز', seaDays:'—'},
  {name:'ترکیه — استانبول', en:'Türkiye · Istanbul', road:1.35, airDays:'۴ تا ۶ روز', roadDays:'۸ تا ۱۲ روز', seaDays:'۱۴ تا ۲۰ روز'},
  {name:'امارات — دبی', en:'UAE · Dubai', road:1.15, airDays:'۲ تا ۳ روز', roadDays:'—', seaDays:'۷ تا ۱۰ روز'},
  {name:'ارمنستان — ایروان', en:'Armenia · Yerevan', road:1.2, airDays:'۴ تا ۶ روز', roadDays:'۶ تا ۹ روز', seaDays:'—'},
  {name:'آذربایجان — باکو', en:'Azerbaijan · Baku', road:1.15, airDays:'۳ تا ۵ روز', roadDays:'۵ تا ۸ روز', seaDays:'—'},
  {name:'پاکستان — کراچی', en:'Pakistan · Karachi', road:1.4, airDays:'۵ تا ۸ روز', roadDays:'۱۰ تا ۱۵ روز', seaDays:'۱۲ تا ۱۸ روز'},
];

const TIERS = [
  {min:10, off:5, desc:'برای پروژه‌های کوچک خانگی و نمونه‌کاری'},
  {min:50, off:12, desc:'محبوب‌ترین رده‌ی مبلسازان'},
  {min:100, off:18, desc:'فروشگاه‌ها و کارگاه‌های متوسط'},
  {min:500, off:25, desc:'سفارش صادراتی و تولید انبوه'},
];

const TESTIMONIALS = [
  {name:'حاج‌رضا محمدی', role:'مبلساز · تهران، یافت‌آباد', text:'پانزده ساله با قوماش کار می‌کنم. متراژش دقیق درمیاد، رول‌ها یکدستن و اگه بچ تولید عوض بشه خودشون زنگ می‌زنن. نمونه رایگانش هم نجات‌دهنده‌ست وقتی مشتری مردده.'},
  {name:'سارا کریمی', role:'مدیر فروشگاه دکور — مشهد', text:'ما کل کالکشن مخمل زمردی رو از قوماش می‌گیریم. ارسال مشهد دو روزه رسید، بسته‌بندی صادراتی داشت و مشتریا عاشق لمس پارچه شدن. تخفیف عمده‌اش هم واقعی اعمال می‌شه.'},
  {name:'علی احمدی', role:'صادرکننده پارچه — هرات', text:'از مرز دوغارون ماهی هزار متر مخمل و لینن می‌فرستن افغانستان. مدارک و پکینگ‌لیست بی‌نقصه، ترخیصش هم سریع انجام شده. پشتیبانی فارسی و دری‌زبان دارن.'},
  {name:'مهندس نادری', role:'مدیر هتل آپارتمان — اصفهان', text:'برای تجهیز ۴۰ واحد هتل، ۸۰۰ متر بوکله گرفتیم. مقاومت سایشی بالاش تو دو سال استفاده‌ی سنگین خودش رو ثابت کرد. پیش‌فاکتور صادراتی/عمده‌شون خیلی حرفه‌ای بود.'},
  {name:'فاطمه رضایی', role:'مبلساز خانگی — شیراز', text:'اولش فقط برای خونه خودم ۷ متر گرفتم، نمونه رایگان فرستادن و حتی تو انتخاب رنگ راهنماییم کردن. حالا سفارش مشتریام رو هم ازشون می‌گیرم؛ ارسال شیراز فوق‌العاده سریعه.'},
];

const FAQS = [
  {q:'حداقل متراژ خرید چقدر است؟', a:'خرید متری از ۱ متر شروع می‌شود. تخفیف پلکانی از ۱۰ متر اعمال می‌شود و حداقل سفارش صادراتی ۱۰۰ متر است. برای عمده‌فروشان، طاقه‌های ۵۰ متری با برش لیزری آماده می‌شود.'},
  {q:'نمونه رایگان چطور کار می‌کند؟', a:' attribute پک نمونه شامل ۵ نمونه ۱۵×۱۵ سانتی‌متری از منتخب کالکشن است و کاملاً رایگان با پست پیشتاز ارسال می‌شود. کافی است فرم پک نمونه را پر کنید؛ معمولاً ظرف ۲ تا ۴ روز می‌رسد.'},
  {q:'ارسال به شهرستان‌ها چقدر طول می‌کشد؟', a:'تهران و البرز: همان روز تا روز بعد. کلان‌شهرها (اصفهان، مشهد، شیراز، تبریز): ۱ تا ۴ روز کاری. سایر استان‌ها: ۲ تا ۶ روز کاری با پست، تیپاکس یا باربری. بالای ۳۰ متر، ارسال داخلی رایگان است.'},
  {q:'صادرات به چه کشورهایی انجام می‌شود؟', a:'عراق، افغانستان، ترکیه، امارات، ارمنستان، آذربایجان، پاکستان و ترکمنستان از مسیرهای فعال ما هستند. بسته‌بندی صادراتی، گواهی مبدأ و مدارک کامل گمرکی ارائه می‌شود و امکان تحویل EXW، FOB یا CIF وجود دارد.'},
  {q:'اگر رنگ یا متراژ اشتباه رسید چه می‌شود؟', a:'تا ۷ روز و در صورت پلمب بودن طاقه، تعویض کامل انجام می‌شود. اگر اختلاف متراژ از سمت قوماش باشد (تلرانس ما کمتر از ۲ سانتی‌متر است)، مابه‌التفاوت برگردانده یا در سفارش بعد اعمال می‌شود.'},
  {q:'برای مبل ۷ نفره چند متر پارچه لازم است؟', a:'به‌طور میانگین: مبل تک‌نفره ۳ متر، کاناپه سه‌نفره ۶ متر، ست هفت‌نفره ۱۱ تا ۱۳ متر و چستر لمسه‌کاری حدود ۲۰ تا ۲۵٪ بیشتر مصرف دارد. در صفحه هر محصول ماشین‌حساب متراژ هست و در آزمایشگاه پارچه هم می‌توانید ترکیب نهایی را زنده ببینید.'},
];

/* ─────────────────────── STATE ─────────────────────── */
const LS = { get(k,f){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):f; }catch{ return f; } }, set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} } };
let products = LS.get('qumash_products_v2', null);
if(!products || !products.length){ products = SEED_PRODUCTS; LS.set('qumash_products_v2', products); }
let cart = LS.get('qumash_cart_v2', []);
let favs = LS.get('qumash_favs_v2', []);
let orders = LS.get('qumash_orders_v2', []);
let activeCat = 'همه';
let labFabric = LAB_FABRICS[2];
let labStyle = 'modern';
let selectedCity = 0;
let testiIdx = 0;
let checkout = {step:1, data:{}};

function saveProducts(){ LS.set('qumash_products_v2', products); }
function saveCart(){ LS.set('qumash_cart_v2', cart); }
function saveFavs(){ LS.set('qumash_favs_v2', favs); }
function saveOrders(){ LS.set('qumash_orders_v2', orders); }
function getTier(meters){ let t=null; TIERS.forEach(x=>{ if(meters>=x.min) t=x; }); return t; }
function shippingFor(provName, meters){
  const p = PROVINCES.find(x=>x.name===provName) || PROVINCES[0];
  if(meters>=30) return {cost:0, free:true, days:p.days, prov:p};
  return {cost: Math.round(p.base + p.perM*meters), free:false, days:p.days, prov:p};
}
function calcCart(provName){
  const meters = cart.reduce((s,i)=>s+i.qty,0);
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const tier = getTier(meters);
  const discount = tier ? Math.round(subtotal*tier.off/100) : 0;
  const ship = shippingFor(provName || $('#shipProvince')?.value || 'تهران', meters);
  return {meters, subtotal, discount, tier, shipping:ship.cost, shipFree:ship.free, shipDays:ship.days, total: subtotal - discount + ship.cost};
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'), 3200); }

/* ─────────────────────── RENDER: SHOP ─────────────────────── */
function renderChips(){
  const cats = ['همه', ...new Set(products.map(p=>p.cat))];
  $('#catChips').innerHTML = cats.map(c=>`<button class="chip ${c===activeCat?'active':''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}
function filteredProducts(){
  const q = toEnDigits($('#searchInput').value).trim().toLowerCase();
  const maxP = +$('#priceRange').value;
  const stockOnly = $('#stockOnly').checked, exportOnly = $('#exportOnly').checked;
  let list = products.filter(p=>{
    if(activeCat!=='همه' && p.cat!==activeCat) return false;
    if(p.price>maxP) return false;
    if(stockOnly && !(p.stock>0)) return false;
    if(exportOnly && !p.exportable) return false;
    if(q){ const hay = `${p.name} ${p.latin} ${p.cat} ${(p.colors||[]).map(c=>c.n).join(' ')}`.toLowerCase(); if(!hay.includes(q) && !hay.includes(toEnDigits(p.name))) return false; }
    return true;
  });
  const sort = $('#sortSel').value;
  if(sort==='cheap') list.sort((a,b)=>a.price-b.price);
  else if(sort==='expensive') list.sort((a,b)=>b.price-a.price);
  else if(sort==='rating') list.sort((a,b)=>b.rating-a.rating);
  else if(sort==='newest') list.sort((a,b)=>(b.created||0)-(a.created||0));
  else list.sort((a,b)=>b.sales-a.sales);
  return list;
}
function productCard(p, idx){
  const fav = favs.some(f=>f.id===p.id);
  const badgeCls = p.badge==='جدید' ? 'new' : (p.badge && p.exportable && p.badge!=='پرفروش‌ترین' ? 'export' : '');
  const stockTxt = p.stock<=0 ? 'ناموجود' : (p.stock<40 ? `تنها ${fa(p.stock)} متر مانده` : `موجودی: ${fa(p.stock)} متر`);
  return `<article class="pcard" style="animation-delay:${(idx%8)*0.07}s">
    <div class="pimg" data-open="${p.id}" title="مشاهده جزئیات">
      <img src="${esc(p.img||FALLBACK)}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'">
      ${p.badge?`<span class="pbadge ${badgeCls}">${esc(p.badge)}</span>`:''}
      <button class="fav-heart ${fav?'liked':''}" data-fav="${p.id}" aria-label="علاقه‌مندی">${fav?'♥':'♡'}</button>
      <div class="p-colors">${(p.colors||[]).map(c=>`<i style="background:${esc(c.h)}" title="${esc(c.n)}"></i>`).join('')}</div>
    </div>
    <div class="pinfo">
      <span class="p-cat">${esc(p.cat)} ${p.exportable?'· ✈ صادراتی':''}</span>
      <h3 class="p-name" data-open="${p.id}" style="cursor:pointer">${esc(p.name)}</h3>
      <span class="p-latin" dir="ltr" style="text-align:right">${esc(p.latin||'')}</span>
      <div class="p-rate"><span class="stars">★★★★★</span><b>${faNum(p.rating)}</b><span>(${fa(p.reviews||0)} نظر · ${fa(p.sales||0)} متر فروش)</span></div>
      <div class="p-specs"><span>عرض ${fa(p.width||140)} س‌م</span><span>مارتیندل ${esc(p.martindale||'—')}</span></div>
      <div class="p-bottom">
        <div class="p-price"><b>${fa(p.price)}</b><small>تومان / متر</small>${p.oldPrice?`<s>${fa(p.oldPrice)}</s>`:''}</div>
        <div class="p-stock ${p.stock<40&&p.stock>0?'low':''}">${stockTxt}</div>
        <div class="p-actions">
          <button class="btn btn-terra" data-add="${p.id}" ${p.stock<=0?'disabled style="opacity:.45"':''}>افزودن به سبد +</button>
          <button class="btn btn-ghost btn-detail" data-open="${p.id}" aria-label="جزئیات">👁</button>
        </div>
      </div>
    </div>
  </article>`;
}
function renderProducts(){
  const list = filteredProducts();
  $('#productGrid').innerHTML = list.map(productCard).join('');
  $('#emptyShop').hidden = list.length>0;
  $('#resultCount').textContent = fa(products.length);
}

/* ─────────────────────── PRODUCT DETAIL ─────────────────────── */
let detailState = {id:null, meters:5, color:0};
const SOFA_PRESETS = [{n:'تک‌نفره',m:3},{n:'کاناپه ۳ نفره',m:6},{n:'ست ۷ نفره',m:11},{n:'ست ۹ نفره',m:14},{n:'چستر لمسه',m:16}];
function openProduct(id){
  const p = products.find(x=>x.id===id); if(!p) return;
  detailState = {id, meters:6, color:0};
  renderDetail(p);
  $('#productModal').classList.add('on'); document.body.classList.add('locked');
}
function renderDetail(p){
  const fav = favs.some(f=>f.id===p.id);
  $('#productDetail').innerHTML = `
  <div class="detail-grid">
    <div class="detail-img">
      <img src="${esc(p.img||FALLBACK)}" alt="${esc(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK}'">
      ${p.badge?`<span class="pbadge" style="font-size:13px">${esc(p.badge)}</span>`:''}
    </div>
    <div class="detail-info">
      <span class="p-cat">${esc(p.cat)} ${p.exportable?'· ✈ مناسب صادرات':''}</span>
      <h3>${esc(p.name)}</h3>
      <span class="df-latin" dir="ltr">${esc(p.latin||'')}</span>
      <div class="p-rate" style="margin-top:8px"><span class="stars">★★★★★</span><b>${faNum(p.rating)}</b><span>(${fa(p.reviews||0)} نظر · ${fa(p.sales||0)} متر فروخته شده)</span></div>
      <div class="spec-grid">
        <div>جنس<b>${esc(p.comp||'—')}</b></div>
        <div>عرض<b>${fa(p.width||140)} سانتی‌متر</b></div>
        <div>مقاومت سایشی<b>${esc(p.martindale||'—')}</b></div>
        <div>کاربرد<b>${esc(p.usage||'—')}</b></div>
        <div>موجودی انبار<b>${p.stock>0? fa(p.stock)+' متر':'ناموجود'}</b></div>
        <div>ارسال<b>سراسری · ۱ تا ۵ روز کاری</b></div>
      </div>
      <p style="color:var(--muted);font-size:13.5px">رنگ انتخابی: <b id="colorName" style="color:var(--cream)">${esc(p.colors?.[detailState.color]?.n||'—')}</b></p>
      <div class="color-pick">${(p.colors||[]).map((c,i)=>`<button class="${i===detailState.color?'active':''}" data-color="${i}" style="background:${esc(c.h)}" title="${esc(c.n)}" aria-label="${esc(c.n)}"></button>`).join('')}</div>
      <div class="meter-calc">
        <h4>🧮 ماشین‌حساب متراژ مبل</h4>
        <div class="sofa-presets">${SOFA_PRESETS.map(s=>`<button data-preset="${s.m}" class="${s.m===detailState.meters?'active':''}">${s.n} · ${fa(s.m)}م</button>`).join('')}</div>
        <div class="calc-line"><span>متراژ: <b id="meterVal" style="color:var(--cream)">${faNum(detailState.meters)} متر</b></span>
          <input type="range" id="meterRange" min="1" max="120" step="0.5" value="${detailState.meters}"></div>
        <div class="calc-total" id="calcTotal"></div>
        <small style="color:var(--muted2);font-size:12px" id="calcNote"></small>
      </div>
      <div class="detail-actions">
        <button class="btn btn-terra" id="detailAdd">افزودن به سبد ←</button>
        <button class="btn btn-ghost" id="detailFav">${fav?'♥ در علاقه‌مندی‌ها':'♡ علاقه‌مندی'}</button>
        <button class="btn btn-ghost" id="detailSample">نمونه رایگان</button>
      </div>
    </div>
  </div>`;
  const range = $('#meterRange'); setRangeFill(range);
  updateCalc(p);
  range.addEventListener('input', e=>{ detailState.meters=+e.target.value; setRangeFill(e.target); syncPresets(); updateCalc(p); });
  $$('#productDetail [data-preset]').forEach(b=>b.addEventListener('click',()=>{ detailState.meters=+b.dataset.preset; range.value=detailState.meters; setRangeFill(range); syncPresets(); updateCalc(p); }));
  $$('#productDetail [data-color]').forEach(b=>b.addEventListener('click',()=>{ detailState.color=+b.dataset.color; $$('#productDetail [data-color]').forEach(x=>x.classList.toggle('active',+x.dataset.color===detailState.color)); $('#colorName').textContent = p.colors[detailState.color].n; }));
  $('#detailAdd').onclick = ()=>{ addToCart(p, detailState.meters, p.colors?.[detailState.color]?.n); closeProduct(); };
  $('#detailFav').onclick = ()=>{ toggleFav(p.id); renderDetail(p); };
  $('#detailSample').onclick = ()=>{ toast(`نمونه رایگان «${p.name}» به پک نمونه‌ات اضافه شد 🎁`); };
}
function syncPresets(){ $$('#productDetail [data-preset]').forEach(b=>b.classList.toggle('active', +b.dataset.preset===detailState.meters)); }
function updateCalc(p){
  const m = detailState.meters;
  const tier = getTier(m);
  const total = Math.round(m * p.price * (tier ? (1-tier.off/100) : 1));
  $('#meterVal').textContent = `${faNum(m)} متر`;
  $('#calcTotal').textContent = `${fa(total)} تومان`;
  $('#calcNote').textContent = tier ? `با تخفیف پلکانی ${fa(tier.off)}٪ برای ${fa(m)} متر (روی قیمت هر متر اعمال شد در سبد)` : (m>=10 ? '' : `تا ${fa(10-m)} متر دیگر، تخفیف ${html2fa(5)}٪ فعال می‌شود`);
}
function html2fa(n){ return fa(n); }
function setRangeFill(r){ if(!r) return; const min=+r.min||0, max=+r.max||100; r.style.setProperty('--fill', ((r.value-min)/(max-min)*100)+'%'); }
function closeProduct(){ $('#productModal').classList.remove('on'); document.body.classList.remove('locked'); }

/* ─────────────────────── CART & FAVS ─────────────────────── */
function badges(){
  const cm = cart.reduce((s,i)=>s+i.qty,0);
  const cb = $('#cartBadge'); cb.textContent = faNum(cm); cb.classList.toggle('show', cm>0);
  const fb = $('#favBadge'); fb.textContent = fa(favs.length); fb.classList.toggle('show', favs.length>0);
}
function addToCart(p, meters=1, colorName=null, customName=null){
  const key = p.id + '|' + (colorName||'') + '|' + (customName||'');
  const ex = cart.find(i=>i.key===key);
  if(ex) ex.qty = Math.round((ex.qty+meters)*2)/2;
  else cart.push({key, id:p.id, name: customName||p.name, img:p.img||FALLBACK, price:p.price, qty:meters, cat:p.cat||'پارچه مبلی', color:colorName||''});
  saveCart(); badges(); renderCart();
  toast(`«${customName||p.name}» به سبد اضافه شد · ${faNum(meters)} متر 🛍️`);
}
function changeQty(idx, d){
  const it = cart[idx]; if(!it) return;
  it.qty = Math.round((it.qty+d)*2)/2;
  if(it.qty<=0) cart.splice(idx,1);
  saveCart(); badges(); renderCart();
}
function renderCart(){
  const box = $('#cartItems');
  $('#cartCountLabel').textContent = cart.length ? `(${fa(cart.length)} قلم · ${faNum(cart.reduce((s,i)=>s+i.qty,0))} متر)` : '';
  if(!cart.length){
    box.innerHTML = `<div class="mini-empty"><span class="big">🧺</span>سبدت خالیه!<br><small>یه پارچه‌ی خوش‌بافت انتخاب کن و شروع کن.</small></div>`;
    $('#cartFoot').style.display='none'; $('#discountBar').innerHTML='';
    return;
  }
  $('#cartFoot').style.display='block';
  box.innerHTML = cart.map((i,idx)=>`
    <div class="cart-item">
      <img src="${esc(i.img||FALLBACK)}" alt="${esc(i.name)}" onerror="this.onerror=null;this.src='${FALLBACK}'">
      <div class="ci-info">
        <div class="ci-name">${esc(i.name)}</div>
        <div class="ci-meta">${esc(i.cat)}${i.color? ' · '+esc(i.color):''} · ${fa(i.price)} تومان/متر</div>
        <div class="ci-price">${fa(i.price*i.qty)} تومان</div>
        <div class="qty-ctrl">
          <button data-qty="${idx}|-1" aria-label="کم کردن">−</button><b>${faNum(i.qty)} متر</b><button data-qty="${idx}|1" aria-label="زیاد کردن">+</button>
        </div>
      </div>
      <button class="ci-remove" data-remove="${idx}" aria-label="حذف">✕</button>
    </div>`).join('');
  const prov = $('#shipProvince').value || 'تهران';
  const c = calcCart(prov);
  const next = TIERS.find(t=>c.meters<t.min);
  $('#discountBar').innerHTML = next
    ? `<div class="db-text">تا تخفیف <b>${fa(next.off)}٪</b> فقط <b>${faNum(next.min-c.meters)} متر</b> مانده</div><div class="db-track"><div class="db-fill" style="width:${Math.min(100,c.meters/next.min*100)}%"></div></div>`
    : `<div class="db-text">🎉 بالاترین تخفیف پلکانی <b>${fa(c.tier.off)}٪</b> فعال است!</div><div class="db-track"><div class="db-fill" style="width:100%"></div></div>`;
  $('#summaryRows').innerHTML = `
    <div class="sr"><span>جمع متراژ</span><b>${faNum(c.meters)} متر</b></div>
    <div class="sr"><span>جمع اقلام</span><b>${fa(c.subtotal)} تومان</b></div>
    ${c.discount?`<div class="sr disc"><span>تخفیف عمده ${fa(c.tier.off)}٪</span><b>− ${fa(c.discount)}</b></div>`:''}
    <div class="sr"><span>ارسال به ${esc(prov)} (${esc(c.shipDays)})</span><b>${c.shipFree?'رایگان 🎉': fa(c.shipping)+' تومان'}</b></div>
    <div class="sr grand"><span>قابل پرداخت</span><b>${fa(c.total)} تومان</b></div>`;
  $$('#cartItems [data-qty]').forEach(b=>b.onclick=()=>{ const [k,d]=b.dataset.qty.split('|'); changeQty(k, +d); });
  $$('#cartItems [data-remove]').forEach(b=>b.onclick=()=>{ cart = cart.filter(i=>i.key!==b.dataset.remove); saveCart(); badges(); renderCart(); toast('از سبد حذف شد'); });
}
function toggleFav(id){
  const p = products.find(x=>x.id===id); if(!p) return;
  const i = favs.findIndex(f=>f.id===id);
  if(i>=0){ favs.splice(i,1); toast('از علاقه‌مندی‌ها حذف شد'); }
  else { favs.push({id:p.id, name:p.name, img:p.img, price:p.price, cat:p.cat}); toast(`«${p.name}» به علاقه‌مندی‌ها اضافه شد ♥`); }
  saveFavs(); badges(); renderProducts(); renderFavs();
}
function renderFavs(){
  const box = $('#favItems');
  if(!favs.length){ box.innerHTML = `<div class="mini-empty"><span class="big">♡</span>هنوز چیزی رو نشونه نکردی<br><small>روی قلب هر پارچه کلیک کن تا اینجا ذخیره بشه.</small></div>`; return; }
  box.innerHTML = favs.map(f=>`
    <div class="cart-item">
      <img src="${esc(f.img||FALLBACK)}" alt="${esc(f.name)}" onerror="this.onerror=null;this.src='${FALLBACK}'">
      <div class="ci-info"><div class="ci-name">${esc(f.name)}</div><div class="ci-meta">${esc(f.cat)}</div><div class="ci-price">${fa(f.price)} تومان/متر</div>
      <button class="btn btn-terra" style="padding:8px 16px;font-size:12.5px;margin-top:8px" data-fav-add="${f.id}">افزودن به سبد</button></div>
      <button class="ci-remove" data-fav-del="${f.id}" aria-label="حذف">✕</button>
    </div>`).join('');
  $$('#favItems [data-fav-add]').forEach(b=>b.onclick=()=>{ const p=products.find(x=>x.id===b.dataset.favAdd); if(p){ addToCart(p,1); } });
  $$('#favItems [data-fav-del]').forEach(b=>b.onclick=()=>toggleFav(b.dataset.favDel));
}
function openDrawer(which){
  closeDrawers();
  $(which==='cart'?'#cartDrawer':'#favDrawer').classList.add('on');
  $(which==='cart'?'#cartOverlay':'#favOverlay').classList.add('on');
  document.body.classList.add('locked');
  if(which==='cart') renderCart(); else renderFavs();
}
function closeDrawers(){ $$('.drawer').forEach(d=>d.classList.remove('on')); $$('.overlay').forEach(o=>o.classList.remove('on')); document.body.classList.remove('locked'); }

/* ─────────────────────── CHECKOUT ─────────────────────── */
function coStepsBar(step){
  const steps = ['مشخصات گیرنده','روش تحویل و پرداخت','بازبینی و فاکتور'];
  return `<div class="steps-bar">${steps.map((s,i)=>`
    <div class="st ${step===i+1?'active': step>i+1?'done':''}"><span class="n">${step>i+1?'✓':fa(i+1)}</span>${s}</div>
    ${i<2?'<div class="bar"></div>':''}`).join('')}</div>`;
}
function openCheckout(){
  if(!cart.length){ toast('سبدت خالیه؛ اول یه پارچه انتخاب کن 🧵'); return; }
  closeDrawers(); checkout.step=1; renderCheckoutStep1();
  $('#checkoutModal').classList.add('on'); document.body.classList.add('locked');
}
function renderCheckoutStep1(){
  const d = checkout.data;
  $('#checkoutBody').innerHTML = `
    <h3 style="font-size:23px;font-weight:900;margin-bottom:6px">ثبت سفارش</h3>
    <p style="color:var(--muted);font-size:13.5px;margin-bottom:18px">${faNum(cart.reduce((s,i)=>s+i.qty,0))} متر پارچه · ${fa(cart.reduce((s,i)=>s+i.price*i.qty,0))} تومان</p>
    ${coStepsBar(1)}
    <form class="co-form" id="coStep1">
      <label>نام و نام خانوادگی<input required name="name" value="${esc(d.name||'')}" placeholder="مثلاً علی محمدی"></label>
      <label>شماره موبایل<input required name="phone" value="${esc(d.phone||'')}" placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" style="text-align:left"></label>
      <label>استان
        <select required name="province">${PROVINCES.map(p=>`<option ${p.name===(d.province||'تهران')?'selected':''}>${p.name}</option>`).join('')}</select></label>
      <label>شهر<input required name="city" value="${esc(d.city||'')}" placeholder="مثلاً اصفهان"></label>
      <label class="full">آدرس کامل پستی<textarea required name="address" rows="2" placeholder="خیابان، کوچه، پلاک، واحد…">${esc(d.address||'')}</textarea></label>
      <div class="full"><button class="btn btn-terra full-btn" type="submit">ادامه: روش تحویل ←</button></div>
    </form>`;
  $('#coStep1').onsubmit = e=>{
    e.preventDefault();
    const f = new FormData(e.target);
    const phone = toEnDigits(f.get('phone')).replace(/\D/g,'');
    if(!/^09\d{9}$/.test(phone)){ toast('شماره موبایل معتبر نیست (با ۰۹ شروع شود، ۱۱ رقم)'); return; }
    checkout.data = {name:f.get('name').trim(), phone, province:f.get('province'), city:f.get('city').trim(), address:f.get('address').trim()};
    checkout.step=2; renderCheckoutStep2();
  };
}
function renderCheckoutStep2(){
  const d = checkout.data;
  const c = calcCart(d.province);
  $('#checkoutBody').innerHTML = `
    <h3 style="font-size:23px;font-weight:900;margin-bottom:18px">روش تحویل و پرداخت</h3>
    ${coStepsBar(2)}
    <p style="font-weight:800;font-size:14px;margin-bottom:10px">۱ · نوع تحویل</p>
    <div class="radio-cards" id="deliveryCards">
      <label class="radio-card sel" data-del="internal"><input type="radio" name="del" value="internal" checked><b>🚚 ارسال داخلی سراسری</b><small>به ${esc(d.province)} · ${esc(c.shipDays)}${c.shipFree?' · ارسال رایگان (بالای ۳۰ متر)':` · ${fa(c.shipping)} تومان`}</small></label>
      <label class="radio-card" data-del="export"><input type="radio" name="del" value="export"><b>✈ صادرات بین‌المللی</b><small>پیش‌فاکتور دلاری صادر می‌شود؛ هزینه حمل بر اساس مقصد محاسبه می‌گردد.</small></label>
    </div>
    <div id="exportFields" hidden style="margin-top:14px">
      <label style="font-size:13px;color:var(--muted);font-weight:600;display:flex;flex-direction:column;gap:7px">کشور و شهر مقصد
        <input id="expCountry" placeholder="مثلاً عراق — بغداد" style="background:var(--bg3);border:1px solid var(--line2);border-radius:12px;padding:12px 14px;color:var(--cream);outline:none"></label>
    </div>
    <p style="font-weight:800;font-size:14px;margin:22px 0 10px">۲ · روش پرداخت</p>
    <div class="radio-cards" id="payCards">
      <label class="radio-card sel" data-pay="online"><input type="radio" name="pay" value="online" checked><b>💳 پرداخت آنلاین</b><small>درگاه امن بانکی (نمایشی در این نسخه)</small></label>
      <label class="radio-card" data-pay="card"><input type="radio" name="pay" value="card"><b>🏦 کارت‌به‌کارت / واریز</b><small>شماره کارت بعد از ثبت سفارش پیامک می‌شود</small></label>
      <label class="radio-card" data-pay="invoice"><input type="radio" name="pay" value="invoice"><b>🧾 پیش‌فاکتور عمده</b><small>مناسب فروشگاه‌ها و صادرات؛ پرداخت پس از تأیید فاکتور</small></label>
    </div>
    <div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap">
      <button class="btn btn-ghost" id="coBack1">← بازگشت</button>
      <button class="btn btn-terra" id="coNext2" style="flex:1">بازبینی فاکتور ←</button>
    </div>`;
  $$('#deliveryCards .radio-card').forEach(card=>card.onclick=()=>{
    $$('#deliveryCards .radio-card').forEach(x=>x.classList.toggle('sel',x===card));
    card.querySelector('input').checked=true;
    $('#exportFields').hidden = card.dataset.del!=='export';
  });
  $$('#payCards .radio-card').forEach(card=>card.onclick=()=>{
    $$('#payCards .radio-card').forEach(x=>x.classList.toggle('sel',x===card));
    card.querySelector('input').checked=true;
  });
  $('#coBack1').onclick = ()=>{ checkout.step=1; renderCheckoutStep1(); };
  $('#coNext2').onclick = ()=>{
    const del = document.querySelector('input[name=del]:checked').value;
    const pay = document.querySelector('input[name=pay]:checked').value;
    if(del==='export' && !$('#expCountry').value.trim()){ toast('کشور مقصد صادرات را وارد کن'); return; }
    checkout.data.delivery = del; checkout.data.payment = pay;
    checkout.data.exportCountry = $('#expCountry').value.trim();
    checkout.step=3; renderCheckoutStep3();
  };
}
function renderCheckoutStep3(){
  const d = checkout.data;
  const isExp = d.delivery==='export';
  const c = calcCart(d.province);
  const shipCost = isExp ? 0 : c.shipping;
  const total = c.subtotal - c.discount + shipCost;
  const payLabel = {online:'پرداخت آنلاین', card:'کارت‌به‌کارت / واریز', invoice:'پیش‌فاکتور عمده'}[d.payment];
  $('#checkoutBody').innerHTML = `
    <h3 style="font-size:23px;font-weight:900;margin-bottom:18px">بازبینی و صدور فاکتور</h3>
    ${coStepsBar(3)}
    <div class="co-summary" style="margin-top:0">
      ${cart.map(i=>`<div class="sr" style="display:flex;justify-content:space-between;font-size:13.5px;padding:5px 0;color:var(--muted)"><span>${esc(i.name)} · ${faNum(i.qty)} متر</span><b style="color:var(--cream)">${fa(i.price*i.qty)}</b></div>`).join('')}
      <div class="summary-rows" style="margin:12px 0 0">
        <div class="sr"><span>جمع اقلام</span><b>${fa(c.subtotal)} تومان</b></div>
        ${c.discount?`<div class="sr disc"><span>تخفیف عمده ${fa(c.tier.off)}٪</span><b>− ${fa(c.discount)}</b></div>`:''}
        <div class="sr"><span>${isExp?'حمل صادراتی':'ارسال به '+esc(d.province)}</span><b>${isExp?'طبق مقصد محاسبه می‌شود':(c.shipFree?'رایگان':fa(c.shipping)+' تومان')}</b></div>
        <div class="sr grand"><span>قابل پرداخت</span><b>${fa(total)} تومان</b></div>
      </div>
    </div>
    <div class="co-summary">
      <div style="font-size:13.5px;color:var(--muted);line-height:2.1">
        <b style="color:var(--cream)">گیرنده:</b> ${esc(d.name)} · ${esc(d.phone)}<br>
        <b style="color:var(--cream)">آدرس:</b> ${esc(d.province)}، ${esc(d.city)}، ${esc(d.address)}<br>
        <b style="color:var(--cream)">تحویل:</b> ${isExp? 'صادرات به '+esc(d.exportCountry) : 'ارسال داخلی · '+esc(c.shipDays)}<br>
        <b style="color:var(--cream)">پرداخت:</b> ${payLabel}
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
      <button class="btn btn-ghost" id="coBack2">← ویرایش</button>
      <button class="btn btn-terra" id="coSubmit" style="flex:1">ثبت سفارش و صدور فاکتور ✓</button>
    </div>`;
  $('#coBack2').onclick = ()=>{ checkout.step=2; renderCheckoutStep2(); };
  $('#coSubmit').onclick = submitOrder;
}
function submitOrder(){
  const d = checkout.data;
  const isExp = d.delivery==='export';
  const c = calcCart(d.province);
  const total = c.subtotal - c.discount + (isExp?0:c.shipping);
  const code = 'QM-' + Math.floor(100000 + Math.random()*900000);
  const order = {
    code, date: new Date().toLocaleDateString('fa-IR'), items: cart.map(i=>({...i})),
    meters:c.meters, subtotal:c.subtotal, discount:c.discount, tierOff:c.tier?.off||0,
    shipping:isExp?0:c.shipping, total, buyer:d, status:'در انتظار آماده‌سازی'
  };
  orders.unshift(order); saveOrders();
  cart = []; saveCart(); badges(); renderCart();
  const payLabel = {online:'پرداخت آنلاین', card:'کارت‌به‌کارت / واریز', invoice:'پیش‌فاکتور عمده'}[d.payment];
  $('#checkoutBody').innerHTML = `
    <div class="success-box">
      <div class="success-ico">✓</div>
      <h3 style="font-size:26px;font-weight:900">سفارشت ثبت شد!</h3>
      <p style="color:var(--muted);font-size:14px;margin-top:8px">کد پیگیری سفارش:</p>
      <span class="order-code">${code}</span>
      <p style="color:var(--muted);font-size:13.5px;margin-top:10px">مبلغ ${fa(total)} تومان · ${isExp? 'صادرات به '+esc(d.exportCountry) : 'ارسال به '+esc(d.province)} · ${payLabel}</p>
      <div class="track-line">
        <div class="track-step done"><div class="tp">✓</div>ثبت سفارش</div>
        <div class="track-step done"><div class="tp">✂️</div>برش و کنترل کیفیت</div>
        <div class="track-step"><div class="tp">🚚</div>ارسال</div>
        <div class="track-step"><div class="tp">🏠</div>تحویل</div>
      </div>
      <p style="color:var(--muted2);font-size:12.5px">${d.payment==='card'?'شماره کارت برای واریز به موبایلت پیامک شد.': d.payment==='invoice'?'پیش‌فاکتور رسمی تا پایان روز کاری برایتان ارسال می‌شود.':'رسید پرداخت برایتان پیامک شد.'} کد رهگیری مرسوله پس از خروج از انبار پیامک می‌شود.</p>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">
        <button class="btn btn-terra" id="downloadInvoice">⬇ دانلود فاکتور</button>
        <button class="btn btn-ghost" id="successClose">ادامه خرید</button>
      </div>
    </div>`;
  $('#downloadInvoice').onclick = ()=>downloadInvoice(order);
  $('#successClose').onclick = closeCheckout;
}
function downloadInvoice(o){
  const lines = [
    '═══════════════════════ فاکتور فروش قوماش ═══════════════════════',
    `کد سفارش: ${o.code}   تاریخ: ${o.date}`,
    '─────────────────────────────────────────────────────────────────',
    ...o.items.map((i,idx)=>`${idx+1}. ${i.name} ${i.color? '('+i.color+')':''} — ${faNum(i.qty)} متر × ${fa(i.price)} = ${fa(i.price*i.qty)} تومان`),
    '─────────────────────────────────────────────────────────────────',
    `جمع اقلام: ${fa(o.subtotal)} تومان`,
    ...(o.discount?[`تخفیف عمده ${fa(o.tierOff)}٪: − ${fa(o.discount)} تومان`]:[]),
    `هزینه ارسال: ${o.shipping? fa(o.shipping)+' تومان':'رایگان / طبق قرارداد صادرات'}`,
    `قابل پرداخت: ${fa(o.total)} تومان`,
    '─────────────────────────────────────────────────────────────────',
    `گیرنده: ${o.buyer.name} · ${o.buyer.phone}`,
    `آدرس: ${o.buyer.province}، ${o.buyer.city}، ${o.buyer.address}`,
    `روش تحویل: ${o.buyer.delivery==='export' ? 'صادرات به '+o.buyer.exportCountry : 'ارسال داخلی'}`,
    '',
    'با سپاس از اعتماد شما — قوماش، پارچه‌ای که خانه می‌سازد.',
    'تلفن فروش: ۰۲۱۵۵۵۵۰۱۴۲ · export@qumash.ir'
  ];
  const blob = new Blob(['\uFEFF'+lines.join('\n')], {type:'text/plain;charset=utf-8'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `qumash-invoice-${o.code}.txt`; a.click(); URL.revokeObjectURL(a.href);
  toast('فاکتور دانلود شد ⬇');
}
function closeCheckout(){ $('#checkoutModal').classList.remove('on'); document.body.classList.remove('locked'); }

/* ─────────────────────── FABRIC LAB ─────────────────────── */
function patternDef(f){
  const c=f.color, c2=f.color2;
  switch(f.pattern){
    case 'velvet': return `<pattern id="labPat" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${c}"/><ellipse cx="18" cy="20" rx="26" ry="13" fill="${c2}" opacity=".45"/><ellipse cx="46" cy="46" rx="22" ry="11" fill="${c}" opacity=".8"/><ellipse cx="46" cy="46" rx="22" ry="11" fill="#fff" opacity=".07"/></pattern>`;
    case 'linen': return `<pattern id="labPat" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${c}"/><path d="M0 2H10M0 7H10" stroke="${c2}" stroke-width="1.1" opacity=".55"/><path d="M3 0V10M8 0V10" stroke="#000" stroke-width=".6" opacity=".12"/></pattern>`;
    case 'boucle': return `<pattern id="labPat" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="${c}"/><circle cx="7" cy="8" r="4.4" fill="${c2}"/><circle cx="20" cy="4" r="3.2" fill="#fff" opacity=".5"/><circle cx="28" cy="14" r="5" fill="${c2}"/><circle cx="12" cy="19" r="3.4" fill="#fff" opacity=".45"/><circle cx="24" cy="26" r="4.2" fill="${c2}"/><circle cx="6" cy="30" r="3" fill="#fff" opacity=".4"/><circle cx="33" cy="33" r="3.6" fill="${c2}"/></pattern>`;
    case 'leather': return `<pattern id="labPat" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="${c}"/><path d="M5 20 L22 26 L34 18 M22 26 L28 42 M34 18 L52 24 L66 16 M28 42 L44 50 L62 44" stroke="${c2}" stroke-width="1.3" fill="none" opacity=".5"/><path d="M10 55 L26 60 M44 50 L58 62" stroke="#000" stroke-width=".8" opacity=".22"/></pattern>`;
    case 'jacquard': return `<pattern id="labPat" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="${c}"/><path d="M22 5 L39 22 L22 39 L5 22 Z" fill="none" stroke="${c2}" stroke-width="2.4" opacity=".8"/><circle cx="22" cy="22" r="4" fill="${c2}"/><path d="M22 0 V8 M22 36 V44 M0 22 H8 M36 22 H44" stroke="${c2}" stroke-width="1.6"/></pattern>`;
    default: return `<pattern id="labPat" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${c}"/><circle cx="2" cy="2" r="1" fill="${c2}" opacity=".5"/><circle cx="6" cy="6" r="1" fill="#000" opacity=".14"/></pattern>`;
  }
}
function sofaSVG(style, f){
  const fill = 'url(#labPat)';
  const dark = 'rgba(0,0,0,.28)', wood = '#3A2A1C';
  let body = '';
  if(style==='chester'){
    let buttons='';
    for(let r=0;r<2;r++) for(let i=0;i<6;i++){ const x=185+i*52+(r%2?18:0), y=128+r*44; buttons+=`<circle cx="${x}" cy="${y}" r="5.5" fill="rgba(0,0,0,.32)"/><circle cx="${x-1.5}" cy="${y-1.5}" r="2" fill="#fff" opacity=".14"/>`; }
    body = `
      <rect x="160" y="96" width="320" height="150" rx="22" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      ${buttons}
      <rect x="118" y="118" width="62" height="168" rx="30" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="460" y="118" width="62" height="168" rx="30" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <circle cx="149" cy="124" r="30" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <circle cx="491" cy="124" r="30" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="176" y="232" width="288" height="52" rx="14" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="150" y="278" width="340" height="34" rx="10" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="205" y="180" width="66" height="66" rx="12" fill="#EFE6D2" transform="rotate(-8 238 213)" stroke="rgba(0,0,0,.15)"/>
      <rect x="372" y="180" width="66" height="66" rx="12" fill="#C9A45C" transform="rotate(8 405 213)" stroke="rgba(0,0,0,.15)"/>`;
  } else if(style==='classic'){
    body = `
      <path d="M170 252 V128 Q170 84 232 84 H408 Q470 84 470 128 V252 Z" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="186" y="102" width="268" height="132" rx="26" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
      <path d="M126 270 Q112 168 158 158 Q200 150 202 208 L204 270 Z" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <path d="M514 270 Q528 168 482 158 Q440 150 438 208 L436 270 Z" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <circle cx="162" cy="164" r="24" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <circle cx="478" cy="164" r="24" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="196" y="222" width="248" height="52" rx="16" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="158" y="268" width="324" height="40" rx="12" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="216" y="176" width="62" height="62" rx="14" fill="#EFE6D2" transform="rotate(-10 247 207)" stroke="rgba(0,0,0,.15)"/>
      <rect x="362" y="176" width="62" height="62" rx="14" fill="#8FA583" transform="rotate(10 393 207)" stroke="rgba(0,0,0,.15)"/>`;
  } else {
    body = `
      <rect x="164" y="98" width="312" height="152" rx="26" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="184" y="116" width="132" height="104" rx="18" fill="${fill}" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
      <rect x="324" y="116" width="132" height="104" rx="18" fill="${fill}" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
      <rect x="116" y="150" width="58" height="162" rx="22" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="466" y="150" width="58" height="162" rx="22" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="182" y="226" width="136" height="54" rx="14" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="324" y="226" width="136" height="54" rx="14" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="148" y="274" width="344" height="38" rx="10" fill="${fill}" stroke="${dark}" stroke-width="2"/>
      <rect x="206" y="172" width="64" height="64" rx="12" fill="#EFE6D2" transform="rotate(-9 238 204)" stroke="rgba(0,0,0,.15)"/>
      <rect x="372" y="172" width="64" height="64" rx="12" fill="#C96F4A" transform="rotate(9 404 204)" stroke="rgba(0,0,0,.15)"/>`;
  }
  return `<svg viewBox="0 0 640 380" role="img" aria-label="پیش‌نمایش زنده مبل با پارچه انتخابی">
    <defs>${patternDef(f)}</defs>
    <ellipse cx="320" cy="338" rx="248" ry="20" fill="rgba(0,0,0,.25)"/>
    ${body}
    <rect x="172" y="312" width="14" height="24" rx="4" fill="${wood}"/>
    <rect x="454" y="312" width="14" height="24" rx="4" fill="${wood}"/>
    <rect x="132" y="312" width="12" height="22" rx="4" fill="${wood}"/>
    <rect x="496" y="312" width="12" height="22" rx="4" fill="${wood}"/>
  </svg>`;
}
const LAB_METERS = {modern:7, classic:8.5, chester:9.5};
const LAB_STYLE_FA = {modern:'مدرن', classic:'کلاسیک', chester:'چستر'};
function renderSwatches(){
  $('#swatchGrid').innerHTML = LAB_FABRICS.map(f=>`
    <button class="swatch ${f.id===labFabric.id?'active':''}" data-swatch="${f.id}">
      <span class="sw" style="background:${f.color};background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.14) 0 3px,transparent 3px 7px),repeating-linear-gradient(-45deg,rgba(0,0,0,.13) 0 2px,transparent 2px 6px)"></span>
      <small>${esc(f.name)}</small>
    </button>`).join('');
  $$('#swatchGrid [data-swatch]').forEach(b=>b.onclick=()=>{ labFabric = LAB_FABRICS.find(f=>f.id===b.dataset.swatch); renderSwatches(); renderLab(); });
}
function renderLab(){
  $('#sofaWrap').innerHTML = sofaSVG(labStyle, labFabric);
  $('#sofaWrap').style.animation='none'; void $('#sofaWrap').offsetWidth; $('#sofaWrap').style.animation='pop .5s cubic-bezier(.22,1,.36,1)';
  const m = LAB_METERS[labStyle];
  $('#labFabricName').textContent = `${labFabric.name} · مبل ${LAB_STYLE_FA[labStyle]}`;
  $('#labEstimate').textContent = `${faNum(m)} متر × ${fa(labFabric.price)} = حدود ${fa(m*labFabric.price)} تومان`;
  $('#labSpecs').innerHTML = `
    <li>جنس<b>${esc(labFabric.comp)}</b></li>
    <li>مقاومت سایشی<b>${esc(labFabric.mart)} دور</b></li>
    <li>عرض پارچه<b>۱۴۰ سانتی‌متر</b></li>
    <li>شستشو و نگهداری<b>${esc(labFabric.care)}</b></li>
    <li>متراژ این مدل<b>${faNum(m)} متر</b></li>
    <li>قیمت هر متر<b>${fa(labFabric.price)} تومان</b></li>`;
}

/* ─────────────────────── IRAN MAP ─────────────────────── */
function renderMap(){
  $('#cityDots').innerHTML = CITIES.map((c,i)=>`
    <g class="city-dot ${c.hub?'hub':''} ${i===selectedCity?'active':''}" data-city="${i}" transform="translate(${c.x},${c.y})">
      <circle class="core" r="${c.hub?9:6.5}"></circle>
      <text x="${c.x>430?-12:14}" y="4" text-anchor="${c.x>430?'end':'start'}">${c.name}</text>
    </g>`).join('');
  $$('#cityDots [data-city]').forEach(g=>g.addEventListener('click',()=>selectCity(+g.dataset.city)));
  selectCity(selectedCity);
}
function selectCity(i){
  selectedCity = i;
  const c = CITIES[i];
  $$('#cityDots .city-dot').forEach((g,gi)=>g.classList.toggle('active', gi===i));
  const line = $('#routeLine');
  line.setAttribute('x1',292); line.setAttribute('y1',152);
  line.setAttribute('x2',c.x); line.setAttribute('y2',c.y);
  $('#mapPanel').innerHTML = `
    <span class="mp-prov">${esc(c.cover)} · استان ${esc(c.prov)}</span>
    <div class="mp-city">ارسال به ${esc(c.name)}</div>
    <div class="mp-rows">
      <div class="mp-row"><span>⏱ زمان تحویل از تهران</span><b>${esc(c.days)}</b></div>
      <div class="mp-row"><span>💰 هزینه تقریبی</span><b>${esc(c.cost)} تومان</b></div>
      <div class="mp-row"><span>🎁 بالای ۳۰ متر</span><b>ارسال رایگان سراسری</b></div>
      <div class="mp-row"><span>📦 روش‌ها</span><b>پست · تیپاکس · باربری</b></div>
    </div>
    <p class="mp-note">${esc(c.note)}</p>
    <button class="btn btn-terra" id="mapSelectBtn">ثبت ${esc(c.prov)} به‌عنوان مقصد سبد ←</button>`;
  $('#mapSelectBtn').onclick = ()=>{
    const sel = $('#shipProvince');
    if([...sel.options].some(o=>o.value===c.prov)){ sel.value=c.prov; renderCart(); toast(`مقصد ارسال روی «${c.prov}» تنظیم شد 📍`); openDrawer('cart'); }
    else toast('استان در لیست سبد موجود است؛ در سبد انتخابش کن');
  };
}

/* ─────────────────────── EXPORT CALC ─────────────────────── */
function renderExport(){
  $('#expDest').innerHTML = EXPORT_DESTS.map((d,i)=>`<option value="${i}">${d.name}</option>`).join('');
  $('#exportFlags').innerHTML = ['🇮🇶 عراق','🇦🇫 افغانستان','🇹🇷 ترکیه','🇦🇪 امارات','🇦🇲 ارمنستان','🇦🇿 آذربایجان','🇵🇰 پاکستان','🇹🇲 ترکمنستان'].map(f=>`<span>${f}</span>`).join('');
  ['expDest','expGrade','expMode','expMeters'].forEach(id=>{
    $('#'+id).addEventListener('input', updateExport);
    $('#'+id).addEventListener('change', updateExport);
  });
  updateExport();
}
function updateExport(){
  const d = EXPORT_DESTS[+$('#expDest').value || 0];
  const grade = +$('#expGrade').value;
  const mode = $('#expMode').value;
  const meters = +$('#expMeters').value;
  $('#expMetersVal').textContent = `${fa(meters)} متر`;
  setRangeFill($('#expMeters'));
  const modeMul = {road:1, air:3.4, sea:0.55}[mode];
  const modeDays = mode==='air'? d.airDays : mode==='sea'? d.seaDays : d.roadDays;
  const goods = meters*grade;
  const ship = meters*d.road*modeMul;
  const ins = goods*0.012;
  const total = goods+ship+ins;
  const rolls = Math.ceil(meters/50), pallets = Math.ceil(rolls/8);
  const usd = n => '$'+Math.round(n).toLocaleString('en-US');
  $('#expResult').innerHTML = `
    <span class="total">${usd(total)}</span>
    <small>برآورد CIF تقریبی به <b>${esc(d.name)}</b> · کالا <b>${usd(goods)}</b> + حمل ${mode==='air'?'هوایی':mode==='sea'?'دریایی':'زمینی'} <b>${usd(ship)}</b> + بیمه <b>${usd(ins)}</b><br>
    مدت حمل: <b>${esc(modeDays)}</b> · بسته‌بندی: <b>${fa(rolls)} رول ۵۰ متری</b> روی <b>${fa(pallets)} پالت</b> صادراتی · حداقل سفارش صادراتی ۱۰۰ متر رعایت شده است.</small>`;
}

/* ─────────────────────── TIERS / TESTI / FAQ ─────────────────────── */
function renderTiers(){
  $('#tiers').innerHTML = TIERS.map((t,i)=>`
    <div class="tier ${i===2?'hot':''} reveal in">
      ${i===2?'<span class="hot-tag">محبوب مبلسازان</span>':''}
      <div class="t-off">${fa(t.off)}٪</div>
      <div class="t-meters">از ${fa(t.min)} متر</div>
      <p>${esc(t.desc)}</p>
      <div class="bar"><i style="width:${[18,42,68,100][i]}%"></i></div>
    </div>`).join('');
}
function renderTesti(){
  $('#testiTrack').innerHTML = TESTIMONIALS.map(t=>`
    <div class="testi-card">
      <div class="testi-avatar">${esc(t.name.trim().charAt(0))}</div>
      <div><div class="stars">★★★★★</div><blockquote>«${esc(t.text)}»</blockquote>
      <div class="testi-meta"><b>${esc(t.name)}</b> · ${esc(t.role)}</div></div>
    </div>`).join('');
  updateTesti();
}
function updateTesti(){ $('#testiTrack').style.transform = `translateX(${testiIdx*100}%)`; }
function renderFaq(){
  $('#faqList').innerHTML = FAQS.map((f,i)=>`
    <div class="faq-item">
      <button class="faq-q" data-faq="${i}">${esc(f.q)}<span class="fx">+</span></button>
      <div class="faq-a"><p>${esc(f.a)}</p></div>
    </div>`).join('');
  $$('#faqList [data-faq]').forEach(b=>b.onclick=()=>{
    const item = b.parentElement, ans = item.querySelector('.faq-a'), open = item.classList.contains('open');
    $$('#faqList .faq-item').forEach(x=>{ x.classList.remove('open'); x.querySelector('.faq-a').style.maxHeight='0px'; });
    if(!open){ item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight+'px'; }
  });
}

/* ─────────────────────── ADMIN ─────────────────────── */
function isAdmin(){ return sessionStorage.getItem('qumash_admin')==='1'; }
function openAdmin(){
  if(isAdmin()){ showAdmin(); }
  else { $('#adminLogin').classList.add('on'); document.body.classList.add('locked'); setTimeout(()=>$('#adminPass').focus(),60); }
}
function showAdmin(){
  $('#adminLogin').classList.remove('on');
  const sec = $('#admin'); sec.hidden=false;
  renderAdmin();
  sec.scrollIntoView({behavior:'smooth'});
}
function renderAdmin(){
  const revenue = orders.reduce((s,o)=>s+o.total,0);
  const stockTotal = products.reduce((s,p)=>s+(+p.stock||0),0);
  $('#adminStats').innerHTML = [
    ['پارچه فعال', fa(products.length)], ['موجودی کل انبار', fa(stockTotal)+' متر'],
    ['سفارش ثبت‌شده', fa(orders.length)], ['جمع فروش (نمایشی)', fa(revenue)+' تومان']
  ].map(([l,v])=>`<div class="admin-stat"><b>${v}</b><small>${l}</small></div>`).join('');
  $('#adminList').innerHTML = products.length ? products.map(p=>`
    <div class="admin-row">
      <img src="${esc(p.img||FALLBACK)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK}'">
      <div class="grow"><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${fa(p.price)} تومان/متر · موجودی ${fa(p.stock)} متر</small></div>
      <button class="stock-btn" data-stock="${p.id}" title="افزودن ۵۰ متر موجودی">+۵۰م</button>
      <button class="del-btn" data-delprod="${p.id}">حذف</button>
    </div>`).join('') : '<p style="color:var(--muted);font-size:13px">محصولی نیست.</p>';
  $$('#adminList [data-stock]').forEach(b=>b.onclick=()=>{ const p=products.find(x=>x.id===b.dataset.stock); p.stock=(+p.stock||0)+50; saveProducts(); renderAdmin(); renderProducts(); toast('۵۰ متر به موجودی اضافه شد'); });
  $$('#adminList [data-delprod]').forEach(b=>b.onclick=()=>{
    if(!confirm('این پارچه حذف شود؟')) return;
    products = products.filter(x=>x.id!==b.dataset.delprod); saveProducts(); renderAdmin(); renderProducts(); renderChips();
    toast('پارچه حذف شد');
  });
  $('#adminOrders').innerHTML = orders.length ? orders.map(o=>`
    <div class="admin-row"><div class="grow"><b dir="ltr">${esc(o.code)}</b><small>${esc(o.buyer.name)} · ${esc(o.buyer.province)} · ${faNum(o.meters)} متر · ${fa(o.total)} تومان · ${esc(o.date)}</small></div><span class="pbadge" style="position:static">${esc(o.status)}</span></div>`).join('')
    : '<p style="color:var(--muted);font-size:13px">هنوز سفارشی ثبت نشده است.</p>';
}
let npImageData = '';
async function handleAddProduct(e){
  e.preventDefault();
  const name = $('#npName').value.trim(), price = +$('#npPrice').value;
  if(!name || !(price>0)){ $('#npMsg').textContent='نام و قیمت معتبر وارد کن.'; return; }
  let img = $('#npImgUrl').value.trim() || npImageData || FALLBACK;
  const file = $('#npImgFile').files[0];
  if(file){ img = await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>res(FALLBACK); r.readAsDataURL(file); }); }
  const colorHex = $('#npColor').value || '#14532D';
  products.unshift({
    id:'p'+Date.now(), name, latin:'Qumash Collection', cat:$('#npCat').value, price, oldPrice:null,
    colors:[{n:'رنگ اصلی', h:colorHex}], width:+$('#npWidth').value||140, comp:'بافت قوماش',
    martindale:'۳۰٬۰۰۰ دور', usage:'مبل خانگی', rating:5, reviews:0, sales:0, badge:'جدید',
    exportable:true, stock:+$('#npStock').value||100, img, pattern:'plain', created:Date.now()
  });
  saveProducts(); renderChips(); renderProducts(); renderAdmin();
  $('#npMsg').textContent = `«${name}» با موفقیت منتشر شد 🎉`;
  toast('پارچه جدید منتشر شد 🎉');
  e.target.reset(); npImageData=''; $('#npPreview').hidden=true;
}

/* ─────────────────────── SEARCH PALETTE ─────────────────────── */
const SECTIONS = [
  {n:'فروشگاه پارچه‌ها', ico:'🧵', href:'#shop'}, {n:'آزمایشگاه پارچه (مبل زنده)', ico:'🛋️', href:'#lab'},
  {n:'نقشه پوشش ارسال ایران', ico:'🗺️', href:'#coverage'}, {n:'صادرات و ماشین‌حساب آن', ico:'✈️', href:'#export'},
  {n:'فروش عمده و تخفیف پلکانی', ico:'📦', href:'#wholesale'}, {n:'پک نمونه رایگان', ico:'🎁', href:'#wholesale'},
  {n:'فرآیند کار', ico:'🏭', href:'#process'}, {n:'نظرات مشتری‌ها', ico:'💬', href:'#voices'},
  {n:'پرسش‌های متداول و تماس', ico:'☎️', href:'#faq'},
];
function openPalette(){ $('#searchOverlay').classList.add('on'); document.body.classList.add('locked'); renderPalette(''); setTimeout(()=>$('#paletteInput').focus(),60); }
function closePalette(){ $('#searchOverlay').classList.remove('on'); document.body.classList.remove('locked'); $('#paletteInput').value=''; }
function renderPalette(q){
  q = toEnDigits(q).trim().toLowerCase();
  const secs = SECTIONS.filter(s=>!q||s.n.includes(q));
  const prods = products.filter(p=>!q||`${p.name} ${p.latin} ${p.cat}`.toLowerCase().includes(q)).slice(0,7);
  $('#paletteResults').innerHTML = `
    ${secs.map(s=>`<button class="pal-sec" data-goto="${s.href}"><span class="pi-ico">${s.ico}</span>${esc(s.n)}<span style="margin-inline-start:auto;color:var(--muted)">←</span></button>`).join('')}
    ${prods.map(p=>`<button class="pal-item" data-palprod="${p.id}"><img src="${esc(p.img||FALLBACK)}" onerror="this.onerror=null;this.src='${FALLBACK}'" alt=""><span class="pi-info"><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${fa(p.price)} تومان/متر</small></span><span>←</span></button>`).join('')}
    ${!secs.length && !prods.length ? '<div class="pal-empty">چیزی پیدا نشد؛ کلمه‌ی دیگه‌ای امتحان کن 🔍</div>':''}`;
  $$('#paletteResults [data-goto]').forEach(b=>b.onclick=()=>{ closePalette(); document.querySelector(b.dataset.goto)?.scrollIntoView({behavior:'smooth'}); });
  $$('#paletteResults [data-palprod]').forEach(b=>b.onclick=()=>{ closePalette(); setTimeout(()=>openProduct(b.dataset.palprod),150); });
}

/* ─────────────────────── CHAT ─────────────────────── */
let chatOpened=false;
function chatMsg(text, who='bot'){
  const d=document.createElement('div'); d.className='msg '+who; d.textContent=text;
  $('#chatBody').appendChild(d); $('#chatBody').scrollTop=99999;
}
function botReply(q){
  const t = q.toLowerCase();
  if(/قیمت|چند|متر/.test(t)) return 'قیمت پارچه‌ها متری از ۱۷۲ هزار تومان (کنفی) تا ۶۴۰ هزار تومان (چرم چستر لوکس) است. مخمل‌های پرفروش ما حدود ۳۵۹ تا ۳۸۹ هزار تومان/مترند. از بخش فروشگاه می‌تونی بر اساس بودجه فیلتر کنی.';
  if(/ارسال|شهرستان|تحویل|چقدر طول/.test(t)) return 'ارسال ما سراسریه: تهران و البرز ۱ تا ۲ روز، کلان‌شهرها ۲ تا ۴ روز و بقیه‌ی استان‌ها تا ۵ روز کاری. بالای ۳۰ متر خرید، ارسال داخلی رایگانه. نقشه‌ی پوشش ارسال رو بالای صفحه می‌تونی ببینی.';
  if(/صادرات|خارج|عراق|افغانستان|ترکیه|گمرک/.test(t)) return 'صادرات فعال داریم به عراق، افغانستان، ترکیه، امارات و چند کشور دیگه. حداقل سفارش ۱۰۰ متره و پیش‌فاکتور دلاری با بسته‌بندی رول ۵۰ متری صادر می‌شه. ماشین‌حساب صادرات رو هم تو بخش صادرات می‌تونی امتحان کنی.';
  if(/نمونه/.test(t)) return 'حتماً! پک نمونه رایگان (۵ نمونه ۱۵×۱۵) با پست پیشتاز می‌فرستیم. فقط کافیه تو بخش «فروش عمده» فرمش رو پر کنی یا تو صفحه‌ی هر محصول دکمه نمونه رایگان رو بزنی.';
  if(/عمده|تخفیف|کارگاه|مبلساز/.test(t)) return 'تخفیف پلکانی‌مون: از ۱۰ متر ۵٪، از ۵۰ متر ۱۲٪، از ۱۰۰ متر ۱۸٪ و از ۵۰۰ متر ۲۵٪. به‌صورت خودکار روی سبد اعمال می‌شه. برای قرارداد سالانه هم با فروش تماس بگیر: ۰۲۱۵۵۵۵۰۱۴۲ داخلی ۳.';
  if(/تماس|تلفن|پشتیبانی/.test(t)) return 'می‌تونی با شماره ۰۲۱۵۵۵۵۰۱۴۲ (شنبه تا پنجشنبه ۸:۳۰ تا ۱۹:۳۰) تماس بگیری یا همین‌جا سوالت رو بنویسی؛ کارشناسا سریع جواب می‌دن.';
  if(/سلام|درود|هی/.test(t)) return 'سلام! 👋 خوش اومدی به قوماش. چطور کمکت کنم؟ درباره‌ی قیمت، ارسال، صادرات یا نمونه رایگان هر سوالی داری بپرس.';
  return 'سوال خوبیه! برای پاسخ دقیق‌تر می‌تونی با فروش تماس بگیری: ۰۲۱۵۵۵۵۰۱۴۲. یا اگه دوست داری، درباره‌ی قیمت متری، هزینه ارسال به شهرت، شرایط صادرات و نمونه رایگان ازم بپرس.';
}
function openChat(){
  $('#chatPanel').classList.add('on'); $('#chatDot').style.display='none';
  if(!chatOpened){
    chatOpened=true;
    chatMsg('سلام! من دستیار قوماشم 👋 می‌تونم درباره‌ی قیمت پارچه‌ها، ارسال به شهرت، صادرات و نمونه رایگان راهنمایی‌ات کنم. سوالت چیه؟');
    $('#chatChips').innerHTML = ['قیمت پارچه چنده؟','ارسال به شهرستان چطوره؟','نمونه رایگان می‌خوام','شرایط صادرات چیه؟','تخفیف عمده چقدره؟']
      .map(c=>`<button data-chip="${esc(c)}">${esc(c)}</button>`).join('');
    $$('#chatChips [data-chip]').forEach(b=>b.onclick=()=>sendChat(b.dataset.chip));
  }
  setTimeout(()=>$('#chatText').focus(),80);
}
function sendChat(text){
  if(!text.trim()) return;
  chatMsg(text,'user'); $('#chatText').value='';
  const ty=document.createElement('div'); ty.className='msg bot typing'; ty.innerHTML='<i></i><i></i><i></i>';
  $('#chatBody').appendChild(ty); $('#chatBody').scrollTop=99999;
  setTimeout(()=>{ ty.remove(); chatMsg(botReply(text)); }, 850);
}

/* ─────────────────────── INIT & EVENTS ─────────────────────── */
function init(){
  if(window.__qumashInit) return; window.__qumashInit = true;
  /* marquee */
  const items = ['مخمل','بوکله','لینن طبیعی','چرم ناپا','شانل ژاکارد','میکروفایبر ضدلک','کنفی روستیک','کتان ارگانیک','ارسال سراسری ۳۱ استان','صادرات ۱۲ کشور'];
  const group = items.map(i=>`<span>${i} ✦</span>`).join('');
  $('#marqueeTrack').innerHTML = `<span>${group}</span><span>${group}</span>`;

  /* selects */
  $('#shipProvince').innerHTML = PROVINCES.map(p=>`<option>${p.name}</option>`).join('');
  $('#shipProvince').value = 'تهران';
  $('#shipProvince').addEventListener('change', renderCart);

  renderChips(); renderProducts(); renderCart(); renderFavs(); badges();
  renderSwatches(); renderLab();
  /* apply default lab fabric = boucle to match hero wow */
  renderMap(); renderExport(); renderTiers(); renderTesti(); renderFaq();

  /* counters */
  const counters = $$('[data-count]');
  const cObs = new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return; cObs.unobserve(e.target);
    const target=+e.target.dataset.count, t0=performance.now();
    (function tick(now){ const p=Math.min(1,(now-t0)/1400); e.target.textContent=fa(Math.round(target*(1-Math.pow(1-p,3)))); if(p<1) requestAnimationFrame(tick); })(t0);
  }),{threshold:.4});
  counters.forEach(c=>cObs.observe(c));

  /* reveal */
  const rObs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); rObs.unobserve(e.target);} }),{threshold:.12});
  $$('.reveal').forEach(el=>rObs.observe(el));

  /* hero tilt */
  const visual = $('.hero-visual');
  if(window.matchMedia && window.matchMedia('(hover:hover)').matches){
    visual.addEventListener('mousemove', e=>{
      const r = visual.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      visual.querySelectorAll('[data-tilt]').forEach((card,i)=>{
        const depth = i===0?6:12;
        card.style.transform = `perspective(900px) rotateY(${x*depth}deg) rotateX(${-y*depth}deg)`;
      });
    });
    visual.addEventListener('mouseleave', ()=>visual.querySelectorAll('[data-tilt]').forEach(c=>c.style.transform=''));
  }

  /* custom cursor */
  const dot=$('#curDot'), ring=$('#curRing'); let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
  document.addEventListener('mousemove', e=>{ mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; }, {passive:true});
  (function loop(){ rx+=(mx-rx)*.16; ry+=(my-ry)*.16; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', e=>{ ring.classList.toggle('grow', !!e.target.closest('a,button,input,select,.pcard,.swatch,.faq-q')); });

  /* header buttons */
  $('#cartBtn').onclick = ()=>openDrawer('cart');
  $('#favBtn').onclick = ()=>openDrawer('fav');
  $('#searchBtn').onclick = openPalette;
  $('#adminBtn').onclick = openAdmin;
  $('#footerAdmin').addEventListener('click', e=>{ e.preventDefault(); openAdmin(); });
  $('#burger').onclick = function(){ $('#mobileNav').classList.toggle('open'); this.classList.toggle('open'); };
  $$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>{ $('#mobileNav').classList.remove('open'); $('#burger').classList.remove('open'); }));
  $$('[data-close-cart]').forEach(b=>b.onclick=closeDrawers);
  $$('[data-close-fav]').forEach(b=>b.onclick=closeDrawers);
  $('#cartOverlay').onclick = closeDrawers;
  $('#favOverlay').onclick = closeDrawers;
  $('#checkoutBtn').onclick = openCheckout;
  $('#closeCheckout').onclick = closeCheckout;
  $('#closeProduct').onclick = closeProduct;
  $('#productModal').addEventListener('click', e=>{ if(e.target.id==='productModal') closeProduct(); });
  $('#checkoutModal').addEventListener('click', e=>{ if(e.target.id==='checkoutModal') closeCheckout(); });
  $('#searchOverlay').addEventListener('click', e=>{ if(e.target.id==='searchOverlay') closePalette(); });
  $('#paletteInput').addEventListener('input', e=>renderPalette(e.target.value));

  /* shop filters */
  $('#searchInput').addEventListener('input', renderProducts);
  $('#priceRange').addEventListener('input', e=>{ setRangeFill(e.target); $('#priceVal').textContent = fa(e.target.value)+' تومان'; renderProducts(); });
  setRangeFill($('#priceRange')); $('#priceVal').textContent = fa($('#priceRange').value)+' تومان';
  $('#stockOnly').addEventListener('change', renderProducts);
  $('#exportOnly').addEventListener('change', renderProducts);
  $('#sortSel').addEventListener('change', renderProducts);
  $('#resetFilters').onclick = ()=>{
    activeCat='همه'; $('#searchInput').value=''; $('#priceRange').value=700000; setRangeFill($('#priceRange')); $('#priceVal').textContent=fa(700000)+' تومان';
    $('#stockOnly').checked=false; $('#exportOnly').checked=false; $('#sortSel').value='popular';
    renderChips(); renderProducts();
  };
  $('#catChips').addEventListener('click', e=>{ const b=e.target.closest('[data-cat]'); if(!b) return; activeCat=b.dataset.cat; renderChips(); renderProducts(); });

  /* product grid delegation */
  $('#productGrid').addEventListener('click', e=>{
    const favBtn = e.target.closest('[data-fav]');
    if(favBtn){ toggleFav(favBtn.dataset.fav); return; }
    const addBtn = e.target.closest('[data-add]');
    if(addBtn){ const p=products.find(x=>x.id===addBtn.dataset.add); if(p) addToCart(p,1); return; }
    const open = e.target.closest('[data-open]');
    if(open) openProduct(open.dataset.open);
  });

  /* lab events */
  $('#sofaStyles').addEventListener('click', e=>{
    const b=e.target.closest('[data-style]'); if(!b) return;
    $$('#sofaStyles button').forEach(x=>x.classList.toggle('active',x===b));
    labStyle=b.dataset.style; renderLab();
  });
  $('#roomDots').addEventListener('click', e=>{
    const b=e.target.closest('[data-room]'); if(!b) return;
    $$('#roomDots button').forEach(x=>x.classList.toggle('active',x===b));
    $('#labStage').dataset.room=b.dataset.room;
  });
  $('#labAddBtn').onclick = ()=>{
    const m = LAB_METERS[labStyle];
    addToCart({id:'lab-'+labFabric.id+'-'+labStyle, name:`مبل ${LAB_STYLE_FA[labStyle]} با ${labFabric.name}`, price:labFabric.price, cat:'آزمایشگاه پارچه', img:FALLBACK}, m, null, `مبل ${LAB_STYLE_FA[labStyle]} · ${labFabric.name}`);
  };
  $('#labSampleBtn').onclick = ()=>toast(`نمونه رایگان «${labFabric.name}» ثبت شد 🎁`);

  /* export quote */
  $('#expQuoteBtn').onclick = ()=>{
    const d = EXPORT_DESTS[+$('#expDest').value||0];
    const m = +$('#expMeters').value;
    toast(`درخواست پیش‌فاکتور صادرات ${fa(m)} متر به ${d.name} ثبت شد ✈ کارشناس صادرات تماس می‌گیرد`);
  };

  /* sample form */
  $('#sampleForm').addEventListener('submit', e=>{
    e.preventDefault();
    const name=$('#sampleName').value.trim(), phone=toEnDigits($('#samplePhone').value).replace(/\D/g,'');
    if(name.length<3){ $('#sampleMsg').textContent='نام را کامل وارد کن.'; return; }
    if(!/^09\d{9}$/.test(phone)){ $('#sampleMsg').textContent='شماره موبایل معتبر نیست (۰۹…)'; return; }
    const reqs = LS.get('qumash_samples_v2',[]); reqs.push({name,phone,at:Date.now()}); LS.set('qumash_samples_v2',reqs);
    $('#sampleMsg').textContent = `پک نمونه برای ${name} ثبت شد؛ تا ۴ روز کاری آینده با پست پیشتاز می‌رسد 🎁`;
    toast('پک نمونه رایگان ثبت شد 🎁');
    e.target.reset();
  });

  /* contact call */
  $('#contactCallBtn').onclick = ()=>{ $('#callMsg').textContent='درخواست تماس ثبت شد؛ کارشناسان ما امروز در ساعات کاری تماس می‌گیرند 📞'; toast('درخواست تماس ثبت شد 📞'); };

  /* testimonials */
  let testiTimer = setInterval(()=>{ testiIdx=(testiIdx+1)%TESTIMONIALS.length; updateTesti(); }, 6000);
  const moveTesti = d=>{ testiIdx=(testiIdx+d+TESTIMONIALS.length)%TESTIMONIALS.length; updateTesti(); clearInterval(testiTimer); testiTimer=setInterval(()=>{ testiIdx=(testiIdx+1)%TESTIMONIALS.length; updateTesti(); },6000); };
  $('#testiNext').onclick=()=>moveTesti(1);
  $('#testiPrev').onclick=()=>moveTesti(-1);

  /* admin */
  $('#adminLoginBtn').onclick = ()=>{
    if($('#adminPass').value==='1234'){ sessionStorage.setItem('qumash_admin','1'); $('#adminPass').value=''; $('#adminLoginMsg').textContent=''; showAdmin(); toast('خوش آمدی به پنل مدیریت 👋'); }
    else $('#adminLoginMsg').textContent='رمز اشتباه است؛ نسخه نمایشی: 1234';
  };
  $('#adminPass').addEventListener('keydown', e=>{ if(e.key==='Enter') $('#adminLoginBtn').click(); });
  $$('[data-close-adminlogin]').forEach(b=>b.onclick=()=>{ $('#adminLogin').classList.remove('on'); document.body.classList.remove('locked'); });
  $('#adminLogin').addEventListener('click', e=>{ if(e.target.id==='adminLogin'){ e.currentTarget.classList.remove('on'); document.body.classList.remove('locked'); } });
  $('#exitAdmin').onclick = ()=>{ sessionStorage.removeItem('qumash_admin'); $('#admin').hidden=true; window.scrollTo({top:0,behavior:'smooth'}); };
  $('#npImgFile').addEventListener('change', e=>{
    const f=e.target.files[0]; if(!f) return;
    const r=new FileReader(); r.onload=()=>{ npImageData=r.result; const img=$('#npPreview'); img.src=r.result; img.hidden=false; }; r.readAsDataURL(f);
  });
  $('#npImgUrl').addEventListener('input', e=>{ const v=e.target.value.trim(); const img=$('#npPreview'); if(v){ img.src=v; img.hidden=false; } });
  $('#addProductForm').addEventListener('submit', handleAddProduct);
  $('#resetDemo').onclick = ()=>{ if(!confirm('همه داده‌ها (محصول، سبد، سفارش) به حالت نمایشی برگردد؟')) return; ['qumash_products_v2','qumash_cart_v2','qumash_favs_v2','qumash_orders_v2'].forEach(k=>localStorage.removeItem(k)); location.reload(); };

  /* chat */
  $('#chatFab').onclick = ()=>{ $('#chatPanel').classList.contains('on') ? $('#chatPanel').classList.remove('on') : openChat(); };
  $('#chatClose').onclick = ()=>$('#chatPanel').classList.remove('on');
  $('#chatForm').addEventListener('submit', e=>{ e.preventDefault(); sendChat($('#chatText').value); });

  /* scroll helpers */
  window.addEventListener('scroll', ()=>{ $('#toTop').classList.toggle('show', scrollY>700); }, {passive:true});
  $('#toTop').onclick = ()=>window.scrollTo({top:0,behavior:'smooth'});

  /* keyboard */
  document.addEventListener('keydown', e=>{
    const tag = (e.target.tagName||'').toLowerCase();
    const typing = ['input','textarea','select'].includes(tag);
    if(e.key==='/' && !typing){ e.preventDefault(); openPalette(); }
    if(e.key==='Escape'){
      closePalette(); closeProduct(); closeCheckout(); closeDrawers();
      $('#chatPanel').classList.remove('on');
      $('#adminLogin').classList.remove('on'); document.body.classList.remove('locked');
    }
  });
}
document.addEventListener('DOMContentLoaded', init);
