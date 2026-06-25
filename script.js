const imageFor = (title, colorA = "#16833f", colorB = "#116b8f") => {
  const safe = encodeURIComponent(title);
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 540'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='${encodeURIComponent(colorA)}'/%3E%3Cstop offset='1' stop-color='${encodeURIComponent(colorB)}'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='900' height='540' fill='url(%23g)'/%3E%3Ccircle cx='720' cy='120' r='130' fill='rgba(255,255,255,.18)'/%3E%3Cpath d='M0 420 C160 330 260 500 430 410 C610 310 710 390 900 300 L900 540 L0 540 Z' fill='rgba(255,255,255,.22)'/%3E%3Ctext x='54' y='292' fill='white' font-size='56' font-family='Arial' font-weight='800'%3E${safe}%3C/text%3E%3Ctext x='58' y='348' fill='rgba(255,255,255,.86)' font-size='26' font-family='Arial'%3ESri Lankan Tourist Map%3C/text%3E%3C/svg%3E`;
};

const assetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:|\/)/i.test(src)) return src;
  return `/${String(src).replace(/^\.?\//, "")}`;
};

const places = [
  { id: "sigiriya", name: "Sigiriya Rock Fortress", district: "Matale", category: "Heritage", lat: 7.957, lng: 80.760, description: "UNESCO heritage fortress with palace ruins, frescoes, gardens, and wide forest views.", image: imageFor("Sigiriya", "#1f8f4a", "#3454a4") },
  { id: "temple-tooth", name: "Temple of the Sacred Tooth", district: "Kandy", category: "Culture", lat: 7.2936, lng: 80.6413, description: "A sacred Buddhist temple beside Kandy Lake and one of Sri Lanka's most important cultural sites.", image: imageFor("Kandy Temple", "#8f4f1f", "#1d7a68") },
  { id: "galle-fort", name: "Galle Dutch Fort", district: "Galle", category: "Historical", lat: 6.0269, lng: 80.2168, description: "A coastal fort with colonial streets, museums, cafes, boutique hotels, and sunset walks.", image: imageFor("Galle Fort", "#116b8f", "#d99b38") },
  { id: "ella", name: "Nine Arches Bridge", district: "Badulla", category: "Nature", lat: 6.8768, lng: 81.0610, description: "A famous railway bridge surrounded by tea fields, hills, and scenic walking trails.", image: imageFor("Ella", "#277a45", "#76a6c8") },
  { id: "yala", name: "Yala National Park", district: "Hambantota", category: "Wildlife", lat: 6.3725, lng: 81.5207, description: "Popular safari destination known for elephants, leopards, birds, lagoons, and dry-zone forest.", image: imageFor("Yala Safari", "#7a6d22", "#2e6d3f") },
  { id: "nilaveli", name: "Nilaveli Beach", district: "Trincomalee", category: "Beach", lat: 8.6833, lng: 81.1917, description: "Clear water beach near Pigeon Island, suitable for snorkeling, swimming, and relaxing.", image: imageFor("Nilaveli", "#087ca7", "#42b883") }
];

const hotels = [
  { id: "cinnamon-grand", name: "Cinnamon Grand Colombo", location: "Colombo", rating: "5.0", price: "LKR 45,000 - 90,000", contact: "+94 11 249 7373", near: "Colombo city attractions" },
  { id: "jetwing-blue", name: "Jetwing Blue", location: "Negombo", rating: "4.5", price: "LKR 28,000 - 65,000", contact: "+94 31 227 9000", near: "Negombo Beach" },
  { id: "heritance-kandalama", name: "Heritance Kandalama", location: "Dambulla", rating: "5.0", price: "LKR 55,000 - 120,000", contact: "+94 66 555 5000", near: "Sigiriya and Dambulla" },
  { id: "98-acres", name: "98 Acres Resort", location: "Ella", rating: "4.8", price: "LKR 42,000 - 110,000", contact: "+94 57 205 0050", near: "Nine Arches Bridge" },
  { id: "amangalla", name: "Amangalla", location: "Galle", rating: "5.0", price: "LKR 80,000 - 180,000", contact: "+94 91 223 3388", near: "Galle Dutch Fort" },
  { id: "trinco-blu", name: "Trinco Blu by Cinnamon", location: "Trincomalee", rating: "4.4", price: "LKR 30,000 - 75,000", contact: "+94 26 222 3070", near: "Nilaveli and Uppuveli" }
];

const importedLocations = window.APP_DATA?.locations || [];
if (importedLocations.length) {
  const importedPlaces = importedLocations
    .filter((item) => item.type === "place" && Number.isFinite(item.lat) && Number.isFinite(item.lng))
    .map((item) => ({
      id: item.id,
      name: item.name,
      district: item.district || "Sri Lanka",
      province: item.province || "Sri Lanka",
      category: item.category || "Tourist Place",
      lat: item.lat,
      lng: item.lng,
      description: item.note || item.description || `${item.name} is a tourist attraction in Sri Lanka.`,
      image: item.image ? assetUrl(item.image) : imageFor(item.name)
    }));
  const importedHotels = importedLocations
    .filter((item) => item.type === "hotel")
    .map((item) => {
      const star = Number.parseFloat(String(item.category || item.rating || "4")) || 4;
      const base = Math.max(12000, Math.round(star * 12000));
      return {
        id: item.id,
        name: item.name,
        location: item.city || item.district || "Sri Lanka",
        district: item.district || item.city || "Sri Lanka",
        province: item.province || "Sri Lanka",
        category: item.category || `${star} Star`,
        lat: item.lat,
        lng: item.lng,
        rating: String(item.rating || `${Math.min(5, Math.max(1, star)).toFixed(1)}`),
        price: item.price || `LKR ${base.toLocaleString()} - ${(base * 2).toLocaleString()}`,
        contact: item.contact || "+94 11 000 0000",
        near: item.near || `${item.district || "Sri Lanka"} tourist places`,
        image: item.image ? assetUrl(item.image) : imageFor(item.name, "#164e63", "#16833f")
      };
    });
  if (importedPlaces.length) places.splice(0, places.length, ...importedPlaces);
  if (importedHotels.length) hotels.splice(0, hotels.length, ...importedHotels);
}

const emergencyContacts = [
  { name: "Emergency and Rescue Services", number: "110", group: "General Emergency", note: "For urgent emergency and rescue assistance." },
  { name: "Police Emergency Hotline", number: "112", group: "General Emergency", note: "Police emergency service hotline." },
  { name: "Police", number: "119", group: "General Emergency", note: "For police assistance and reporting crimes." },
  { name: "Fire Brigade", number: "111", group: "General Emergency", note: "For fire emergencies and rescue operations." },
  { name: "Sri Lanka Army Headquarters", number: "113", group: "Security & Disaster", note: "Army headquarters emergency short code." },
  { name: "National Security / Disaster Relief", number: "114", group: "Security & Disaster", note: "For national security and disaster relief operations." },
  { name: "National Air Defence Network", number: "115", group: "Security & Disaster", note: "Air defence command and control support." },
  { name: "Air Defence Public Alert", number: "116", group: "Security & Disaster", note: "For public air defence alerts." },
  { name: "Disaster Management Call Centre", number: "117", group: "Security & Disaster", note: "For disaster management and emergency situations." },
  { name: "National Help Desk", number: "118", group: "Safety & Tourism", note: "Public security national help desk." },
  { name: "Tourist Police", number: "1912", group: "Safety & Tourism", note: "For tourist assistance, safety concerns, and translation help." },
  { name: "Traffic Police", number: "118", group: "Safety & Tourism", note: "For traffic-related issues and road safety." },
  { name: "Ambulance Service (Suwa Seriya)", number: "1990", group: "Health", note: "Fast ambulance service available nationwide." },
  { name: "Medical Emergency", number: "110", group: "Health", note: "For urgent medical assistance." },
  { name: "Coast Guard", number: "117", group: "Special Helplines", note: "For maritime emergencies and coastal safety." },
  { name: "Child Helpline", number: "1929", group: "Special Helplines", note: "For child protection and welfare concerns." },
  { name: "Women's Helpline", number: "1938", group: "Special Helplines", note: "For women's safety and support services." }
];

const emergencyLocations = [
  { id: "police-colombo", type: "police", name: "Colombo Police Station", category: "Police Station", location: "Colombo", lat: 6.9271, lng: 79.8612, contact: "119", description: "Central police emergency support in Colombo." },
  { id: "tourist-police-colombo", type: "emergency", name: "Tourist Police Colombo", category: "Tourist Police", location: "Colombo", lat: 6.9344, lng: 79.8428, contact: "1912", description: "Tourist support, travel complaints, and visitor assistance." },
  { id: "national-hospital", type: "hospital", name: "National Hospital of Sri Lanka", category: "Hospital", location: "Colombo", lat: 6.9188, lng: 79.8686, contact: "110", description: "Major public emergency hospital in Colombo." },
  { id: "kandy-hospital", type: "hospital", name: "National Hospital Kandy", category: "Hospital", location: "Kandy", lat: 7.2852, lng: 80.6318, contact: "110", description: "Major emergency hospital for Central Province." },
  { id: "galle-police", type: "police", name: "Galle Police Station", category: "Police Station", location: "Galle", lat: 6.0367, lng: 80.2170, contact: "119", description: "Police support near Galle city and fort area." },
  { id: "fire-colombo", type: "emergency", name: "Colombo Fire Service", category: "Fire Service", location: "Colombo", lat: 6.9322, lng: 79.8488, contact: "111", description: "Fire and rescue emergency support." }
];

const routes = {
  "/": renderHome,
  "/places/": renderPlaces,
  "/hotels/": renderHotels,
  "/favorites/": renderFavorites,
  "/trip-planner/": renderTripPlanner,
  "/emergency/": renderEmergency,
  "/login/": renderLogin,
  "/dashboard/": renderDashboard
};

const app = document.querySelector("#app");
const nav = document.querySelector("#mainNav");
const menuToggle = document.querySelector("#menuToggle");
const authNavLink = document.querySelector("#authNavLink");
const toast = document.querySelector("#toast");
const languageSelects = document.querySelectorAll("#languageSelect");
const languageSelect = languageSelects[0];
const themeToggle = document.querySelector("#themeToggle");
let placesMap;
let mapInstances = {};
let mapDataInstances = {};
let activeMapData = [];
let activeMapContainer = null;
let userLocationMarker = null;
let currentLanguage = localStorage.getItem("touristLanguage") || "en";
let currentTheme = localStorage.getItem("touristTheme") || "light";

