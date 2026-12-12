

<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hotels4u | احجز إقامتك</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f5f7fa;color:#172b40}
header{background:#102d46;color:white;padding:20px 6%;display:flex;justify-content:space-between;align-items:center}
.logo{font-size:27px;font-weight:bold;color:#e5bd72}
header a{color:white;text-decoration:none}
.hero{padding:65px 6% 85px;text-align:center;background:linear-gradient(120deg,#102d46,#28536d);color:white}
.hero h1{font-size:34px}
.hero p{font-size:18px;line-height:1.8}
.search{background:white;color:#172b40;max-width:850px;margin:30px auto 0;padding:22px;border-radius:16px;display:grid;grid-template-columns:1fr 1fr;gap:13px}
input,select,button{width:100%;padding:15px;border:1px solid #ddd;border-radius:9px;font-size:15px;background:white}
button{background:#c99d54;color:white;border:0;font-weight:bold;cursor:pointer}
.search button{grid-column:1/-1}
section{padding:35px 6%}
h2{font-size:27px}
.destinations{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:12px}
.destination{background:white;border:1px solid #e5e8ed;padding:18px 10px;text-align:center;border-radius:12px;font-weight:bold;cursor:pointer}
.destination:active{background:#f5ead5}
.note{background:#fff8e9;border-right:4px solid #c99d54;padding:15px;border-radius:8px;line-height:1.8}
.results{display:none;background:white;margin-top:18px;padding:18px;border-radius:12px;line-height:2}
footer{text-align:center;background:#102d46;color:white;padding:25px;margin-top:30px}
@media(max-width:500px){
.hero h1{font-size:27px}
.search{grid-template-columns:1fr}
.search button{grid-column:auto}
}
</style>
</head>
<body>
<header>
<div class="logo">Hotels4u</div>
<a href="#destinations">الوجهات السياحية</a>
</header>

<div class="hero">
<h1>اكتشف إقامتك المثالية</h1>
<p>ابحث عن أفضل الفنادق والمنتجعات في مصر والعالم</p>

<div class="search">
<select id="city">
<option value="">اختر وجهتك</option>
<option>القاهرة</option>
<option>الإسكندرية</option>
<option>شرم الشيخ</option>
<option>الغردقة</option>
<option>الأقصر</option>
<option>أسوان</option>
</select>

<input type="date" id="arrival" aria-label="تاريخ الوصول">

<input type="date" id="departure" aria-label="تاريخ المغادرة">

<select id="guests">
<option value="1">ضيف واحد</option>
<option value="2" selected>ضيفان</option>
<option value="3">3 ضيوف</option>
<option value="4">4 ضيوف</option>
<option value="5">5 ضيوف</option>
<option value="6">6 ضيوف</option>
</select>

<button onclick="searchHotels()">ابحث عن فندق</button>
</div>

<div class="results" id="results"></div>
</div>

<section id="destinations">
<h2>اكتشف وجهتك القادمة</h2>
<p>ابدأ رحلتك من أجمل المدن السياحية في مصر</p>
<div class="destinations">
<div class="destination" onclick="chooseCity('القاهرة')">القاهرة</div>
<div class="destination" onclick="chooseCity('الإسكندرية')">الإسكندرية</div>
<div class="destination" onclick="chooseCity('شرم الشيخ')">شرم الشيخ</div>
<div class="destination" onclick="chooseCity('الغردقة')">الغردقة</div>
<div class="destination" onclick="chooseCity('الأقصر')">الأقصر</div>
<div class="destination" onclick="chooseCity('أسوان')">أسوان</div>
</div>
</section>

<section>
<div class="note">
<strong>Hotels4u – رحلتك تبدأ من هنا</strong>
<p>نعمل على توفير خيارات متنوعة للفنادق والمنتجعات، مع تطوير نظام الحجز الإلكتروني والدفع بعملة Pi Network.</p>
</div>
</section>

<footer>
<strong>Hotels4u</strong>
<p>منصة حجز الفنادق والمنتجعات</p>
<p>© 2026 Hotels4u. جميع الحقوق محفوظة.</p>
</footer>

<script>
function chooseCity(city){
document.getElementById('city').value=city;
document.getElementById('city').scrollIntoView({behavior:'smooth',block:'center'});
}

function searchHotels(){
const city=document.getElementById('city').value;
const arrival=document.getElementById('arrival').value;
const departure=document.getElementById('departure').value;
const guests=document.getElementById('guests').value;
const results=document.getElementById('results');

if(!city){
alert('من فضلك اختر وجهتك السياحية');
return;
}
if(!arrival||!departure){
alert('من فضلك اختر تاريخ الوصول والمغادرة');
return;
}
if(departure<=arrival){
alert('تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول');
return;
}

results.style.display='block';
results.innerHTML=
'<h3>تفاصيل بحثك</h3>'+
'الوجهة: '+city+'<br>'+
'الوصول: '+arrival+'<br>'+
'المغادرة: '+departure+'<br>'+
'عدد الضيوف: '+guests+
'<p>تم تسجيل بيانات البحث بنجاح. سيتم ربط البحث بقائمة الفنادق المتاحة عند إضافة مصدر بيانات الحجز.</p>';
results.scrollIntoView({behavior:'smooth'});
}
</script>
</body>
</html>
