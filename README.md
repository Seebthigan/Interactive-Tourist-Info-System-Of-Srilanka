# Interactive-Tourist-Info-System-Of-Srilanka
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sri Lanka Tourist Explorer – 10 Languages</title>
  <style>
    :root{
      --bg:#0b1220;--card:#111a2e;--muted:#94a3b8;--text:#eef2ff;--accent:#60a5fa;--accent2:#34d399;
      --outline:#223053;--chip:#1b2744;--shadow:0 10px 30px rgba(0,0,0,.35);
    }
    *{box-sizing:border-box}
    html,body{height:100%}
    body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Noto Sans,sans-serif;background:linear-gradient(180deg,#0a1020,#0e1730 30%,#0a1020);color:var(--text)}
    .wrap{max-width:1100px;margin:auto;padding:24px}
    header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:16px}
    header h1{font-size:clamp(20px,3.8vw,32px);margin:0;font-weight:800;letter-spacing:.3px}
    .sub{color:var(--muted);font-size:14px;margin-top:4px}
    .panel{background:var(--card);border:1px solid var(--outline);border-radius:18px;padding:18px;box-shadow:var(--shadow)}
    .toolbar{display:flex;gap:12px;flex-wrap:wrap}
    select,button{appearance:none;background:var(--chip);border:1px solid var(--outline);color:var(--text);padding:10px 12px;border-radius:12px;font-weight:600}
    select:focus,button:focus{outline:2px solid var(--accent)}
    button.primary{background:linear-gradient(135deg,var(--accent),#7dd3fc);border-color:transparent;color:#0b1220}
    .grid{display:grid;gap:12px}
    .grid.provinces{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
    .card{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.02),rgba(255,255,255,.00));border:1px solid var(--outline);border-radius:16px;overflow:hidden;cursor:pointer;transition:transform .2s ease,border-color .2s ease}
    .card:hover{transform:translateY(-3px);border-color:#315aa6}
    .card .thumb{height:110px;background:#0a1329;background-size:cover;background-position:center}
    .card .body{padding:12px}
    .card .title{font-weight:800}
    .steps{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px}
    .step{padding:6px 10px;border-radius:999px;background:var(--chip);border:1px solid var(--outline);font-size:12px;color:var(--muted)}
    .step.active{background:linear-gradient(135deg,var(--accent2),#a7f3d0);color:#052014;border-color:transparent}
    .pill{padding:6px 10px;border-radius:999px;background:var(--chip);border:1px solid var(--outline);display:inline-flex;gap:8px;align-items:center}
    .muted{color:var(--muted)}
    .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
    .place-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
    .place{background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.01));border:1px solid var(--outline);border-radius:16px;overflow:hidden}
    .place img{width:100%;height:170px;object-fit:cover;display:block}
    .place .body{padding:12px}
    .place h4{margin:0 0 6px;font-size:18px}
    .place p{margin:0;color:var(--muted);font-size:14px;line-height:1.4}
    .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    .tag{font-size:12px;border:1px dashed var(--outline);padding:4px 8px;border-radius:999px;color:var(--muted)}
    .empty{border:1px dashed var(--outline);border-radius:16px;padding:20px;text-align:center;color:var(--muted)}
    footer{margin:26px 0;color:var(--muted);font-size:12px;text-align:center}
    .sr{position:absolute;left:-10000px}
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>ශ්‍රී ලංකා • இலங்கை • Sri Lanka – Tourist Explorer</h1>
        <div class="sub" id="subtitle">Select a province → district → place. Switch languages anytime.</div>
      </div>
      <div class="toolbar panel">
        <label class="pill" for="langSel">🌐 <span id="lblLanguage">Language</span>
          <select id="langSel" aria-label="Language selector"></select>
        </label>
        <div class="pill">🗺 <span id="lblProvince">Province</span>: <b id="currentProvince">—</b></div>
        <div class="pill">🏙 <span id="lblDistrict">District</span>: <b id="currentDistrict">—</b></div>
        <button class="primary" id="btnReset">↺ <span id="lblReset">Reset</span></button>
      </div>
    </header>

    <section class="panel" aria-labelledby="h-provinces">
      <div class="steps">
        <div class="step active" id="st1">1 • <span data-i18n="chooseProvince">Choose a Province</span></div>
        <div class="step" id="st2">2 • <span data-i18n="chooseDistrict">Choose a District</span></div>
        <div class="step" id="st3">3 • <span data-i18n="viewPlaces">View Places</span></div>
      </div>

      <h2 id="h-provinces" class="sr">Provinces</h2>
      <div id="provinceGrid" class="grid provinces" role="list"></div>

      <div id="districtRow" class="row" style="margin:16px 0;display:none">
        <label class="pill" for="districtSel">🏙 <span data-i18n="district">District</span>
          <select id="districtSel"></select>
        </label>
      </div>

      <div id="placesWrap" class="place-grid"></div>
      <div id="emptyMsg" class="empty" style="display:none"></div>
    </section>

    <footer>
      © <span id="year"></span> Sri Lanka Tourist Explorer · Single-file demo (HTML+CSS+JS). Add more places easily in JS data.
    </footer>
  </div>

<script>
/* =====================
   i18n (10 languages)
   ===================== */
const LANGS = [
  { code:'en', name:'English' },
  { code:'si', name:'සිංහල' },
  { code:'ta', name:'தமிழ்' },
  { code:'hi', name:'हिन्दी' },
  { code:'es', name:'Español' },
  { code:'fr', name:'Français' },
  { code:'de', name:'Deutsch' },
  { code:'ru', name:'Русский' },
  { code:'ar', name:'العربية' },
  { code:'zh', name:'中文(简体)' }
];

// UI label translations (add more as needed)
const T = {
  Language:{en:'Language',si:'භාෂාව',ta:'மொழி',hi:'भाषा',es:'Idioma',fr:'Langue',de:'Sprache',ru:'Язык',ar:'اللغة',zh:'语言'},
  Province:{en:'Province',si:'පළාත',ta:'மாகாணம்',hi:'प्रांत',es:'Provincia',fr:'Province',de:'Provinz',ru:'Провинция',ar:'المحافظة',zh:'省'},
  District:{en:'District',si:'දිස්ත්‍රික්කය',ta:'மாவட்டம்',hi:'जिला',es:'Distrito',fr:'District',de:'Bezirk',ru:'Район',ar:'المديرية/المحافظة',zh:'区/县'},
  Reset:{en:'Reset',si:'ප්‍රතිසෙට්',ta:'மீட்டமை',hi:'रीसेट',es:'Reiniciar',fr:'Réinitialiser',de:'Zurücksetzen',ru:'Сброс',ar:'إعادة ضبط',zh:'重置'},
  chooseProvince:{en:'Choose a Province',si:'පළාත තෝරන්න',ta:'ஒரு மாகாணத்தைத் தேர்ந்தெடுக்கவும்',hi:'एक प्रांत चुनें',es:'Elige una provincia',fr:'Choisissez une province',de:'Wähle eine Provinz',ru:'Выберите провинцию',ar:'اختر محافظة',zh:'选择一个省份'},
  chooseDistrict:{en:'Choose a District',si:'දිස්ත්‍රික්කය තෝරන්න',ta:'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',hi:'जिला चुनें',es:'Elige un distrito',fr:'Choisissez un district',de:'Wähle einen Bezirk',ru:'Выберите район',ar:'اختر مديرية/منطقة',zh:'选择区/县'},
  viewPlaces:{en:'View Places',si:'ස්ථාන බැලීම',ta:'இடங்களைப் பார்க்க',hi:'स्थल देखें',es:'Ver lugares',fr:'Voir les lieux',de:'Orte anzeigen',ru:'Посмотреть места',ar:'عرض الأماكن',zh:'查看景点'},
  none:{en:'No places found for this selection. Try another district.',si:'මෙම තේරීම සඳහා තැනක් නොමැත. වෙනත් දිස්ත්‍රික්කයක් උත්සාහ කරන්න.',ta:'இந்தத் தேர்வுக்கு இடங்கள் இல்லை. வேறு மாவட்டத்தை முயற்சிக்கவும்.',hi:'इस चयन के लिए स्थान नहीं मिले। कोई और जिला चुनें।',es:'No se encontraron lugares para esta selección. Prueba otro distrito.',fr:'Aucun lieu pour cette sélection. Essayez un autre district.',de:'Keine Orte gefunden. Anderen Bezirk wählen.',ru:'Для этого выбора мест нет. Попробуйте другой район.',ar:'لا توجد أماكن لهذا الاختيار. جرّب منطقة أخرى.',zh:'此选择没有景点。请试试其他地区。'}
};

// Helper for label lookup with fallback to English
const tr = (key, lang) => (T[key] && T[key][lang]) || (T[key] && T[key].en) || key;

/* =====================
   Data (Provinces → Districts → Places)
   — Minimal starter set across all 9 provinces.
   — Add more places easily by extending the structure.
   ===================== */
const DATA = [
  {
    id:'cp',
    name:{en:'Central',si:'මධ්‍යම',ta:'மத்திய'},
    img:'https://incredibleasia.org/wp-content/uploads/2022/11/rowan-heuvel-fh4cao8ba6c-unsplash-1024x683.jpeg.webp',
    districts:[
      { id:'kandy', name:{en:'Kandy',si:'මහනුවර',ta:'கண்டி'}, places:[
        {id:'tooth', name:{en:'Temple of the Tooth',si:'දාළදා මාලිගාව',ta:'புனித பல் கோவில்'},
         img:'https://lk.lakpura.com/cdn/shop/products/LK71220100-05-E-1280-720.jpg?v=1754548594&width=1445',
         history:{
           en:'UNESCO temple housing the Sacred Tooth Relic of the Buddha; royal complex of the Kandyan Kingdom.',
           si:'බුද්ධ ශ්‍රී දන්ත ධාතුව අඩංගු යුනෙස්කෝ දේවාලයෙකි. කන්දූරුවන්ගේ රාජකීය සංකීර්ණයක්.',
           ta:'புத்தரின் புனித பல் பவிடி உள்ள யுனெஸ்கோ கோவில்; கண்டிய அரசரின் அரண்மனைத் தொகுதி.'
         }
        },
        {id:'peradeniya', name:{en:'Peradeniya Botanical Garden',si:'පේරාදෙණිය උද්යානය',ta:'பேராதனை தாவரவியல் பூங்கா'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3j65I5QJCbk2GP2ZZt8g9oRxUR3kFWlTjlKoDf4E5C9c5RJLm8inAzYTZQpPaweZ0Jvg&usqp=CAU',
         history:{
           en:'Sri Lanka’s largest botanical garden, famed for orchids and royal palms.',
           si:'ලංකාවේ විශාලතම උද්යානයක්. ඔර්කිඩ් සහ රාජමැලි සඳහා ප්‍රසිද්ධය.',
           ta:'இலங்கையின் மிகப்பெரிய தாவரவியல் பூங்கா; ஆர்கிட் மற்றும் ராயல் பனைக்காகப் புகழ்பெற்றது.'
         }
        }
      ]},
      { id:'nuwara-eliya', name:{en:'Nuwara Eliya',si:'නුවර එලිය',ta:'நுவரேலியா'}, places:[
        {id:'horton', name:{en:'Horton Plains & World’s End',si:'හෝටන් ප්ලේන්ස්',ta:'ஹார்டன் பிளைன்ஸ்'},
         img:'https://img.theweek.in/content/dam/week/webworld/youzone/Triptease/2018/January/horton-plains-sri-lanka.jpg',
         history:{
           en:'Highland national park with grasslands, cloud forest and dramatic World’s End escarpment.',
           si:'උස් භූමි ජාතික උද්‍යානයක්. වල්ලප්පැදුරු සහ වලාකුළු වනයන් සහිතය.',
           ta:'உயர்நில தேசியப் பூங்கா; புல்வெளி, மேகக் காடு மற்றும் “வர்ல்ட்ஸ் எண்ட்” பாறை.'
         }
        }
      ]}
    ]
  },
  {
    id:'wp', name:{en:'Western',si:'බස්නාහිර',ta:'மேற்கு'},
    img:'https://img.jamesedition.com/listing_images/2024/10/18/16/15/19/d065a386-5469-48ae-82d9-7bc2ad842352/je/760x470xc.jpg',
    districts:[
      { id:'colombo', name:{en:'Colombo',si:'කොළඹ',ta:'கொழும்பு'}, places:[
        {id:'galleface', name:{en:'Galle Face Green',si:'ගාලු මුවදොර ග්‍රීන්',ta:'கால்பேஸ் கிரீன்'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5OaFdgSgS8vVOtrYMFtMlyesEwa_WDrTlSNF0y6eSt9uGlKv1bhMgj5KjBxA2KvSfnRA&usqp=CAU',
         history:{en:'Historic seaside urban park stretching along the Indian Ocean.',si:'ඉතිහාසප්‍රධාන මුහුදු වෙරළ පාරක්.',ta:'இந்தியப் பெருங்கடல் கரையோரத்தில் நீளும் வரலாற்றுச் சிறப்புமிக்க பூங்கா.'}}
      ]},
      { id:'gampaha', name:{en:'Gampaha',si:'ගම්පහ',ta:'கம்பஹா'}, places:[
        {id:'negombo', name:{en:'Negombo Lagoon',si:'නෙගොම්බො කොළ',ta:'நெகொம்போ நீர்நிலம்'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFjI3t-zU7MHAR9Q_Rby0t3WFegyoKZ-uc3hUFo0CqGaVd7hV-ApQ366z6oIjyd6-GJbE&usqp=CAU',
         history:{en:'Coastal lagoon and fishing culture with colonial heritage.',si:'වුනීනය හා ධීවර සංස්කෘතිය; කොලෝනීය උරුමය.',ta:'கடற்கரை நீர்நிலம், மீன்பிடி கலாசாரம்; காலனித்துவ பாரம்பரியம்.'}}
      ]}
    ]
  },
  {
    id:'sp', name:{en:'Southern',si:'දකුණු',ta:'தெற்கு'},
    img:'https://pearlbaytravels.com/wp-content/uploads/2024/07/Southern-Province-.jpg',
    districts:[
      { id:'galle', name:{en:'Galle',si:'ගාල්ල',ta:'காலி'}, places:[
        {id:'gallefort', name:{en:'Galle Fort',si:'ගාල්ල කොටුව',ta:'காலி கோட்டை'},
         img:'https://i0.wp.com/www.rofi.lk/blog/wp-content/uploads/2025/02/galle-fort.jpg?resize=372%2C135&ssl=1',
         history:{en:'UNESCO Dutch-era fortified old town with ramparts and lighthouse.',si:'නෙදර්ලන්ඩ් වාසන කාලීන කොටු නගරය. යුනෙස්කෝ උරුමයක්.',ta:'டச்சுக் காலத்தின் கோட்டைப் பழையநகரம்; யுனெஸ்கோ பாரம்பரியம்.'}}
      ]},
      { id:'matara', name:{en:'Matara',si:'මාතර',ta:'மாத்தறை'}, places:[
        {id:'polhena', name:{en:'Polhena Beach',si:'පොල්හේන වෙරළ',ta:'பொல்ஹேன கடற்கரை'},
         img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/81/88/25/img-20190215-103150-largejpg.jpg?w=700&h=400&s=1',
         history:{en:'Reef-protected calm waters ideal for snorkeling.',si:'ප්‍රවාහන පරතරයකින් ආරක්ෂිත නිස්කලංක ජල.',ta:'பாறைத் தடுப்பால் அமைதியான நீர்; ஸ்னோர்கலிங்கிற்கு ஏற்றது.'}}
      ]}
    ]
  },
  {
    id:'np', name:{en:'Northern',si:'උතුරු',ta:'வடக்கு'},
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQqwjY_LAqGgDNY45N6RtYm3hlmab3dsXGi6Mk2XDQXZM6KjgEfRlBvUvqGFmyQglYyto&usqp=CAU',
    districts:[
      { id:'jaffna', name:{en:'Jaffna',si:'යාපනය',ta:'யாழ்ப்பாணம்'}, places:[
        {id:'nallur', name:{en:'Nallur Kandaswamy Kovil',si:'නල්ලුරු කන්දස්වාමි කෝවිල',ta:'நல்லூர் கண்டசுவாமி கோவில்'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVvyMlCnJTHanyg36e-BNWjYwblDRjDPie_6qsZ3at4LDnDPQaqmXmcS6wG6zju-GMFio&usqp=CAU',
         history:{en:'Historic Saivite temple and centre of the Nallur Festival.',si:'ඉතිහාසප්‍රධාන ශෛව කෝවිලක්. නල්ලුරු උත්සවයේ මධ්‍යස්ථානය.',ta:'வரலாற்றுச் சிறப்பு மிக்க சைவக் கோவில்; நல்லூர் திருவிழாவின் மையம்.'}}
      ]}
    ]
  },
  {
    id:'ep', name:{en:'Eastern',si:'නැගෙනහිර',ta:'கிழக்கு'},
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn7QYo4SdcV-Q-lSc5hsdWu4DyQXYBwuCfKOrW-Eg8ZwhQ_53dt8JFrLUZyoBUmctkwIo&usqp=CAU',
    districts:[
      { id:'ampara', name:{en:'Ampara',si:'අම්පාර',ta:'அம்பாறை'}, places:[
        {id:'arugam', name:{en:'Arugam Bay',si:'අරුගම් බේ',ta:'அருகம் பே'},
         img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/f8/5f/0f/beach.jpg?w=1200&h=1200&s=1',
         history:{en:'World‑class surf break and relaxed beach town on the east coast.',si:'විශ්ව ප්‍රකට සේර්ෆින් තීරු සහ විවේකාත්මක වෙරළ නගරය.',ta:'உலகப் புகழ்பெற்ற சர்ஃப் இடம்; கிழக்கு கடற்கரை ஓய்வு ஊர்.'}}
      ]},
      { id:'batticaloa', name:{en:'Batticaloa',si:'මඩකලපුව',ta:'மட்டக்களப்பு'}, places:[
        {id:'kallady', name:{en:'Kallady Bridge & Lagoon',si:'කල්ලාඩි පාලම',ta:'கல்லாடி பாலம்'},
         img:'https://www.airport.lk/Bati/Assets/images/things_to_do/kalladi_bridge.jpg',
         history:{en:'Historic bridge over the lagoon; area known for the “singing fish” folklore.',si:'කල්ලාඩි බෙලුවේ ඉතිහාසික පාලම. “ගායනා මීන” කතාන්දරය ප්‍රසිද්ධය.',ta:'நீர்நிலம் மீது பழமையான பாலம்; “பாடும் மீன்” புராணக் கதை பிரசித்தம்.'}}
      ]}
    ]
  },
  {
    id:'nwp', name:{en:'North Western',si:'වයඹ',ta:'வடமேற்கு'},
    img:'https://pearlbaytravels.com/wp-content/uploads/2024/07/Feature-Image-north-western-.jpg',
    districts:[
      { id:'kurunegala', name:{en:'Kurunegala',si:'කුරුණෑගල',ta:'குருணாகல்'}, places:[
        {id:'rasvehera', name:{en:'Ras Vehera Buddha',si:'රස් වේහෙර බුද්ධ ප්‍රතිමාව',ta:'ரஸ் வேஹெர புத்தர்'},
         img:'https://www.lanka-excursions-holidays.com/uploads/4/0/2/1/40216937/rasvehera-buddha-statue-title-photo_orig.jpg',
         history:{en:'Ancient rock-cut standing Buddha at Ras Vehera (Sasseruwa).',si:'සාසේරුව (රස් වේහෙර) ශිලාගත පැරණි බුද්ධ ප්‍රතිමාව.',ta:'சாசேறுவை (ரஸ் வேஹெர) பாறை செதுக்கப்பட்டப் பண்டைய புத்தர்.'}}
      ]}
    ]
  },
  {
    id:'ncp', name:{en:'North Central',si:'උතුරු මැද',ta:'வட மத்திய'},
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd42-O1qBKV2vnvIgiYukUYLTI5b1gMivPItTOihJ9to0j_XqvKCd3BSex40BLYnSwFFY&usqp=CAU',
    districts:[
      { id:'anuradhapura', name:{en:'Anuradhapura',si:'අනුරාධපුර',ta:'அனுராதபுரம்'}, places:[
        {id:'ruwan', name:{en:'Ruwanwelisaya',si:'රුවන්වැලිසෑය',ta:'ருவண்வெலிசாய'},
         img:'https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2024/06/27/c813895d73c20cdb3d219e61d8e03b18_1000x1000.jpg',
         history:{en:'One of the world’s tallest ancient stupas built by King Dutugemunu.',si:'දුටුගැමුණු රජුගෙන් නිර්මාණය වූ ලොව උසම පරණ ස්තුපයන්ගෙන් එකකි.',ta:'மன்னர் துட்டகேமுனு கட்டிய உயர்ந்த பண்டைய ஸ்தூபிகளில் ஒன்று.'}}
      ]},
      { id:'polonnaruwa', name:{en:'Polonnaruwa',si:'පොළොන්නරුව',ta:'பொலன்னறுவை'}, places:[
        {id:'galvihara', name:{en:'Gal Vihara',si:'ගල් විහාරය',ta:'கல் விஹாரா'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkGVbOGeI_f3gN7mTdgws3BkIYRWhVdhzn8uRg580bJm3bVRAiHuemqiFta8v550Cfklk&usqp=CAU',
         history:{en:'Masterpiece group of rock‑cut Buddha statues from the 12th century.',si:'12 වන සියවසේ ශිලා කූට බුද්ධ ප්‍රතිමාවන්ගෙන් නමැති කලා කෘතිය.',ta:'12ஆம் நூற்றாண்டின் பாறை செதுக்கப்பட்ட புத்தர் சிலைகளின் மாபெரும் படைப்பு.'}}
      ]}
    ]
  },
  {
    id:'sabp', name:{en:'Sabaragamuwa',si:'සබරගමුව',ta:'சபரகமுவ'},
    img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/c5/31/d0/adams-peak.jpg?w=500&h=500&s=1',
    districts:[
      { id:'ratnapura', name:{en:'Ratnapura',si:'රත්නපුර',ta:'ரத்னாபுரம்'}, places:[
        {id:'saman', name:{en:'Saman Devalaya',si:'සමන් දේවාලය',ta:'சமன் தேவாலயம்'},
         img:'https://asianmirror.lk/wp-content/uploads/2025/01/Maha-Saman-Devalaya-1.jpg',
         history:{en:'Major shrine dedicated to deity Saman, guardian of Sri Pada region.',si:'ශ්‍රී පාද කලාපයේ රක්ෂිත දෙවියන් වන සමන් දෙවියන්ට අරපිරිනැමූ දේවාලය.',ta:'ஸ்ரீபாத பகுதியின் காப்பாளர் தேவர் சமனுக்கு அர்ப்பணிக்கப்பட்ட முக்கிய தேவாலயம்.'}}
      ]},
      { id:'kegalle', name:{en:'Kegalle',si:'කෑගල්ල',ta:'கேகால்'}, places:[
        {id:'pinnawala', name:{en:'Pinnawala Elephant Orphanage',si:'පින්නවල අලි අනාථාගාරය',ta:'பின்னவளை யானைகள் இல்லம்'},
         img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/5b/ae/47/the-orphanage-was-founded.jpg?w=900&h=500&s=1',
         history:{en:'Sanctuary caring for orphaned elephants by the Maha Oya river.',si:'මහා ඔය අසළ අහිමි වූ අළුත් අලි සත්ත්වයන් පරිපාලන සන්තකය.',ta:'மகா ஒயா கரையில் அநாதை யானைகளை பராமரிக்கும் பாதுகாப்பகம்.'}}
      ]}
    ]
  },
  {
    id:'uva', name:{en:'Uva',si:'ඌව',ta:'ஊவா'},
    img:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/3a/63/e6/viewpoint-photography.jpg?w=500&h=500&s=1',
    districts:[
      { id:'badulla', name:{en:'Badulla',si:'බදුල්ල',ta:'பதுளை'}, places:[
        {id:'ninearches', name:{en:'Nine Arches Bridge',si:'උදාවලව් නව වහල පාලම',ta:'ஒன்பது வளைவு பாலம்'},
         img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE4zlQyTXUBy5CIbbZYyrf0eMOj7nICy45XwPV_-O7SE4UZ9IM2o4kWxWM3YIGCM1o-7Q&usqp=CAU',
         history:{en:'Iconic 1921 railway bridge in Ella surrounded by tea hills.',si:'එල්ලාවේ තේ කඳු අතර 1921 දී ගොඩනැගූ ප්‍රසිද්ධ දුම්රිය පාලම.',ta:'எல்லாவில் தேயிலை மலைகளுக்கிடையே 1921 இல் கட்டப்பட்ட புகழ்பெற்ற ரயில் பாலம்.'}}
      ]}
    ]
  }
];

/* =====================
   State + Rendering
   ===================== */
const $ = s=>document.querySelector(s);
const provinceGrid = $('#provinceGrid');
const districtSel = $('#districtSel');
const districtRow = $('#districtRow');
const placesWrap = $('#placesWrap');
const emptyMsg = $('#emptyMsg');
const langSel = $('#langSel');
const currentProvince = $('#currentProvince');
const currentDistrict = $('#currentDistrict');
const steps = [$('#st1'), $('#st2'), $('#st3')];
const subtitle = $('#subtitle');
const year = $('#year');

year.textContent = new Date().getFullYear();

let state = {
  lang:'en',
  provinceId:null,
  districtId:null
};

function setLang(lang){
  state.lang = lang;
  // Labels
  $('#lblLanguage').textContent = tr('Language', lang);
  $('#lblProvince').textContent = tr('Province', lang);
  $('#lblDistrict').textContent = tr('District', lang);
  $('#lblReset').textContent = tr('Reset', lang);
  steps[0].querySelector('[data-i18n="chooseProvince"]').textContent = tr('chooseProvince', lang);
  steps[1].querySelector('[data-i18n="chooseDistrict"]').textContent = tr('chooseDistrict', lang);
  steps[2].querySelector('[data-i18n="viewPlaces"]').textContent = tr('viewPlaces', lang);
  emptyMsg.textContent = tr('none', lang);
  // Rerender province names, district names and places for current selection
  renderProvinces();
  if(state.provinceId){
    const p = DATA.find(p=>p.id===state.provinceId);
    currentProvince.textContent = (p?.name[lang]) || p?.name.en || '—';
    renderDistricts(p);
  }
  if(state.districtId){
    const p = DATA.find(p=>p.id===state.provinceId);
    const d = p?.districts.find(d=>d.id===state.districtId);
    currentDistrict.textContent = (d?.name[lang]) || d?.name.en || '—';
    renderPlaces(p,d);
  }
}

function renderLangs(){
  langSel.innerHTML = '';
  LANGS.forEach(l=>{
    const opt=document.createElement('option');
    opt.value=l.code; opt.textContent=l.name; if(l.code===state.lang) opt.selected=true; langSel.appendChild(opt);
  });
}

function renderProvinces(){
  provinceGrid.innerHTML='';
  DATA.forEach(p=>{
    const card=document.createElement('button');
    card.className='card'; card.setAttribute('role','listitem');
    card.innerHTML=`<div class="thumb" style="background-image:url('${p.img}')"></div>
      <div class="body"><div class="title">${p.name[state.lang]||p.name.en}</div>
      <div class="muted">${(p.districts?.length||0)} ${(T.District[state.lang]||T.District.en)}</div></div>`;
    card.onclick=()=>{
      state.provinceId=p.id; state.districtId=null; currentProvince.textContent=p.name[state.lang]||p.name.en; currentDistrict.textContent='—';
      steps[0].classList.add('active'); steps[1].classList.add('active'); steps[2].classList.remove('active');
      districtRow.style.display='flex';
      renderDistricts(p); renderPlaces(); // clear
      window.scrollTo({top:districtRow.offsetTop-20,behavior:'smooth'});
    };
    provinceGrid.appendChild(card);
  });
}

function renderDistricts(p){
  districtSel.innerHTML='';
  (p?.districts||[]).forEach(d=>{
    const opt=document.createElement('option');
    opt.value=d.id; opt.textContent=d.name[state.lang]||d.name.en; districtSel.appendChild(opt);
  });
  if(p?.districts?.length){
    state.districtId = p.districts[0].id;
    currentDistrict.textContent = p.districts[0].name[state.lang]||p.districts[0].name.en;
    renderPlaces(p, p.districts[0]);
    steps[2].classList.add('active');
  } else {
    placesWrap.innerHTML=''; emptyMsg.style.display='block';
  }
}

function renderPlaces(p, d){
  placesWrap.innerHTML='';
  emptyMsg.style.display='none';
  if(!p || !d){ emptyMsg.style.display='block'; return; }
  const places = d.places||[];
  if(!places.length){ emptyMsg.style.display='block'; return; }
  places.forEach(pl=>{
    const h = pl.history[state.lang] || pl.history.en || '';
    const nm = pl.name[state.lang] || pl.name.en || '';
    const el = document.createElement('article');
    el.className='place';
    el.innerHTML=`<img loading="lazy" alt="${nm}" src="${pl.img}">
      <div class="body">
        <h4>${nm}</h4>
        <p>${h}</p>
        <div class="tags"><span class="tag">${p.name[state.lang]||p.name.en}</span><span class="tag">${d.name[state.lang]||d.name.en}</span></div>
      </div>`;
    placesWrap.appendChild(el);
  });
}

// Events
langSel.addEventListener('change', e=> setLang(e.target.value));
$('#btnReset').addEventListener('click', ()=>{ state={...state, provinceId:null, districtId:null}; currentProvince.textContent='—'; currentDistrict.textContent='—'; steps.forEach((s,i)=> s.classList.toggle('active', i===0)); districtRow.style.display='none'; placesWrap.innerHTML=''; emptyMsg.style.display='none'; window.scrollTo({top:0,behavior:'smooth'}); });
districtSel.addEventListener('change', e=>{
  const p = DATA.find(p=>p.id===state.provinceId);
  const d = p?.districts.find(x=>x.id===e.target.value);
  state.districtId = d?.id||null; currentDistrict.textContent=d?.name[state.lang]||d?.name.en||'—';
  renderPlaces(p,d);
});

// Init
renderLangs();
renderProvinces();
setLang('en');
</script>
</body>
</html>