const i18n = {
  en: {
    home: "Home", places: "Explore Places", hotels: "Hotels", favorites: "Favorites", tripPlanner: "Trip Planner", emergency: "Emergency", login: "Login", dashboard: "Dashboard",
    welcome: "Welcome to Sri Lanka", title: "Sri Lankan Tourist Map", subtitle: "Explore famous places, hotels, emergency contacts, and your travel dashboard in one clean tourist-friendly website.",
    findHotels: "Find Hotels", savePlace: "Save Place", location: "Map / Location", saveHotel: "Save Hotel", booking: "Booking",
    searchPlaces: "Search places, districts, categories", searchHotels: "Search hotel or location", allCategories: "All Categories",
    emergencyHelp: "Emergency Help in Sri Lanka", call: "Call", loginTitle: "Login", logout: "Logout"
  },
  ta: {
    home: "à®®à¯à®•à®ªà¯à®ªà¯", places: "à®‡à®Ÿà®™à¯à®•à®³à¯", hotels: "à®¹à¯‹à®Ÿà¯à®Ÿà®²à¯à®•à®³à¯", tripPlanner: "à®Ÿà®¿à®°à®¿à®ªà¯ à®ªà®¿à®³à®¾à®©à®°à¯", emergency: "à®…à®µà®šà®°à®®à¯", login: "à®‰à®³à¯à®¨à¯à®´à¯ˆ", dashboard: "à®Ÿà®¾à®·à¯à®ªà¯‹à®°à¯à®Ÿà¯",
    welcome: "à®‡à®²à®™à¯à®•à¯ˆà®•à¯à®•à¯ à®µà®°à®µà¯‡à®±à¯à®•à®¿à®±à¯‹à®®à¯", title: "à®¸à¯à®°à¯€à®²à®™à¯à®•à®©à¯ à®Ÿà¯‚à®°à®¿à®¸à¯à®Ÿà¯ à®®à¯‡à®ªà¯", subtitle: "à®šà¯à®±à¯à®±à¯à®²à®¾ à®‡à®Ÿà®™à¯à®•à®³à¯, à®¹à¯‹à®Ÿà¯à®Ÿà®²à¯à®•à®³à¯, à®…à®µà®šà®° à®‰à®¤à®µà®¿, à®Ÿà®¾à®·à¯à®ªà¯‹à®°à¯à®Ÿà¯ à®…à®©à¯ˆà®¤à¯à®¤à¯ˆà®¯à¯à®®à¯ à®Žà®³à®¿à®¤à®¾à®• à®ªà®¯à®©à¯à®ªà®Ÿà¯à®¤à¯à®¤à®²à®¾à®®à¯.",
    findHotels: "à®¹à¯‹à®Ÿà¯à®Ÿà®²à¯à®•à®³à¯", savePlace: "à®‡à®Ÿà®¤à¯à®¤à¯ˆ à®šà¯‡à®®à®¿", location: "à®®à¯‡à®ªà¯ / à®‡à®Ÿà®®à¯", saveHotel: "à®¹à¯‹à®Ÿà¯à®Ÿà®²à¯ à®šà¯‡à®®à®¿", booking: "à®ªà¯à®•à¯à®•à®¿à®™à¯",
    searchPlaces: "à®‡à®Ÿà®®à¯, à®®à®¾à®µà®Ÿà¯à®Ÿà®®à¯, à®µà®•à¯ˆ à®¤à¯‡à®Ÿà®²à¯", searchHotels: "à®¹à¯‹à®Ÿà¯à®Ÿà®²à¯ à®…à®²à¯à®²à®¤à¯ à®‡à®Ÿà®®à¯ à®¤à¯‡à®Ÿà®²à¯", allCategories: "à®…à®©à¯ˆà®¤à¯à®¤à¯ à®µà®•à¯ˆà®•à®³à¯",
    emergencyHelp: "à®‡à®²à®™à¯à®•à¯ˆ à®…à®µà®šà®° à®‰à®¤à®µà®¿", call: "à®…à®´à¯ˆ", loginTitle: "à®‰à®³à¯à®¨à¯à®´à¯ˆ", logout: "à®µà¯†à®³à®¿à®¯à¯‡à®±à¯"
  },
  si: {
    home: "à¶¸à·”à¶½à·Š à¶´à·’à¶§à·”à·€", places: "à·ƒà·Šà¶®à·à¶±", hotels: "à·„à·à¶§à¶½à·Š", tripPlanner: "à·ƒà¶‚à¶ à·à¶» à·ƒà·à¶½à·ƒà·”à¶¸", emergency: "à·„à¶¯à·’à·ƒà·’", login: "à¶´à·’à·€à·’à·ƒà·™à¶±à·Šà¶±", dashboard: "à¶©à·‘à·‚à·Šà¶¶à·à¶©à·Š",
    welcome: "à·à·Šâ€à¶»à·“ à¶½à¶‚à¶šà·à·€à¶§ à·ƒà·à¶¯à¶»à¶ºà·™à¶±à·Š à¶´à·’à·…à·’à¶œà¶±à·’à¶¸à·”", title: "à·à·Šâ€à¶»à·“ à¶½à¶‚à¶šà· à·ƒà¶‚à¶ à·à¶»à¶š à·ƒà·’à¶­à·’à¶ºà¶¸", subtitle: "à·ƒà¶‚à¶ à·à¶»à¶š à·ƒà·Šà¶®à·à¶±, à·„à·à¶§à¶½à·Š, à·„à¶¯à·’à·ƒà·’ à¶…à¶‚à¶š à·ƒà·„ à¶”à¶¶à·š à·ƒà¶‚à¶ à·à¶»à¶š à¶©à·‘à·‚à·Šà¶¶à·à¶©à·Š à¶‘à¶š à¶´à·„à·ƒà·”à·€à·™à¶±à·Š à¶·à·à·€à·’à¶­ à¶šà¶»à¶±à·Šà¶±.",
    findHotels: "à·„à·à¶§à¶½à·Š à¶¶à¶½à¶±à·Šà¶±", savePlace: "à·ƒà·Šà¶®à·à¶±à¶º à·ƒà·”à¶»à¶šà·’à¶±à·Šà¶±", location: "à·ƒà·’à¶­à·’à¶ºà¶¸ / à·ƒà·Šà¶®à·à¶±à¶º", saveHotel: "à·„à·à¶§à¶½à¶º à·ƒà·”à¶»à¶šà·’à¶±à·Šà¶±", booking: "à·€à·™à¶±à·Šà¶šà¶»à·€à·à¶œà¶±à·Šà¶±",
    searchPlaces: "à·ƒà·Šà¶®à·à¶±, à¶¯à·’à·ƒà·Šà¶­à·Šâ€à¶»à·’à¶šà·Šà¶š, à·€à¶»à·Šà¶œ à·ƒà·œà¶ºà¶±à·Šà¶±", searchHotels: "à·„à·à¶§à¶½à¶º à·„à· à·ƒà·Šà¶®à·à¶±à¶º à·ƒà·œà¶ºà¶±à·Šà¶±", allCategories: "à·ƒà·’à¶ºà¶½à·” à·€à¶»à·Šà¶œ",
    emergencyHelp: "à·à·Šâ€à¶»à·“ à¶½à¶‚à¶šà· à·„à¶¯à·’à·ƒà·’ à¶‹à¶¯à·€à·Š", call: "à¶…à¶¸à¶­à¶±à·Šà¶±", loginTitle: "à¶´à·’à·€à·’à·ƒà·™à¶±à·Šà¶±", logout: "à¶´à·’à¶§à·€à·™à¶±à·Šà¶±"
  }
};

function t(key) {
  return i18n[currentLanguage]?.[key] || i18n.en[key] || key;
}

Object.assign(i18n.ta, {
  home: "முகப்பு",
  places: "சுற்றுலா இடங்கள்",
  hotels: "ஹோட்டல்கள்",
  favorites: "விருப்பங்கள்",
  tripPlanner: "பயண திட்டம்",
  emergency: "அவசர உதவி",
  login: "உள்நுழை",
  dashboard: "டாஷ்போர்டு",
  welcome: "இலங்கைக்கு வரவேற்கிறோம்",
  title: "Sri Lankan Travel Explorer",
  subtitle: "சுற்றுலா இடங்கள், ஹோட்டல்கள், அவசர எண்கள் மற்றும் பயண திட்டங்களை ஒரே இடத்தில் எளிதாகப் பயன்படுத்துங்கள்.",
  findHotels: "ஹோட்டல்களை காண்க",
  savePlace: "இடத்தை சேமி",
  location: "வரைபடம் / இடம்",
  saveHotel: "ஹோட்டலை சேமி",
  booking: "பதிவு செய்",
  searchPlaces: "இடங்கள், மாவட்டங்கள், வகைகள் தேடுங்கள்",
  searchHotels: "ஹோட்டல் அல்லது இடம் தேடுங்கள்",
  allCategories: "அனைத்து வகைகள்",
  emergencyHelp: "இலங்கை அவசர உதவி",
  call: "அழை",
  loginTitle: "உள்நுழை",
  logout: "வெளியேறு"
});

Object.assign(i18n.si, {
  home: "මුල් පිටුව",
  places: "සංචාරක ස්ථාන",
  hotels: "හෝටල්",
  favorites: "ප්‍රියතම",
  tripPlanner: "ගමන් සැලසුම",
  emergency: "හදිසි උදව්",
  login: "පිවිසෙන්න",
  dashboard: "ඩෑෂ්බෝඩ්",
  welcome: "ශ්‍රී ලංකාවට සාදරයෙන් පිළිගනිමු",
  title: "Sri Lankan Travel Explorer",
  subtitle: "සංචාරක ස්ථාන, හෝටල්, හදිසි අංක සහ ගමන් සැලසුම් එකම ස්ථානයකින් පහසුවෙන් භාවිත කරන්න.",
  findHotels: "හෝටල් බලන්න",
  savePlace: "ස්ථානය සුරකින්න",
  location: "සිතියම / ස්ථානය",
  saveHotel: "හෝටලය සුරකින්න",
  booking: "වෙන්කරන්න",
  searchPlaces: "ස්ථාන, දිස්ත්‍රික්ක, වර්ග සොයන්න",
  searchHotels: "හෝටලය හෝ ස්ථානය සොයන්න",
  allCategories: "සියලු වර්ග",
  emergencyHelp: "ශ්‍රී ලංකා හදිසි උදව්",
  call: "අමතන්න",
  loginTitle: "පිවිසෙන්න",
  logout: "ඉවත් වන්න"
});

