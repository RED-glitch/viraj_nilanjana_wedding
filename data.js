/* WEDDING CONTENT - edit the text here.
   Each text is written as "English|हिन्दी|मराठी" - keep the two | separators.
   T = page text, D = day names, V = venues (n = name, a = address line, m = Google Maps link),
   S = stay (n = name, a = address line, m = Google Maps link), C = contacts (n = name, p = 10-digit phone),
   E = events: day = key from D, v = venue key from V, h/m = start hour (24h) and minute,
   s/e = start/end as 2026-12-05T18:00:00+05:30 (the page marks an event "past" after its end),
   art = picture used on the tile, sc = timeline items [hour, minute, "text"].
   Colours and look: style.css (variables at the top). Logo: replace logo.png. */
var T = {
   names: "Viraj & Nilanjana|विराज और नीलांजना|विराज आणि नीलांजना",
   herodate: "4–5 December 2026 · Bengaluru|4–5 दिसंबर 2026 · बेंगलुरु|4–5 डिसेंबर 2026 · बेंगळुरू",
   herodate2: "13 December 2026 · Mumbai|13 दिसंबर 2026 · मुंबई|13 डिसेंबर 2026 · मुंबई",
   next: "Next up|अगला कार्यक्रम|पुढील कार्यक्रम", live: "Happening now|अभी चल रहा है|आत्ता सुरू आहे", livetag: "Live|जारी|सुरू",
   thanks: "Thank you|धन्यवाद|धन्यवाद", thanksub: "See you in the photos ♥|तस्वीरों में मिलेंगे ♥|फोटोंमध्ये भेटूया ♥",
   dir: "Directions|रास्ता देखें|मार्ग पहा", open: "Open in Maps →|मैप में खोलें →|मॅपमध्ये उघडा →", getdir: "Get directions →|रास्ता देखें →|मार्ग पहा →",
   dress: "Dress|पहनावा|पोशाख", ceremonies: "Ceremonies|समारोह|कार्यक्रम", timeline: "Timeline|समय-सारणी|वेळापत्रक", venues: "Venues|स्थान|ठिकाणे",
   know: "Contact|संपर्क|संपर्क", stay: "Stay|ठहरने की जगह|निवास",
   help: "Need help?|मदद चाहिए?|मदत हवी आहे?",
   foot: "With love, Viraj & Nilanjana ♥|प्रेम सहित, विराज और नीलांजना ♥|प्रेमासह, विराज आणि नीलांजना ♥",
   inA: "in ||", inB: "|में|बाकी", ud: "d|दिन|दिवस", uh: "h|घं|तास", um: "m|मि|मि"
};
var D = {
   d04: "Fri 4 Dec|शुक्रवार, 4 दिसंबर|शुक्रवार, 4 डिसेंबर",
   d05: "Sat 5 Dec|शनिवार, 5 दिसंबर|शनिवार, 5 डिसेंबर",
   d13: "Sun 13 Dec|रविवार, 13 दिसंबर|रविवार, 13 डिसेंबर"
};
var V = {
   whitehall: { n: "The White Hall|द व्हाइट हॉल|द व्हाइट हॉल", a: "Bengaluru", m: "https://maps.app.goo.gl/H5NFDoSq2D4tkzHQ9" },
   platina: { n: "MJR Platina|MJR Platina|MJR Platina", a: "Kudlu Gate, Industrial Layout, Hongasandra, Bengaluru 560068", m: "https://maps.app.goo.gl/utzz7MqPXzN6MSfa8" },
   metro: { n: "Mumbai Metro – The Executive Banquet Hall|मुंबई मेट्रो – द एग्ज़ीक्यूटिव बैंक्वेट हॉल|मुंबई मेट्रो – द एक्झिक्युटिव्ह बँक्वेट हॉल", a: "Mumbai|मुंबई|मुंबई", m: "https://maps.app.goo.gl/tcn96NF7YtdDpw2E9" }
};
var E = [
   {
      id: "makhu", day: "d04", h: 11, m: 0, s: "2026-12-04T11:00:00+05:30", e: "2026-12-04T13:30:00+05:30", v: "platina", art: "mehendi",
      n: "Makhu & Utane|माकू और उटणे|माकू आणि उटणे", d: "Traditional pre-wedding rituals.|पारंपरिक विवाह-पूर्व रस्में।|पारंपरिक विवाहपूर्व विधी.",
      sc: [[11, 0, "Begins at MJR Platina|MJR Platina में शुरू|MJR Platina येथे सुरुवात"]]
   },
   {
      id: "engagement", day: "d04", h: 18, m: 0, s: "2026-12-04T18:00:00+05:30", e: "2026-12-04T21:00:00+05:30", v: "whitehall", art: "engage",
      n: "Engagement (Sakharpuda)|सगाई (साखरपुडा)|साखरपुडा", d: "The engagement ceremony.|सगाई समारोह।|साखरपुड्याचा समारंभ.",
      sc: [[18, 0, "Begins at The White Hall|द व्हाइट हॉल में शुरू|द व्हाइट हॉल येथे सुरुवात"]]
   },
   {
      id: "ghana", day: "d05", h: 9, m: 0, s: "2026-12-05T09:00:00+05:30", e: "2026-12-05T11:00:00+05:30", v: "whitehall", art: "ritual",
      n: "Ghana|घाणा|घाणा", d: "A traditional Marathi pre-wedding ritual.|पारंपरिक मराठी विवाह-पूर्व रस्म।|पारंपरिक मराठी विवाहपूर्व विधी.",
      sc: [[9, 0, "Begins at The White Hall|द व्हाइट हॉल में शुरू|द व्हाइट हॉल येथे सुरुवात"]]
   },
   {
      id: "haldi", day: "d05", h: 11, m: 0, s: "2026-12-05T11:00:00+05:30", e: "2026-12-05T13:30:00+05:30", v: "whitehall", art: "haldi",
      n: "Haldi|हल्दी|हळद", d: "The turmeric ceremony.|हल्दी की रस्म।|हळदीचा कार्यक्रम.",
      sc: [[11, 0, "Begins at The White Hall|द व्हाइट हॉल में शुरू|द व्हाइट हॉल येथे सुरुवात"]]
   },
   {
      id: "wedding", day: "d05", h: 18, m: 0, s: "2026-12-05T18:00:00+05:30", e: "2026-12-05T22:00:00+05:30", v: "whitehall", art: "wedding",
      n: "Marriage|विवाह|विवाह", d: "The wedding ceremony.|विवाह समारोह।|विवाह सोहळा.",
      sc: [[18, 0, "Begins at The White Hall|द व्हाइट हॉल में शुरू|द व्हाइट हॉल येथे सुरुवात"]]
   },
   {
      id: "reception5", day: "d05", h: 20, m: 30, s: "2026-12-05T20:30:00+05:30", e: "2026-12-05T23:30:00+05:30", v: "whitehall", art: "reception",
      n: "Reception|रिसेप्शन|रिसेप्शन", d: "Reception celebration after the wedding.|विवाह के बाद रिसेप्शन समारोह।|विवाहानंतर रिसेप्शन समारंभ.",
      sc: [[20, 30, "Begins at The White Hall|द व्हाइट हॉल में शुरू|द व्हाइट हॉल येथे सुरुवात"]]
   },
   {
      id: "reception", day: "d13", h: 18, m: 30, s: "2026-12-13T18:30:00+05:30", e: "2026-12-13T22:30:00+05:30", v: "metro", art: "reception",
      n: "Reception (Mumbai)|रिसेप्शन (मुंबई)|रिसेप्शन (मुंबई)", d: "Reception celebration in Mumbai.|मुंबई में रिसेप्शन समारोह।|मुंबईत रिसेप्शन समारंभ.",
      sc: [[18, 30, "Begins at Mumbai Metro – The Executive Banquet Hall|मुंबई मेट्रो – द एग्ज़ीक्यूटिव बैंक्वेट हॉल में शुरू|मुंबई मेट्रो – द एक्झिक्युटिव्ह बँक्वेट हॉल येथे सुरुवात"]]
   }
];
var S = [
   { n: "Radiant Resort|Radiant Resort|Radiant Resort", a: "Bengaluru|बेंगलुरु|बेंगळुरू", m: "https://maps.app.goo.gl/B3ZwqqjXueQvZ6fZ9" }
];
var C = [
   { n: "Sujit Jangam|सुजित जंगम|सुजित जंगम", p: "8898463756" },
   { n: "Omkar Jangam|ओंकार जंगम|ओंकार जंगम", p: "8898392373" }
];
