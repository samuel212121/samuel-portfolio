// Your settings: phone, email, the industries and their colours.
// ---- Edit these two lines ----
const CONTACT_EMAIL = ""; // add your email here to show the email buttons
const WHATSAPP = "251988133678"; // 0988133678 in international format
// ------------------------------

const INDUSTRIES = [
 {slug:"corporate",label:"Corporate",theme:{bg:"#0E1726",fg:"#EAF0FA",accent:"#3D7BFF",font:"'Space Grotesk'"},
  tag:"Win the tender before the meeting",
  problem:"Buyers judge your company in ten seconds, and your website is the first thing they check.",
  build:["Company profile and services pages","Team, projects and client references","Downloadable brochures and quote requests"]},
 {slug:"school",label:"School",theme:{bg:"#FFF4D6",fg:"#1B2A41",accent:"#E8590C",font:"'Nunito'"},
  tag:"Parents choose faster when they can see the school",
  problem:"Parents compare schools online first, and most school sites hide the fees, the dates and the form.",
  build:["Admissions and fees pages","News, events and calendar","Parent portal and results access"]},
 {slug:"health",label:"Health",theme:{bg:"#E9F5F2",fg:"#10322E",accent:"#0E9F8E",font:"'DM Sans'"},
  tag:"Patients find you and book without calling",
  problem:"Patients search for a clinic, find nothing clear, and walk into the next one.",
  build:["Services and doctor profiles","Online appointment booking","Location, hours and Google Maps listing"]},
 {slug:"furniture",label:"Furniture",theme:{bg:"#1C1713",fg:"#EFE6D8",accent:"#C9A66B",font:"'Cormorant Garamond'"},
  tag:"Every piece looks as good online as in the showroom",
  problem:"Your furniture is beautiful, but photos in a chat thread do not sell a full room.",
  build:["Product catalogue with large galleries","Custom order request form","Order tracking and delivery updates"]},
 {slug:"restaurant",label:"Restaurant",theme:{bg:"#1A0F0A",fg:"#F6E9DA",accent:"#FF4A1C",font:"'Fraunces'"},
  tag:"Your restaurant gets found and booked",
  problem:"Guests can’t find your menu or book a table, so they choose the place that shows both.",
  build:["Menu pages that load fast on any phone","Online table booking","Google Maps listing and reviews"]},
 {slug:"cars",label:"Car Sales",theme:{bg:"#0A0A0C",fg:"#F2F2F2",accent:"#E5FF3D",font:"'Unbounded'"},
  tag:"Every car gets its own page that sells",
  problem:"Buyers scroll past listings with poor photos and no price, then call the dealer who shows everything.",
  build:["Inventory pages with filters","Enquiry and test-drive booking","Financing and trade-in forms"]},
 {slug:"backend",label:"Backend Systems",theme:{bg:"#07100C",fg:"#CFFFE3",accent:"#3DFF8F",font:"'JetBrains Mono'"},
  tag:"The engine behind your business",
  problem:"Orders, payments and customers live in spreadsheets and chat apps, and things get lost.",
  build:["APIs and login","Dashboards and admin panels","Payments, booking and CMS"]},
 {slug:"other",label:"Something else",theme:{bg:"#F4EFE6",fg:"#0B0B0F",accent:"#FF4A1C",font:"'Anton'"},
  tag:"Tell me what you do",
  problem:"Your business does not fit a template, so your website should not be one either.",
  build:["A site planned around your customers","Custom features for how you work","A clear next step on every page"]}
];
const INCLUDED=["Content","Structure","Design","Code","SEO"];