const uiTranslations = {
  ta: {
    "Menu": "மெனு",
    "English": "English",
    "Tamil": "தமிழ்",
    "Sinhala": "සිංහල",
    "Explore": "ஆராய்க",
    "Explore Places": "சுற்றுலா இடங்கள்",
    "Hotels": "ஹோட்டல்கள்",
    "Trip Planner": "பயண திட்டம்",
    "Emergency": "அவசரம்",
    "Emergency Help": "அவசர உதவி",
    "Emergency Help in Sri Lanka": "இலங்கை அவசர உதவி",
    "Login": "உள்நுழை",
    "Register": "பதிவு செய்",
    "Dashboard": "டாஷ்போர்டு",
    "Favorites": "விருப்பங்கள்",
    "About": "பற்றி",
    "Welcome to Sri Lanka": "இலங்கைக்கு வரவேற்கிறோம்",
    "Sri Lankan Tourist Map": "இலங்கை சுற்றுலா வரைபடம்",
    "Sri Lankan Travel Explorer": "இலங்கை பயண ஆராய்ச்சி",
    "Most Explored Places": "அதிகம் பார்வையிடப்படும் இடங்கள்",
    "Most Famous Hotels": "பிரபலமான ஹோட்டல்கள்",
    "Emergency Numbers": "அவசர எண்கள்",
    "Common Emergency Numbers": "பொதுவான அவசர எண்கள்",
    "App Features": "ஆப் வசதிகள்",
    "Tourist places": "சுற்றுலா இடங்கள்",
    "Emergency points": "அவசர இடங்கள்",
    "Search": "தேடல்",
    "Search places": "இடங்களை தேடுங்கள்",
    "Search hotels": "ஹோட்டல்களை தேடுங்கள்",
    "District": "மாவட்டம்",
    "Province": "மாகாணம்",
    "Category": "வகை",
    "All": "அனைத்தும்",
    "All Districts": "அனைத்து மாவட்டங்கள்",
    "All Provinces": "அனைத்து மாகாணங்கள்",
    "All Categories": "அனைத்து வகைகள்",
    "Map View": "வரைபட காட்சி",
    "List View": "பட்டியல் காட்சி",
    "View Details": "விவரம் காண்க",
    "Open in OpenStreetMap": "OpenStreetMap-ல் திறக்கவும்",
    "OpenStreetMap Directions": "OpenStreetMap வழிகாட்டி",
    "Save Place": "இடத்தை சேமி",
    "Save Hotel": "ஹோட்டலை சேமி",
    "Booking": "பதிவு செய்",
    "Book Now": "இப்போது பதிவு செய்",
    "Call": "அழை",
    "Call Now": "இப்போது அழை",
    "Police": "போலீஸ்",
    "Ambulance": "ஆம்புலன்ஸ்",
    "Fire Brigade": "தீயணைப்பு",
    "Tourist Police": "சுற்றுலா போலீஸ்",
    "Hospital": "மருத்துவமனை",
    "Start Place": "தொடக்க இடம்",
    "Ending Place": "முடிவு இடம்",
    "Round Trip": "சுற்று பயணம்",
    "One Way": "ஒரு வழி",
    "Number of Days": "நாட்கள் எண்ணிக்கை",
    "Budget": "பட்ஜெட்",
    "Generate Trip": "பயணம் உருவாக்கு",
    "Save Trip": "பயணத்தை சேமி",
    "Breakfast": "காலை உணவு",
    "Lunch": "மதிய உணவு",
    "Dinner": "இரவு உணவு",
    "Best time:": "சிறந்த நேரம்:",
    "Near:": "அருகில்:",
    "Developer": "டெவலப்பர்",
    "Developed Year": "உருவாக்கிய ஆண்டு"
  },
  si: {
    "Menu": "මෙනුව",
    "English": "English",
    "Tamil": "தமிழ்",
    "Sinhala": "සිංහල",
    "Explore": "ගවේෂණය",
    "Explore Places": "සංචාරක ස්ථාන",
    "Hotels": "හෝටල්",
    "Trip Planner": "ගමන් සැලසුම",
    "Emergency": "හදිසි",
    "Emergency Help": "හදිසි උදව්",
    "Emergency Help in Sri Lanka": "ශ්‍රී ලංකා හදිසි උදව්",
    "Login": "පිවිසෙන්න",
    "Register": "ලියාපදිංචි වන්න",
    "Dashboard": "ඩෑෂ්බෝඩ්",
    "Favorites": "ප්‍රියතම",
    "About": "විස්තර",
    "Welcome to Sri Lanka": "ශ්‍රී ලංකාවට සාදරයෙන් පිළිගනිමු",
    "Sri Lankan Tourist Map": "ශ්‍රී ලංකා සංචාරක සිතියම",
    "Sri Lankan Travel Explorer": "ශ්‍රී ලංකා සංචාරක ගවේෂක",
    "Most Explored Places": "වැඩිපුර බලන ස්ථාන",
    "Most Famous Hotels": "ජනප්‍රිය හෝටල්",
    "Emergency Numbers": "හදිසි අංක",
    "Common Emergency Numbers": "සාමාන්‍ය හදිසි අංක",
    "App Features": "යෙදුමේ විශේෂාංග",
    "Tourist places": "සංචාරක ස්ථාන",
    "Emergency points": "හදිසි ස්ථාන",
    "Search": "සොයන්න",
    "Search places": "ස්ථාන සොයන්න",
    "Search hotels": "හෝටල් සොයන්න",
    "District": "දිස්ත්‍රික්කය",
    "Province": "පළාත",
    "Category": "වර්ගය",
    "All": "සියල්ල",
    "All Districts": "සියලු දිස්ත්‍රික්ක",
    "All Provinces": "සියලු පළාත්",
    "All Categories": "සියලු වර්ග",
    "Map View": "සිතියම් දැක්ම",
    "List View": "ලැයිස්තු දැක්ම",
    "View Details": "විස්තර බලන්න",
    "Open in OpenStreetMap": "OpenStreetMap හි විවෘත කරන්න",
    "OpenStreetMap Directions": "OpenStreetMap මාර්ගෝපදේශ",
    "Save Place": "ස්ථානය සුරකින්න",
    "Save Hotel": "හෝටලය සුරකින්න",
    "Booking": "වෙන්කරන්න",
    "Book Now": "දැන් වෙන්කරන්න",
    "Call": "අමතන්න",
    "Call Now": "දැන් අමතන්න",
    "Police": "පොලිසිය",
    "Ambulance": "ගිලන් රථය",
    "Fire Brigade": "ගිනි නිවීම",
    "Tourist Police": "සංචාරක පොලිසිය",
    "Hospital": "රෝහල",
    "Start Place": "ආරම්භක ස්ථානය",
    "Ending Place": "අවසාන ස්ථානය",
    "Round Trip": "වට ගමන",
    "One Way": "එක් දිශාව",
    "Number of Days": "දින ගණන",
    "Budget": "අයවැය",
    "Generate Trip": "ගමන සාදන්න",
    "Save Trip": "ගමන සුරකින්න",
    "Breakfast": "උදෑසන ආහාරය",
    "Lunch": "දිවා ආහාරය",
    "Dinner": "රාත්‍රී ආහාරය",
    "Best time:": "හොඳම වේලාව:",
    "Near:": "අසල:",
    "Developer": "සංවර්ධක",
    "Developed Year": "සංවර්ධන වර්ෂය"
  }
};

const phraseTranslations = {
  ta: [
    ["Tourist-friendly", "சுற்றுலாப் பயணிகளுக்கு ஏற்ற"],
    ["tourist-friendly", "சுற்றுலாப் பயணிகளுக்கு ஏற்ற"],
    ["Sri Lanka", "இலங்கை"],
    ["OpenStreetMap", "OpenStreetMap"],
    ["travel routes", "பயண பாதைகள்"],
    ["attractions", "சுற்றுலா இடங்கள்"],
    ["close to", "அருகில்"],
    ["A tourist-friendly stay option", "சுற்றுலாப் பயணிகளுக்கு ஏற்ற தங்கும் இடம்"],
    ["UNESCO heritage", "யுனெஸ்கோ பாரம்பரியம்"],
    ["Beach", "கடற்கரை"],
    ["Heritage", "பாரம்பரியம்"],
    ["Historical", "வரலாற்று"],
    ["Nature", "இயற்கை"],
    ["Wildlife", "வனவிலங்கு"],
    ["Culture", "கலாசாரம்"],
    ["Waterfall", "அருவி"],
    ["Temple", "கோவில்"],
    ["Hotel", "ஹோட்டல்"]
  ],
  si: [
    ["Tourist-friendly", "සංචාරක හිතකාමී"],
    ["tourist-friendly", "සංචාරක හිතකාමී"],
    ["Sri Lanka", "ශ්‍රී ලංකාව"],
    ["OpenStreetMap", "OpenStreetMap"],
    ["travel routes", "ගමන් මාර්ග"],
    ["attractions", "සංචාරක ස්ථාන"],
    ["close to", "අසල"],
    ["A tourist-friendly stay option", "සංචාරකයන්ට සුදුසු නවාතැන් විකල්පයක්"],
    ["UNESCO heritage", "යුනෙස්කෝ උරුමය"],
    ["Beach", "වෙරළ"],
    ["Heritage", "උරුමය"],
    ["Historical", "ඓතිහාසික"],
    ["Nature", "ස්වභාවධර්මය"],
    ["Wildlife", "වනජීවී"],
    ["Culture", "සංස්කෘතිය"],
    ["Waterfall", "දිය ඇල්ල"],
    ["Temple", "පන්සල"],
    ["Hotel", "හෝටලය"]
  ]
};

function translateTextValue(value) {
  if (currentLanguage === "en" || !value) return value;
  const dictionary = uiTranslations[currentLanguage] || {};
  const trimmed = value.trim();
  if (!trimmed) return value;
  if (dictionary[trimmed]) return value.replace(trimmed, dictionary[trimmed]);
  let translated = value;
  (phraseTranslations[currentLanguage] || []).forEach(([from, to]) => {
    translated = translated.replaceAll(from, to);
  });
  return translated;
}

function applyVisibleTranslations(root = document.body) {
  if (currentLanguage === "en" || !root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => { node.nodeValue = translateTextValue(node.nodeValue); });
  root.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((item) => {
    item.placeholder = translateTextValue(item.placeholder);
  });
  root.querySelectorAll("[aria-label], [title]").forEach((item) => {
    if (item.hasAttribute("aria-label")) item.setAttribute("aria-label", translateTextValue(item.getAttribute("aria-label")));
    if (item.hasAttribute("title")) item.setAttribute("title", translateTextValue(item.getAttribute("title")));
  });
}

function sessionUser() {
  try {
    return JSON.parse(localStorage.getItem("touristUser") || "null");
  } catch {
    return null;
  }
}

function setSessionUser(user) {
  if (user) localStorage.setItem("touristUser", JSON.stringify(user));
  else localStorage.removeItem("touristUser");
  updateAuthNav();
}

