// Safe localStorage wrapper (some mobile browsers restrict storage for local file:// pages)
function safeGetLang() {
  try { return localStorage.getItem('titan_lang') || 'ar'; } catch (e) { return 'ar'; }
}
function safeSetLang(v) {
  try { localStorage.setItem('titan_lang', v); } catch (e) { /* ignore */ }
}

var currentLang = safeGetLang();

var dict = {
  ar: {
    'nav.home': 'الرئيسية', 'nav.trainers': 'المدربين', 'nav.pricing': 'الأسعار', 'nav.schedule': 'جدول الحصص', 'nav.contact': 'تواصل معنا', 'nav.login': 'تسجيل الدخول', 'nav.dashboard': 'حسابي', 'nav.logout': 'تسجيل خروج',
    'hero.eyebrow': 'تيتان كلوب — الإسكندرية',
    'hero.title': 'القوة اسمها تيتان',
    'hero.subtitle': 'مش مجرد جيم. دي المنظومة اللي هتبني بيها جسمك وانضباطك، خطوة بخطوة، مع مدربين شافوا آلاف التحولات الحقيقية.',
    'hero.cta1': 'احجز حصة تجريبية', 'hero.cta2': 'شوف الأسعار',
    'hero.stat1': 'عضو نشط', 'hero.stat2': 'مدرب معتمد', 'hero.stat3': 'يُرفع أسبوعيًا', 'hero.stat3value': '340 طن',
    'about.title': 'ليه تيتان كلوب؟',
    'about.body': 'من سنة 2016 وإحنا شغالين على حاجة واحدة بس: نخلي كل عضو يوصل لأقصى نسخة منه. المكان مجهز بأحدث الأجهزة، والمدربين متابعين معاك أول بأول، مش بس بيفتحولك الباب.',
    'about.p1title': 'أجهزة عالمية', 'about.p1body': 'صالة مجهزة بأحدث معدات القوة والكارديو من ماركات عالمية.',
    'about.p2title': 'برامج مخصصة', 'about.p2body': 'كل عضو بياخد خطة تدريب وتغذية مبنية على هدفه بالظبط.',
    'about.p3title': 'مجتمع حقيقي', 'about.p3body': 'مسابقات شهرية، تحديات جماعية، ومتابعة مستمرة من فريق الكوتش.',
    'viewAllTrainers': 'شوف كل المدربين ←', 'viewAllPricing': 'تفاصيل كل الخطط ←',
    'trainers.title': 'فريق المدربين', 'trainers.subtitle': 'فريق معتمد دوليًا، متخصص في القوة، الكارديو، والتغذية الرياضية.',
    't1.name': 'كريم الشرقاوي', 't1.role': 'قوة وتضخيم', 't1.years': '9 سنين خبرة',
    't2.name': 'ياسمين فوزي', 't2.role': 'كارديو ولياقة وظيفية', 't2.years': '6 سنين خبرة',
    't3.name': 'عمر نبيل', 't3.role': 'رفع أثقال أوليمبي', 't3.years': '11 سنة خبرة',
    't4.name': 'مريم عادل', 't4.role': 'تغذية رياضية', 't4.years': '5 سنين خبرة',
    'pricing.title': 'خطط الاشتراك', 'pricing.subtitle': 'اختار الخطة اللي تناسب هدفك وميزانيتك.',
    'pricing.subtitle2': 'من غير عقود طويلة، وتقدر تلغي في أي وقت.',
    'joinNow': 'اشترك دلوقتي',
    'popular': 'الأكتر طلبًا', 'periodMo': '/شهر',
    'p1.name': 'أساسي', 'p2.name': 'برو', 'p3.name': 'إيليت',
    'schedule.title': 'جدول الحصص الأسبوعي',
    'schedule.loginHint': 'سجل دخولك عشان تقدر تحجز مكانك في أي حصة.',
    'schedule.book': 'احجز', 'schedule.booked': 'محجوز ✓', 'schedule.login': 'سجل دخول',
    'contact.title': 'تواصل معنا', 'contact.subtitle': 'عندك سؤال أو استفسار؟ ابعتلنا وهنرد عليك بسرعة.',
    'contact.send': 'ابعت الرسالة', 'contact.done': 'استلمنا رسالتك، هنرد عليك قريب.', 'contact.error': 'حصل خطأ، حاول تاني.',
    'cta.title': 'جاهز تبدأ رحلتك؟', 'cta.body': 'أول حصة تجريبية على حسابنا. تعال شوف المكان بنفسك.',
    'cta.button': 'احجز مكانك دلوقتي', 'cta.done': 'تمام! هيكلمك فريقنا خلال 24 ساعة.', 'cta.error': 'حصل خطأ، حاول تاني.',
    'testimonials.title': 'قالوا إيه عن تيتان كلوب',
    'ts1.quote': '"خسرت 14 كيلو في 5 شهور من غير ما أحس إني بحرم نفسي من حاجة. خطة الأكل والتمرين كانت مظبوطة عليا بالظبط."',
    'ts1.name': 'محمد طارق', 'ts1.role': 'عضو منذ سنتين',
    'ts2.quote': '"أول مرة أحس إن الكوتش شايفني كإنسانة مش رقم. المتابعة اليومية فرق معايا جدًا."',
    'ts2.name': 'نور سامي', 'ts2.role': 'عضوة منذ سنة',
    'ts3.quote': '"جربت جيمات كتير قبل كده، بس المكان ده بس اللي خلاني مكمل ومنضبط لحد دلوقتي."',
    'ts3.name': 'أحمد حلمي', 'ts3.role': 'عضو منذ 8 شهور',
    'login.title': 'تسجيل الدخول', 'login.button': 'دخول', 'login.noAccount': 'مالكش حساب؟', 'login.signup': 'اعمل حساب',
    'login.error': 'بيانات الدخول غلط، حاول تاني.', 'login.offline': 'الخدمة مش متاحة دلوقتي — الموقع لازم يترفع أونلاين ويتظبط عليه Supabase عشان تسجيل الدخول يشتغل.',
    'signup.title': 'اعمل حساب', 'signup.button': 'إنشاء الحساب', 'signup.haveAccount': 'عندك حساب بالفعل؟', 'signup.login': 'سجل دخول',
    'dashboard.welcome': 'أهلًا', 'dashboard.currentPlan': 'خطتك الحالية', 'dashboard.yourBookings': 'حصصك المحجوزة',
    'dashboard.noBookings': 'لسه معندكش حجوزات. روح لصفحة الجدول واحجز حصتك الأولى.', 'dashboard.cancel': 'إلغاء', 'dashboard.cancelled': 'اتلغت',
    'dashboard.needLogin': 'لازم تسجل دخولك الأول.',
    'portal.title': 'بوابة الأعضاء',
    'footer.tagline': 'القوة مش صدفة.', 'footer.address': 'الإسكندرية، مصر', 'footer.rights': 'كل الحقوق محفوظة',
    'ph.name': 'الاسم', 'ph.email': 'البريد الإلكتروني', 'ph.message': 'رسالتك', 'ph.phone': 'رقم الموبايل',
    'ph.password': 'كلمة السر', 'ph.fullname': 'الاسم بالكامل'
  },
  en: {
    'nav.home': 'Home', 'nav.trainers': 'Trainers', 'nav.pricing': 'Pricing', 'nav.schedule': 'Schedule', 'nav.contact': 'Contact', 'nav.login': 'Login', 'nav.dashboard': 'Dashboard', 'nav.logout': 'Sign out',
    'hero.eyebrow': 'Titan Club — Alexandria',
    'hero.title': 'Strength Has A Name',
    'hero.subtitle': "Not just a gym. A system for building your body and your discipline, one rep at a time, with coaches who've guided thousands of real transformations.",
    'hero.cta1': 'Book a Trial Session', 'hero.cta2': 'See Pricing',
    'hero.stat1': 'Active Members', 'hero.stat2': 'Certified Coaches', 'hero.stat3': 'Lifted Weekly', 'hero.stat3value': '340 Tons',
    'about.title': 'Why Titan Club?',
    'about.body': "Since 2016 we've focused on one thing: helping every member reach their strongest version. World-class equipment, and coaches who track your progress, not just check you in.",
    'about.p1title': 'World-Class Equipment', 'about.p1body': 'A floor fitted with premium strength and cardio machines.',
    'about.p2title': 'Personalized Programs', 'about.p2body': 'Every member gets a training and nutrition plan built around their goal.',
    'about.p3title': 'A Real Community', 'about.p3body': 'Monthly competitions, group challenges, and hands-on coaching.',
    'viewAllTrainers': 'View all trainers →', 'viewAllPricing': 'See full plan details →',
    'trainers.title': 'Our Trainers', 'trainers.subtitle': 'An internationally certified team specializing in strength, cardio, and sports nutrition.',
    't1.name': 'Karim El Sharkawy', 't1.role': 'Strength & Hypertrophy', 't1.years': '9 years experience',
    't2.name': 'Yasmine Fawzy', 't2.role': 'Cardio & Functional Fitness', 't2.years': '6 years experience',
    't3.name': 'Omar Nabil', 't3.role': 'Olympic Weightlifting', 't3.years': '11 years experience',
    't4.name': 'Mariam Adel', 't4.role': 'Sports Nutrition', 't4.years': '5 years experience',
    'pricing.title': 'Membership Plans', 'pricing.subtitle': 'Pick the plan that matches your goal and your budget.',
    'pricing.subtitle2': 'No long contracts. Cancel anytime.',
    'joinNow': 'Join now',
    'popular': 'Most popular', 'periodMo': '/mo',
    'p1.name': 'Basic', 'p2.name': 'Pro', 'p3.name': 'Elite',
    'schedule.title': 'Weekly Class Schedule',
    'schedule.loginHint': 'Log in to reserve your spot in any class.',
    'schedule.book': 'Book', 'schedule.booked': 'Booked ✓', 'schedule.login': 'Login',
    'contact.title': 'Contact Us', 'contact.subtitle': "Have a question? Send it over and we'll reply fast.",
    'contact.send': 'Send message', 'contact.done': "Message received — we'll get back to you soon.", 'contact.error': 'Something went wrong, please try again.',
    'cta.title': 'Ready to start?', 'cta.body': 'Your first trial session is on us. Come see the floor yourself.',
    'cta.button': 'Book Your Spot', 'cta.done': 'Done! Our team will call you within 24 hours.', 'cta.error': 'Something went wrong, please try again.',
    'testimonials.title': 'What our members say',
    'ts1.quote': '"I lost 14kg in 5 months without feeling deprived. The nutrition and training plan was built exactly around me."',
    'ts1.name': 'Mohamed Tarek', 'ts1.role': 'Member since 2 years',
    'ts2.quote': '"First time I felt like my coach saw me as a person, not a number. The daily check-ins made a real difference."',
    'ts2.name': 'Nour Sami', 'ts2.role': 'Member since 1 year',
    'ts3.quote': '"I\'ve tried a lot of gyms before, but this is the only place that kept me consistent this long."',
    'ts3.name': 'Ahmed Helmy', 'ts3.role': 'Member since 8 months',
    'login.title': 'Login', 'login.button': 'Log in', 'login.noAccount': "Don't have an account?", 'login.signup': 'Sign up',
    'login.error': 'Invalid credentials, please try again.', 'login.offline': 'This service is not available yet — the site needs to be hosted online with Supabase configured for login to work.',
    'signup.title': 'Create Account', 'signup.button': 'Create account', 'signup.haveAccount': 'Already have an account?', 'signup.login': 'Log in',
    'dashboard.welcome': 'Welcome', 'dashboard.currentPlan': 'Current plan', 'dashboard.yourBookings': 'Your bookings',
    'dashboard.noBookings': "You haven't booked anything yet. Head to the schedule page to book your first class.", 'dashboard.cancel': 'Cancel', 'dashboard.cancelled': 'Cancelled',
    'dashboard.needLogin': 'Please log in first.',
    'portal.title': 'Member Portal',
    'footer.tagline': 'Strength is not an accident.', 'footer.address': 'Alexandria, Egypt', 'footer.rights': 'All rights reserved',
    'ph.name': 'Name', 'ph.email': 'Email', 'ph.message': 'Your message', 'ph.phone': 'Phone number',
    'ph.password': 'Password', 'ph.fullname': 'Full name'
  }
};

