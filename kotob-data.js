/*
  ============================================================
  بيانات موقع كتب الإسلام: الملف الوحيد الذي تديره.
  - إضافة كتاب: انسخ كتلة من BOOKS وعدّل بياناتها.
  - الملف (file): اسم ملف PDF المرفوع بجانب index.html في المستودع، مثل: "كتاب.pdf"
    أو رابط مباشر لملف على الإنترنت.
  - لإخفاء كتاب مؤقتاً: show: false
  - التصنيفات: quran | seerah | fiqh | aqeedah | akhlaq | kids
  ============================================================
*/

const KOTOB = {
  siteName: "كتب الإسلام",

  NOTICES: [
    { show: true, text: "أضفنا كتاب الرحيق المختوم للشيخ صفي الرحمن المباركفوري، يمكنكم قراءته الآن." },
    { show: true, text: "شكراً لزياركم، ونرحب باقتراحاتكم من صفحة التواصل." }
  ],

  CATEGORIES: {
    quran:   { name: "علوم القرآن", icon: "📖" },
    seerah:  { name: "السيرة النبوية", icon: "🕌" },
    fiqh:    { name: "الفقه", icon: "⚖️" },
    aqeedah: { name: "العقيدة", icon: "🌙" },
    akhlaq:  { name: "الأخلاق والرقائق", icon: "🌿" },
    kids:    { name: "للأطفال", icon: "🧸" },
    tafsir:  { name: "التفسير", icon: "📜" },
    hadith:  { name: "الحديث", icon: "📿" },
    history: { name: "التاريخ", icon: "🏛️" }
  },

  // روابط التواصل: ضع رابط كل حساب، واتركه "" لإخفائه
  SOCIAL: {
    instagram: "https://www.instagram.com/nour__2k6/",
    tiktok: "",
    youtube: "",
    x: "",
    whatsapp: "",
    facebook: ""
  },

  BOOKS: [
    {
      show: true, cat: "seerah", color: ["#1f5a45", "#0b2e22"],
      title: "الرحيق المختوم", author: "صفي الرحمن المباركفوري", pages: 460, lang: "ar",
      desc: "سيرة نبوية شاملة للنبي ﷺ، نالت المركز الأول في مسابقة رابطة العالم الإسلامي للسيرة النبوية.",
      file: "alrraheq_almakhtom_new.pdf",
      cover: ""
    },
    {
      show: true, cat: "akhlaq", color: ["#14493a", "#0a2a20"],
      title: "رياض الصالحين", author: "الإمام النووي", pages: 679, lang: "ar",
      desc: "مختارات من أحاديث النبي ﷺ في الآداب والأخلاق والعبادات، جمعها الإمام يحيى بن شرف النووي، وعني بها الدكتور عبدالله التركي.",
      file: "riyadh-assalihin.pdf",
      cover: ""
    },
    {
      show: true, cat: "quran", color: ["#163d2f", "#2e7459"],
      title: "علوم القرآن", author: "الدكتور عبدالله محمود شحاته", pages: 408, lang: "ar",
      desc: "كتاب في علوم القرآن الكريم يتناول أبرز مباحثه وقضاياه، للدكتور عبدالله محمود شحاته.",
      file: "quran-sciences.pdf",
      cover: ""
    },
    {
      show: true, cat: "fiqh", color: ["#2f4a6b", "#15263a"],
      title: "عمدة الفقه في المذهب الحنبلي", author: "موفق الدين ابن قدامة المقدسي", pages: 176, lang: "ar",
      desc: "متن فقهي مختصر في المذهب الحنبلي، لابن قدامة المقدسي، تحقيق أحمد محمد عزوز.",
      file: "fiqh-umdah.pdf",
      cover: ""
    },
    {
      show: true, cat: "aqeedah", color: ["#4a3b1e", "#1e170a"],
      title: "كتاب التوحيد", author: "الإمام محمد بن عبد الوهاب", pages: 153, lang: "ar",
      desc: "كتاب التوحيد الذي هو حق الله على العبيد، لمحمد بن عبد الوهاب رحمه الله، في بيان أصل الدين وتوحيد العبادة.",
      file: "tawheed.pdf",
      cover: ""
    },
    {
      show: true, cat: "kids", color: ["#0d2340", "#050d1c"],
      title: "أبناء القمر السبعة", author: "حسنين الخالدي", pages: 169, lang: "ar",
      desc: "قصة خيالية للأطفال عن أبناء القمر السبعة، ومغامراتهم في عوالم مليئة بالعجائب.",
      file: "seven-moon-sons.pdf",
      cover: ""
    },
    {
      show: true, cat: "fiqh", color: ["#7a2e4a", "#3a1222"],
      title: "فقه المرأة المسلمة", author: "الشيخ محمد متولي الشعراوي", pages: 312, lang: "ar",
      desc: "أحكام الفقه المتعلقة بالمرأة المسلمة في العبادات والمعاملات، أعدّه وعلّق عليه عبدالرحيم محمد متولي الشعراوي.",
      file: "fiqh-woman.pdf",
      cover: ""
    },
    {
      show: true, cat: "fiqh", color: ["#1b2a3a", "#0a1420"],
      title: "فقه العبادات", author: "الشيخ محمد بن صالح العثيمين", pages: 498, lang: "ar",
      desc: "شرح لأحكام العبادات من الطهارة والصلاة والزكاة والصيام والحج، من دروس الشيخ العثيمين رحمه الله، ضمن سلسلة مؤلفات فضيلة الشيخ.",
      file: "fiqh-ibadat.pdf",
      cover: ""
    },
    {
      show: true, cat: "aqeedah", color: ["#3b3320", "#17130b"],
      title: "فقه الأسماء الحسنى", author: "عبد الرزاق بن عبد المحسن البدر", pages: 336, lang: "ar",
      desc: "بيان معاني أسماء الله الحسنى وما تقتضيه من العبادة والإيمان، لعبد الرزاق بن عبد المحسن البدر.",
      file: "fiqh-asma.pdf",
      cover: ""
    },
    {
      show: false, cat: "seerah", color: ["#1f6f55", "#0b3b2c"],
      title: "رحلة في السيرة", author: "مؤلف تجريبي", pages: 210, lang: "ar",
      desc: "قراءة ميسّرة في سيرة النبي ﷺ ومواقفه، مع دروس عملية لكل مرحلة.",
      file: "",
      cover: ""
    },
    {
      show: false, cat: "aqeedah", color: ["#b8922f", "#6e5216"],
      title: "أركان الإيمان", author: "مؤلف تجريبي", pages: 96, lang: "ar",
      desc: "شرح مبسط لأركان الإيمان الستة بأسلوب واضح ومختصر.",
      file: "",
      cover: ""
    },
    {
      show: false, cat: "akhlaq", color: ["#7a4a6a", "#3d2236"],
      title: "آداب المسلم اليومية", author: "مؤلف تجريبي", pages: 130, lang: "ar",
      desc: "آداب في المعاملة والكلام والسلوك تستطيع تطبيقها كل يوم.",
      file: "",
      cover: ""
    },
    {
      show: false, cat: "quran", color: ["#163d2f", "#2e7459"],
      title: "مدخل إلى علوم القرآن", author: "مؤلف تجريبي", pages: 180, lang: "ar",
      desc: "تعريف بأهم علوم القرآن الكريم، مناسب للمبتدئين.",
      file: "",
      cover: ""
    },
    {
      show: false, cat: "fiqh", color: ["#2f4a6b", "#15263a"],
      title: "فقه العبادات الميسّر", author: "مؤلف تجريبي", pages: 240, lang: "ar",
      desc: "أحكام الطهارة والصلاة والصيام بأسلوب سهل وأمثلة تطبيقية.",
      file: "",
      cover: ""
    },
    {
      show: false, cat: "kids", color: ["#e0a526", "#a86f0c"],
      title: "قصص الأنبياء للصغار", author: "مؤلف تجريبي", pages: 60, lang: "ar",
      desc: "قصص مصوّرة وممتعة تغرس القيم في نفوس الأطفال.",
      file: "",
      cover: ""
    }
  ]
};