function saved(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function hotelStarLevel(hotel = {}) {
  const source = `${hotel.category || ""} ${hotel.rating || ""}`;
  const found = source.match(/[1-5](?=\s*(star|\.|$))/i) || source.match(/[1-5]/);
  const value = Number(found?.[0] || 4);
  return Math.min(5, Math.max(1, value || 4));
}

function hotelStarLabel(hotel = {}) {
  return `${hotelStarLevel(hotel)} Star`;
}

function itemRating(id = "") {
  const total = String(id).split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (4.6 + (total % 4) / 10).toFixed(1);
}

function bestVisitInfo(place = {}) {
  const text = `${place.category || ""} ${place.name || ""} ${place.description || ""}`.toLowerCase();
  if (text.includes("beach") || text.includes("coast")) return "December to April, morning or sunset time";
  if (text.includes("waterfall") || text.includes("waterbody") || text.includes("lake")) return "May to September, morning after light rain";
  if (text.includes("wildlife") || text.includes("park") || text.includes("forest")) return "February to July, early morning safari time";
  if (text.includes("temple") || text.includes("relig") || text.includes("culture")) return "Morning or evening, respectful dress recommended";
  if (text.includes("mountain") || text.includes("hill") || text.includes("nature")) return "January to April, sunrise or cool morning";
  if (text.includes("historic") || text.includes("heritage") || text.includes("fort")) return "December to March, morning or late afternoon";
  return "December to April, morning or evening for a better experience";
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function isFavorite(type, id) {
  return saved(type === "hotel" ? "savedHotels" : "savedPlaces").includes(id);
}

function favoriteButton(type, id) {
  const active = isFavorite(type, id);
  const label = active ? "Favorited" : "Favorite";
  return `
    <button class="favorite-button${active ? " active" : ""}" data-favorite-type="${type}" data-favorite-id="${id}" type="button" aria-pressed="${active}" aria-label="${label}">
      <span aria-hidden="true">${active ? "♥" : "♡"}</span>
      <strong>${label}</strong>
    </button>
  `;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 1800);
}

function applyTheme(theme = currentTheme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("touristTheme", theme);
  if (themeToggle) themeToggle.textContent = theme === "dark" ? "â˜€" : "â˜¾";
}

function applyLanguage(language = currentLanguage) {
  currentLanguage = language;
  document.documentElement.lang = language;
  localStorage.setItem("touristLanguage", language);
  languageSelects.forEach((select) => { select.value = language; });
  updateAuthNav();
  document.querySelectorAll("[data-nav-key]").forEach((item) => {
    item.textContent = t(item.dataset.navKey);
  });
  applyVisibleTranslations(document.body);
}

function updateAuthNav() {
  const user = sessionUser();
  authNavLink.textContent = user ? t("dashboard") : t("login");
  authNavLink.href = user ? "/dashboard/" : "/login/";
}

function navigate(path) {
  history.pushState({}, "", path);
  renderRoute();
}

function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function page(title, content) {
  app.innerHTML = `<section class="page">${title ? `<div class="eyebrow">${title}</div>` : ""}${content}</section>`;
  app.focus({ preventScroll: true });
}

function placeCard(place, compact = false) {
  const visit = bestVisitInfo(place);
  return `
    <article class="card travel-card place-travel-card" data-place-detail="${place.id}">
      ${favoriteButton("place", place.id)}
      <div class="travel-card-media">
        <img src="${place.image}" alt="${place.name}" loading="lazy" />
        <span class="travel-card-badge">${categoryParts(place.category)[0] || place.category}</span>
      </div>
      <div class="card-body">
        <div class="travel-card-title-row">
          <h3>${place.name}</h3>
          <span class="rating-pill">★ ${itemRating(place.id)}</span>
        </div>
        <div class="meta"><span class="chip">${place.district}</span><span class="chip">${place.province || "Sri Lanka"}</span></div>
        <p>${place.description}</p>
        <p class="visit-time"><strong>Best time:</strong> ${visit}</p>
        <div class="actions">
          <a class="btn primary detail-link" href="/places/${place.id}/" data-link>View Details</a>
          <button class="btn icon-btn" data-map-place="${place.id}" type="button" aria-label="Directions">↗</button>
        </div>
      </div>
    </article>
  `;
}

function hotelCard(hotel) {
  const stars = hotelStarLevel(hotel);
  return `
    <article class="card travel-card hotel-travel-card" data-hotel-detail="${hotel.id}">
      ${favoriteButton("hotel", hotel.id)}
      <div class="travel-card-media">
        <img src="${hotel.image || imageFor(hotel.name, "#164e63", "#16833f")}" alt="${hotel.name}" loading="lazy" />
        <span class="travel-card-badge">${stars} Star</span>
      </div>
      <div class="card-body">
        <div class="travel-card-title-row">
          <h3>${hotel.name}</h3>
          <span class="rating-pill">★ ${itemRating(hotel.id)}</span>
        </div>
        <div class="meta"><span class="chip">${hotel.location}</span><span class="chip star-chip star-${stars}">${stars} Star</span></div>
        <p class="hotel-near">Near: ${hotel.near}</p>
        <p>A tourist-friendly stay option close to Sri Lankan travel routes and attractions.</p>
        <div class="actions">
          <a class="btn" href="/hotels/${hotel.id}/" data-link>View Details</a>
          <button class="btn icon-btn" data-map-hotel="${hotel.id}" type="button" aria-label="Directions">↗</button>
          <button class="btn primary" data-book-hotel="${hotel.id}" type="button">${t("booking")}</button>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  page("", `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">${t("welcome")}</span>
        <h1>${t("title")}</h1>
        <p>${t("subtitle")}</p>
        <div class="hero-actions">
          <a class="btn primary" href="/places/" data-link>${t("places")}</a>
          <a class="btn" href="/trip-planner/" data-link>${t("tripPlanner")}</a>
          <a class="btn warning" href="/emergency/" data-link>${t("emergency")}</a>
        </div>
        <div class="home-stats">
          <div><strong>${places.length}</strong><span>Tourist places</span></div>
          <div><strong>${hotels.length}</strong><span>Hotels</span></div>
          <div><strong>${emergencyLocations.length}</strong><span>Emergency points</span></div>
        </div>
      </div>
      <aside class="hero-panel">
        <img src="${imageFor("Travel Sri Lanka", "#16833f", "#f2b84b")}" alt="Sri Lankan travel preview" />
        <div>
          <h3>Tourist information kiosk</h3>
          <p>Touch-friendly access to places, hotels, maps, emergency help, and smart trip planning.</p>
        </div>
      </aside>
    </section>
    <section class="quick-access-panel">
      <a class="quick-tile" href="/places/" data-link><span>â˜…</span><strong>Explore all places</strong><small>Search by district, category, and map.</small></a>
      <a class="quick-tile" href="/hotels/" data-link><span>H</span><strong>Find hotels</strong><small>View hotels, ratings, prices, booking actions.</small></a>
      <a class="quick-tile emergency" href="/emergency/" data-link><span>SOS</span><strong>Emergency help</strong><small>Police, ambulance, hospital, tourist police.</small></a>
      <a class="quick-tile" href="/login/" data-link><span>ðŸ‘¤</span><strong>Login / Dashboard</strong><small>Saved places, hotels, and recent searches.</small></a>
    </section>
    <section class="home-info-strip">
      <article><strong>Popular destinations</strong><span>Sigiriya, Kandy, Galle, Ella, Yala, Nilaveli</span></article>
      <article><strong>Top categories</strong><span>Beaches, temples, wildlife, waterfalls, heritage</span></article>
      <article><strong>Travel essentials</strong><span>Weather, transport, guide, translator, emergency</span></article>
    </section>
    <div class="section-head">
      <div><h2>${t("places")}</h2><p>Start with popular Sri Lankan tourist destinations.</p></div>
      <a class="btn primary" href="/places/" data-link>${t("places")}</a>
    </div>
    <div class="map-wrap featured-map">
      <h2>Featured Tourist Map</h2>
      ${mapControlsHtml("homeMap")}
      <div id="homeMap" aria-label="Featured Sri Lanka tourist map"></div>
    </div>
    <div class="grid">${places.slice(0, 3).map((p) => placeCard(p, true)).join("")}</div>
    <div class="section-head">
      <div><h2>${t("hotels")}</h2><p>Popular hotels close to tourist routes and attractions.</p></div>
      <a class="btn primary" href="/hotels/" data-link>${t("hotels")}</a>
    </div>
    <div class="grid">${hotels.slice(0, 3).map((h) => hotelCard(h)).join("")}</div>
    <section class="why-panel">
      <h2>Why tourists use this map</h2>
      <div class="why-grid">
        <div>Accurate OpenStreetMap navigation</div>
        <div>126 Sri Lankan tourist places</div>
        <div>82 hotels with booking actions</div>
        <div>Emergency SOS and quick call support</div>
        <div>Touchscreen kiosk friendly interface</div>
        <div>Tamil, English and Sinhala support</div>
      </div>
    </section>
    <nav class="bottom-tabs" aria-label="Quick navigation">
      <a href="/" data-link>Home</a>
      <a href="/places/" data-link>Explore</a>
      <a href="/hotels/" data-link>Hotels</a>
      <a href="/emergency/" data-link>SOS</a>
      <a href="/dashboard/" data-link>Profile</a>
    </nav>
  `);
  initTouristMap("homeMap", [
    ...places.slice(0, 18).map((item) => ({ ...item, type: "place" })),
    ...hotels.filter((item) => Number.isFinite(item.lat) && Number.isFinite(item.lng)).slice(0, 12).map((item) => ({ ...item, type: "hotel" })),
    ...emergencyLocations
  ], "mixed");
}

function renderHomeKiosk() {
  page("", `
    <section class="hero kiosk-hero compact-home-hero">
      <img class="hero-corner-logo" src="/assets/sri-lankan-travel-explorer-logo-clear.png" alt="Sri Lankan Travel Explorer logo" />
      <div class="hero-copy">
        <span class="eyebrow">Sri Lanka Tourism Kiosk</span>
        <h1>Sri Lankan Travel Explorer</h1>
        <p>Explore Sri Lanka fast: famous places, hotels, trip planning, translator, and emergency help.</p>
        <div class="hero-actions compact-actions">
          <a class="btn primary" href="/places/" data-link>Explore Places</a>
          <a class="btn" href="/hotels/" data-link>Hotels</a>
          <a class="btn" href="/trip-planner/" data-link>Trip Planner</a>
          <a class="btn warning" href="/emergency/" data-link>Emergency SOS</a>
        </div>
      </div>
    </section>

    <section class="home-mini-info">
      <span><strong>${places.length}</strong> Places</span>
      <span><strong>${hotels.length}</strong> Hotels</span>
      <span><strong>9</strong> Provinces</span>
      <span><strong>24/7</strong> Emergency</span>
    </section>

    <section class="home-showcase-section">
      <div class="section-head">
        <div><h2>Most Famous Explore Places</h2><p>Popular tourist places to start exploring Sri Lanka.</p></div>
        <a class="btn primary" href="/places/" data-link>View All Places</a>
      </div>
      <div class="grid home-list-preview">${places.slice(0, 6).map((p) => placeCard(p, true)).join("")}</div>
    </section>

    <section class="home-showcase-section">
      <div class="section-head">
        <div><h2>Most Famous Hotels</h2><p>Tourist-friendly hotel suggestions near popular routes and attractions.</p></div>
        <a class="btn primary" href="/hotels/" data-link>View Hotels</a>
      </div>
      <div class="grid home-list-preview">${hotels.slice(0, 6).map((h) => hotelCard(h)).join("")}</div>
    </section>

    <section class="home-showcase-section">
      <div class="section-head">
        <div><h2>Emergency Numbers</h2><p>Common emergency and tourist safety numbers for Sri Lanka.</p></div>
        <a class="btn warning" href="/emergency/" data-link>Emergency Page</a>
      </div>
      <div class="emergency-number-grid">
        <article><strong>119</strong><span>Police Emergency</span><a class="btn warning" href="tel:119" data-call="119">Call 119</a></article>
        <article><strong>110</strong><span>Ambulance / Medical Help</span><a class="btn warning" href="tel:110" data-call="110">Call 110</a></article>
        <article><strong>111</strong><span>Fire Service</span><a class="btn warning" href="tel:111" data-call="111">Call 111</a></article>
        <article><strong>1912</strong><span>Tourist Police</span><a class="btn warning" href="tel:1912" data-call="1912">Call 1912</a></article>
        <article><strong>117</strong><span>Coast Guard</span><a class="btn warning" href="tel:117" data-call="117">Call 117</a></article>
        <article><strong>1990</strong><span>Suwasariya Ambulance</span><a class="btn warning" href="tel:1990" data-call="1990">Call 1990</a></article>
      </div>
    </section>

    <section class="tourist-info-grid travel-guide-grid">
      <article><strong>Culture</strong><span>Temple dress, shoes off, respectful photos.</span></article>
      <article><strong>Packing</strong><span>Light clothes, water, sunscreen, rain cover.</span></article>
      <article><strong>Transport</strong><span>Train routes, registered taxis, agreed tuk fares.</span></article>
      <article><strong>Food</strong><span>Rice curry, hoppers, kottu, seafood, Ceylon tea.</span></article>
    </section>

    <section class="home-guide-panel safety-panel">
      <div>
        <h2>Safe Tourist Travel</h2>
        <p>For urgent help, open Emergency SOS. For normal planning, use Trip Planner to choose districts, interests, travel style, hotels, and map route previews.</p>
      </div>
      <div class="guide-list">
        <span>Police emergency: 119</span>
        <span>Ambulance support: 110</span>
        <span>Fire service: 111</span>
        <span>Tourist police: 1912</span>
        <span>Use the Emergency page for quick call buttons and nearby help.</span>
      </div>
    </section>
  `);
}

function renderPlaces() {
  const categoryOptions = filterOptions(allPlaceCategories(), "All Categories");
  const provinceOptions = filterOptions(places.map((p) => p.province), "All Provinces");
  const districtOptions = filterOptions(places.map((p) => p.district), "All Districts");
  page(t("places"), `
    <section class="places-experience">
      <div class="places-hero-strip">
        <div>
          <span class="eyebrow">Curated Island Explorer</span>
          <h1>${t("places")}</h1>
          <p>Find beaches, temples, waterfalls, heritage sites, wildlife, and city landmarks with a clean tourist navigation panel.</p>
        </div>
        <div class="places-hero-marks" aria-hidden="true"><span>126 Places</span><span>25 Districts</span><span>9 Provinces</span></div>
      </div>
    <div class="filters game-filter-panel">
      <div class="game-filter-head">
        <strong>Travel Finder</strong>
        <span>Search, filter and open the island view</span>
      </div>
      <div class="game-filter-controls">
        <label><span>Search</span><input id="placeSearch" type="search" placeholder="${t("searchPlaces")}" /></label>
        <label><span>Category</span><select id="placeCategory">
          ${categoryOptions}
        </select></label>
        <label><span>Province</span><select id="placeProvince">${provinceOptions}</select></label>
        <label><span>District</span><select id="placeDistrict">${districtOptions}</select></label>
      </div>
    </div>
    <div class="view-switch" role="tablist" aria-label="Places view">
      <button class="active" data-view-target="places" data-view-switch="map" type="button">Map View</button>
      <button data-view-target="places" data-view-switch="list" type="button">List View</button>
    </div>
    <div id="placesMapPanel" class="view-panel active">
      <div class="map-wrap">
      ${mapControlsHtml("placesMap")}
      <div id="placesMap" aria-label="Leaflet tourist places map"></div>
      </div>
      <div class="map-list-section">
        <div class="section-head compact-section-head">
          <div><h2>Most Explored Places</h2><p>Showing 15 popular places below the map. Use List View to see all places.</p></div>
        </div>
        <div id="placesMapList" class="grid map-list-grid"></div>
      </div>
    </div>
    <div id="placesListPanel" class="view-panel">
      <div id="placesGrid" class="grid"></div>
    </div>
    </section>
  `);
  document.querySelector("#placeSearch").addEventListener("input", renderPlaceResults);
  document.querySelector("#placeCategory").addEventListener("change", renderPlaceResults);
  document.querySelector("#placeProvince").addEventListener("change", renderPlaceResults);
  document.querySelector("#placeDistrict").addEventListener("change", renderPlaceResults);
  bindViewSwitch("places");
  renderPlaceResults();
}

function renderPlaceResults() {
  const term = document.querySelector("#placeSearch")?.value.trim().toLowerCase() || "";
  if (term) save("recentSearches", [...saved("recentSearches"), `Place search: ${term}`].slice(-20));
  const category = document.querySelector("#placeCategory")?.value || "all";
  const province = document.querySelector("#placeProvince")?.value || "all";
  const district = document.querySelector("#placeDistrict")?.value || "all";
  const list = places.filter((p) => {
    const text = `${p.name} ${p.district} ${p.province || ""} ${p.category} ${p.description}`.toLowerCase();
    const placeCategories = categoryParts(p.category);
    return (!term || text.includes(term))
      && (category === "all" || p.category === category || placeCategories.includes(category))
      && (province === "all" || p.province === province)
      && (district === "all" || p.district === district);
  });
  const listHtml = list.length ? list.map((p) => placeCard(p)).join("") : `<div class="empty">No places found.</div>`;
  const mapListItems = list.slice(0, 15);
  const mapListHtml = mapListItems.length ? mapListItems.map((p) => placeCard(p)).join("") : `<div class="empty">No places found.</div>`;
  document.querySelector("#placesGrid").innerHTML = listHtml;
  const mapList = document.querySelector("#placesMapList");
  if (mapList) mapList.innerHTML = mapListHtml;
  initPlacesMap(list);
}

function categoryParts(value) {
  return String(value || "")
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

function allPlaceCategories() {
  return [...new Set(places.flatMap((place) => categoryParts(place.category)))].sort((a, b) => a.localeCompare(b));
}

function filterOptions(values, label) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));
  return `<option value="all">${label}</option>${uniqueValues.map((value) => `<option value="${value}">${value}</option>`).join("")}`;
}

function bindViewSwitch(scope) {
  document.querySelectorAll(`[data-view-target="${scope}"]`).forEach((button) => {
    button.addEventListener("click", () => setViewPanel(scope, button.dataset.viewSwitch));
  });
}

function setViewPanel(scope, view) {
  document.querySelectorAll(`[data-view-target="${scope}"]`).forEach((button) => {
    button.classList.toggle("active", button.dataset.viewSwitch === view);
  });
  document.querySelectorAll(`[id^="${scope}"][id$="Panel"]`).forEach((panel) => panel.classList.remove("active"));
  const panelName = `${scope}${view.charAt(0).toUpperCase()}${view.slice(1)}Panel`;
  document.querySelector(`#${panelName}`)?.classList.add("active");
  if (view === "map" && placesMap) setTimeout(() => placesMap.invalidateSize(), 80);
}

function mapControlsHtml(target) {
  const placeLegend = target === "placesMap" ? `
    <div class="map-category-guide" aria-label="Place marker color details">
      <span><i class="legend-dot beach"></i>Beach / Coast</span>
      <span><i class="legend-dot temple"></i>Religious / Temple / Culture</span>
      <span><i class="legend-dot waterfall"></i>Waterfall / Waterbody</span>
      <span><i class="legend-dot wildlife"></i>Wildlife / Park / Forest</span>
      <span><i class="legend-dot nature"></i>Nature / Mountain / Hill</span>
      <span><i class="legend-dot history"></i>Historical / Heritage / Fort</span>
      <span><i class="legend-dot city"></i>Tourist Attraction / City</span>
    </div>
  ` : "";
  const hotelLegend = target === "hotelsMap" ? `
    <div class="map-category-guide hotel-star-guide" aria-label="Hotel star marker color details">
      <span><i class="legend-dot hotel5"></i>5 Star Luxury</span>
      <span><i class="legend-dot hotel4"></i>4 Star Premium</span>
      <span><i class="legend-dot hotel3"></i>3 Star Comfort</span>
      <span><i class="legend-dot hotel2"></i>2 Star Budget</span>
      <span><i class="legend-dot hotel1"></i>1 Star Basic</span>
    </div>
  ` : "";
  return `
    ${placeLegend}
    ${hotelLegend}
  `;
}

function mapItemFor(item, type) {
  if (type === "hotel" || item.type === "hotel") {
    const stars = hotelStarLevel(item);
    return {
      ...item,
      type: "hotel",
      category: `${stars} Star Hotel`,
      stars,
      location: item.location,
      description: `Near ${item.near}. Tourist-friendly hotel for Sri Lanka travel routes.`,
      contact: ""
    };
  }
  if (type === "emergency" || ["hospital", "police", "emergency"].includes(item.type)) return item;
  return {
    ...item,
    type: "place",
    location: item.district,
    bestTime: bestVisitInfo(item),
    contact: ""
  };
}

function mapIcon(type) {
  const label = type === "hotel" ? "H" : type === "hospital" ? "+" : type === "police" ? "P" : type === "emergency" ? "!" : "â˜…";
  return L.divIcon({
    className: `tourist-marker marker-${type}`,
    html: `<span>${label}</span>`,
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -38]
  });
}

