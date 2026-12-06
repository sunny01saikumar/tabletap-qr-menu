/*
  THE ONLY FILE YOU EDIT FOR A NEW CUSTOMER.
  1. Change RESTAURANT (name, address, hours, WhatsApp number).
  2. Change MENU (categories and dishes).
  3. Set demo: false before delivering to a real customer.
  WhatsApp number format: country code + number, digits only. Example: 919876543210
*/
window.RESTAURANT = {
  demo: true,
  slug: "golconda-demo",
  name: { en: "Golconda Biryani House", te: "గోల్కొండ బిర్యానీ హౌస్" },
  tagline: { en: "Dum biryani and Hyderabadi classics", te: "దమ్ బిర్యానీ మరియు హైదరాబాదీ రుచులు" },
  address: { en: "Road No. 12, Banjara Hills, Hyderabad", te: "రోడ్ నం. 12, బంజారాహిల్స్, హైదరాబాద్" },
  hours: { en: "11:00 AM to 11:30 PM", te: "ఉదయం 11:00 నుండి రాత్రి 11:30 వరకు" },
  phone: "+91 00000 00000",
  whatsapp: "910000000000",
  currency: "₹",

  /* Your own details. Shown in the footer so shop owners can contact you.
     Leave whatsapp empty ("") to hide the footer line. */
  vendor: { name: "Your Business Name", whatsapp: "" }
};