var featureLists = {
  ar: {
    'p1.features': ['✓ دخول صالة الأجهزة', '✓ خزانة يومية', '✓ استشارة تغذية أولية'],
    'p2.features': ['✓ كل مزايا الأساسي', '✓ حصتين جماعيتين أسبوعيًا', '✓ خطة تغذية شهرية', '✓ متابعة مدرب شخصي'],
    'p3.features': ['✓ كل مزايا برو', '✓ تدريب شخصي أسبوعي', '✓ دخول غير محدود للحصص', '✓ أولوية الحجز']
  },
  en: {
    'p1.features': ['✓ Gym floor access', '✓ Daily locker', '✓ Initial nutrition consult'],
    'p2.features': ['✓ Everything in Basic', '✓ 2 group classes / week', '✓ Monthly nutrition plan', '✓ Personal coach check-ins'],
    'p3.features': ['✓ Everything in Pro', '✓ Weekly 1:1 personal training', '✓ Unlimited class access', '✓ Priority booking']
  }
};

var scheduleData = {
  ar: [
    { day: 'السبت', classes: [['07:00', 'كروس فيت'], ['18:00', 'رفع أثقال']] },
    { day: 'الأحد', classes: [['08:00', 'يوجا'], ['19:00', 'HIIT']] },
    { day: 'الإتنين', classes: [['07:00', 'كروس فيت'], ['18:00', 'ملاكمة']] },
    { day: 'التلات', classes: [['08:00', 'يوجا'], ['19:00', 'رفع أثقال']] },
    { day: 'الأربع', classes: [['07:00', 'HIIT'], ['18:00', 'ملاكمة']] },
    { day: 'الخميس', classes: [['08:00', 'كروس فيت'], ['17:00', 'يوجا']] },
    { day: 'الجمعة', classes: [['10:00', 'حصة عائلية مفتوحة']] }
  ],
  en: [
    { day: 'Saturday', classes: [['07:00', 'CrossFit'], ['18:00', 'Weightlifting']] },
    { day: 'Sunday', classes: [['08:00', 'Yoga'], ['19:00', 'HIIT']] },
    { day: 'Monday', classes: [['07:00', 'CrossFit'], ['18:00', 'Boxing']] },
    { day: 'Tuesday', classes: [['08:00', 'Yoga'], ['19:00', 'Weightlifting']] },
    { day: 'Wednesday', classes: [['07:00', 'HIIT'], ['18:00', 'Boxing']] },
    { day: 'Thursday', classes: [['08:00', 'CrossFit'], ['17:00', 'Yoga']] },
    { day: 'Friday', classes: [['10:00', 'Open Family Session']] }
  ]
};