function markerTone(item = {}) {
  const text = `${item.category || ""} ${item.name || ""}`.toLowerCase();
  if (text.includes("beach") || text.includes("coast")) return "marker-beach";
  if (text.includes("temple") || text.includes("relig") || text.includes("culture")) return "marker-temple";
  if (text.includes("waterfall") || text.includes("falls")) return "marker-waterfall";
  if (text.includes("wildlife") || text.includes("park") || text.includes("forest")) return "marker-wildlife";
  if (text.includes("mountain") || text.includes("nature") || text.includes("hill")) return "marker-nature";
  if (text.includes("histor") || text.includes("heritage") || text.includes("fort")) return "marker-history";
  return "marker-city";
}

function mapIcon(type, item = {}) {
  const label = type === "hotel" ? "H" : type === "hospital" ? "+" : type === "police" ? "P" : type === "emergency" ? "!" : "";
  const isPlace = type === "place";
  return L.divIcon({
    className: `tourist-marker marker-${type} ${isPlace ? markerTone(item) : ""} ${type === "hotel" ? `hotel-star-${item.stars || hotelStarLevel(item)}` : ""}`,
    html: `<span>${label}</span>`,
    iconSize: isPlace ? [14, 20] : [42, 42],
    iconAnchor: isPlace ? [7, 20] : [21, 42],
    popupAnchor: isPlace ? [0, -18] : [0, -38]
  });
}

function popupHtml(item) {
  const direction = `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lng}#map=16/${item.lat}/${item.lng}`;
  return `
    <article class="map-popup">
      <strong>${item.name}</strong>
      <span>${item.category || item.type}</span>
      <p>${item.location || item.district || "Sri Lanka"}</p>
      <p>${item.description || item.note || ""}</p>
      ${item.bestTime ? `<p><strong>Best time:</strong> ${item.bestTime}</p>` : ""}
      <a class="btn primary popup-direction" href="${direction}" target="_blank" rel="noopener">Get Directions</a>
    </article>
  `;
}

function showMapDetail(item) {
  let panel = document.querySelector("#mapDetailPanel");
  if (!panel) {
    panel = document.createElement("aside");
    panel.id = "mapDetailPanel";
    panel.className = "map-detail-panel";
  }
  const targetContainer = activeMapContainer || document.querySelector(".map-wrap") || document.body;
  if (panel.parentElement !== targetContainer) targetContainer.appendChild(panel);
  const locationText = item.location || item.district || "Sri Lanka";
  const direction = `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lng}#map=16/${item.lat}/${item.lng}`;
  panel.innerHTML = `
    <button class="map-detail-close" type="button" aria-label="Close details">Close</button>
    ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : ""}
    <div class="map-detail-body">
      <span>${item.category || item.type || "Location"}</span>
      <h2>${item.name}</h2>
      <p><strong>${locationText}</strong></p>
      <p>${item.description || item.note || ""}</p>
      ${item.bestTime ? `<p class="visit-time"><strong>Best time to visit:</strong> ${item.bestTime}</p>` : ""}
      <a class="btn primary" href="${direction}" target="_blank" rel="noopener">Open in OpenStreetMap</a>
    </div>
  `;
  panel.classList.add("open");
  panel.querySelector(".map-detail-close").addEventListener("click", () => panel.classList.remove("open"));
}

function initTouristMap(mapId, list, type = "place") {
  const mapEl = document.querySelector(`#${mapId}`);
  if (!mapEl) return;
  if (!window.L) {
    mapEl.innerHTML = "<div class='empty'>Leaflet map needs internet access to load. Place cards still work.</div>";
    return;
  }
  const mapped = list
    .filter((item) => Number.isFinite(item.lat) && Number.isFinite(item.lng))
    .map((item) => mapItemFor(item, type));
  activeMapData = mapped;
  activeMapContainer = mapEl.closest(".map-wrap");
  mapDataInstances[mapId] = mapped;
  if (!mapInstances[mapId]) {
    const sriLankaBounds = L.latLngBounds([5.55, 79.15], [10.25, 82.35]);
    mapInstances[mapId] = L.map(mapId, {
      minZoom: 7,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      zoomControl: true,
      maxBounds: sriLankaBounds,
      maxBoundsViscosity: 1
    }).setView([7.8731, 80.7718], 8);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      noWrap: true,
      bounds: sriLankaBounds,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(mapInstances[mapId]);
  }
  const currentMap = mapInstances[mapId];
  placesMap = currentMap;
  if (currentMap.markerLayer) currentMap.markerLayer.remove();
  const layer = L.layerGroup().addTo(currentMap);
  mapped.forEach((item) => {
    L.marker([item.lat, item.lng], { icon: mapIcon(item.type, item) })
      .addTo(layer)
      .bindPopup(popupHtml(item))
      .on("click", () => showMapDetail(item));
  });
  currentMap.markerLayer = layer;
  if (mapped.length) {
    const countryBounds = L.latLngBounds([5.75, 79.45], [9.95, 82.05]);
    const markerBounds = L.latLngBounds(mapped.map((item) => [item.lat, item.lng])).pad(0.24);
    const useCountryView = ["placesMap", "hotelsMap"].includes(mapId) && mapped.length > 20;
    currentMap.fitBounds(useCountryView ? countryBounds : markerBounds, {
      padding: useCountryView ? [16, 22] : [34, 34],
      maxZoom: useCountryView ? 8 : 10
    });
  }
  setTimeout(() => {
    currentMap.invalidateSize();
    if (mapped.length && ["placesMap", "hotelsMap"].includes(mapId) && mapped.length > 20) {
      currentMap.fitBounds(L.latLngBounds([5.75, 79.45], [9.95, 82.05]), { padding: [16, 22], maxZoom: 8 });
      currentMap.setZoom(Math.min(currentMap.getZoom() + 0.25, 8.25));
    }
  }, 160);
}

function initPlacesMap(list) {
  initTouristMap("placesMap", list, "place");
}