window.MENU = [
  {
    id: "biryani",
    name: { en: "Biryani", te: "బిర్యానీ" },
    items: [
      { id: "b1", veg: false, popular: true, spicy: true, price: 320,
        name: { en: "Hyderabadi Chicken Dum Biryani", te: "హైదరాబాదీ చికెన్ దమ్ బిర్యానీ" },
        desc: { en: "Basmati rice and marinated chicken sealed and slow-cooked on dum. Served with mirchi ka salan and raita.",
                te: "మసాలా చికెన్, బాస్మతి బియ్యంతో దమ్‌లో నెమ్మదిగా వండిన బిర్యానీ. మిర్చి కా సాలన్, రైతాతో వడ్డిస్తారు." } },
      { id: "b2", veg: false, popular: true, price: 420,
        name: { en: "Mutton Dum Biryani", te: "మటన్ దమ్ బిర్యానీ" },
        desc: { en: "Tender mutton pieces layered with long-grain rice and whole spices.",
                te: "మెత్తని మటన్ ముక్కలు, పొడవైన బియ్యం, సంపూర్ణ మసాలాలతో పొరలు పొరలుగా వండినది." } },
      { id: "b3", veg: true, price: 240,
        name: { en: "Veg Dum Biryani", te: "వెజ్ దమ్ బిర్యానీ" },
        desc: { en: "Seasonal vegetables, mint and saffron milk layered with basmati.",
                te: "కాలానుగుణ కూరగాయలు, పుదీనా, కుంకుమపువ్వు పాలతో బాస్మతి బియ్యంతో వండినది." } },
      { id: "b4", veg: false, price: 250,
        name: { en: "Egg Biryani", te: "ఎగ్ బిర్యానీ" },
        desc: { en: "Boiled eggs tossed in biryani masala and layered with rice.",
                te: "ఉడికించిన గుడ్లను బిర్యానీ మసాలాలో కలిపి అన్నంతో వండినది." } }
    ]
  },
  {
    id: "starters",
    name: { en: "Starters", te: "స్టార్టర్స్" },
    items: [
      { id: "s1", veg: false, popular: true, spicy: true, price: 260,
        name: { en: "Chicken 65", te: "చికెన్ 65" },
        desc: { en: "Crisp fried chicken with curry leaves, green chilli and a spicy tang.",
                te: "కరివేపాకు, పచ్చిమిర్చితో కారంగా వేయించిన కరకరలాడే చికెన్." } },
      { id: "s2", veg: false, spicy: true, price: 340,
        name: { en: "Apollo Fish", te: "అపోలో ఫిష్" },
        desc: { en: "Boneless fish fried and tossed in a hot, tangy Apollo masala.",
                te: "ఎముకలు లేని చేప ముక్కలను వేయించి, కారం పులుపు కలిసిన అపోలో మసాలాలో కలిపినది." } },
      { id: "s3", veg: true, price: 250,
        name: { en: "Paneer Tikka", te: "పనీర్ టిక్కా" },
        desc: { en: "Paneer cubes marinated in yoghurt and spices, grilled in the tandoor.",
                te: "పెరుగు, మసాలాలతో మ్యారినేట్ చేసిన పనీర్ ముక్కలను తందూర్‌లో కాల్చినది." } },
      { id: "s4", veg: true, price: 90,
        name: { en: "Punugulu", te: "పునుగులు" },
        desc: { en: "Crisp fried fritters made from idli batter, served with peanut chutney.",
                te: "ఇడ్లీ పిండితో చేసిన కరకరలాడే పునుగులు, వేరుశనగ చట్నీతో." } }
    ]
  },
  {
    id: "sides",
    name: { en: "Curries and Sides", te: "కూరలు మరియు సైడ్స్" },
    items: [
      { id: "c1", veg: true, spicy: true, price: 80,
        name: { en: "Mirchi ka Salan", te: "మిర్చి కా సాలన్" },
        desc: { en: "Green chillies simmered in a peanut, sesame and tamarind gravy.",
                te: "వేరుశనగ, నువ్వులు, చింతపండు గ్రేవీలో ఉడికించిన పచ్చిమిర్చి." } },
      { id: "c2", veg: true, price: 60,
        name: { en: "Boondi Raita", te: "బూందీ రైతా" },
        desc: { en: "Chilled yoghurt with boondi, cucumber and cumin.",
                te: "బూందీ, దోసకాయ, జీలకర్రతో చల్లని పెరుగు." } },
      { id: "c3", veg: true, price: 120,
        name: { en: "Bagara Baingan", te: "బగారా బైంగన్" },
        desc: { en: "Small brinjals in a rich peanut, coconut and sesame gravy.",
                te: "వేరుశనగ, కొబ్బరి, నువ్వుల గ్రేవీలో చిన్న వంకాయలు." } },
      { id: "c4", veg: true, price: 30,
        name: { en: "Rumali Roti", te: "రుమాలీ రోటీ" },
        desc: { en: "Thin, soft handkerchief roti, made fresh.",
                te: "పల్చగా, మెత్తగా అప్పటికప్పుడు చేసిన రుమాలీ రొట్టె." } }
    ]
  },
  {
    id: "drinks",
    name: { en: "Chai and Drinks", te: "చాయ్ మరియు పానీయాలు" },
    items: [
      { id: "d1", veg: true, popular: true, price: 30,
        name: { en: "Irani Chai", te: "ఇరానీ చాయ్" },
        desc: { en: "Strong, creamy Hyderabadi tea. Pairs well with Osmania biscuits.",
                te: "గాఢమైన, క్రీమీ హైదరాబాదీ చాయ్. ఉస్మానియా బిస్కెట్లతో బాగుంటుంది." } },
      { id: "d2", veg: true, price: 90,
        name: { en: "Mango Lassi", te: "మ్యాంగో లస్సీ" },
        desc: { en: "Thick yoghurt blended with ripe mango.",
                te: "పండిన మామిడితో కలిపిన చిక్కని పెరుగు లస్సీ." } },
      { id: "d3", veg: true, price: 40,
        name: { en: "Buttermilk (Majjiga)", te: "మజ్జిగ" },
        desc: { en: "Spiced buttermilk with curry leaves and ginger.",
                te: "కరివేపాకు, అల్లంతో మసాలా మజ్జిగ." } }
    ]
  },
  {
    id: "desserts",
    name: { en: "Desserts", te: "స్వీట్స్" },
    items: [
      { id: "m1", veg: true, popular: true, price: 110,
        name: { en: "Double ka Meetha", te: "డబల్ కా మీఠా" },
        desc: { en: "Fried bread soaked in saffron milk and topped with nuts.",
                te: "కుంకుమపువ్వు పాలలో నానబెట్టిన వేయించిన బ్రెడ్, పైన డ్రై ఫ్రూట్స్‌తో." } },
      { id: "m2", veg: true, price: 130,
        name: { en: "Khubani ka Meetha", te: "ఖుబానీ కా మీఠా" },
        desc: { en: "Stewed dried apricots served with cream or ice cream.",
                te: "ఉడికించిన ఎండు ఆప్రికాట్లు, క్రీమ్ లేదా ఐస్‌క్రీమ్‌తో." } },
      { id: "m3", veg: true, price: 80,
        name: { en: "Gulab Jamun (2 pcs)", te: "గులాబ్ జామూన్ (2 ముక్కలు)" },
        desc: { en: "Two soft milk dumplings in warm sugar syrup.",
                te: "వెచ్చని చక్కెర పాకంలో రెండు మెత్తని గులాబ్ జామూన్లు." } }
    ]
  }
];
