/* WEDDING CONTENT - edit the text here.
   Each text is written as "English|हिन्दी|मराठी" - keep the two | separators.
   T = page text, D = day names, V = venues (n = name, a = address used for Google Maps),
   E = events: h/m = start hour (24h) and minute, s/e = start/end as 2026-12-12T18:00:00+05:30,
   sc = timeline items [hour, minute, "text"].
   Colours and look: style.css (variables at the top). Logo: replace logo.png. */
var T={
names:"Viraj & Nilanjana|विराज और नीलांजना|विराज आणि नीलांजना",
herodate:"11 – 13 December 2026 · Bengaluru|11 – 13 दिसंबर 2026 · बेंगलुरु|11 – 13 डिसेंबर 2026 · बेंगळुरू",
next:"Next up|अगला कार्यक्रम|पुढील कार्यक्रम",live:"Happening now|अभी चल रहा है|आत्ता सुरू आहे",livetag:"Live|जारी|सुरू",
thanks:"Thank you|धन्यवाद|धन्यवाद",thanksub:"See you in the photos ♥|तस्वीरों में मिलेंगे ♥|फोटोंमध्ये भेटूया ♥",
dir:"Directions|रास्ता देखें|मार्ग पहा",open:"Open in Maps →|मैप में खोलें →|मॅपमध्ये उघडा →",getdir:"Get directions →|रास्ता देखें →|मार्ग पहा →",
dress:"Dress|पहनावा|पोशाख",ceremonies:"Ceremonies|समारोह|कार्यक्रम",timeline:"Timeline|समय-सारणी|वेळापत्रक",venues:"Venues|स्थान|ठिकाणे",
know:"Good to know|ज़रूरी जानकारी|महत्त्वाची माहिती",dctitle:"Dress code|ड्रेस कोड|ड्रेस कोड",
dctxt:"Festive Indian attire. Pastels for Mehendi, bright colours for Sangeet, traditional for the wedding.|भारतीय उत्सवी परिधान। मेहंदी में पेस्टल, संगीत में चटक रंग और विवाह में पारंपरिक।|भारतीय सणासुदीचा पोशाख. मेहंदीला पेस्टल, संगीताला चमकदार रंग आणि विवाहाला पारंपरिक.",
help:"Need help?|मदद चाहिए?|मदत हवी आहे?",helptxt:"Call Priya (family coordinator):|प्रिया (पारिवारिक समन्वयक) को कॉल करें:|प्रिया (कौटुंबिक समन्वयक) यांना कॉल करा:",
foot:"With love, Viraj & Nilanjana ♥|प्रेम सहित, विराज और नीलांजना ♥|प्रेमासह, विराज आणि नीलांजना ♥",
inA:"in ||",inB:"|में|बाकी",ud:"d|दिन|दिवस",uh:"h|घं|तास",um:"m|मि|मि"
};
var D={d11:"Fri 11 Dec|शुक्रवार, 11 दिसंबर|शुक्रवार, 11 डिसेंबर",d12:"Sat 12 Dec|शनिवार, 12 दिसंबर|शनिवार, 12 डिसेंबर",d13:"Sun 13 Dec|रविवार, 13 दिसंबर|रविवार, 13 डिसेंबर"};
var V={
 villa:{n:"Rosewood Garden Villa|रोज़वुड गार्डन विला|रोझवुड गार्डन व्हिला",a:"Rosewood Garden Villa, Whitefield, Bengaluru"},
 palace:{n:"The Grand Palace Hall|द ग्रैंड पैलेस हॉल|द ग्रँड पॅलेस हॉल",a:"Palace Grounds, Bengaluru"}
};
var E=[
{id:"mehendi",day:"d11",h:16,m:0,s:"2026-12-11T16:00:00+05:30",e:"2026-12-11T19:00:00+05:30",v:"villa",
 n:"Mehendi|मेहंदी|मेहंदी",d:"Henna, snacks and music on the lawn.|लॉन में मेहंदी, नाश्ता और संगीत।|लॉनवर मेहंदी, नाश्ता आणि संगीत.",t:"Pastels|पेस्टल रंग|पेस्टल रंग",
 sc:[[16,0,"Guests arrive, welcome drinks|मेहमानों का आगमन, स्वागत पेय|पाहुण्यांचे आगमन, स्वागत पेय"],[16,30,"Mehendi artists begin|मेहंदी कलाकार शुरू करेंगे|मेहंदी कलाकार सुरुवात करतील"],[18,30,"High tea and music|हाई टी और संगीत|हाय टी आणि संगीत"]]},
{id:"sangeet",day:"d11",h:19,m:30,s:"2026-12-11T19:30:00+05:30",e:"2026-12-11T23:00:00+05:30",v:"villa",
 n:"Sangeet|संगीत|संगीत",d:"An evening of dance, performances and dinner.|नृत्य, प्रस्तुतियों और रात्रिभोज की शाम।|नृत्य, सादरीकरण आणि रात्रीभोजाची संध्याकाळ.",t:"Bright colours|चटक रंग|चमकदार रंग",
 sc:[[19,30,"Family performances|परिवार की प्रस्तुतियाँ|कुटुंबीयांचे सादरीकरण"],[21,0,"Dinner|रात्रिभोज|रात्रीभोजन"],[22,0,"Open dance floor|खुला डांस फ्लोर|खुला डान्स फ्लोअर"]]},
{id:"haldi",day:"d12",h:10,m:0,s:"2026-12-12T10:00:00+05:30",e:"2026-12-12T12:30:00+05:30",v:"villa",
 n:"Haldi|हल्दी|हळद",d:"A playful turmeric ceremony. Wear something you don’t mind staining!|हल्दी की मस्ती भरी रस्म। ऐसे कपड़े पहनें जिनके दाग की चिंता न हो!|हळदीचा मजेशीर कार्यक्रम. डाग पडले तरी चालतील असे कपडे घाला!",t:"Yellow / white|पीला / सफेद|पिवळा / पांढरा",
 sc:[[10,0,"Haldi for the bride and groom|दुल्हा-दुल्हन की हल्दी|वधू-वरांची हळद"],[11,30,"Brunch|ब्रंच|ब्रंच"]]},
{id:"wedding",day:"d12",h:18,m:0,s:"2026-12-12T18:00:00+05:30",e:"2026-12-12T22:30:00+05:30",v:"palace",
 n:"Wedding Ceremony|विवाह समारोह|विवाह सोहळा",d:"The main ceremony, followed by dinner.|मुख्य विवाह समारोह, उसके बाद भोजन।|मुख्य विवाह सोहळा, त्यानंतर भोजन.",t:"Traditional|पारंपरिक|पारंपरिक",
 sc:[[18,0,"Baraat arrives|बारात का आगमन|वरातीचे आगमन"],[18,45,"Varmala|वरमाला|वरमाला"],[19,30,"Pheras and rituals|फेरे और रस्में|सप्तपदी आणि विधी"],[21,0,"Wedding dinner|विवाह भोज|विवाह भोजन"]]},
{id:"reception",day:"d13",h:19,m:0,s:"2026-12-13T19:00:00+05:30",e:"2026-12-13T23:00:00+05:30",v:"palace",
 n:"Reception|रिसेप्शन|रिसेप्शन",d:"Cocktails, dinner and celebrations with everyone.|सबके साथ कॉकटेल, भोजन और जश्न।|सर्वांसोबत कॉकटेल, भोजन आणि जल्लोष.",t:"Formal / festive|औपचारिक / उत्सवी|औपचारिक / सणासुदीचे",
 sc:[[19,0,"Cocktails|कॉकटेल|कॉकटेल"],[20,0,"Couple’s entry and cake|वर-वधू का प्रवेश और केक|वधू-वरांचा प्रवेश आणि केक"],[20,30,"Dinner and dancing|भोजन और नृत्य|भोजन आणि नृत्य"]]}
];