function useCurrentLocation(showNearby = false) {
  if (!placesMap || !navigator.geolocation) {
    showToast("Location is not available on this device");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      if (userLocationMarker) userLocationMarker.remove();
      userLocationMarker = L.marker([latitude, longitude], { icon: mapIcon("user") }).addTo(placesMap).bindPopup("<strong>You are here</strong>").openPopup();
      placesMap.setView([latitude, longitude], 11);
      if (showNearby) {
        const nearest = [...activeMapData]
          .map((item) => ({ ...item, distance: placesMap.distance([latitude, longitude], [item.lat, item.lng]) }))
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 15);
        initTouristMap(placesMap._container.id, nearest, nearest[0]?.type || "place");
      }
    },
    () => showToast("Location permission denied. Please allow location access.")
  );
}

function renderHotels() {
  const categoryOptions = filterOptions(["5 Star", "4 Star", "3 Star", "2 Star", "1 Star"], "All Hotel Types");
  const provinceOptions = filterOptions(hotels.map((h) => h.province), "All Provinces");
  const districtOptions = filterOptions(hotels.map((h) => h.district || h.location), "All Districts");
  page(t("hotels"), `
    <section class="hotels-experience">
      <div class="hotels-hero-strip">
        <span class="eyebrow">Hotels & Resorts</span>
        <h1>${t("hotels")}</h1>
        <p>Compare hotels by province, district, star type, price, contact details, and nearby tourist places.</p>
      </div>
      <div class="filters hotels-filter-panel">
        <input id="hotelSearch" type="search" placeholder="${t("searchHotels")}" />
        <select id="hotelCategory">${categoryOptions}</select>
        <select id="hotelProvince">${provinceOptions}</select>
        <select id="hotelDistrict">${districtOptions}</select>
      </div>
      <div class="view-switch" role="tablist" aria-label="Hotels view">
        <button class="active" data-view-target="hotels" data-view-switch="map" type="button">Map View</button>
        <button data-view-target="hotels" data-view-switch="list" type="button">List View</button>
      </div>
      <div id="hotelsMapPanel" class="view-panel active">
        <div class="map-wrap">
          ${mapControlsHtml("hotelsMap")}
          <div id="hotelsMap" aria-label="Leaflet hotels map"></div>
        </div>
      </div>
      <div id="hotelsListPanel" class="view-panel">
        <div id="hotelsGrid" class="grid hotels-grid"></div>
      </div>
    </section>
  `);
  document.querySelector("#hotelSearch").addEventListener("input", renderHotelResults);
  document.querySelector("#hotelCategory").addEventListener("change", renderHotelResults);
  document.querySelector("#hotelProvince").addEventListener("change", renderHotelResults);
  document.querySelector("#hotelDistrict").addEventListener("change", renderHotelResults);
  bindViewSwitch("hotels");
  renderHotelResults();
}

function renderHotelResults() {
  const term = document.querySelector("#hotelSearch")?.value.trim().toLowerCase() || "";
  if (term) save("recentSearches", [...saved("recentSearches"), `Hotel search: ${term}`].slice(-20));
  const category = document.querySelector("#hotelCategory")?.value || "all";
  const province = document.querySelector("#hotelProvince")?.value || "all";
  const district = document.querySelector("#hotelDistrict")?.value || "all";
  const list = hotels.filter((h) => {
    const hotelDistrict = h.district || h.location;
    const hotelCategory = hotelStarLabel(h);
    const text = `${h.name} ${h.location} ${hotelDistrict} ${h.province || ""} ${h.near} ${hotelCategory}`.toLowerCase();
    return (!term || text.includes(term))
      && (category === "all" || hotelCategory === category)
      && (province === "all" || h.province === province)
      && (district === "all" || hotelDistrict === district);
  });
  document.querySelector("#hotelsGrid").innerHTML = list.length ? list.map(hotelCard).join("") : `<div class="empty">No hotels found.</div>`;
  initTouristMap("hotelsMap", list, "hotel");
}

function renderFavorites() {
  const favoritePlaces = saved("savedPlaces").map((id) => places.find((place) => place.id === id)).filter(Boolean);
  const favoriteHotels = saved("savedHotels").map((id) => hotels.find((hotel) => hotel.id === id)).filter(Boolean);
  const hasFavorites = favoritePlaces.length || favoriteHotels.length;
  page(t("favorites"), `
    <section class="favorites-hero">
      <div>
        <span class="eyebrow">Your Travel Shortlist</span>
        <h1>${t("favorites")}</h1>
        <p>Keep tourist places and hotels together so your Sri Lanka plan is easy to review later.</p>
      </div>
      <div class="favorite-stats">
        <span><strong>${favoritePlaces.length}</strong> Places</span>
        <span><strong>${favoriteHotels.length}</strong> Hotels</span>
      </div>
    </section>
    ${hasFavorites ? `
      <div class="view-switch favorites-tabs" role="tablist" aria-label="Favorites view">
        <button class="active" data-view-target="favorites" data-view-switch="places" type="button">Tourist Places</button>
        <button data-view-target="favorites" data-view-switch="hotels" type="button">Hotels</button>
      </div>
      <div id="favoritesPlacesPanel" class="view-panel active">
        <div class="section-head compact-section-head">
          <div><h2>Favorite Tourist Places</h2><p>Places you marked with the heart button.</p></div>
          <a class="btn primary" href="/places/" data-link>Explore Places</a>
        </div>
        <div class="grid">${favoritePlaces.length ? favoritePlaces.map((place) => placeCard(place)).join("") : `<div class="empty">No favorite tourist places yet.</div>`}</div>
      </div>
      <div id="favoritesHotelsPanel" class="view-panel">
        <div class="section-head compact-section-head">
          <div><h2>Favorite Hotels</h2><p>Hotels you marked with the heart button.</p></div>
          <a class="btn primary" href="/hotels/" data-link>Find Hotels</a>
        </div>
        <div class="grid">${favoriteHotels.length ? favoriteHotels.map((hotel) => hotelCard(hotel)).join("") : `<div class="empty">No favorite hotels yet.</div>`}</div>
      </div>
    ` : `
      <section class="favorites-empty">
        <h2>No favorites yet</h2>
        <p>Tap the heart on a tourist place or hotel card to save it here.</p>
        <div class="hero-actions">
          <a class="btn primary" href="/places/" data-link>Explore Places</a>
          <a class="btn" href="/hotels/" data-link>Find Hotels</a>
        </div>
      </section>
    `}
  `);
  bindViewSwitch("favorites");
}

function renderPlaceDetail(placeId) {
  const place = places.find((item) => item.id === placeId);
  if (!place) {
    page("Place not found", `
      <section class="details-empty">
        <h1>Place not found</h1>
        <p>This tourist place ID is not available.</p>
        <a class="btn primary" href="/places/" data-link>Back to Places</a>
      </section>
    `);
    return;
  }
  const direction = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}`;
  page(place.name, `
    <section class="detail-page-shell place-detail-page">
      <a class="btn detail-back" href="/places/" data-link>← Back to Places</a>
      <div class="detail-hero-card">
        <div class="detail-hero-media">
          <img src="${place.image}" alt="${place.name}" />
          ${favoriteButton("place", place.id)}
          <span class="travel-card-badge">${categoryParts(place.category)[0] || place.category}</span>
        </div>
        <div class="detail-hero-content">
          <span class="eyebrow">Tourist Place ID: ${place.id}</span>
          <h1>${place.name}</h1>
          <div class="detail-meta-grid">
            <span>★ ${itemRating(place.id)} Rating</span>
            <span>${place.district}</span>
            <span>${place.province || "Sri Lanka"}</span>
            <span>${place.category}</span>
          </div>
          <p>${place.description}</p>
          <div class="detail-info-panel">
            <strong>Best time to visit</strong>
            <span>${bestVisitInfo(place)}</span>
          </div>
          <div class="actions detail-actions">
            <a class="btn primary" href="${direction}" target="_blank" rel="noopener">Get Directions</a>
            <a class="btn" href="/hotels/" data-link>Find Nearby Hotels</a>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderHotelDetail(hotelId) {
  const hotel = hotels.find((item) => item.id === hotelId);
  if (!hotel) {
    page("Hotel not found", `
      <section class="details-empty">
        <h1>Hotel not found</h1>
        <p>This hotel ID is not available.</p>
        <a class="btn primary" href="/hotels/" data-link>Back to Hotels</a>
      </section>
    `);
    return;
  }
  const stars = hotelStarLevel(hotel);
  const direction = Number.isFinite(hotel.lat) && Number.isFinite(hotel.lng)
    ? `https://www.openstreetmap.org/?mlat=${hotel.lat}&mlon=${hotel.lng}#map=16/${hotel.lat}/${hotel.lng}`
    : "https://www.openstreetmap.org/#map=8/7.8731/80.7718";
  page(hotel.name, `
    <section class="detail-page-shell hotel-detail-page">
      <a class="btn detail-back" href="/hotels/" data-link>← Back to Hotels</a>
      <div class="detail-hero-card">
        <div class="detail-hero-media">
          <img src="${hotel.image || imageFor(hotel.name, "#164e63", "#16833f")}" alt="${hotel.name}" />
          ${favoriteButton("hotel", hotel.id)}
          <span class="travel-card-badge">${stars} Star Hotel</span>
        </div>
        <div class="detail-hero-content">
          <span class="eyebrow">Hotel ID: ${hotel.id}</span>
          <h1>${hotel.name}</h1>
          <div class="detail-meta-grid">
            <span>★ ${itemRating(hotel.id)} Rating</span>
            <span>${hotel.location}</span>
            <span>${hotel.province || "Sri Lanka"}</span>
            <span>${stars} Star</span>
          </div>
          <p>Near: ${hotel.near}</p>
          <p>A comfortable tourist-friendly hotel option for Sri Lanka travel routes, sightseeing, and short stays.</p>
          <div class="detail-info-panel">
            <strong>Stay type</strong>
            <span>${hotelStarLabel(hotel)} hotel near ${hotel.near}</span>
          </div>
          <div class="actions detail-actions">
            <button class="btn primary" data-book-hotel="${hotel.id}" type="button">Book Now</button>
            <a class="btn" href="${direction}" target="_blank" rel="noopener">Get Directions</a>
          </div>
        </div>
      </div>
    </section>
  `);
}