function tr(key) { return (dict[currentLang] && dict[currentLang][key] !== undefined) ? dict[currentLang][key] : key; }

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  var langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = currentLang === 'ar' ? 'EN' : 'عربي';

  var heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.className = 'mt-6 text-5xl leading-[1.05] text-bone md:text-7xl ' + (currentLang === 'ar' ? 'font-display-ar' : 'font-display-en');

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (dict[currentLang][key] !== undefined) nodes[i].textContent = dict[currentLang][key];
  }
  var ph = document.querySelectorAll('[data-i18n-ph]');
  for (var j = 0; j < ph.length; j++) {
    var pkey = ph[j].getAttribute('data-i18n-ph');
    if (dict[currentLang][pkey] !== undefined) ph[j].setAttribute('placeholder', dict[currentLang][pkey]);
  }
  var lists = document.querySelectorAll('[data-i18n-list]');
  for (var k = 0; k < lists.length; k++) {
    var lkey = lists[k].getAttribute('data-i18n-list');
    var items = featureLists[currentLang][lkey];
    if (items) lists[k].innerHTML = items.map(function (t) { return '<li>' + t + '</li>'; }).join('');
  }
  if (typeof renderSchedule === 'function') renderSchedule();
  if (typeof onLanguageChanged === 'function') onLanguageChanged();
}

function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  safeSetLang(currentLang);
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', applyTranslations);
