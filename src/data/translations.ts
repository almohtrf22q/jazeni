import { Language } from '../types';

export interface Translations {
  nav: {
    home: string;
    about: string;
    menu: string;
    beverages: string;
    desserts: string;
    gallery: string;
    videos: string;
    offers: string;
    location: string;
    contact: string;
    langSwitch: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationLine: string;
    hotelLine: string;
    brandTitle: string;
    brandSubtitle: string;
    headline: string;
    subheadline: string;
    ctaMenu: string;
    ctaAmbiance: string;
    ctaMap: string;
    ctaContact: string;
    toggleVideoBg: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    body1: string;
    body2: string;
    pillars: {
      title: string;
      text: string;
    }[];
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    downloadPdf: string;
    noResults: string;
    clearFilters: string;
    loading: string;
    error: string;
    itemsCount: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    categories: {
      all: string;
      buffet: string;
      coffee: string;
      juices: string;
      desserts: string;
      seating: string;
      hotel: string;
    };
    prev: string;
    next: string;
    close: string;
  };
  videos: {
    kicker: string;
    title: string;
    subtitle: string;
    landscapeLabel: string;
    landscapeTitle: string;
    landscapeDesc: string;
    reelLabel: string;
    reelTitle: string;
    reelDesc: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    fullscreen: string;
  };
  offers: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  location: {
    kicker: string;
    title: string;
    hotelName: string;
    address: string;
    description: string;
    getDirections: string;
    openInMaps: string;
    callDirect: string;
    whatsappDirect: string;
    followUs: string;
    inquiryTitle: string;
    inquirySubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    guestsLabel: string;
    occasionLabel: string;
    occasions: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    validationError: string;
  };
  consent: {
    message: string;
    accept: string;
    decline: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    quickLinks: string;
    destination: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      menu: 'قائمة الطعام',
      beverages: 'المشروبات والقهوة',
      desserts: 'الحلويات',
      gallery: 'معرض الصور',
      videos: 'الفيديوهات',
      offers: 'العروض',
      location: 'موقعنا',
      contact: 'اتصل بنا',
      langSwitch: 'EN',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة'
    },
    hero: {
      locationLine: 'الخبر - أمام لولو | المملكة العربية السعودية',
      hotelLine: 'Golden Tulip Al Khobar Hotel — فندق جولدن توليب الخبر',
      brandTitle: 'GAZEBO',
      brandSubtitle: 'مطعم ومقهى جازيبو — GAZEBO CAFÉ & RESTAURANT',
      headline: 'نكهات تأسر الحواس... ولحظات تستحق أن تُعاش.',
      subheadline:
        'وجهة الضيافة الفندقية الراقية في الخبر، حيث تجتمع القهوة المحضرة بعناية، والمأكولات المتنوعة، والحلويات الفاخرة في أجواء تمنحك الراحة والخصوصية.',
      ctaMenu: 'تصفح قائمة الطعام',
      ctaAmbiance: 'استكشف الأجواء',
      ctaMap: 'موقعنا على الخريطة',
      ctaContact: 'تواصل معنا',
      toggleVideoBg: 'تشغيل/إيقاف العرض الحركي'
    },
    about: {
      kicker: 'الضيافة الفندقية الراقية',
      title: 'تجربة ضيافة مصممة لراحتك في الخبر - أمام لولو',
      lead: 'في رحاب فندق جولدن توليب الخبر، يقدم مطعم ومقهى جازيبو مساحة هادئة وأنيقة تجمع بين دفء الضيافة السعودية ورقي المطاعم الفندقية.',
      body1:
        'صُممت جلسات جازيبو لتمنح ضيوفنا في مدينة الخبر والمنطقة الشرقية ملاذاً مريحاً، سواء لبدء الصباح بفنجان قهوة مختصة، أو لاجتماع عمل هادئ، أو لقضاء أمسية دافئة برفقة الأهل والأصدقاء.',
      body2:
        'تتنوع اختياراتنا بين الوجبات الخفيفة والسندويشات، البرغر، البيتزا والمعكرونة الإيطالية، إلى جانب القهوة العربية والتركية، والعصائر الطازجة، والحلويات الشهية.',
      pillars: [
        {
          title: 'أجواء فندقية هادئة',
          text: 'إضاءة دافئة، أرائك مريحة، وزوايا مطلة تمنح كل جلسة طابعاً من الخصوصية والسكينة.'
        },
        {
          title: 'تنوع المذاقات',
          text: 'قائمة متوازنة تجمع بين المأكولات الساخنة، المشروبات المختصة، العصائر الطبيعية، والحلويات.'
        },
        {
          title: 'موقع حيوي ومباشر',
          text: 'موقع مميز في الخبر - أمام لولو داخل فندق جولدن توليب الخبر.'
        }
      ]
    },
    menu: {
      kicker: 'القائمة التفاعلية والأسعار',
      title: 'قائمة الطعام والمشروبات',
      subtitle: 'اختر التصنيف أو ابحث مباشرة بالاسم العربي أو الإنجليزي للاطلاع على كافة الأصناف والأسعار بالريال السعودي.',
      searchPlaceholder: 'ابحث عن صنف... مثل لاتيه، بيتزا، وافل',
      allCategories: 'جميع الأصناف',
      downloadPdf: 'تحميل القائمة بصيغة PDF',
      noResults: 'لم يتم العثور على أصناف مطابقة لبحثك.',
      clearFilters: 'عرض جميع الأصناف',
      loading: 'جاري تحميل قائمة الطعام...',
      error: 'تعذر تحميل قائمة الطعام حالياً. يرجى المحاولة لاحقاً.',
      itemsCount: 'صنف'
    },
    gallery: {
      kicker: 'لقطات حقيقية من جازيبو',
      title: 'معرض الصور والأجواء',
      subtitle: 'تصفح صوراً حقيقية للأطباق، القهوة، الحلويات، والجلسات الداخلية في فندق جولدن توليب الخبر.',
      categories: {
        all: 'الكل',
        buffet: 'البوفيه والمقبلات',
        coffee: 'القهوة والمشروبات',
        juices: 'العصائر',
        desserts: 'الحلويات',
        seating: 'الجلسات والأجواء',
        hotel: 'الفندق'
      },
      prev: 'الصورة السابقة',
      next: 'الصورة التالية',
      close: 'إغلاق العرض'
    },
    videos: {
      kicker: 'جولة مرئية داخل جازيبو',
      title: 'اكتشف الأجواء بالحركة والصوت',
      subtitle: 'شاهد تفاصيل الجلسات وتنوع الأطباق والمشروبات عبر العرض الأفقي الواسع أو فيديو الريلز العمودي.',
      landscapeLabel: 'عرض أفقي · 16:9',
      landscapeTitle: 'جولة داخل جلسات مقهى جازيبو',
      landscapeDesc: 'تشغيل صامت متواصل يعرض رحابة القاعات وتفاصيل الديكور الهادئ.',
      reelLabel: 'فيديو ريلز · 9:16',
      reelTitle: 'لحظات من الضيافة والمذاق في جولدن توليب',
      reelDesc: 'مقتطفات حقيقية من الفندق، الجلسات، البوفيه، الحلويات، والعصائر.',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      mute: 'كتم الصوت',
      unmute: 'تشغيل الصوت',
      fullscreen: 'ملء الشاشة'
    },
    offers: {
      kicker: 'تجارب الضيافة',
      title: 'تجارب وجلسات مختارة',
      subtitle: 'لحظات ضيافة مميزة تجمع بين تنوع المذاقات وهدوء الأجواء الفندقية في جازيبو.'
    },
    location: {
      kicker: 'الموقع والوصول والتواصل',
      title: 'موقعنا في الخبر - أمام لولو',
      hotelName: 'Golden Tulip Al Khobar Hotel — فندق جولدن توليب الخبر',
      address: 'الخبر - أمام لولو – المملكة العربية السعودية',
      description: 'يسعدنا استقبالكم في مطعم ومقهى جازيبو داخل فندق جولدن توليب الخبر. يمكنكم فتح الموقع مباشرة عبر خرائط Google للحصول على أسرع مسار للوصول.',
      getDirections: 'احصل على الاتجاهات',
      openInMaps: 'فتح الموقع في Google Maps',
      callDirect: 'اتصال مباشر',
      whatsappDirect: 'تواصل عبر واتساب',
      followUs: 'تابعونا عبر حساباتنا الرسمية',
      inquiryTitle: 'استفسار أو تنسيق جلسة',
      inquirySubtitle: 'أرسل استفسارك لتنسيق جلسة عائلية أو لقاء خاص، وسيتم تجهيز تفاصيل طلبك فوراً.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك',
      phoneLabel: 'رقم الجوال',
      phonePlaceholder: '05XXXXXXXX',
      guestsLabel: 'عدد الضيوف',
      occasionLabel: 'نوع الجلسة',
      occasions: ['جلسة قهوة وحلويات', 'غداء أو عشاء', 'لقاء عمل', 'جمعة عائلية'],
      notesLabel: 'ملاحظات إضافية',
      notesPlaceholder: 'أية تفاصيل تود إضافتها لطلبك...',
      submitBtn: 'تجهيز وإرسال الطلب',
      successTitle: 'تم استلام تفاصيل استفسارك',
      successBody: 'شكراً لتواصلك مع مطعم ومقهى جازيبو. يمكنك التوجه مباشرة عبر خرائط Google لزيارتنا في فندق جولدن توليب الخبر.',
      sendAnother: 'إرسال استفسار آخر',
      validationError: 'يرجى إدخال الاسم ورقم الجوال بشكل صحيح.'
    },
    consent: {
      message: 'نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح وتفعيل أدوات التحليل عند موافقتك.',
      accept: 'موافق',
      decline: 'رفض'
    },
    footer: {
      rights: 'جميع الحقوق محفوظة لـ مطعم ومقهى جازيبو — فندق جولدن توليب الخبر.',
      backToTop: 'العودة إلى الأعلى',
      quickLinks: 'روابط سريعة',
      destination: 'العنوان والموقع'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      beverages: 'Coffee & Drinks',
      desserts: 'Desserts',
      gallery: 'Gallery',
      videos: 'Videos',
      offers: 'Experiences',
      location: 'Location',
      contact: 'Contact',
      langSwitch: 'عربي',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu'
    },
    hero: {
      locationLine: 'Al Khobar - Opposite Lulu | Saudi Arabia',
      hotelLine: 'Golden Tulip Al Khobar Hotel',
      brandTitle: 'GAZEBO',
      brandSubtitle: 'GAZEBO CAFÉ & RESTAURANT',
      headline: 'Exceptional Flavors. Unforgettable Moments.',
      subheadline:
        'A refined hotel dining and café destination in Al Khobar opposite Lulu, bringing together carefully brewed coffee, international dishes, and artisan desserts in serene surroundings.',
      ctaMenu: 'Explore Menu',
      ctaAmbiance: 'Explore Ambiance',
      ctaMap: 'Our Map Location',
      ctaContact: 'Contact Us',
      toggleVideoBg: 'Toggle ambient backdrop motion'
    },
    about: {
      kicker: 'Luxury Hotel Hospitality',
      title: 'A Hospitality Sanctuary in Al Khobar - Opposite Lulu',
      lead: 'Nestled inside Golden Tulip Al Khobar Hotel, Gazebo Café & Restaurant offers a calm, elevated setting that pairs warm Saudi hospitality with refined hotel dining.',
      body1:
        'Every seating corner at Gazebo is designed to welcome guests across Al Khobar and the Eastern Province—whether for an unhurried morning coffee, a focused business conversation, or a warm evening gathering with family and friends.',
      body2:
        'Our kitchen and coffee bar feature freshly prepared sandwiches, burgers, classic Italian pasta and pizza, authentic Arabic and Turkish coffee, fresh fruit cocktails, and signature desserts.',
      pillars: [
        {
          title: 'Serene Lounge Seating',
          text: 'Warm lighting, plush armchairs, and sunlit window corners designed for unhurried comfort.'
        },
        {
          title: 'Curated Culinary Range',
          text: 'From specialty coffee and fresh juices to hot dishes and handcrafted desserts.'
        },
        {
          title: 'Prime Location',
          text: 'Located in Al Khobar directly opposite Lulu inside Golden Tulip Al Khobar Hotel.'
        }
      ]
    },
    menu: {
      kicker: 'Interactive Dining & Café Menu',
      title: 'Food, Coffee & Desserts Menu',
      subtitle: 'Filter by category or search in Arabic or English to browse all dishes, drinks, and SAR pricing.',
      searchPlaceholder: 'Search items... e.g. Latte, Pizza, Waffle',
      allCategories: 'All Categories',
      downloadPdf: 'Download PDF Menu',
      noResults: 'No menu items match your search.',
      clearFilters: 'Show All Items',
      loading: 'Loading Gazebo Menu...',
      error: 'Unable to load the menu right now. Please try again later.',
      itemsCount: 'items'
    },
    gallery: {
      kicker: 'Authentic Gazebo Moments',
      title: 'Photo Gallery & Ambiance',
      subtitle: 'Browse genuine photography of our seating halls, coffee, desserts, buffet, and hotel exterior.',
      categories: {
        all: 'All',
        buffet: 'Buffet & Appetizers',
        coffee: 'Coffee & Drinks',
        juices: 'Fresh Juices',
        desserts: 'Desserts',
        seating: 'Seating & Ambiance',
        hotel: 'Hotel'
      },
      prev: 'Previous image',
      next: 'Next image',
      close: 'Close lightbox'
    },
    videos: {
      kicker: 'Visual Walkthrough',
      title: 'Experience Gazebo in Motion',
      subtitle: 'Explore our quiet lounge seating, buffet spreads, desserts, and fresh drinks across widescreen and vertical reel formats.',
      landscapeLabel: 'Widescreen · 16:9',
      landscapeTitle: 'Inside Gazebo Lounge & Café Hall',
      landscapeDesc: 'Smooth muted walkthrough showcasing our sunlit windows and warm seating corners.',
      reelLabel: 'Vertical Reel · 9:16',
      reelTitle: 'Moments of Taste at Golden Tulip Al Khobar',
      reelDesc: 'Real highlights of the hotel, lounge seating, kitchen dishes, desserts, and coffee.',
      play: 'Play',
      pause: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      fullscreen: 'Fullscreen'
    },
    offers: {
      kicker: 'Hospitality Highlights',
      title: 'Curated Experiences',
      subtitle: 'Signature moments crafted around diverse flavors and tranquil hotel seating at Gazebo.'
    },
    location: {
      kicker: 'Location & Inquiries',
      title: 'Visit Us in Al Khobar - Opposite Lulu',
      hotelName: 'Golden Tulip Al Khobar Hotel',
      address: 'Al Khobar - Opposite Lulu, Kingdom of Saudi Arabia',
      description: 'We look forward to welcoming you at Gazebo Café & Restaurant inside Golden Tulip Al Khobar Hotel. Open our location directly in Google Maps for turn-by-turn directions.',
      getDirections: 'Get Directions',
      openInMaps: 'Open in Google Maps',
      callDirect: 'Call Directly',
      whatsappDirect: 'Chat on WhatsApp',
      followUs: 'Follow Official Channels',
      inquiryTitle: 'Guest Inquiry & Table Request',
      inquirySubtitle: 'Share your gathering preferences below for a smooth visit experience.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '05XXXXXXXX',
      guestsLabel: 'Guests',
      occasionLabel: 'Visit Type',
      occasions: ['Coffee & Desserts', 'Lunch or Dinner', 'Business Meeting', 'Family Gathering'],
      notesLabel: 'Additional Notes',
      notesPlaceholder: 'Any seating preference or request...',
      submitBtn: 'Submit Inquiry',
      successTitle: 'Inquiry Details Prepared',
      successBody: 'Thank you for reaching out to Gazebo Café & Restaurant. Use Google Maps below for direct navigation to Golden Tulip Al Khobar Hotel.',
      sendAnother: 'Send Another Inquiry',
      validationError: 'Please enter a valid name and mobile number.'
    },
    consent: {
      message: 'We use cookies to improve your browsing experience and enable analytics only with your consent.',
      accept: 'Accept',
      decline: 'Decline'
    },
    footer: {
      rights: 'All rights reserved — Gazebo Café & Restaurant at Golden Tulip Al Khobar Hotel.',
      backToTop: 'Back to Top',
      quickLinks: 'Navigation',
      destination: 'Location'
    }
  }
};