function renderTripPlanner() {
  const districts = [...new Set(places.map((p) => p.district).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const districtOptions = districts.map((district) => `<option value="${district}">${district}</option>`).join("");
  const categoryOptions = allPlaceCategories().map((category) => `<option value="${category}">${category}</option>`).join("");
  page(t("tripPlanner"), `
    <section class="trip-hero">
      <span class="eyebrow">Smart Travel Planner</span>
      <h1>Plan Your Sri Lanka Trip</h1>
      <p>Create a complete tourist plan with route type, districts, place category, food time, hotel style, transport, daily activities, packing, and a Leaflet route preview.</p>
    </section>
    <div class="trip-layout">
      <form id="tripPlannerForm" class="form-card trip-form">
        <div class="trip-form-head">
          <strong>Trip Details</strong>
          <span>Touch-friendly tourist planner</span>
        </div>
        <div class="trip-field-grid">
          <label>Start place / district<select id="tripStart">${districtOptions}</select></label>
          <label>Ending place / district<select id="tripDestination">${districtOptions}</select></label>
          <label>Trip type<select id="tripType"><option>Round Trip</option><option>One Way</option></select></label>
          <label>Place category<select id="tripInterest"><option value="all">All Categories</option>${categoryOptions}</select></label>
          <label>Number of days<input id="tripDays" type="number" min="1" max="14" value="3" /></label>
          <label>Budget style<select id="tripBudget"><option>Simple</option><option>Comfort</option><option>Premium</option></select></label>
          <label>Hotel style<select id="tripHotelStyle"><option>3 Star</option><option>4 Star</option><option>5 Star</option><option>Budget</option></select></label>
          <label>Transport<select id="tripTransport"><option>Private car</option><option>Train + taxi</option><option>Bus + tuk tuk</option><option>Van for family</option></select></label>
          <label>Breakfast plan<select id="tripBreakfast"><option>Early breakfast - 6:30 AM</option><option>Normal breakfast - 7:30 AM</option><option>Late breakfast - 8:30 AM</option><option>Hotel breakfast pack</option></select></label>
          <label>Lunch plan<select id="tripLunch"><option>Local lunch - 12:30 PM</option><option>Quick lunch - 1:00 PM</option><option>Seafood lunch</option><option>Vegetarian lunch</option></select></label>
          <label>Dinner plan<select id="tripDinner"><option>Hotel dinner - 7:30 PM</option><option>Local restaurant dinner</option><option>Street food experience</option><option>Light dinner</option></select></label>
          <label>Food preference<select id="tripFoodType"><option>Sri Lankan local food</option><option>Vegetarian food</option><option>Seafood</option><option>Mild spicy food</option><option>International food</option></select></label>
          <label>Traveler type<select id="tripTraveler"><option>Family</option><option>Couple</option><option>Friends</option><option>Solo tourist</option><option>Students</option></select></label>
        </div>
        <button class="btn primary trip-generate-btn" type="submit">Generate Full Trip Plan</button>
      </form>
      <section class="trip-results" id="tripResults">
        <h2>Trip Preview</h2>
        <p>Select your travel details and tap Generate Full Trip Plan.</p>
        <div class="trip-preview-pills">
          <span>Route</span><span>Food time</span><span>Hotels</span><span>Packing</span><span>Budget</span>
        </div>
      </section>
    </div>
  `);
  document.querySelector("#tripPlannerForm").addEventListener("submit", generateTripPlan);
}

function generateTripPlan(event) {
  event.preventDefault();
  const start = document.querySelector("#tripStart").value;
  const destination = document.querySelector("#tripDestination").value;
  const days = Math.max(1, Number(document.querySelector("#tripDays").value || 1));
  const budget = document.querySelector("#tripBudget").value;
  const type = document.querySelector("#tripType").value;
  const interest = document.querySelector("#tripInterest").value;
  const hotelStyle = document.querySelector("#tripHotelStyle").value;
  const transport = document.querySelector("#tripTransport").value;
  const breakfast = document.querySelector("#tripBreakfast").value;
  const lunch = document.querySelector("#tripLunch").value;
  const dinner = document.querySelector("#tripDinner").value;
  const foodType = document.querySelector("#tripFoodType").value;
  const traveler = document.querySelector("#tripTraveler").value;
  const interestText = interest.toLowerCase();
  const selected = places
    .filter((place) => {
      const categories = categoryParts(place.category).map((value) => value.toLowerCase());
      return place.district === destination
        || place.district === start
        || interest === "all"
        || categories.includes(interestText)
        || String(place.category).toLowerCase().includes(interestText);
    })
    .slice(0, Math.max(6, days * 3));
  const fallback = selected.length ? selected : places.slice(0, Math.max(4, days * 2));
  const hotelSuggestions = hotels
    .filter((hotel) => {
      const district = hotel.district || hotel.location;
      const starLabel = hotelStarLabel(hotel);
      return (district === destination || district === start || hotelStyle === starLabel || hotelStyle === "Budget");
    })
    .slice(0, 3);
  const dayCards = Array.from({ length: days }, (_, index) => {
    const dayPlaces = fallback.slice(index * 3, index * 3 + 3);
    return `<article class="trip-day">
      <strong>Day ${index + 1}</strong>
      <p>${dayPlaces.map((p) => p.name).join(" + ") || "Relax and explore nearby attractions"}</p>
      <div class="trip-meals"><span>${breakfast}</span><span>${lunch}</span><span>${dinner}</span></div>
      <small>${dayPlaces[0] ? `Best visit: ${bestVisitInfo(dayPlaces[0])}` : "Easy local sightseeing and rest time."}</small>
    </article>`;
  }).join("");
  const cost = tripBudgetEstimate(days, budget, hotelStyle, transport);
  const routePlaces = fallback.filter((place) => Number.isFinite(place.lat) && Number.isFinite(place.lng)).slice(0, Math.max(2, days * 2));
  const startPoint = routePlaces[0];
  const endPoint = type === "Round Trip" ? routePlaces[0] : routePlaces[routePlaces.length - 1];
  const routeLink = startPoint && endPoint
    ? `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${startPoint.lat}%2C${startPoint.lng}%3B${endPoint.lat}%2C${endPoint.lng}`
    : "https://www.openstreetmap.org/#map=8/7.8731/80.7718";
  const stopButtons = routePlaces.slice(0, 8).map((place) => `
    <a class="trip-stop-link" href="https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}" target="_blank" rel="noopener">
      <strong>${place.name}</strong>
      <span>${categoryParts(place.category).join(" / ") || place.category} â€¢ ${place.district}</span>
    </a>
  `).join("");
  document.querySelector("#tripResults").innerHTML = `
    <h2>${type}: ${start} to ${destination}</h2>
    <div class="meta trip-meta"><span class="chip">${days} days</span><span class="chip">${budget}</span><span class="chip">${interest}</span><span class="chip">${transport}</span><span class="chip">${traveler}</span></div>
    <a class="btn primary trip-start-btn" href="${routeLink}" target="_blank" rel="noopener">Get Started in OpenStreetMap</a>
    <div class="trip-days">${dayCards}</div>
    <h3>Recommended places</h3>
    <div class="saved-list">${fallback.slice(0, 6).map((p) => `<div>${p.name} - ${p.district}</div>`).join("")}</div>
    <h3>Map stops by category</h3>
    <div class="trip-stop-grid">${stopButtons || "<div class='empty'>No route stops available.</div>"}</div>
    <h3>Hotel suggestions</h3>
    <div class="saved-list">${hotelSuggestions.map((h) => `<div>${h.name} - ${h.location}</div>`).join("") || "<div>Select nearby hotels from the Hotels page.</div>"}</div>
    <div class="trip-advice-grid">
      <article><strong>Food plan</strong><span>${breakfast}. ${lunch}. ${dinner}. Preference: ${foodType}. Try rice curry, hoppers, kottu, seafood and Ceylon tea.</span></article>
      <article><strong>Packing</strong><span>Water, sunscreen, hat, power bank, temple dress, rain cover, medicine and passport copy.</span></article>
      <article><strong>Estimated budget</strong><span>${cost}</span></article>
      <article><strong>Tourist advice</strong><span>Start early, keep emergency contacts, use registered transport and respect temple rules.</span></article>
    </div>
  `;
}

function tripBudgetEstimate(days, budget, hotelStyle, transport) {
  const budgetBase = budget === "Premium" ? 26000 : budget === "Comfort" ? 16000 : 9000;
  const hotelBase = hotelStyle === "5 Star" ? 38000 : hotelStyle === "4 Star" ? 24000 : hotelStyle === "3 Star" ? 15000 : 8000;
  const transportBase = transport.includes("Private") || transport.includes("Van") ? 18000 : transport.includes("Train") ? 9000 : 5500;
  const total = Math.round((budgetBase + hotelBase + transportBase) * days);
  return `Approx. LKR ${total.toLocaleString()} for ${days} day${days > 1 ? "s" : ""}`;
}

function initTripMap(items) {
  initTouristMap("tripMap", items, "place");
  if (!placesMap || !items.length) return;
  const points = items.filter((item) => Number.isFinite(item.lat) && Number.isFinite(item.lng)).map((item) => [item.lat, item.lng]);
  if (placesMap.routeLayer) placesMap.routeLayer.remove();
  if (points.length > 1) {
    placesMap.routeLayer = L.polyline(points, { color: "#16833f", weight: 5, opacity: 0.78, dashArray: "8 10" }).addTo(placesMap);
  }
}

function renderEmergency() {
  const groupedContacts = emergencyContacts.reduce((groups, item) => {
    groups[item.group] = groups[item.group] || [];
    groups[item.group].push(item);
    return groups;
  }, {});
  page(t("emergency"), `
    <h1>${t("emergencyHelp")}</h1>
    <p>For kiosk/touchscreen use, hold the red SOS button for 5 seconds to activate police emergency calling.</p>
    <section class="sos-kiosk-panel">
      <button id="sosHoldButton" class="sos-hold-button" type="button" aria-label="Hold SOS for police emergency">
        <span class="sos-progress" id="sosProgress"></span>
        <strong>SOS</strong>
        <small id="sosHoldText">Hold 5 seconds</small>
      </button>
      <p id="sosStatus" class="sos-status">Touch and hold for emergency activation.</p>
    </section>
    <h2>Emergency Categories</h2>
    <div class="emergency-list">
      ${Object.entries(groupedContacts).map(([group, items]) => `
        <section class="emergency-group-card emergency-tone-${emergencyTone(group)}">
          <h3>${group}</h3>
          ${items.map((item) => `
            <div class="emergency-row emergency-category-card emergency-tone-${emergencyTone(group)}">
              <div><span class="emergency-category">${item.name}</span><h3>${item.number}</h3><p>${item.note}</p></div>
              <a class="btn warning emergency-call-button" href="tel:${item.number}" data-call="${item.number}">Call Now ${item.number}</a>
            </div>
          `).join("")}
        </section>
      `).join("")}
    </div>
  `);
  setupSosHold();
}

function emergencyTone(group = "") {
  const text = String(group).toLowerCase();
  if (text.includes("general")) return "orange";
  if (text.includes("security")) return "red";
  if (text.includes("tourism") || text.includes("safety")) return "green";
  if (text.includes("health")) return "teal";
  if (text.includes("special")) return "blue";
  return "purple";
}

function setupSosHold() {
  const button = document.querySelector("#sosHoldButton");
  const status = document.querySelector("#sosStatus");
  const text = document.querySelector("#sosHoldText");
  const progress = document.querySelector("#sosProgress");
  if (!button || !status || !text || !progress) return;
  let holdTimer = null;
  let tickTimer = null;
  let startTime = 0;
  const reset = () => {
    clearTimeout(holdTimer);
    clearInterval(tickTimer);
    holdTimer = null;
    tickTimer = null;
    progress.style.setProperty("--sos-fill", "0deg");
    text.textContent = "Hold 5 seconds";
    status.textContent = "Touch and hold for emergency activation.";
    button.classList.remove("holding");
  };
  const activate = () => {
    clearInterval(tickTimer);
    progress.style.setProperty("--sos-fill", "360deg");
    text.textContent = "Emergency ready";
    status.textContent = "Emergency activated. Calling Police 119...";
    if (confirm("Emergency SOS activated. Call Police 119 now?")) {
      window.location.href = "tel:119";
    }
    setTimeout(reset, 900);
  };
  const start = (event) => {
    event.preventDefault();
    if (holdTimer) return;
    startTime = Date.now();
    button.classList.add("holding");
    status.textContent = "Keep holding for emergency activation.";
    tickTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const percent = Math.min(elapsed / 5000, 1);
      progress.style.setProperty("--sos-fill", `${Math.round(percent * 360)}deg`);
      text.textContent = `${Math.max(1, Math.ceil((5000 - elapsed) / 1000))}s remaining`;
    }, 80);
    holdTimer = setTimeout(activate, 5000);
  };
  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", reset);
  button.addEventListener("pointerleave", reset);
  button.addEventListener("pointercancel", reset);
}

