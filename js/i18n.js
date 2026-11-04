// All visitor-facing text, in English (I18N.en) and Amharic (I18N.am / AM).
// ===== Language: English / Amharic =====
let LANG=document.documentElement.lang==="am"?"am":"en";
const I18N={
en:{
 title:"Samuel · Web developer for businesses that want to be remembered",
 meta:"I build your complete website so customers can find you, trust you and contact you. Pick your business and see the website I would build for you.",
 logo:"SAMUEL.",navServices:"Services",navWork:"Work",contact:"Contact",dark:"Dark",light:"Light",
 swLight:"Switch to light mode",swDark:"Switch to dark mode",langAria:"Switch language to Amharic",
 w0:"Samuel · Web developer · Addis Ababa & worldwide",w1:"Your business",w2:"open online.",
 w3:"I build your full website: words, design, code and Google visibility.",
 pull:"Cut the ribbon to start",pullTouch:"Tap the ribbon to start",skip:"Skip intro",scroll:"Scroll ↓",again:"↺ Watch the eagle again",
 s2a:"Ribbon cut. You’re open for business.",s2b:"Pick your business and see the website I’d build for you.",
 h1aria:"Most websites look the same. Yours shouldn’t.",l1:"Most websites look",same:"THE SAME",l2:"YOURS",l3:"shouldn’t.",
 pnote:"Your competitors look alike. Be the orange one.",pawn:"YOUR BUSINESS",
 sub1:"I’m Samuel, a web developer in Addis Ababa, working with clients worldwide.",
 sub2:"I build your complete website so customers can find you, trust you and contact you.",
 hcall:"Call Samuel",hwa:"WhatsApp",hwork:"See my work",
 prompt:"Tap your business type to see your website.",keyhint:"Each key opens the website I’d build for that business.",
 unlock:"Unlock →",unlockAria:"Open the website for",kc:"Open",
 st1:"Tell me about your business",st2:"I build everything",st3:"Customers find and contact you",
 svSmall:"Everything for your website",svBig:"What I do",talk:"Talk to Samuel",
 mk:"They call him",mwBack:"Samuel",mwFront:"Builds",sr:"They call him Samuel. Samuel builds websites.",
 mtag:"Web developer · Addis Ababa · Worldwide",mhint:"tap the photo to flip it",
 mfoot:"I build the whole website: content, structure, design, code and SEO.",callS:"Call Samuel",seeWork:"See my work",
 bSmall:"Ready? Tell me",bBig:"Your brief",
 foot1:"Samuel · Web developer, Addis Ababa · worldwide",footCall:"Call 0988133678",
 pTitle:"Let’s talk.",pCall:"Call now",pWa:"WhatsApp",pCopy:"Copy number",pCopied:"Copied",pFail:"Copy failed",
 pForm:"Prefer to write? Send a message",sndOn:"Key sounds: on",sndOff:"Key sounds: off",
 pfName:"Your name",pfBiz:"Business type",pfNeed:"What do you need?",pfSend:"Send on WhatsApp",pfEmail:"Send by email",pClose:"Close",
 waHi:"Hi Samuel, I saw your portfolio. ",dot:".",
 workT:"My Work",workS:"Sample projects. Drag to explore, tap one to preview.",hire:"Hire me",back:"← Back",allKeys:"← All keys",
 getStarted:"Get started",visit:"Visit site ↗",soon:"Link coming soon",startLike:"Start one like this",
 blurb:"A sample project. Your real work and link replace this card.",projectWord:"Project",
 websitesFor:"Websites for",build:"What I build",get:"What you get",inc:["Content","Structure","Design","Code","SEO"],
 note:"Example scene. Yours gets its own colours, words and photos.",replay:"↺ tap to replay",
 callBtn:"Call Samuel",waBtn:"WhatsApp",emailBtn:"Email Samuel",
 ding:"ding!",growth:"Your growth",priceA:"YOUR",priceB:"PRICE",shape:"your idea, your shape",
 step:"Step",of:"of",q1:"What business do you run?",q2:"What do you want the website to do first?",q3:"When do you want to launch?",
 goals:[["Get me found","get found on Google"],["Get me bookings","get bookings"],["Sell online","sell online"],["Run my operations","run my operations"]],
 when:[["This month","this month"],["In 1 to 3 months","in 1 to 3 months"],["Just exploring","no fixed date"]],
 briefT:"Your brief",briefMsg:(b,g,w)=>"Hi Samuel, I run a "+b+" business. I want a website to "+g+". Launch: "+w+".",
 briefSubj:"Website brief: ",formMsg:(n,b,m)=>"Hi Samuel, I’m "+n+". I run a "+b+" business. "+m,
 formSubj:"Website enquiry from ",sendWa:"Send on WhatsApp",sendMail:"Send by email",again2:"Start again",
 serv:[
  {t:"Websites that get found",p:"Complete websites for your business, planned around what your customers ask first and fast on any phone.",c:["Company sites","Landing pages","Booking pages"],call:"I want a website that gets found",b:"Get my website"},
  {t:"Content & SEO",p:"Words written for your customers, and the setup Google needs to show your business to them.",c:["Page copy","Titles and descriptions","Google Maps listing"],call:"I need content and SEO",b:"Get found on Google"},
  {t:"Backend systems",p:"The engine behind the site: bookings, logins, payments and the dashboards your team uses every day.",c:["APIs and login","Admin panels","Payments"],call:"I need a backend system",b:"Plan my system"},
  {t:"Design & code",p:"A look that belongs to your business, written as clean code by hand, not a template with your logo on it.",c:["Brand-fit design","Motion and detail","Mobile first"],call:"I want a custom design and code",b:"Start my design"}
 ]
},
am:{
 title:"ሳሙኤል · ለሚታወሱ ንግዶች የድረ-ገጽ ገንቢ",
 meta:"ደንበኞች እንዲያገኙዎት፣ እንዲያምኑዎት እና እንዲያነጋግሩዎት ሙሉ ድረ-ገጽዎን እሠራለሁ። የንግድዎን አይነት ይምረጡ፤ ለእርስዎ የምሠራውን ድረ-ገጽ ይመልከቱ።",
 logo:"ሳሙኤል.",navServices:"አገልግሎቶች",navWork:"ስራዎች",contact:"ያግኙኝ",dark:"ጨለማ",light:"ብርሃን",
 swLight:"ወደ ብርሃን ገጽታ ቀይር",swDark:"ወደ ጨለማ ገጽታ ቀይር",langAria:"ቋንቋውን ወደ እንግሊዝኛ ቀይር",
 w0:"ሳሙኤል · የድረ-ገጽ ገንቢ · አዲስ አበባ እና በመላው ዓለም",w1:"ንግድዎን",w2:"ኦንላይን ይክፈቱ።",
 w3:"ሙሉ ድረ-ገጽዎን እሠራለሁ፦ ጽሑፍ፣ ዲዛይን፣ ኮድ እና በጉግል ላይ መታየት።",
 pull:"ሪባኑን ቆርጠው ይጀምሩ",pullTouch:"ለመጀመር ሪባኑን ይንኩ",skip:"መግቢያውን ዝለል",scroll:"ወደ ታች ↓",again:"↺ ንስሩን እንደገና ተመልከት",
 s2a:"ሪባኑ ተቆርጧል። ንግድዎ ተከፍቷል።",s2b:"የንግድዎን አይነት ይምረጡ፤ ለእርስዎ የምሠራውን ድረ-ገጽ ይመልከቱ።",
 h1aria:"አብዛኞቹ ድረ-ገጾች አንድ አይነት ናቸው። የእርስዎ ግን እንደዚያ አይሁን።",l1:"አብዛኞቹ ድረ-ገጾች",same:"አንድ አይነት ናቸው",l2:"የእርስዎ",l3:"ግን እንደዚያ አይሁን።",
 pnote:"ተወዳዳሪዎችዎ ሁሉም ተመሳሳይ ናቸው። እርስዎ ብርቱካናማው ይሁኑ።",pawn:"ንግድዎ",
 sub1:"እኔ ሳሙኤል ነኝ፤ በአዲስ አበባ የምኖር የድረ-ገጽ ገንቢ ነኝ፤ ከመላው ዓለም ደንበኞች ጋር እሠራለሁ።",
 sub2:"ደንበኞች እንዲያገኙዎት፣ እንዲያምኑዎት እና እንዲያነጋግሩዎት ሙሉ ድረ-ገጽዎን እሠራለሁ።",
 hcall:"ሳሙኤልን ይደውሉ",hwa:"ዋትስአፕ",hwork:"ስራዎቼን ይመልከቱ",
 prompt:"የንግድዎን አይነት ይንኩ፤ ድረ-ገጽዎን ይመልከቱ።",keyhint:"እያንዳንዱ ቁልፍ ለዚያ ንግድ የምሠራውን ድረ-ገጽ ይከፍታል።",
 unlock:"ክፈት →",unlockAria:"ድረ-ገጹን ክፈት፦",kc:"ክፈት",
 st1:"ስለ ንግድዎ ይንገሩኝ",st2:"ሁሉንም እኔ እሠራለሁ",st3:"ደንበኞች ያገኙዎታል፤ ያነጋግሩዎታል",
 svSmall:"ለድረ-ገጽዎ የሚያስፈልግ ሁሉ",svBig:"የምሠራው",talk:"ሳሙኤልን ያነጋግሩ",
 mk:"ሰዎች ይሉታል",mwBack:"ሳሙኤል",mwFront:"ይሠራል",sr:"ሰዎች ሳሙኤል ይሉታል። ሳሙኤል ድረ-ገጾችን ይሠራል።",
 mtag:"የድረ-ገጽ ገንቢ · አዲስ አበባ · በመላው ዓለም",mhint:"ፎቶውን ለመገልበጥ ይንኩ",
 mfoot:"ሙሉውን ድረ-ገጽ እሠራለሁ፦ ይዘት፣ አወቃቀር፣ ዲዛይን፣ ኮድ እና SEO።",callS:"ሳሙኤልን ይደውሉ",seeWork:"ስራዎቼን ይመልከቱ",
 bSmall:"ዝግጁ ነዎት? ይንገሩኝ",bBig:"የእርስዎ ፍላጎት",
 foot1:"ሳሙኤል · የድረ-ገጽ ገንቢ፣ አዲስ አበባ · በመላው ዓለም",footCall:"ይደውሉ 0988133678",
 pTitle:"እንነጋገር።",pCall:"አሁን ይደውሉ",pWa:"ዋትስአፕ",pCopy:"ቁጥሩን ቅዳ",pCopied:"ተቀድቷል",pFail:"መቅዳት አልተቻለም",
 pForm:"መጻፍ ይመርጣሉ? መልእክት ይላኩ",sndOn:"የቁልፍ ድምፅ፦ በርቷል",sndOff:"የቁልፍ ድምፅ፦ ጠፍቷል",
 pfName:"ስምዎ",pfBiz:"የንግድ አይነት",pfNeed:"ምን ይፈልጋሉ?",pfSend:"በዋትስአፕ ላክ",pfEmail:"በኢሜይል ላክ",pClose:"ዝጋ",
 waHi:"ሰላም ሳሙኤል፣ ፖርትፎሊዮዎን አይቻለሁ። ",dot:"።",
 workT:"ስራዎቼ",workS:"ናሙና ፕሮጀክቶች። ለማሰስ ይጎትቱ፤ ለማየት አንዱን ይንኩ።",hire:"ቅጠሩኝ",back:"← ተመለስ",allKeys:"← ሁሉም ቁልፎች",
 getStarted:"ጀምር",visit:"ድረ-ገጹን ጎብኝ ↗",soon:"ሊንኩ በቅርቡ ይመጣል",startLike:"እንደዚህ አንድ ጀምር",
 blurb:"ይህ ናሙና ፕሮጀክት ነው። እውነተኛ ስራዬ እና ሊንኩ ይህን ካርድ ይተካሉ።",projectWord:"ፕሮጀክት",
 websitesFor:"ድረ-ገጾች ለ",build:"የምሠራው",get:"የሚያገኙት",inc:["ይዘት","አወቃቀር","ዲዛይን","ኮድ","SEO"],
 note:"ናሙና ትዕይንት። የእርስዎ የራሱ ቀለም፣ ቃላት እና ፎቶ ይኖረዋል።",replay:"↺ እንደገና ለማየት ይንኩ",
 callBtn:"ሳሙኤልን ይደውሉ",waBtn:"ዋትስአፕ",emailBtn:"ኢሜይል ይላኩ",
 ding:"ዲንግ!",growth:"እድገትዎ",priceA:"የእርስዎ",priceB:"ዋጋ",shape:"ሀሳብዎ፣ ቅርጽዎ",
 step:"ደረጃ",of:"ከ",q1:"ምን ዓይነት ንግድ አለዎት?",q2:"ድረ-ገጹ መጀመሪያ ምን እንዲያደርግ ይፈልጋሉ?",q3:"መቼ ማስጀመር ይፈልጋሉ?",
 goals:[["እንዲታወቅ","በጉግል እንዲገኝ ማድረግ"],["ቀጠሮ እንዲቀበል","ቀጠሮ እና ቦታ ማስያዝ እንዲቀበል ማድረግ"],["በኦንላይን እንዲሸጥ","በኦንላይን እንዲሸጥ ማድረግ"],["ሥራዬን እንዲያስተዳድር","ሥራዬን እንዲያስተዳድር ማድረግ"]],
 when:[["በዚህ ወር","በዚህ ወር"],["ከ1 እስከ 3 ወር ውስጥ","ከ1 እስከ 3 ወር ውስጥ"],["እስካሁን እየፈለግሁ ነው","የተወሰነ ቀን የለም"]],
 briefT:"የእርስዎ ፍላጎት",briefMsg:(b,g,w)=>"ሰላም ሳሙኤል፣ የ"+b+" ንግድ አለኝ። ድረ-ገጹ "+g+" እፈልጋለሁ። የማስጀመሪያ ጊዜ፦ "+w+"።",
 briefSubj:"የድረ-ገጽ ፍላጎት፦ ",formMsg:(n,b,m)=>"ሰላም ሳሙኤል፣ እኔ "+n+" ነኝ። የ"+b+" ንግድ አለኝ። "+m,
 formSubj:"የድረ-ገጽ ጥያቄ ከ",sendWa:"በዋትስአፕ ላክ",sendMail:"በኢሜይል ላክ",again2:"እንደገና ጀምር",
 serv:[
  {t:"የሚገኙ ድረ-ገጾች",p:"ለንግድዎ የተሟሉ ድረ-ገጾች፤ ደንበኞችዎ መጀመሪያ በሚጠይቁት ዙሪያ የታቀዱ እና በማንኛውም ስልክ ፈጣን።",c:["የድርጅት ድረ-ገጾች","ማረፊያ ገጾች","ቦታ ማስያዣ ገጾች"],call:"I want a website that gets found",b:"ድረ-ገጼን ይሥሩልኝ"},
  {t:"ይዘት እና SEO",p:"ለደንበኞችዎ የተጻፉ ቃላት፣ እና ጉግል ንግድዎን ለእነሱ እንዲያሳይ የሚያስፈልግ ዝግጅት።",c:["የገጽ ጽሑፍ","ርዕሶች እና መግለጫዎች","የጉግል ማፕስ ዝርዝር"],call:"I need content and SEO",b:"በጉግል ላይ ልገኝ"},
  {t:"የጀርባ ሲስተሞች",p:"ከድረ-ገጹ ጀርባ ያለው ሞተር፦ ቦታ ማስያዣዎች፣ መግቢያዎች፣ ክፍያዎች እና ቡድንዎ በየቀኑ የሚጠቀምባቸው ዳሽቦርዶች።",c:["ኤፒአይ እና መግቢያ","የአስተዳዳሪ ፓነሎች","ክፍያዎች"],call:"I need a backend system",b:"ሲስተሜን ያቅዱልኝ"},
  {t:"ዲዛይን እና ኮድ",p:"የንግድዎ የሆነ ገጽታ፣ በእጅ በንጹህ ኮድ የተጻፈ፤ አርማዎ የተለጠፈበት ቅጽ አይደለም።",c:["ለምልክትዎ የሚስማማ ዲዛይን","እንቅስቃሴ እና ዝርዝር","መጀመሪያ ለሞባይል"],call:"I want a custom design and code",b:"ዲዛይኔን ይጀምሩ"}
 ]
}
};
const tr=k=>{const v=I18N[LANG][k];return v!==undefined?v:I18N.en[k]};
const AM={
 ind:{
  corporate:{label:"ድርጅት",tag:"ስብሰባው ሳይጀመር ጨረታውን ያሸንፉ",problem:"ገዢዎች ድርጅትዎን በአስር ሰከንድ ውስጥ ይገመግማሉ፤ ድረ-ገጽዎ ደግሞ የሚያዩት የመጀመሪያው ነገር ነው።",build:["የድርጅት መገለጫ እና የአገልግሎት ገጾች","ቡድን፣ ፕሮጀክቶች እና የደንበኛ ማጣቀሻዎች","የሚወርዱ ብሮሹሮች እና የዋጋ ጥያቄዎች"]},
  school:{label:"ትምህርት ቤት",tag:"ወላጆች ትምህርት ቤቱን ሲያዩ በፍጥነት ይወስናሉ",problem:"ወላጆች መጀመሪያ ትምህርት ቤቶችን በኦንላይን ያወዳድራሉ፤ አብዛኞቹ የትምህርት ቤት ድረ-ገጾች ግን ክፍያውን፣ ቀኖቹን እና ማመልከቻውን ይደብቃሉ።",build:["የምዝገባ እና የክፍያ ገጾች","ዜና፣ ዝግጅቶች እና የቀን መቁጠሪያ","የወላጆች ፖርታል እና የውጤት መመልከቻ"]},
  health:{label:"ጤና",tag:"ታካሚዎች ያገኙዎታል፤ ሳይደውሉ ቀጠሮ ይይዛሉ",problem:"ታካሚዎች ክሊኒክ ይፈልጋሉ፤ ግልጽ መረጃ ሳያገኙ ወደ ሌላው ይሄዳሉ።",build:["የአገልግሎት እና የሐኪም መገለጫዎች","የኦንላይን ቀጠሮ መያዣ","አድራሻ፣ የስራ ሰዓት እና የጉግል ማፕስ ዝርዝር"]},
  furniture:{label:"የቤት እቃ",tag:"እያንዳንዱ እቃ በኦንላይን እንደ ማሳያ ክፍሉ ያማረ ሆኖ ይታያል",problem:"የቤት እቃዎችዎ ያምራሉ፤ ነገር ግን በቻት የተላኩ ፎቶዎች ሙሉ ክፍልን አይሸጡም።",build:["ትላልቅ የፎቶ ማሳያዎች ያሉት የምርት ካታሎግ","ብጁ ትዕዛዝ መጠየቂያ ቅጽ","የትዕዛዝ ክትትል እና የመላኪያ ዝማኔዎች"]},
  restaurant:{label:"ሬስቶራንት",tag:"ሬስቶራንትዎ ይገኛል፤ ቦታም ይያዝበታል",problem:"እንግዶች ምናሌዎን ማግኘት ወይም ጠረጴዛ መያዝ አይችሉም፤ ስለዚህ ሁለቱንም የሚያሳየውን ቦታ ይመርጣሉ።",build:["በማንኛውም ስልክ በፍጥነት የሚከፈቱ የምናሌ ገጾች","የኦንላይን ጠረጴዛ ማስያዣ","የጉግል ማፕስ ዝርዝር እና ግምገማዎች"]},
  cars:{label:"የመኪና ሽያጭ",tag:"እያንዳንዱ መኪና የሚሸጥ የራሱ ገጽ አለው",problem:"ገዢዎች ደካማ ፎቶ እና ዋጋ የሌላቸውን ዝርዝሮች ያልፋሉ፤ ከዚያም ሁሉንም የሚያሳየውን ሻጭ ይደውላሉ።",build:["ማጣሪያ ያላቸው የመኪና ገጾች","ጥያቄ እና የሙከራ ጉዞ ማስያዣ","የፋይናንስ እና የመኪና ልውውጥ ቅጾች"]},
  backend:{label:"የጀርባ ሲስተሞች",tag:"ከንግድዎ ጀርባ ያለው ሞተር",problem:"ትዕዛዞች፣ ክፍያዎች እና ደንበኞች በስፕሬድሺት እና በቻት መተግበሪያዎች ውስጥ ይቀመጣሉ፤ ነገሮችም ይጠፋሉ።",build:["ኤፒአይ እና መግቢያ","ዳሽቦርዶች እና የአስተዳዳሪ ፓነሎች","ክፍያ፣ ቦታ ማስያዣ እና የይዘት አስተዳደር"]},
  other:{label:"ሌላ",tag:"ምን እንደሚሰሩ ይንገሩኝ",problem:"ንግድዎ ከአንድ ቅጽ ጋር አይስማማም፤ ስለዚህ ድረ-ገጽዎም ቅጽ መሆን የለበትም።",build:["በደንበኞችዎ ዙሪያ የታቀደ ድረ-ገጽ","እርስዎ በሚሰሩበት መንገድ የተበጁ ልዩ ገጽታዎች","በእያንዳንዱ ገጽ ላይ ግልጽ ቀጣይ እርምጃ"]}
 },
 content:{
  furniture:{lede:"ገዢዎች እያንዳንዱን እቃ የሚያዩበት እና ብጁ ትዕዛዝ የሚልኩበት የቤት እቃ ድረ-ገጽ።",h:"እያንዳንዱ እቃ በኦንላይን እንደ ማሳያ ክፍልዎ ያማረ ሆኖ ይታያል።",build:["ለእያንዳንዱ አልጋ፣ ወንበር እና ሶፋ ትላልቅ የፎቶ ማሳያዎች ያሉት ካታሎግ","ገዢዎች እቃው በቤታቸው ውስጥ እንዴት እንደሚመስል እንዲያዩ የክፍል አቀራረብ","ብጁ ትዕዛዝ መጠየቂያ ቅጽ፦ መጠን፣ እንጨት እና ጨርቅ","የትዕዛዝ ክትትል እና የመላኪያ ዝማኔዎች"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","በቀጥታ ወደ ስልክዎ የሚደርሱ የትዕዛዝ ጥያቄዎች","የቤት እቃ የሚፈልጉ ሰዎች እርስዎን እንዲያገኙ የተጻፉ ገጾች"],wa:"ለየቤት እቃ ንግዴ ድረ-ገጽ እፈልጋለሁ።"},
  restaurant:{lede:"እንግዶች ምናሌዎን የሚያገኙበት እና ጠረጴዛ የሚይዙበት የሬስቶራንት ድረ-ገጽ።",h:"ምናሌ፣ ቦታ ማስያዣ እና ካርታ፣ በእያንዳንዱ እንግዳ ኪስ ውስጥ።",build:["በማንኛውም ስልክ በፍጥነት የሚከፈቱ የምናሌ ገጾች","የኦንላይን ጠረጴዛ ማስያዣ","የጉግል ማፕስ ዝርዝር እና ግምገማዎች","የምግብዎ እና የቦታዎ የፎቶ ማሳያ"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","በቀጥታ ወደ ስልክዎ የሚደርሱ ቦታ ማስያዣዎች","የተራቡ ሰዎች መጀመሪያ እርስዎን እንዲያገኙ የተጻፉ ገጾች"],wa:"ለሬስቶራንቴ ድረ-ገጽ እፈልጋለሁ።"},
  health:{lede:"ታካሚዎች አገልግሎቶችዎን የሚያገኙበት እና በኦንላይን ቀጠሮ የሚይዙበት የክሊኒክ ድረ-ገጽ።",h:"ታካሚዎች ያገኙዎታል፣ ያምኑዎታል፣ ሳይደውሉም ቀጠሮ ይይዛሉ።",build:["የአገልግሎት እና የሐኪም መገለጫዎች","የኦንላይን ቀጠሮ መያዣ","አድራሻ፣ የስራ ሰዓት እና የጉግል ማፕስ ዝርዝር","ግልጽ የመገኛ እና የድንገተኛ መረጃ"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","ወደ ስልክዎ የሚደርሱ የቀጠሮ ጥያቄዎች","ለተጨነቁ ታካሚዎች የተጻፉ ረጋ ያሉ፣ ግልጽ ገጾች"],wa:"ለክሊኒኬ ድረ-ገጽ እፈልጋለሁ።"},
  school:{lede:"ወላጆች ክፍያን፣ ቀኖችን እና የማመልከቻ ቅጹን በሰከንዶች ውስጥ የሚያገኙበት የትምህርት ቤት ድረ-ገጽ።",h:"ወላጆች ትምህርት ቤትዎን ከመጎብኘታቸው በፊት ያዩት።",build:["የምዝገባ፣ የክፍያ እና የማመልከቻ ገጾች","ዜና፣ ዝግጅቶች እና የሴሚስተር የቀን መቁጠሪያ","የሰራተኞች፣ የክፍሎች እና የመገልገያዎች ገጾች","የወላጆች ፖርታል እና የውጤት መመልከቻ"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","ወደ ስልክዎ የሚደርሱ የምዝገባ ጥያቄዎች","ወላጆች በሰከንዶች የሚያገኟቸው ክፍያዎች እና ቀኖች"],wa:"ለትምህርት ቤቴ ድረ-ገጽ እፈልጋለሁ።"},
  corporate:{lede:"ገዢዎች እነማን እንደሆኑ፣ ምን እንደሚሰሩ እና የዋጋ ጥያቄ እንዴት እንደሚልኩ የሚያዩበት የድርጅት ድረ-ገጽ።",h:"የመጀመሪያውን ስሜት የሚያሸንፍ የድርጅት ድረ-ገጽ።",build:["የድርጅት መገለጫ፣ የአገልግሎት እና የዘርፍ ገጾች","ፕሮጀክቶች፣ ቡድን እና የደንበኛ ማጣቀሻዎች","የሚወርዱ ብሮሹሮች እና የድርጅት መገለጫ","የዋጋ እና የጨረታ ጥያቄ ቅጾች"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","ወደ ስልክዎ የሚደርሱ የዋጋ ጥያቄዎች","ዝናዎን የሚደግፍ ሙያዊ ገጽታ"],wa:"ለድርጅቴ ድረ-ገጽ እፈልጋለሁ።"},
  cars:{lede:"እያንዳንዱ መኪና የራሱ ገጽ ያለው፣ ገዢዎችም የሙከራ ጉዞ የሚያስይዙበት የመኪና ሻጭ ድረ-ገጽ።",h:"እያንዳንዱ መኪና የሚሸጥ የራሱ ገጽ አለው።",build:["ለእያንዳንዱ መኪና የፎቶ ማሳያ እና መግለጫ ያለው ገጽ","በአምራች፣ በዋጋ እና በአይነት የሚጣሩ ዝርዝሮች","ጥያቄ እና የሙከራ ጉዞ ማስያዣ","የፋይናንስ እና የመኪና ልውውጥ ቅጾች"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","ወደ ስልክዎ የሚደርሱ የሙከራ ጉዞ ጥያቄዎች","ገዢው መጀመሪያ የሚጠይቀውን ሁሉ የሚያሳዩ ዝርዝሮች"],wa:"ለመኪና ሽያጭ ድርጅቴ ድረ-ገጽ እፈልጋለሁ።"},
  backend:{lede:"ለትዕዛዞችዎ፣ ክፍያዎችዎ እና ደንበኞችዎ የሚሰራ ሲስተም፤ መግቢያ እና የአስተዳዳሪ ፓነል ያለው።",h:"ከንግድዎ ጀርባ ያለው ሞተር፤ ሌላ ስፕሬድሺት አይደለም።",build:["ኤፒአይ እና ደህንነቱ የተጠበቀ መግቢያ","ለትዕዛዞች እና ለደንበኞች የአስተዳዳሪ ዳሽቦርዶች","የክፍያ እና የቦታ ማስያዣ ሲስተሞች","እርስዎ ራስዎ ማስተካከል የሚችሉት የይዘት አስተዳደር"],get:["ከጫፍ እስከ ጫፍ የተሠሩ እና የተፈተኑ ሲስተሞች","ለትዕዛዞች፣ ክፍያዎች እና ደንበኞች አንድ ቦታ","ቡድንዎ በእርግጥ ሊጠቀምበት የሚችል የአስተዳዳሪ ፓነል"],wa:"ለንግዴ የጀርባ ሲስተም እፈልጋለሁ።"},
  other:{lede:"ንግድዎ ምንም ይሁን ምን፣ በንግድዎ ዙሪያ የታቀደ ድረ-ገጽ።",h:"ንግድዎ ቅጽ አይደለም፤ ድረ-ገጽዎም መሆን የለበትም።",build:["በደንበኞችዎ ዙሪያ የታቀደ ድረ-ገጽ","እርስዎ በሚሰሩበት መንገድ የተበጁ ልዩ ገጽታዎች","በእርስዎ ድምጽ የተጻፈ ይዘት","በእያንዳንዱ ገጽ ላይ ግልጽ ቀጣይ እርምጃ"],get:["ከጫፍ እስከ ጫፍ የተሠራ ሙሉ ድረ-ገጽ","በንግድዎ ዙሪያ የተቀረጹ ገጽታዎች","ለእርስዎ የተሳለ የራስዎ ቅርጽ"],wa:"ለንግዴ ድረ-ገጽ እፈልጋለሁ።"}
 },
 works:{
  restaurant:{type:"የሬስቶራንት ድረ-ገጽ",built:["የምናሌ ገጾች","የኦንላይን ጠረጴዛ ማስያዣ","የማፕስ ዝርዝር"]},
  furniture:{type:"የቤት እቃ ካታሎግ",built:["የምርት ማሳያዎች","ብጁ የትዕዛዝ ቅጽ","የትዕዛዝ ክትትል"]},
  health:{type:"የክሊኒክ ድረ-ገጽ",built:["የሐኪም መገለጫዎች","የቀጠሮ መያዣ","የማፕስ ዝርዝር"]},
  school:{type:"የትምህርት ቤት ድረ-ገጽ",built:["ምዝገባ እና ክፍያ","የዝግጅት የቀን መቁጠሪያ","የወላጆች ፖርታል"]},
  corporate:{type:"የድርጅት ድረ-ገጽ",built:["የአገልግሎት ገጾች","የፕሮጀክት ማጣቀሻዎች","የዋጋ ጥያቄዎች"]},
  cars:{type:"የመኪና ሻጭ",built:["የዝርዝር ማጣሪያ","የሙከራ ጉዞ ማስያዣ","የፋይናንስ ቅጾች"]},
  backend:{type:"የቦታ ማስያዣ ሲስተም",built:["ኤፒአይ እና መግቢያ","የአስተዳዳሪ ዳሽቦርድ","ክፍያዎች"]},
  other:{type:"ልዩ ድረ-ገጽ",built:["በደንበኞች ዙሪያ የታቀደ","ልዩ ገጽታዎች","SEO"]}
 },
 ctx:{
  "I have a website enquiry":"ስለ ድረ-ገጽ መጠየቅ እፈልጋለሁ",
  "I want to hire you":"ልቀጥርዎ እፈልጋለሁ",
  "I saw your About section":"ስለ እርስዎ የሚለውን ክፍል አይቻለሁ",
  "I want a website that gets found":"እንዲታወቅ የሚያደርግ ድረ-ገጽ እፈልጋለሁ",
  "I need content and SEO":"ይዘት እና SEO እፈልጋለሁ",
  "I need a backend system":"የጀርባ ሲስተም እፈልጋለሁ",
  "I want a custom design and code":"ልዩ ዲዛይን እና ኮድ እፈልጋለሁ"
 }
};
const LEDE_EN={
 furniture:"A furniture website where buyers see every piece and send a custom order.",
 restaurant:"A restaurant site where guests find your menu and book a table.",
 health:"A clinic website where patients find your services and book online.",
 school:"A school website where parents find fees, dates and the application form in seconds.",
 corporate:"A company website where buyers see who you are, what you do, and request a quote.",
 cars:"A dealership website where every car has its own page and buyers book a test drive.",
 backend:"A system that runs your orders, payments and customers, with a login and an admin panel.",
 other:"A website planned around your business, whatever it is."
};
const LI=d=>LANG==="am"&&AM.ind[d.slug]?Object.assign({},d,AM.ind[d.slug]):d;
const LC=s=>LANG==="am"&&AM.content[s]?Object.assign({},CONTENT[s],{lede:LEDE_EN[s]},AM.content[s]):Object.assign({},CONTENT[s],{lede:LEDE_EN[s]});
function ctxText(c){
  if(LANG!=="am")return c;
  if(AM.ctx[c])return AM.ctx[c];
  let m=c.match(/^I want a (.+) website$/);
  if(m){const d=INDUSTRIES.find(x=>x.label===m[1]);return "የ"+(d?AM.ind[d.slug].label:m[1])+" ድረ-ገጽ እፈልጋለሁ"}
  m=c.match(/^I want a project like (.+) \((.+)\)$/);
  if(m){const w=WORKS.find(x=>x.title===m[1]);return "እንደ "+(w?AM.works[w.slug].type:m[2])+" ያለ ፕሮጀክት እፈልጋለሁ"}
  return c;
}
