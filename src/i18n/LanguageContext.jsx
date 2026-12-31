// src/i18n/LanguageContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    /* ── Navbar ── */
    nav_home: 'Home',
    nav_apartment: 'Apartment',
    nav_apartment_sub_1: 'One Bedroom',
    nav_apartment_sub_2: 'Two Bedroom',
    nav_apartment_sub_3: 'Three Bedroom',
    nav_services: 'Services',
    nav_about: 'About',
    nav_news: 'News',
    nav_properties: 'Properties',
    nav_contact: 'Contact',
    logo_brand: 'ድሪም Builder Real Estate',
    logo_sub: '',
    lang_switch: 'አማርኛ',
    lang_switch_label: 'Switch to Amharic',
    menu_toggle: 'Toggle menu',
    cta_call: '090 233 9503',

    /* ── Hero ── */
    hero_eyebrow: 'Welcome To ድሪም Builder Real Estate',
    hero_title: 'Find Your Dream Home',
    hero_subtitle:
      'Dream Builder Real Estate በሲኤምሲ አፍሪካ ኮንቬንሽን አጠገብ በአይነቱ ለየት ያለና ሁሉንም ነገር በአንድ ግቢ ያካተተ ዘመናዊ መንደር ለሽያጭ አቅርቧል።',
      
      hero_subtitle2: "ምቹ መኖሪያ ከባለ 1 አእስከ ባለ 3 መኝታ በ 30% ቅናሽ አቅርቦሎታል",
    contactNumber: 'ይደዉሉ፡+251902339503',
    // hero_cta_secondary: 'Book Free Consultation',
    // hero_trust_1: 'Verified listings only',
    // hero_trust_2: 'Clean-title checks',
    // hero_trust_3: 'Diaspora-friendly service',

 

   

    /* ── Services ── */
    services_eyebrow: '',
    services_header: 'Why Dream Builders Real Estate',
    // Servicecard_image:asd,
    // servicescard_footer_: '',

    services_subtitle:
      'Our property features on-site shops, providing you with the ease of daily life. For those seeking an active lifestyle, our gym, swimming pool, and playground offer endless opportunities for recreation and relaxation.',
   

    /* ── About ── */
    about_eyebrow: 'About US',
    about_title: 'The Exclusive and Premium Luxury Apartment Builder',
    about_p1:
      'Dream Builders Real Estate is dedicated to developing high-quality residential properties and providing exceptional real estate investment opportunities. We combine modern design, quality construction, and customer-focused service to help individuals and families find their dream homes and build lasting value through real estate.',
     
    /* ── New Posts ── */
    newposts_title: 'Latest News',
    newposts_whatsapp: 'Send via WhatsApp',
    newposts_call: 'Call Now',
    newposts_wa_message:
      "Hello Dream Builders Real Estate Property, I'm interested in this listing.",

    /* ── Contact ── */
    contact_eyebrow: 'Get in Touch',
    contact_title: "Let's Find Your Perfect Property",
    contact_lead:
      "",
    contact_call_label: 'Call us',
    contact_email_label: 'Email',
    contact_whatsapp_label: 'WhatsApp',
    contact_whatsapp_value: 'Chat with watsapp',
    contact_office_label: 'Site Location',
    contact_office_value: 'Addis Ababa, CMC,Yetebaberut',
    contact_hours_label: 'Working Hours',
    contact_hours_value: 'Mon – Sat: 8:30 AM – 5:00 PM',
    contact_name: 'Full Name',
    contact_name_placeholder: 'Your full name',
    contact_phone: 'Phone Number',
    contact_phone_placeholder: '+251 9xx xxx xxx',
    contact_interest: 'I am interested in',
    contact_interest_buy_home: 'Buying a home',
    contact_interest_buy_luxury: 'Buying a luxury apartment',
    contact_interest_sell: 'Selling a property',
    contact_interest_rent: 'Renting',
    contact_interest_commercial: 'Commercial property',
    contact_interest_diaspora: 'Diaspora investment',
    contact_interest_valuation: 'Property valuation',
    contact_message: 'Message',
    contact_message_placeholder:
      'Tell us your budget, preferred area, or any questions…',
    contact_send: 'Send via WhatsApp',
    contact_call_button: 'Call Now',
    contact_success_prefix: "WhatsApp opened in a new tab. If it didn't open, ",
    contact_success_link: 'click here',
    contact_success_suffix: '.',
    contact_wa_message_prefix:
      'Hello Dream Builders Real Estate Property, my name is',
    contact_wa_message_phone: 'Phone:',
    contact_wa_message_interest: 'Interest:',
    contact_wa_message_message: 'Message:',
    contact_wa_message_default: 'I would like more information.',

    /* ── Map (Contact) ── */
    contact_map_title: 'Dream Builders Real Estate Property location map',
    contact_map_open: 'Open in Google Maps',

    /* ── Footer ── */
    footer_brand: 'ድሪም Builder Real Estate',
    footer_sub: ' ',
    footer_about:
      'ድሪም Builder Real Estate— luxury apartments, bedrooms for sale at CMC,Addis Ababa. Personally verified listings, transparent pricing, clean-title guaranteed.',
    footer_quick_links: 'Quick Links',
    footer_properties_for_sale: 'Properties For Sale',
    footer_contact: 'Contact',
    footer_prop_1: 'Luxury Apartments',
    footer_prop_2: 'Bedroom Residences',
    footer_prop_3: '',
    footer_prop_4: '',
    footer_prop_5: '',
    footer_address: 'CMC,Yetebaberut',
    footer_phone_label: 'Phone:',
    footer_email_label: 'Email:',
    footer_whatsapp: 'WhatsApp',
    footer_rights: 'All rights reserved.',
    footer_location: 'CMC,Yetebaberut,Addis Ababa',
  },

  am: {
    /* ── Navbar ── */
    nav_home: 'መነሻ',
    nav_properties: 'አፓርትመት',
    nav_properties_sub_1: 'አንድ መኝታ ቤት',
    nav_properties_sub_2: 'ሁለት መኝታ ቤት',
    nav_properties_sub_3: 'ሶስት መኝታ ቤት',
    nav_services: 'አገልግሎቶች',
    nav_about: 'ስለ እኛ',
    nav_news: 'አዲስ ዝርዝሮች ',
    nav_contact: 'አግኙን',
    logo_brand: 'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ',
    logo_sub: '',
    lang_switch: 'English',
    lang_switch_label: 'Switch to English',
    menu_toggle: 'ምናሌ ቀይር',
    cta_call: '090 233 9503',

    /* ── Hero ── */
    hero_eyebrow: 'የቅንጦት ሪል እስቴት · የድሪም ሪል እስቴት አማካሪ',
    hero_title: 'በአዲስ አበባ ቅንጡ አፓርታማዎችን እኛጋ ያገኛሉ',
    hero_subtitle:
      'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ በሲኤምሲ፣ የካ፣ ቦሌ እና ከዚያም በላይ የቅንጦት አፓርታማዎችን፣ ዘመናዊ የመኝታ ቤቶችን እና ለሽያጭ ያሉ ከፍተኛ ደረጃ ህንፃዎችን በታማኝነት ያገናኝዎታል።',
    hero_cta_primary: 'ንብረቶችን ይመልከቱ',
    hero_cta_secondary: 'ነጻ ምክክር ይያዙ',
    hero_trust_1: 'የተረጋገጡ ዝርዝሮች ብቻ',
    hero_trust_2: 'ንጹህ የባለቤትነት ማረጋገጫ',
    hero_trust_3: 'ለዲያስፖራ ተስማሚ አገልግሎት',

   

    

    /* ── Services ── */
    services_eyebrow: 'ለሽያጭ ያሉ ንብረቶች',
    services_title: 'በአዲስ አበባ ለሽያጭ ያሉ የቅንጦት ንብረቶች',
    services_subtitle:
      'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ በሲኤምሲ፣ የካ፣ ቦሌ እና በአካባቢው የቅንጦት አፓርታማዎችን፣ የመኝታ ቤት መኖሪያዎችን፣ ቪላዎችን እና ህንፃዎችን በመሸጥ ላይ ትኩረት ያደርጋል።',
    services_lead:
      'ከመጀመሪያ እይታ እስከ የመጨረሻ ፊርማ — የህልምዎን ንብረት በመግዛት በእያንዳንዱ ደረጃ እንመራዎታለን።',
    service_buy_title: 'የቅንጦት አፓርታማ ሽያጭ',
    service_buy_desc:
      'በሲኤምሲ፣ የካ፣ ቦሌ እና በአካባቢው የአዲስ አበባ ሰፈሮች የቅንጦት አፓርታማዎች — ዘመናዊ ጌጣጌጥ፣ ሰፊ ክፍሎች እና የተረጋገጠ ንጹህ የባለቤትነት።',
    service_buy_badge: 'በጣም ተፈላጊ',
    service_bedrooms_title: 'የመኝታ ቤት መኖሪያዎች ለሽያጭ',
    service_bedrooms_desc:
      'ለምቾት የቤተሰብ ኑሮ የተሰሩ ዘመናዊ 2፣ 3፣ 4 እና 5 መኝታ ቤት ቤቶች — በግል የተመረመሩ እና ለፈጣን ግዢ ዝግጁ።',
    service_villas_title: 'ቪላዎች እና ራሳቸውን የቻሉ ቤቶች',
    service_villas_desc:
      'የግል የአትክልት ቦታ፣ የመኪና ማቆሚያ እና የላቀ ጌጣጌጥ ያላቸው ራሳቸውን የቻሉ የቅንጦት ቪላዎች — ለቤተሰቦች እና ለዲያስፖራ ገዢዎች ተስማሚ።',
    service_buildings_title: 'ህንፃዎች እና የንግድ ክፍሎች',
    service_buildings_desc:
      'በዋና የአዲስ አበባ ቦታዎች ለሽያጭ ያሉ ሙሉ ህንፃዎች፣ የቢሮ ፎቆች እና የችርቻሮ ቦታዎች — ለባለሀብቶች እና ለንግድ ባለቤቶች ተስማሚ።',
    service_diaspora_title: 'የዲያስፖራ ንብረት ግዢ',
    service_diaspora_desc:
      'ከውጭ ሀገር ኢትዮጵያን ንብረት በሙሉ መተማመን ይግዙ — የቪዲዮ እይታዎች፣ ንጹህ የባለቤትነት ማረጋገጫ እና አስተማማኝ ሰነድ ይካተታል።',
    service_diaspora_badge: 'ለዲያስፖራ',
    service_verified_title: 'የተረጋገጡ ዝርዝሮች ብቻ',
    service_verified_desc:
      'የምንሸጠው እያንዳንዱ ንብረት በግል የተመረመረ እና በህግ የተረጋገጠ ነው — ከግዢ በኋላ ምንም የተደበቀ ችግር የለም።',
    service_enquire: 'አሁን ይጠይቁ →',
    services_cta_text:
      'የህልምዎን ንብረት ለመግዛት ተዘጋጅተዋል? ነጻ እይታ ይያዙ — በበጀትዎ እና በሚመርጡት አካባቢ ምርጥ ዝርዝሮችን እናሳይዎታለን።',
    services_cta_button: 'ነጻ እይታ ይያዙ',

    /* ── About ── */
    about_eyebrow: 'ስለ ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ',
    about_title: 'ምርጥ የሪል እስቴት ሽያጭ አቅራቢ',
    about_p1:
      'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ በአዲስ አበባ ሲኤምሲ እና የካ አካባቢ የምትገኝ። በቅንጦት አፓርታማዎች፣ በዘመናዊ የመኝታ ቤት መኖሪያዎች እና በከፍተኛ ደረጃ ህንፃዎች ሽያጭ ላይ ያተኩራል፤ ቤተሰቦችን፣ ባለሀብቶችን እና በውጭ ሀገር የሚኖሩ ደንበኞችን በሙሉ መተማመን እንዲገዙ እና እንዲሸጡ ትረዳለች።',
    about_p2:
      'ይህ ድረ-ገጽ ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ ይፋዊ መድረክ ነው፤ በድሪም ሪል እስቴት በኩል የምትወክላቸውን ንብረቶች የምታሳይበት። እያንዳንዱ ዝርዝር በግል የተረጋገጠ፣ እያንዳንዱ ዋጋ ግልጽ እና እያንዳንዱ ውይይት ታማኝ ነው — ስለዚህ ምን እንደሚያገኙ ሁልጊዜ በትክክል ያውቃሉ።',
    about_p3:
      'ከድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ ጋር መስራት የታመነ የሪል እስቴት ኩባንያ ድጋፍን ከተሰጡ አማካሪ የግል ትኩረት ጋር ማጣመር ማለት ነው — ከመጀመሪያ እይታ እስከ የመጨረሻ ፊርማ።',
    about_point_1: 'በድሪም ሪል እስቴት ፈቃድ ያለው የሽያጭ አማካሪ',
    about_point_2: 'በሲኤምሲ፣ የካ፣ ቦሌ እና በአካባቢው የአዲስ አበባ ሰፈሮች የአካባቢ እውቀት',
    about_point_3: 'በግል የተመረጡ የቅንጦት አፓርታማዎች፣ መኝታ ቤቶች እና ህንፃዎች — ሁሉም የተረጋገጡ ዝርዝሮች',
    about_point_4: 'ግልጽ ዋጋ — ምንም የተደበቀ ክፍያ፣ ምንም ግፊት የለም',
    about_point_5: 'ለአካባቢ ገዢዎች እና በውጭ ሀገር ለሚኖሩ ባለሀብቶች ድጋፍ',
    about_point_6: 'በእያንዳንዱ ንብረት ላይ ንጹህ የባለቤትነት ማረጋገጫ እና አስተማማኝ ሰነድ',
    about_badge_number: '10+',
    about_badge_label: 'የአካባቢ የልምድ ዓመታት',
    about_cta: 'ነጻ ምክክር ይያዙ',
    about_img_alt: 'የጽዮን ድሪም ቢልደርስ ፕሮፐርቲ አማካሪ ከደንበኛ ጋር',

    
    /* ── CTA band ── */
    ctaband_title: 'የህልምዎን ቤት ለማግኘት ተዘጋጅተዋል?',
    ctaband_subtitle:
      'ዛሬ ይደውሉ ወይም በዋትስአፕ ያግኙ ጽዮን ድሪም ቢልደርስ ፕሮፐርቲ — ነጻ ምክክር፣ ምንም ግዴታ የለም።',

    /* ── New Posts ── */
    newposts_title: 'የቅርብ ጊዜ ማስታወቂዎች',
    newposts_whatsapp: 'በዋትስአፕ ላክ',
    newposts_call: 'አሁን ይደውሉ',
    newposts_wa_message:
      'ጤና ይስጥልኝ ጽዮን ድሪም ቢልደርስ ፕሮፐርቲ፣ በዚህ ዝርዝር ፍላጎት አለኝ።',

    /* ── Contact ── */
    contact_eyebrow: 'አግኙን',
    contact_title: 'ትክክለኛውን ንብረትዎን እንፈልግ',
    contact_lead:
      'ምን እንደሚፈልጉ ይንገሩን ጽዮን ድሪም ቢልደርስ ፕሮፐርቲ በቅርቡ ምላሽ ትሰጣለች — ግዢ፣ ሽያጭ፣ ኪራይ ወይም ኢንቨስትመንት።',
    contact_call_label: 'ይደውሉ',
    contact_email_label: 'ኢሜይል',
    contact_whatsapp_label: 'ዋትስአፕ',
    contact_whatsapp_value: 'ከጽዮን ድሪም ቢልደርስ ጋር ይወያዩ',
    contact_office_label: 'ሳይት',
    contact_office_value: 'አዲስ አበባ፣ ሲኤምሲ፣ ድሪም ህንፃ 3ኛ ፎቅ',
    contact_hours_label: 'የስራ ሰዓቶች',
    contact_hours_value: 'ሰኞ – ቅዳሜ፡ 8:30 – 17:00',
    contact_name: 'ሙሉ ስም',
    contact_name_placeholder: 'ሙሉ ስምዎ',
    contact_phone: 'ስልክ ቁጥር',
    contact_phone_placeholder: '+251 9xx xxx xxx',
    contact_interest: 'የምፈልገው',
    contact_interest_buy_home: 'ቤት መግዛት',
    contact_interest_buy_luxury: 'የቅንጦት አፓርታማ መግዛት',
    contact_interest_sell: 'ንብረት መሸጥ',
    contact_interest_rent: 'መከራየት',
    contact_interest_commercial: 'የንግድ ንብረት',
    contact_interest_diaspora: 'የዲያስፖራ ኢንቨስትመንት',
    contact_interest_valuation: 'የንብረት ዋጋ ግምት',
    contact_message: 'መልእክት',
    contact_message_placeholder:
      'በጀትዎን፣ የሚመርጡትን አካባቢ ወይም ጥያቄዎን ይንገሩን…',
    contact_send: 'በዋትስአፕ ላክ',
    contact_call_button: 'አሁን ይደውሉ',
    contact_success_prefix: 'ዋትስአፕ በአዲስ ትር ተከፈተ። ካልተከፈተ፣ ',
    contact_success_link: 'እዚህ ይጫኑ',
    contact_success_suffix: '።',
    contact_wa_message_prefix:
      'ጤና ይስጥልኝ ጽዮን ድሪም ቢልደርስ ፕሮፐርቲ፣ ስሜ',
    contact_wa_message_phone: 'ስልክ:',
    contact_wa_message_interest: 'ፍላጎት:',
    contact_wa_message_message: 'መልእክት:',
    contact_wa_message_default: 'ተጨማሪ መረጃ እፈልጋለሁ።',

    /* ── Map (Contact) ── */
    contact_map_title: 'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ አካባቢ ካርታ',
    contact_map_open: 'በGoogle Maps ይክፈቱ',

    /* ── Footer ── */
    footer_brand: 'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ',
    footer_sub: '',
    footer_about:
      'ድሪም ቢውልደርስ ሪል እስቴት ፕሮፐርቲ — በሲኤምሲ፣ የካ፣ ቦሌ እና በአዲስ አበባ ለሽያጭ ያሉ የቅንጦት አፓርታማዎች፣ መኝታ ቤቶች፣ ቪላዎች እና ህንፃዎች። በግል የተረጋገጡ ዝርዝሮች፣ ግልጽ ዋጋ፣ የተረጋገጠ ንጹህ የባለቤትነት።',
    footer_quick_links: 'ፈጣን አገናኞች',
    footer_properties_for_sale: 'ለሽያጭ ያሉ ንብረቶች',
    footer_contact: 'አግኙን',
    footer_prop_1: 'የቅንጦት አፓርታማዎች',
    footer_prop_2: 'የመኝታ ቤት መኖሪያዎች',
    footer_prop_3: 'ቪላዎች እና ራሳቸውን የቻሉ ቤቶች',
    footer_prop_4: 'ህንፃዎች እና የንግድ ክፍሎች',
    footer_prop_5: 'የዲያስፖራ ግዢዎች',
    footer_address: 'ሲኤምሲ፣ ድሪም ህንፃ 3ኛ ፎቅ፣ የካ፣ አዲስ አበባ',
    footer_phone_label: 'ስልክ፡',
    footer_email_label: 'ኢሜይል፡',
    footer_whatsapp: 'ዋትስአፕ — ከጽዮን ጋር ይወያዩ',
    footer_rights: 'መብቱ በህግ የተጠበቀ ነው።',
    footer_location: 'አዲስ አበባ፣ ኢትዮጵያ',
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem('preferredLang') || 'en'
  );

  useEffect(() => {
    localStorage.setItem('preferredLang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => setLang((v) => (v === 'en' ? 'am' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);