function renderLogin() {
  const user = sessionUser();
  if (user) {
    navigate("/dashboard/");
    return;
  }
  page(t("loginTitle"), `
    <section class="login-shell">
      <div class="login-welcome">
        <img src="/assets/sri-lankan-travel-explorer-logo-clear.png" alt="Sri Lankan Travel Explorer" />
        <span class="eyebrow">Tourist Account</span>
        <h1>Welcome Back</h1>
        <p>Create an account or login to save favorite places, hotels, trip plans, emergency contacts, and recent searches on this kiosk.</p>
        <div class="login-benefits">
          <span>Saved places</span><span>Trip planner</span><span>Hotel choices</span><span>Emergency contacts</span>
        </div>
      </div>
      <div class="form-card login-card">
        <div class="login-tabs" role="tablist" aria-label="Account mode">
          <button class="active" type="button" data-auth-mode="login">Login</button>
          <button type="button" data-auth-mode="register">Create Account</button>
        </div>
        <h2 id="authTitle">Login to your account</h2>
        <p id="authSubtitle">Use your email and password to open your travel dashboard.</p>
        <form id="loginForm">
          <div id="registerFields" class="register-fields" hidden>
            <input id="fullName" type="text" placeholder="Full name" />
            <input id="country" type="text" placeholder="Country" />
          </div>
          <input id="email" type="email" placeholder="Email" required />
          <input id="password" type="password" placeholder="Password" required />
          <input id="confirmPassword" type="password" placeholder="Confirm password" hidden />
          <button class="btn primary login-submit" type="submit">Login</button>
          <p class="message" id="loginMessage"></p>
        </form>
        <p class="login-note">Demo version stores accounts safely in this browser localStorage only.</p>
      </div>
    </section>
  `);
  let authMode = "login";
  const setAuthMode = (mode) => {
    authMode = mode;
    document.querySelectorAll("[data-auth-mode]").forEach((button) => button.classList.toggle("active", button.dataset.authMode === mode));
    document.querySelector("#registerFields").hidden = mode !== "register";
    document.querySelector("#confirmPassword").hidden = mode !== "register";
    document.querySelector("#authTitle").textContent = mode === "register" ? "Create New Account" : "Login to your account";
    document.querySelector("#authSubtitle").textContent = mode === "register" ? "Register once, then login anytime on this kiosk browser." : "Use your email and password to open your travel dashboard.";
    document.querySelector(".login-submit").textContent = mode === "register" ? "Create Account" : "Login";
    document.querySelector("#loginMessage").textContent = "";
  };
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
  });
  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirmPassword").value;
    const fullName = document.querySelector("#fullName").value.trim();
    const country = document.querySelector("#country").value.trim();
    const msg = document.querySelector("#loginMessage");
    if (!email || password.length < 6) {
      msg.className = "message error";
      msg.textContent = "Enter a valid email and a password with at least 6 characters.";
      return;
    }
    const accounts = saved("touristAccounts");
    const existing = accounts.find((account) => account.email.toLowerCase() === email.toLowerCase());
    if (authMode === "register") {
      if (!fullName || !country) {
        msg.className = "message error";
        msg.textContent = "Enter full name and country to create an account.";
        return;
      }
      if (password !== confirmPassword) {
        msg.className = "message error";
        msg.textContent = "Passwords do not match.";
        return;
      }
      if (existing) {
        msg.className = "message error";
        msg.textContent = "This account already exists. Please login.";
        setAuthMode("login");
        return;
      }
      const account = { email, password, name: fullName, country, createdAt: new Date().toISOString() };
      save("touristAccounts", [...accounts, account]);
      setSessionUser({ email, name: fullName, country, loggedInAt: new Date().toISOString() });
      msg.className = "message success";
      msg.textContent = "Account created. Opening dashboard...";
      setTimeout(() => navigate("/dashboard/"), 500);
      return;
    }
    if (!existing || existing.password !== password) {
      msg.className = "message error";
      msg.textContent = "Account not found or password is wrong. Create a new account first.";
      return;
    }
    setSessionUser({ email, name: existing.name, country: existing.country, loggedInAt: new Date().toISOString() });
    msg.className = "message success";
    msg.textContent = "Login success. Opening dashboard...";
    setTimeout(() => navigate("/dashboard/"), 500);
  });
}

function renderDashboard() {
  const user = sessionUser();
  if (!user) {
    page("Dashboard", `
      <div class="form-card">
        <h1>Login Required</h1>
        <p>Please login to access your protected tourist dashboard.</p>
        <a class="btn primary" href="/login/" data-link>Go to Login</a>
      </div>
    `);
    return;
  }
  page(t("dashboard"), `
    <h1>${t("dashboard")}</h1>
    <p>Profile, saved places, saved hotels, and recent searches are stored in this browser.</p>
    <div class="dashboard-grid">
      <section class="dashboard-panel">
        <h2>User Profile</h2>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Login time:</strong> ${new Date(user.loggedInAt).toLocaleString()}</p>
        <button class="btn warning" id="logoutButton" type="button">${t("logout")}</button>
      </section>
      <section class="dashboard-panel">
        <h2>Saved Places</h2>
        <div class="saved-list">${saved("savedPlaces").map((id) => places.find((p) => p.id === id)).filter(Boolean).map((p) => `<div>${p.name} - ${p.district}</div>`).join("") || "<div>No saved places yet.</div>"}</div>
        <h2>Saved Hotels</h2>
        <div class="saved-list">${saved("savedHotels").map((id) => hotels.find((h) => h.id === id)).filter(Boolean).map((h) => `<div>${h.name} - ${h.location}</div>`).join("") || "<div>No saved hotels yet.</div>"}</div>
        <h2>Recent Searches</h2>
        <div class="saved-list">${saved("recentSearches").slice(-5).reverse().map((s) => `<div>${s}</div>`).join("") || "<div>No recent searches yet.</div>"}</div>
      </section>
    </div>
  `);
  document.querySelector("#logoutButton").addEventListener("click", () => {
    setSessionUser(null);
    showToast("Logged out");
    navigate("/");
  });
}

function getEmergencyLocation() {
  const box = document.querySelector("#locationText");
  if (!navigator.geolocation) {
    box.textContent = "Geolocation is not supported on this browser.";
    return;
  }
  box.textContent = "Getting your location...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      const link = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;
      box.innerHTML = `Latitude: ${latitude.toFixed(5)}<br>Longitude: ${longitude.toFixed(5)}<br>Accuracy: ${Math.round(accuracy)}m<br><a href="${link}" target="_blank" rel="noopener">Open in OpenStreetMap</a>`;
      localStorage.setItem("lastEmergencyLocation", `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
    },
    () => { box.textContent = "Location permission denied or unavailable."; }
  );
}

async function copyEmergencyMessage() {
  const location = localStorage.getItem("lastEmergencyLocation") || "Location not captured yet";
  const message = `Emergency Alert! I may need assistance. My current location: ${location}. Sent from Sri Lankan Tourist Map.`;
  await navigator.clipboard?.writeText(message);
  showToast("Emergency message copied");
}

function openOsm(place) {
  window.open(`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}`, "_blank", "noopener");
}

function bindGlobalClicks() {
  document.body.addEventListener("click", (event) => {
    const link = event.target.closest("[data-link]");
    if (link) {
      event.preventDefault();
      closeMenu();
      navigate(new URL(link.href).pathname);
      return;
    }
    const favorite = event.target.closest("[data-favorite-id]");
    if (favorite) {
      const type = favorite.dataset.favoriteType;
      const key = type === "hotel" ? "savedHotels" : "savedPlaces";
      const id = favorite.dataset.favoriteId;
      const list = new Set(saved(key));
      const willSave = !list.has(id);
      if (willSave) list.add(id);
      else list.delete(id);
      save(key, [...list]);
      favorite.classList.toggle("active", willSave);
      favorite.setAttribute("aria-pressed", String(willSave));
      favorite.setAttribute("aria-label", willSave ? "Favorited" : "Favorite");
      favorite.querySelector("span").textContent = willSave ? "♥" : "♡";
      favorite.querySelector("strong").textContent = willSave ? "Favorited" : "Favorite";
      showToast(willSave ? "Added to favorites" : "Removed from favorites");
      if (location.pathname.replace(/\/?$/, "/") === "/favorites/") renderFavorites();
      return;
    }
    const savePlace = event.target.closest("[data-save-place]");
    if (savePlace) {
      const list = new Set(saved("savedPlaces"));
      list.add(savePlace.dataset.savePlace);
      save("savedPlaces", [...list]);
      showToast("Place saved");
      return;
    }
    const saveHotel = event.target.closest("[data-save-hotel]");
    if (saveHotel) {
      const list = new Set(saved("savedHotels"));
      list.add(saveHotel.dataset.saveHotel);
      save("savedHotels", [...list]);
      showToast("Hotel saved");
      return;
    }
    const mapPlace = event.target.closest("[data-map-place]");
    if (mapPlace) {
      const place = places.find((p) => p.id === mapPlace.dataset.mapPlace);
      if (place) showMapDetail(mapItemFor(place, "place"));
      return;
    }
    const mapHotel = event.target.closest("[data-map-hotel]");
    if (mapHotel) {
      const hotel = hotels.find((h) => h.id === mapHotel.dataset.mapHotel);
      if (hotel) showMapDetail(mapItemFor(hotel, "hotel"));
      return;
    }
    const placeDetail = event.target.closest("[data-place-detail]");
    if (placeDetail && !event.target.closest("button,a")) {
      const place = places.find((p) => p.id === placeDetail.dataset.placeDetail);
      if (place) navigate(`/places/${place.id}/`);
      return;
    }
    const hotelDetail = event.target.closest("[data-hotel-detail]");
    if (hotelDetail && !event.target.closest("button,a")) {
      const hotel = hotels.find((h) => h.id === hotelDetail.dataset.hotelDetail);
      if (hotel) navigate(`/hotels/${hotel.id}/`);
      return;
    }
    const bookHotel = event.target.closest("[data-book-hotel]");
    if (bookHotel) {
      const hotel = hotels.find((h) => h.id === bookHotel.dataset.bookHotel);
      showToast(`Booking request ready for ${hotel?.name || "hotel"}`);
      return;
    }
    const call = event.target.closest("[data-call]");
    if (call && !confirm(`Call ${call.dataset.call}?`)) {
      event.preventDefault();
    }
  });
}

function renderRoute() {
  closeMenu();
  const path = location.pathname.endsWith("/") ? location.pathname : `${location.pathname}/`;
  placesMap = null;
  mapInstances = {};
  mapDataInstances = {};
  const detailMatch = path.match(/^\/(places|hotels)\/([^/]+)\/$/);
  if (detailMatch) {
    if (detailMatch[1] === "places") renderPlaceDetail(decodeURIComponent(detailMatch[2]));
    else renderHotelDetail(decodeURIComponent(detailMatch[2]));
  } else {
    const renderer = routes[path] || routes["/"];
    renderer();
  }
  updateAuthNav();
  document.querySelectorAll(".nav a").forEach((item) => {
    const navPath = new URL(item.href).pathname;
    const activeDetail = (path.startsWith("/places/") && navPath === "/places/") || (path.startsWith("/hotels/") && navPath === "/hotels/");
    item.classList.toggle("active", navPath === path || activeDetail || (path === "/" && navPath === "/"));
  });
}

function hideSplash() {
  document.querySelector("#appSplash")?.classList.add("is-hidden");
}

let leafletRefreshed = false;
window.refreshLeafletMaps = () => {
  if (window.L && !leafletRefreshed) {
    leafletRefreshed = true;
    renderRoute();
  }
};

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
languageSelects.forEach((select) => {
  select.addEventListener("change", () => {
    currentLanguage = select.value;
    localStorage.setItem("touristLanguage", currentLanguage);
    renderRoute();
  });
});
themeToggle?.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});
window.addEventListener("popstate", renderRoute);
bindGlobalClicks();
applyTheme(currentTheme);
applyLanguage(currentLanguage);
updateAuthNav();
routes["/"] = renderHomeKiosk;
renderRoute();
setTimeout(hideSplash, 4800);
window.addEventListener("load", () => setTimeout(hideSplash, 4800));

