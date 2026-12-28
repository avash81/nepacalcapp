(function () {
  const SITE_BASE = 'https://nepacalc.com';
  const STORAGE_LANG = 'nepacalc_app_lang_v1';
  const STORAGE_THEME = 'nepacalc_app_theme_v1';
  const STORAGE_PINS = 'nepacalc_nepal_pins_v1';
  const STORAGE_RATES = 'nepacalc_cached_rates_v1';
  const STORAGE_NOTES = 'nepacalc_notes_v1';
  const STORAGE_CAL_EVENTS = 'nepacalc_live_calendar_events_v1';

  const ICONS = {
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"></path></svg>',
    calendar: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    rates: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>',
    tools: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="8" y2="11.01"></line><line x1="12" y1="11" x2="12" y2="11.01"></line><line x1="16" y1="11" x2="16" y2="11.01"></line><line x1="8" y1="15" x2="8" y2="15.01"></line><line x1="12" y1="15" x2="12" y2="15.01"></line><line x1="16" y1="15" x2="16" y2="15.01"></line></svg>',
    more: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect></svg>',
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    refresh: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>',
    pin: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    pinFilled: '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    coins: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"></circle><path d="M18.09 10.37A6 6 0 1 1 10.34 18"></path><path d="M7 6h1v4"></path></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    scale: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"></path><path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h18"></path></svg>',
    bolt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    drop: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
    car: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"></path><circle cx="6.5" cy="16.5" r="2.5"></circle><circle cx="16.5" cy="16.5" r="2.5"></circle></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M20 21a8 8 0 1 0-16 0"></path></svg>',
    percent: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    land: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>',
    bank: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="21"></line><line x1="3" y1="10" x2="21" y2="10"></line><polyline points="5 6 12 3 19 6"></polyline><line x1="4" y1="10" x2="4" y2="21"></line><line x1="20" y1="10" x2="20" y2="21"></line><line x1="8" y1="14" x2="8" y2="17"></line><line x1="12" y1="14" x2="12" y2="17"></line><line x1="16" y1="14" x2="16" y2="17"></line></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    arrowRight: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  };

  // Upcoming Nepal festivals (AD dates in UTC+05:45)
  const FESTIVALS = [
    { nameEn: 'Tamu Lhosar', nameNe: 'तमु ल्होसार', ad: '2026-12-30' },
    { nameEn: 'Maghe Sankranti', nameNe: 'माघे संक्रान्ति', ad: '2027-01-15' },
    { nameEn: 'Sonam Lhosar', nameNe: 'सोनाम ल्होसार', ad: '2027-02-07' },
    { nameEn: 'Maha Shivaratri', nameNe: 'महाशिवरात्रि', ad: '2027-03-06' },
    { nameEn: 'Fagu Purnima', nameNe: 'फागु पूर्णिमा', ad: '2027-03-22' },
    { nameEn: 'New Year 2084', nameNe: 'नयाँ वर्ष २०८४', ad: '2027-04-14' },
  ];

  // Full Nepal Tools + National & International Market Rates Catalog (54 unique tools)
  const TOOLS = [
    // Calendar & Date
    { id: 'calendar', cat: 'calendar', icon: 'calendar', tone: 'red', title: 'Nepali Calendar 2083', titleNe: 'नेपाली पात्रो २०८३', desc: 'Tithi, festivals, holidays & Sait', descNe: 'तिथि, चाडपर्व, बिदा र साइत', path: '/nepali-calendar/', kw: 'patro nepali calendar 2083 tithi holiday' },
    { id: 'bs-ad', cat: 'calendar', icon: 'clock', tone: 'teal', title: 'BS to AD Converter', titleNe: 'BS / AD मिति रूपान्तरण', desc: 'Convert Nepali & English dates', descNe: 'नेपाली र अङ्ग्रेजी मिति रूपान्तरण', path: '/calculator/nepali-date/', kw: 'date converter bs ad english nepali' },
    { id: 'nepali-age', cat: 'calendar', icon: 'user', tone: 'indigo', title: 'Nepali Age Calculator', titleNe: 'नेपाली उमेर क्याल्कुलेटर', desc: 'Exact age in BS & AD', descNe: 'BS र AD अनुसार ठ्याक्कै उमेर', path: '/calculator/nepali-age-calculator/', kw: 'age dob bs ad birthday' },
    { id: 'lok-sewa-age', cat: 'calendar', icon: 'user', tone: 'blue', title: 'Lok Sewa Age Check', titleNe: 'लोक सेवा उमेर', desc: 'Public service age eligibility', descNe: 'लोक सेवा परीक्षा उमेर योग्यता', path: '/calculator/lok-sewa-age/', kw: 'lok sewa age eligibility exam' },
    { id: 'citizenship-age', cat: 'calendar', icon: 'user', tone: 'purple', title: 'Citizenship Age', titleNe: 'नागरिकता उमेर', desc: 'Nepal citizenship eligibility', descNe: 'नेपाली नागरिकता उमेर योग्यता', path: '/calculator/nepal-citizenship-age/', kw: 'citizenship age nagarikta nepal' },
    { id: 'date-duration', cat: 'calendar', icon: 'clock', tone: 'slate', title: 'Date Duration', titleNe: 'मिति अवधि', desc: 'Days, months & years between dates', descNe: 'दुई मिति बीचको दिन, महिना र वर्ष', path: '/calculator/date-duration/', kw: 'date duration difference days' },

    // Market Rates & Forex
    { id: 'gold-np', cat: 'rates', icon: 'coins', tone: 'amber', title: 'Nepal Gold Price', titleNe: 'नेपाल सुनको भाउ', desc: 'Daily FENEGOSIDA 24K & 22K rate', descNe: 'दैनिक FENEGOSIDA 24K र 22K दर', path: '/market-rates/live-gold-price/', kw: 'gold sun fenegosida tola nepal' },
    { id: 'silver-np', cat: 'rates', icon: 'coins', tone: 'slate', title: 'Nepal Silver Price', titleNe: 'नेपाल चाँदीको भाउ', desc: 'Live per tola & 10g silver rate', descNe: 'प्रति तोला र १० ग्राम चाँदी दर', path: '/market-rates/silver-price-nepal/', kw: 'silver chandi fenegosida tola' },
    { id: 'forex-np', cat: 'rates', icon: 'globe', tone: 'emerald', title: 'NRB Forex Rates', titleNe: 'NRB विनिमय दर', desc: 'Official buy & sell exchange rates', descNe: 'आधिकारिक खरिद र बिक्री विनिमय दर', path: '/market-rates/exchange-rate-nepal/', kw: 'forex exchange rate nrb usd eur gbp aed' },
    { id: 'intl-gold', cat: 'rates', icon: 'globe', tone: 'blue', title: 'Global Gold & Silver', titleNe: 'विश्व सुन र चाँदी', desc: 'International spot USD/oz rates', descNe: 'अन्तर्राष्ट्रिय स्पट USD/oz दर', path: '/international/gold-silver-price/', kw: 'international global gold silver spot usd oz' },
    { id: 'uk-gold', cat: 'rates', icon: 'coins', tone: 'indigo', title: 'UK Gold & Silver', titleNe: 'UK सुन र चाँदी', desc: 'International GBP bullion rates', descNe: 'बेलायत GBP बुलियन दर', path: '/international/uk-gold-silver/', kw: 'uk london gold silver gbp' },
    { id: 'au-gold', cat: 'rates', icon: 'coins', tone: 'teal', title: 'Australia Gold & Silver', titleNe: 'अष्ट्रेलिया सुन र चाँदी', desc: 'Live AUD bullion rates', descNe: 'अष्ट्रेलिया AUD बुलियन दर', path: '/international/australia-gold-silver/', kw: 'australia aud gold silver' },
    { id: 'ca-gold', cat: 'rates', icon: 'coins', tone: 'red', title: 'Canada Gold & Silver', titleNe: 'क्यानडा सुन र चाँदी', desc: 'Live CAD bullion rates', descNe: 'क्यानडा CAD बुलियन दर', path: '/international/canada-gold-silver/', kw: 'canada cad gold silver' },
    { id: 'de-gold', cat: 'rates', icon: 'coins', tone: 'slate', title: 'Germany Gold & Silver', titleNe: 'जर्मनी सुन र चाँदी', desc: 'Live EUR bullion rates', descNe: 'जर्मनी EUR बुलियन दर', path: '/international/germany-gold-silver/', kw: 'germany eur gold silver' },
    { id: 'fr-gold', cat: 'rates', icon: 'coins', tone: 'blue', title: 'France Gold & Silver', titleNe: 'फ्रान्स सुन र चाँदी', desc: 'Live EUR bullion rates', descNe: 'फ्रान्स EUR बुलियन दर', path: '/international/france-gold-silver/', kw: 'france eur gold silver' },
    { id: 'nl-gold', cat: 'rates', icon: 'coins', tone: 'orange', title: 'Netherlands Gold', titleNe: 'नेदरल्यान्ड्स सुन र चाँदी', desc: 'Live EUR bullion rates', descNe: 'नेदरल्यान्ड्स EUR बुलियन दर', path: '/international/netherlands-gold-silver/', kw: 'netherlands eur gold silver' },
    { id: 'dubai-gold', cat: 'rates', icon: 'coins', tone: 'amber', title: 'Dubai Gold Rate', titleNe: 'दुबई सुन दर', desc: 'Live AED 24K/22K/18K rates', descNe: 'दुबई AED 24K/22K/18K दर', path: '/international/dubai-gold-rate/', kw: 'dubai uae aed gold rate' },
    { id: 'platinum-intl', cat: 'rates', icon: 'rates', tone: 'slate', title: 'Global Platinum', titleNe: 'प्लाटिनम दर', desc: 'Live international platinum', descNe: 'अन्तर्राष्ट्रिय प्लाटिनम दर', path: '/international/platinum/', kw: 'platinum global metal price' },
    { id: 'palladium-intl', cat: 'rates', icon: 'rates', tone: 'purple', title: 'Global Palladium', titleNe: 'प्यालेडियम दर', desc: 'Live international palladium', descNe: 'अन्तर्राष्ट्रिय प्यालेडियम दर', path: '/international/palladium/', kw: 'palladium global metal price' },
    { id: 'copper-intl', cat: 'rates', icon: 'rates', tone: 'orange', title: 'Global Copper Price', titleNe: 'विश्व तामाको भाउ', desc: 'International copper market rate', descNe: 'अन्तर्राष्ट्रिय तामा बजार दर', path: '/international/copper/', kw: 'copper international metal rate' },
    { id: 'gs-ratio', cat: 'rates', icon: 'scale', tone: 'indigo', title: 'Gold/Silver Ratio', titleNe: 'सुन/चाँदी अनुपात', desc: 'Global XAU/XAG ratio tracker', descNe: 'विश्व XAU/XAG अनुपात', path: '/international/gold-silver-ratio/', kw: 'gold silver ratio xau xag' },
    { id: 'btc-intl', cat: 'rates', icon: 'rates', tone: 'amber', title: 'Bitcoin Price', titleNe: 'बिटकोइन दर', desc: 'Global BTC/USD live rate', descNe: 'विश्व BTC/USD प्रत्यक्ष दर', path: '/international/bitcoin/', kw: 'bitcoin btc crypto price' },
    { id: 'rate-history', cat: 'rates', icon: 'rates', tone: 'blue', title: 'Gold Rate History', titleNe: 'सुन भाउ इतिहास', desc: 'Historical gold & silver chart', descNe: 'पुराना सुन र चाँदीको भाउ चार्ट', path: '/market-rates/history/', kw: 'gold silver history chart nepal' },
    { id: 'remittance', cat: 'rates', icon: 'wallet', tone: 'teal', title: 'Remittance Guide', titleNe: 'रेमिट्यान्स दर', desc: 'Compare transfer rates to Nepal', descNe: 'नेपाल पैसा पठाउने दर तुलना', path: '/market-rates/remittance/', kw: 'remittance send money nepal npr' },
    { id: 'gold-conv', cat: 'rates', icon: 'scale', tone: 'amber', title: 'Gold Converter', titleNe: 'सुन तौल कन्भर्टर', desc: 'Tola, Aana, Gram & Lal', descNe: 'तोला, आना, ग्राम र लाल रूपान्तरण', path: '/calculator/gold-converter/', kw: 'tola aana gram lal gold weight' },
    { id: 'silver-conv', cat: 'rates', icon: 'scale', tone: 'slate', title: 'Silver Converter', titleNe: 'चाँदी तौल कन्भर्टर', desc: 'Tola to gram & price calc', descNe: 'तोलाबाट ग्राम र मूल्य गणना', path: '/calculator/silver-converter/', kw: 'silver converter tola gram' },
    { id: 'gold-tax', cat: 'rates', icon: 'percent', tone: 'orange', title: 'Gold Tax & Custom', titleNe: 'सुन कर र भन्सार', desc: 'Jewelry & import duty estimate', descNe: 'गरगहना कर र भन्सार अनुमान', path: '/calculator/gold-tax/', kw: 'gold tax custom import nepal' },
    { id: 'currency-conv', cat: 'rates', icon: 'globe', tone: 'emerald', title: 'Currency Converter', titleNe: 'मुद्रा रूपान्तरण', desc: 'Convert global FX to NPR', descNe: 'विदेशी मुद्रा नेपाली रुपैयाँमा गणना', path: '/calculator/currency-converter/', kw: 'currency converter usd npr' },

    // Tax, Salary & NEPSE
    { id: 'nepal-tax', cat: 'finance', icon: 'percent', tone: 'red', title: 'Nepal Income Tax', titleNe: 'नेपाल आयकर', desc: 'FY 2083/84 slab tax calculator', descNe: 'आ.व. २०८३/८४ आयकर स्ल्याब गणना', path: '/calculator/nepal-income-tax/', kw: 'income tax salary slab nepal' },
    { id: 'nepal-salary', cat: 'finance', icon: 'wallet', tone: 'emerald', title: 'Nepal Salary Calc', titleNe: 'नेपाल तलब क्याल्कुलेटर', desc: 'Monthly take-home salary', descNe: 'मासिक हातमा आउने तलब गणना', path: '/calculator/nepal-salary/', kw: 'salary take home monthly nepal' },
    { id: 'nepal-tds', cat: 'finance', icon: 'percent', tone: 'blue', title: 'Nepal TDS Calc', titleNe: 'TDS कर क्याल्कुलेटर', desc: 'Withholding tax rates', descNe: 'स्रोतमा कर कट्टी (TDS) दर गणना', path: '/calculator/nepal-tds/', kw: 'tds withholding tax nepal' },
    { id: 'nepal-vat', cat: 'finance', icon: 'percent', tone: 'indigo', title: 'Nepal VAT (13%)', titleNe: 'भ्याट (VAT १३%)', desc: 'Add or remove 13% VAT', descNe: '१३% भ्याट जोड्न वा घटाउन', path: '/calculator/nepal-vat/', kw: 'vat 13 percent nepal bill' },
    { id: 'pf', cat: 'finance', icon: 'bank', tone: 'teal', title: 'Provident Fund (PF)', titleNe: 'सञ्चय कोष (PF)', desc: 'EPF & CIT contribution', descNe: 'EPF र CIT योगदान गणना', path: '/calculator/nepal-provident-fund/', kw: 'provident fund epf cit sanchaya kosh' },
    { id: 'gratuity', cat: 'finance', icon: 'bank', tone: 'purple', title: 'Gratuity Calculator', titleNe: 'उपदान क्याल्कुलेटर', desc: 'Labor law gratuity estimate', descNe: 'श्रम ऐन अनुसार उपदान अनुमान', path: '/calculator/gratuity-calculator/', kw: 'gratuity upadan nepal' },
    { id: 'nepse-bonus', cat: 'finance', icon: 'rates', tone: 'emerald', title: 'NEPSE Bonus Tax', titleNe: 'NEPSE बोनस कर', desc: 'Bonus & dividend tax', descNe: 'बोनस र लाभांश कर गणना', path: '/calculator/nepse-bonus-tax/', kw: 'nepse bonus dividend tax share' },
    { id: 'nepse-wacc', cat: 'finance', icon: 'rates', tone: 'blue', title: 'NEPSE WACC', titleNe: 'NEPSE WACC', desc: 'Weighted average share cost', descNe: 'सेयर औसत लागत (WACC) गणना', path: '/calculator/nepse-wacc/', kw: 'nepse wacc share cost' },
    { id: 'nepal-stocks', cat: 'finance', icon: 'rates', tone: 'indigo', title: 'Nepal Share Calc', titleNe: 'सेयर खरिद/बिक्री', desc: 'Broker fee & capital gains', descNe: 'ब्रोकर कमिसन र पुँजीगत लाभ कर', path: '/calculator/nepal-stocks/', kw: 'nepse stock broker fee profit' },
    { id: 'home-loan', cat: 'finance', icon: 'bank', tone: 'slate', title: 'Nepal Home Loan', titleNe: 'घर कर्जा EMI', desc: 'Monthly loan EMI planner', descNe: 'मासिक कर्जा किस्ता (EMI) योजना', path: '/calculator/nepal-home-loan/', kw: 'home loan emi bank nepal' },
    { id: 'loan-elig', cat: 'finance', icon: 'bank', tone: 'teal', title: 'Loan Eligibility', titleNe: 'कर्जा योग्यता', desc: 'Max borrowing limit estimate', descNe: 'अधिकतम कर्जा सीमा अनुमान', path: '/calculator/nepal-loan-eligibility/', kw: 'loan eligibility nepal bank' },
    { id: 'nepal-budget', cat: 'finance', icon: 'book', tone: 'purple', title: 'Nepal Budget Guide', titleNe: 'नेपाल बजेट विवरण', desc: 'Key annual budget highlights', descNe: 'वार्षिक बजेटका मुख्य विवरण', path: '/nepal/nepal-budget/', kw: 'nepal budget fiscal year' },

    // Bills, Land & Vehicle
    { id: 'nea-bill', cat: 'bills', icon: 'bolt', tone: 'amber', title: 'NEA Electricity Bill', titleNe: 'NEA बिजुली बिल', desc: 'Monthly unit tariff calculator', descNe: 'मासिक बिजुली युनिट बिल गणना', path: '/calculator/nea-bill/', kw: 'nea electricity bill unit tariff' },
    { id: 'nea-tariff', cat: 'bills', icon: 'bolt', tone: 'orange', title: 'NEA Tariff Rates', titleNe: 'NEA महसुल दर', desc: 'Ampere & slab unit chart', descNe: 'एम्पियर र युनिट महसुल तालिका', path: '/electricity/nea-tariff-rates/', kw: 'nea tariff rate slab ampere' },
    { id: 'kukl-bill', cat: 'bills', icon: 'drop', tone: 'blue', title: 'KUKL Water Bill', titleNe: 'KUKL खानेपानी बिल', desc: 'Water tariff & meter estimate', descNe: 'खानेपानी मिटर र बिल अनुमान', path: '/calculator/kukl-bill/', kw: 'kukl water bill khanepani' },
    { id: 'vehicle-tax', cat: 'bills', icon: 'car', tone: 'red', title: 'Vehicle Tax Nepal', titleNe: 'सवारी कर नेपाल', desc: 'Bike, car & EV tax renewal', descNe: 'बाइक, कार र EV कर नवीकरण', path: '/calculator/nepal-vehicle-tax/', kw: 'vehicle tax bluebook bike car ev' },
    { id: 'bluebook', cat: 'bills', icon: 'car', tone: 'orange', title: 'Bluebook Renewal', titleNe: 'ब्लुबुक नवीकरण', desc: 'Rules, fines & documents', descNe: 'नियम, जरिवाना र कागजात विवरण', path: '/nepal/bluebook-renewal-nepal/', kw: 'bluebook renewal fine dotm' },
    { id: 'nepal-land', cat: 'bills', icon: 'land', tone: 'emerald', title: 'Nepal Land Converter', titleNe: 'जग्गा क्षेत्रफल', desc: 'Ropani, Aana, Bigha & Kattha', descNe: 'रोपनी, आना, बिघा र कट्ठा', path: '/calculator/nepal-land/', kw: 'land ropani aana paisa bigha kattha dhur' },
    { id: 'prop-reg', cat: 'bills', icon: 'land', tone: 'teal', title: 'Property Registration', titleNe: 'जग्गा पास खर्च', desc: 'Malpot registration fee', descNe: 'मालपोत रजिष्ट्रेसन दस्तुर गणना', path: '/calculator/property-registration/', kw: 'property registration malpot fee' },
    { id: 'prop-tax', cat: 'bills', icon: 'land', tone: 'slate', title: 'Property Tax Nepal', titleNe: 'सम्पत्ति कर', desc: 'Municipal property tax', descNe: 'नगरपालिका सम्पत्ति कर अनुमान', path: '/calculator/property-tax/', kw: 'property tax municipal nepal' },

    // Daily Utilities
    { id: 'stopwatch', nativeView: 'stopwatch', cat: 'utilities', icon: 'clock', tone: 'teal', title: 'Stopwatch', titleNe: 'स्टपवाच', desc: 'Lap timer with millisecond precision', descNe: 'ल्याप सहितको सटीक स्टपवाच', kw: 'stopwatch lap timer clock' },
    { id: 'timer', nativeView: 'timer', cat: 'utilities', icon: 'clock', tone: 'amber', title: 'Countdown Timer', titleNe: 'काउन्टडाउन टाइमर', desc: 'Quick presets & custom alerts', descNe: 'द्रुत र कस्टम अलर्ट टाइमर', kw: 'timer countdown alarm alert' },
    { id: 'notes', nativeView: 'notes', cat: 'utilities', icon: 'book', tone: 'purple', title: 'Notes & Reminders', titleNe: 'नोट र रिमाइन्डर', desc: 'Save events with 2-3 day alerts', descNe: '२-३ दिन अगाडि नै सूचना आउने नोट', kw: 'notes reminder birthday notification event' },
    { id: 'see-gpa', cat: 'utilities', icon: 'book', tone: 'indigo', title: 'SEE GPA Calculator', titleNe: 'SEE GPA क्याल्कुलेटर', desc: 'Grade & GPA estimator', descNe: 'ग्रेड र GPA गणना', path: '/calculator/see-gpa/', kw: 'see gpa grade nepal' },
    { id: 'foreign-emp', cat: 'utilities', icon: 'globe', tone: 'blue', title: 'Foreign Employment', titleNe: 'वैदेशिक रोजगार', desc: 'Cost & return estimator', descNe: 'खर्च र आम्दानी अनुमान', path: '/calculator/foreign-employment/', kw: 'foreign employment baideshik rojgar' },
    { id: 'solar', cat: 'utilities', icon: 'sun', tone: 'amber', title: 'Solar Requirement', titleNe: 'सोलार आवश्यकता', desc: 'Inverter, battery & panel size', descNe: 'इन्भर्टर, ब्याट्री र प्यानल आकार', path: '/calculator/solar-requirement/', kw: 'solar inverter battery nepal' },
    { id: 'num-words', cat: 'utilities', icon: 'book', tone: 'purple', title: 'Number to Words', titleNe: 'अङ्कलाई अक्षरमा', desc: 'Nepali & English cheque format', descNe: 'नेपाली र अङ्ग्रेजी चेक ढाँचा', path: '/calculator/number-to-words/', kw: 'number to words cheque lakh crore' },
    { id: 'momo', cat: 'utilities', icon: 'coins', tone: 'orange', title: 'Momo Calorie Counter', titleNe: 'म:म क्यालोरी', desc: 'Steam, fried, C & buff momo', descNe: 'स्टिम, फ्राइड, C र बफ म:म', path: '/calculator/momo-calorie-counter/', kw: 'momo calorie nepal food' },
    { id: 'nepal-attend', cat: 'utilities', icon: 'clock', tone: 'teal', title: 'Attendance Calc', titleNe: 'हाजिरी प्रतिशत', desc: 'Required class attendance', descNe: 'आवश्यक कक्षा हाजिरी प्रतिशत', path: '/calculator/nepal-attendance/', kw: 'attendance percentage school college' },
  ];

  const SHORTCUTS = [
    { id: 'calendar', action: 'tab:calendar', icon: 'calendar', tone: 'red', labelEn: 'Patro', labelNe: 'पात्रो' },
    { id: 'bs-ad', action: 'tool:bs-ad', icon: 'clock', tone: 'teal', labelEn: 'BS ↔ AD', labelNe: 'मिति' },
    { id: 'gold-np', action: 'tool:gold-np', icon: 'coins', tone: 'amber', labelEn: 'Gold/Silver', labelNe: 'सुन/चाँदी' },
    { id: 'forex-np', action: 'tab:rates', icon: 'globe', tone: 'emerald', labelEn: 'Forex', labelNe: 'विनिमय' },
    { id: 'nepali-age', action: 'tool:nepali-age', icon: 'user', tone: 'indigo', labelEn: 'Age Calc', labelNe: 'उमेर' },
    { id: 'nepal-tax', action: 'tool:nepal-tax', icon: 'percent', tone: 'red', labelEn: 'Income Tax', labelNe: 'आयकर' },
    { id: 'nepal-land', action: 'tool:nepal-land', icon: 'land', tone: 'blue', labelEn: 'Land Unit', labelNe: 'जग्गा' },
    { id: 'nepse-wacc', action: 'tool:nepse-wacc', icon: 'rates', tone: 'purple', labelEn: 'NEPSE', labelNe: 'नेप्से' },
  ];

  const OFFICIAL_SOURCES = [
    { name: 'FENEGOSIDA (Nepal Gold & Silver)', url: 'https://fenegosida.org/', label: 'fenegosida.org' },
    { name: 'Nepal Rastra Bank (Official Forex)', url: 'https://www.nrb.org.np/forex/', label: 'nrb.org.np' },
    { name: 'Nepal Panchanga Nirnayak Samiti', url: 'https://npns.gov.np/', label: 'npns.gov.np' },
    { name: 'Ministry of Home Affairs (Holidays)', url: 'https://moha.gov.np/', label: 'moha.gov.np' },
    { name: 'Nepal Rajpatra (Gazette Notices)', url: 'https://rajpatra.dop.gov.np/', label: 'rajpatra.dop.gov.np' },
  ];

  const COPY = {
    en: {
      topSub: 'Nepali Patro & Tools',
      offlineBanner: 'Offline mode: Calendar & calculators work locally. Market rates show your last saved snapshot.',
      todayLabel: 'Today in Nepal (NST)',
      openPatro: 'Open Patro',
      quickTools: 'Nepal Quick Tools',
      seeAll: 'See all',
      todayRates: "Today's Market Rates",
      refresh: 'Refresh',
      goldLabel: 'Nepal Gold (24K)',
      silverLabel: 'Nepal Silver',
      intlGoldLabel: 'Global Gold',
      intlSilverLabel: 'Global Silver',
      spotOz: 'USD / oz',
      perTola: 'Per tola',
      tapRefresh: 'Tap refresh',
      forexCalc: 'Quick Forex to NPR',
      pinnedTitle: 'Pinned Tools',
      allToolsTitle: 'Nepal Calculators & Tools',
      searchPlaceholder: 'Search',
      noResults: 'No matching Nepal tool found.',
      nrbTableTitle: 'NRB Official Exchange Rates',
      currency: 'Currency',
      buy: 'Buy',
      sell: 'Sell',
      unit: 'Unit',
      rateToolsTitle: 'National & International Market Rates',
      catAll: 'All',
      catCalendar: 'Calendar',
      catRates: 'Rates',
      catFinance: 'Tax & NEPSE',
      catBills: 'Bills & Land',
      catUtilities: 'Utilities',
      moreLang: 'Language',
      moreTheme: 'Appearance',
      light: 'Light',
      dark: 'Dark',
      moreSources: 'Official Sources',
      moreSourcesDesc: 'Live rates and calendar dates reference official Nepal public institutions only.',
      morePrivacy: 'Privacy & Info',
      morePrivacyDesc: 'No login or account required. All favorites and settings stay on your device. Ad-free build.',
      privacy: 'Privacy Policy',
      terms: 'Terms',
      contact: 'Contact',
      back: 'Back',
      loading: 'Loading...',
      updated: 'Rates updated',
      copied: 'Link copied',
      tabs: { home: 'Home', calendar: 'Patro', rates: 'Rates', tools: 'Tools', more: 'More' },
      daysLeft: 'd',
      today: 'Today',
    },
    ne: {
      topSub: 'नेपाली पात्रो र टुलहरू',
      offlineBanner: 'अफलाइन मोड: पात्रो र क्याल्कुलेटर इन्टरनेट बिना नै चल्छन्। दर पछिल्लो सेभ गरिएको देखाइनेछ।',
      todayLabel: 'आज नेपालमा (NST)',
      openPatro: 'पात्रो खोल्नुहोस्',
      quickTools: 'नेपाल द्रुत टुलहरू',
      seeAll: 'सबै हेर्नुहोस्',
      todayRates: 'आजको बजार दर',
      refresh: 'अपडेट',
      goldLabel: 'नेपाल सुन (24K)',
      silverLabel: 'नेपाल चाँदी',
      intlGoldLabel: 'विश्व सुन',
      intlSilverLabel: 'विश्व चाँदी',
      spotOz: 'USD / oz',
      perTola: 'प्रति तोला',
      tapRefresh: 'अपडेट थिच्नुहोस्',
      forexCalc: 'छिटो विदेशी मुद्रा (NPR)',
      pinnedTitle: 'पिन गरिएका टुलहरू',
      allToolsTitle: 'नेपाल क्याल्कुलेटर र टुलहरू',
      searchPlaceholder: 'खोज्नुहोस्',
      noResults: 'मिल्दो टुल भेटिएन।',
      nrbTableTitle: 'NRB आधिकारिक विनिमय दर',
      currency: 'मुद्रा',
      buy: 'खरिद',
      sell: 'बिक्री',
      unit: 'एकाइ',
      rateToolsTitle: 'राष्ट्रिय र अन्तर्राष्ट्रिय बजार दर',
      catAll: 'सबै',
      catCalendar: 'पात्रो',
      catRates: 'दरहरू',
      catFinance: 'कर र NEPSE',
      catBills: 'बिल र जग्गा',
      catUtilities: 'उपयोगी',
      moreLang: 'भाषा (Language)',
      moreTheme: 'थिम (Appearance)',
      light: 'लाइट',
      dark: 'डार्क',
      moreSources: 'आधिकारिक स्रोतहरू',
      moreSourcesDesc: 'बजार दर र पात्रो विवरण नेपालका आधिकारिक संस्थाबाट मात्र लिइएका छन्।',
      morePrivacy: 'गोपनीयता र जानकारी',
      morePrivacyDesc: 'लगइन वा खाता चाहिँदैन। सबै रोजाइ तपाईंको डिभाइसमै सुरक्षित रहन्छन्। विज्ञापन रहित एप।',
      privacy: 'गोपनीयता नीति',
      terms: 'सर्तहरू',
      contact: 'सम्पर्क',
      back: 'फिर्ता',
      loading: 'खुल्दैछ...',
      updated: 'दर अपडेट भयो',
      copied: 'लिङ्क कपी भयो',
      tabs: { home: 'गृह', calendar: 'पात्रो', rates: 'दरहरू', tools: 'टुलहरू', more: 'थप' },
      daysLeft: ' दिन',
      today: 'आज',
    },
  };

  const els = {
    main: document.getElementById('main-content'),
    nav: document.getElementById('bottom-nav'),
    topSub: document.getElementById('top-subtitle'),
    clock: document.getElementById('nst-clock'),
    langBtn: document.getElementById('btn-lang-toggle'),
    brandHomeBtn: document.getElementById('btn-brand-home'),
    headerBackBtn: document.getElementById('btn-header-back'),
    offlineBanner: document.getElementById('offline-banner'),
    calPane: document.getElementById('calendar-tab-pane'),
    calFrame: document.getElementById('calendar-frame'),
    calLoading: document.getElementById('calendar-loading'),
    calLoadingLabel: document.getElementById('calendar-loading-label'),
    viewer: document.getElementById('tool-viewer'),
    viewerTitle: document.getElementById('viewer-title'),
    viewerFrame: document.getElementById('viewer-frame'),
    viewerBack: document.getElementById('viewer-back-btn'),
    viewerBackLabel: document.getElementById('viewer-back-label'),
    viewerExt: document.getElementById('viewer-external-btn'),
    viewerLoading: document.getElementById('viewer-loading'),
    viewerLoadingLabel: document.getElementById('viewer-loading-label'),
    globalSearchBtn: document.getElementById('btn-global-search'),
    viewerSearchBtn: document.getElementById('viewer-search-btn'),
    gsModal: document.getElementById('global-search-modal'),
    gsInput: document.getElementById('global-search-input'),
    gsClear: document.getElementById('global-search-clear'),
    gsClose: document.getElementById('global-search-close'),
    gsResults: document.getElementById('global-search-results'),
  };

  let state = {
    lang: localStorage.getItem(STORAGE_LANG) || 'en',
    theme: localStorage.getItem(STORAGE_THEME) || 'light',
    tab: 'home',
    tabHistory: [],
    cat: 'all',
    search: '',
    pins: safeParse(localStorage.getItem(STORAGE_PINS), ['calendar', 'gold-np', 'forex-np', 'nepal-land']),
    rates: safeParse(localStorage.getItem(STORAGE_RATES), null),
    fxAmount: '',
    fxIso: 'USD',
    online: navigator.onLine,
    activeTool: null,
    activeUtility: null, // 'stopwatch' | 'timer' | 'notes' | null
    calLoaded: false,
    notes: safeParse(localStorage.getItem(STORAGE_NOTES), []),
    liveCalEvents: safeParse(localStorage.getItem(STORAGE_CAL_EVENTS), []),
  };

  // In-memory Stopwatch & Timer state
  let swState = { running: false, elapsedMs: 0, lastTick: 0, laps: [], rafId: null };
  let tmState = { running: false, remainingMs: 5 * 60 * 1000, totalMs: 5 * 60 * 1000, endAt: 0, intervalId: null };

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (_) { return fallback; }
  }

  function getCapPlugin(name) {
    const cap = window.Capacitor;
    return cap && cap.Plugins && cap.Plugins[name] ? cap.Plugins[name] : null;
  }

  async function persist(key, value) {
    localStorage.setItem(key, value);
    const prefs = getCapPlugin('Preferences');
    if (prefs) {
      try { await prefs.set({ key, value }); } catch (_) {}
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  }

  function t() { return COPY[state.lang] || COPY.en; }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function triggerHaptic() {
    try {
      const h = getCapPlugin('Haptics');
      if (h) h.impact({ style: 'LIGHT' });
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const prev = document.getElementById('app-toast');
    if (prev) prev.remove();
    const el = document.createElement('div');
    el.id = 'app-toast';
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), 2200);
  }

  // Live Nepal Standard Time clock & date
  function updateClock() {
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      els.clock.textContent = `${timeStr} NST`;
    } catch (_) {
      els.clock.textContent = 'NST';
    }
  }

  function getNptTodayParts() {
    const now = new Date();
    const dateFull = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(now);
    const iso = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
    return { dateFull, iso };
  }

  function getUpcomingFestivals() {
    const { iso } = getNptTodayParts();
    const todayMs = Date.parse(`${iso}T00:00:00Z`);
    return FESTIVALS
      .map((f) => {
        const diff = Math.round((Date.parse(`${f.ad}T00:00:00Z`) - todayMs) / 86400000);
        return { ...f, days: diff };
      })
      .filter((f) => f.days >= 0)
      .slice(0, 4);
  }

  function injectCleanAppCss(frame) {
    const cssText = `
      header,
      footer,
      nav.fixed.top-0,
      nav[aria-label="Mobile Navigation"],
      nav[aria-label="Breadcrumb"],
      div.fixed.bottom-0,
      .fixed.bottom-0,
      .site-header,
      .site-footer,
      .no-print.fixed {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        overflow: hidden !important;
      }
      html,
      body {
        background: #f3f4f6 !important;
        padding-top: 0 !important;
        margin-top: 0 !important;
        padding-bottom: 20px !important;
        overflow-x: hidden !important;
        -webkit-text-size-adjust: 100%;
      }
      main,
      .pt-16,
      .mt-16 {
        padding-top: 6px !important;
        margin-top: 0 !important;
      }
      @media (max-width: 640px) {
        input, select, textarea {
          font-size: 16px !important;
        }
        button, [role="button"], select {
          min-height: 40px;
        }
        h1 {
          font-size: 1.3rem !important;
          line-height: 1.25 !important;
          margin-bottom: 6px !important;
        }
        table {
          font-size: 12.5px !important;
        }
        .prose {
          display: none !important;
        }
        aside,
        [aria-label="Table of contents"] {
          display: none !important;
        }
      }
    `;

    const apply = () => {
      try {
        const doc = frame.contentDocument;
        if (!doc || !doc.head) return;
        let style = doc.getElementById('nepacalc-app-inject');
        if (!style) {
          style = doc.createElement('style');
          style.id = 'nepacalc-app-inject';
          doc.head.appendChild(style);
        }
        style.textContent = cssText;

        // Also directly hide fixed website nav bars if Tailwind classes change after hydration
        doc.querySelectorAll('nav, div').forEach((el) => {
          const cls = el.className && typeof el.className === 'string' ? el.className : '';
          if (
            (cls.includes('fixed') && cls.includes('top-0') && cls.includes('h-16')) ||
            (cls.includes('fixed') && cls.includes('bottom-0') && cls.includes('justify-around'))
          ) {
            el.style.setProperty('display', 'none', 'important');
          }
        });

        // Clean app-only mode: hide long SEO/FAQ/cross-link/methodology blocks below the interactive tool
        const seoHeadings = [
          'frequently asked questions',
          'how to convert',
          'how to calculate',
          'how to use',
          'official calendar reference',
          'need to convert multiple dates',
          'historical date conversion',
          'international gold & silver markets',
          'useful tools',
          'market intelligence',
          'direct answers for market research',
          'why does nepal',
          'what affects gold prices',
          'before buying gold',
          'spot vs. bullion',
          'spot vs retail',
          'how to check gold value',
          'understanding the nepal gold',
          'resident vs non-resident',
          'are allowances taxable',
          'business, freelance',
          'related calculators',
          'related tools',
          'related resources',
          'comprehensive guide',
          'worked example (npr)',
          'page change history',
          'who should use this calculator',
          'table of contents',
          'regulatory ledger',
          "today's nepali date & nepal standard time guide",
          'official sources & government references',
          'age in 2083',
          'birth year',
          'nepali age calculation',
          'lok sewa age limit',
          'documents required for',
          'what is inclusive',
          'counting business days',
          'leap year',
          'historical context',
          'how gold is priced',
          'vat & tax rules',
          'vat and tax',
          'import duty',
          'making charges',
          'wastage',
          'how to buy gold',
          'remittance tips',
          'exchange rate guide',
          'about silver',
          'platinum market',
          'palladium market',
          'copper market',
          'bitcoin market',
          'disclaimer',
          'current sebon broker',
          'nepse capital gains',
          'understanding wacc',
          'important calculation assumptions',
          'worked calculation example',
          'official sources and update history',
          'income tax slab',
          'ssf and cit',
          'tds rate',
          'provident fund rules',
          'gratuity formula',
          'loan emi formula',
          'home loan eligibility',
          'bonus & dividend tax',
          'nepal budget',
          'nea electricity tariff',
          'kukl water',
          'ropani, aana',
          'bigha, kattha',
          'malpot',
          'vehicle tax rate',
          'bluebook renewal',
          'see grading',
          'solar sizing',
          'common number & cheque',
          'momo nutrition',
          'attendance formula',
        ];
        doc.querySelectorAll('h2, h3').forEach((h) => {
          const txt = (h.textContent || '').trim().toLowerCase();
          if (seoHeadings.some((k) => txt.includes(k))) {
            const container = h.closest('.mt-12, .mt-10, .mt-8, .pt-8, section, .prose, .card, article');
            if (container && !container.querySelector('input, select, textarea')) {
              container.style.setProperty('display', 'none', 'important');
            }
          }
        });

        // Hide web-only bottom cross-link banners (e.g. nepali-date bottom banner)
        doc.querySelectorAll('div, p').forEach((el) => {
          const txt = (el.textContent || '').trim();
          if (
            txt.startsWith("Looking for today's Nepali date, Tithi, or public holidays?") &&
            !el.querySelector('input, select')
          ) {
            const box = el.closest('.max-w-\\[1280px\\], .pb-10, div');
            if (box && !box.querySelector('input, select')) {
              box.style.setProperty('display', 'none', 'important');
            }
          }
        });

        // Hide "Research & Methodology:" footer link strip on international & market rate pages
        doc.querySelectorAll('div, p, section').forEach((el) => {
          if (el.children.length > 10) return;
          const t = (el.textContent || '').trim();
          if (
            t.startsWith('Research & Methodology:') ||
            t === 'Report data issue ->' ||
            (t.startsWith('Interactive Bikram Sambat Patro (2000 to 2090 BS)') &&
              el.closest('div')?.querySelector('h1'))
          ) {
            el.style.setProperty('display', 'none', 'important');
          }
        });

        // Hide "Copy Date" and "Print" button row inside embedded Nepali Calendar
        doc.querySelectorAll('button').forEach((btn) => {
          const bt = (btn.textContent || '').trim().toLowerCase();
          if (bt === 'copy date' || bt === 'copied' || bt === 'print') {
            const row = btn.parentElement;
            btn.style.setProperty('display', 'none', 'important');
            if (row && row.querySelectorAll('button').length <= 2) {
              row.style.setProperty('display', 'none', 'important');
            }
          }
        });
        // Move active tab first in Nepali Date / Calendar tab row so it is never clipped
        doc.querySelectorAll('a[href="/nepali-calendar/"]').forEach((calLink) => {
          const row = calLink.parentElement;
          if (!row || row.dataset.nepacalcTabOrder) return;
          const links = [...row.querySelectorAll('a')];
          if (links.length < 3 || links.length > 5) return;
          const activeLink = links.find((a) => {
            const b = (a.style && a.style.borderBottom) || '';
            return b.includes('2454d6') || b.includes('rgb(36, 84, 214)');
          });
          if (activeLink && activeLink !== links[0]) {
            row.insertBefore(activeLink, links[0]);
            row.dataset.nepacalcTabOrder = '1';
          }
        });

        // Dynamic BS year title sync inside embedded Nepali Calendar
        const yearSel = doc.querySelector('select[aria-label="Nepali BS Year"]');
        if (yearSel && !yearSel.dataset.nepacalcTitleBound) {
          yearSel.dataset.nepacalcTitleBound = '1';
          const npDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
          const toNp = (v) => String(v).replace(/\d/g, (d) => npDigits[Number(d)]);
          const syncYearTitle = () => {
            const yr = yearSel.value;
            if (!yr) return;
            const h1 = doc.querySelector('h1');
            if (h1 && /Nepali Calendar \d{4}/i.test(h1.textContent || '')) {
              h1.textContent = `Nepali Calendar ${yr} BS (नेपाली पात्रो ${toNp(yr)})`;
            }
            doc.querySelectorAll('a[href="/nepali-calendar/"]').forEach((a) => {
              if (/Nepali Calendar \d{4}/i.test(a.textContent || '')) {
                a.textContent = `Nepali Calendar ${yr}`;
              }
            });
          };
          yearSel.addEventListener('change', syncYearTitle);
          syncYearTitle();
        }
        // Keep external / unbundled site links in a new tab so users never lose the app shell
        doc.querySelectorAll('a[href^="http"]').forEach((a) => {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        });
      } catch (_) {}
    };

    apply();
    // Re-apply briefly while Next.js finishes client hydration
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      apply();
      if (tries >= 10) clearInterval(timer);
    }, 300);
  }

  els.calFrame.addEventListener('load', () => {
    els.calLoading.classList.add('hidden');
    injectCleanAppCss(els.calFrame);
  });

  els.viewerFrame.addEventListener('load', () => {
    els.viewerLoading.classList.add('hidden');
    injectCleanAppCss(els.viewerFrame);
  });

  function toBundleUrl(routePath) {
    if (!routePath || typeof routePath !== 'string') return '/index.html';
    const trimmed = routePath.trim();
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) || trimmed.startsWith('//')) {
      return '/index.html';
    }
    if (trimmed.endsWith('.html')) return trimmed;
    return `${trimmed.replace(/\/+$/, '')}/index.html`;
  }

  function openPath(routePath, title) {
    state.activeTool = { id: routePath, title, path: routePath };
    els.viewerTitle.textContent = title;
    els.viewerBackLabel.textContent = t().back;
    els.viewerLoadingLabel.textContent = t().loading;
    els.viewerExt.href = `${SITE_BASE}${routePath}`;
    els.viewerLoading.classList.remove('hidden');
    els.viewer.classList.remove('hidden');
    els.viewerFrame.src = toBundleUrl(routePath);
    triggerHaptic();
  }

  function openTool(toolId) {
    const tool = TOOLS.find((item) => item.id === toolId);
    if (!tool) return;
    if (tool.nativeView) {
      openUtility(tool.nativeView);
      return;
    }
    if (tool.id === 'calendar') {
      switchTab('calendar');
      return;
    }
    state.activeUtility = null;
    state.activeTool = tool;
    els.viewerTitle.textContent = state.lang === 'ne' && tool.titleNe ? tool.titleNe : tool.title;
    els.viewerBackLabel.textContent = t().back;
    els.viewerLoadingLabel.textContent = t().loading;
    els.viewerExt.href = `${SITE_BASE}${tool.path}`;
    els.viewerLoading.classList.remove('hidden');
    els.viewer.classList.remove('hidden');
    els.viewerFrame.src = toBundleUrl(tool.path);
    triggerHaptic();
  }

  function openUtility(mode) {
    if (state.activeTool) closeTool();
    state.activeUtility = mode;
    state.tab = 'utility';
    triggerHaptic();
    render();
  }

  function closeTool() {
    state.activeTool = null;
    els.viewer.classList.add('hidden');
    els.viewerFrame.src = 'about:blank';
    triggerHaptic();
  }

  els.viewerBack.addEventListener('click', closeTool);

  function switchTab(tabId, skipHistory) {
    if (!skipHistory && tabId !== state.tab && state.tab !== 'utility') {
      state.tabHistory.push(state.tab);
      if (state.tabHistory.length > 20) state.tabHistory.shift();
    }
    state.activeUtility = null;
    state.tab = tabId;
    if (tabId !== 'tools') state.search = '';
    if (tabId === 'calendar' && !state.calLoaded) {
      els.calLoading.classList.remove('hidden');
      els.calLoadingLabel.textContent = t().loading;
      els.calFrame.src = toBundleUrl('/nepali-calendar/');
      state.calLoaded = true;
    }
    triggerHaptic();
    render();
  }

  function goBackPrevious() {
    if (els.gsModal && !els.gsModal.classList.contains('hidden')) {
      closeGlobalSearch();
      return;
    }
    if (state.activeTool) {
      closeTool();
      return;
    }
    if (state.activeUtility) {
      state.activeUtility = null;
      switchTab(state.tabHistory.pop() || 'home', true);
      return;
    }
    if (state.tabHistory.length > 0) {
      const prevTab = state.tabHistory.pop();
      switchTab(prevTab, true);
      return;
    }
    if (state.tab !== 'home') {
      switchTab('home', true);
    }
  }

  function goHome() {
    closeGlobalSearch();
    if (state.activeTool) closeTool();
    state.activeUtility = null;
    state.search = '';
    state.tabHistory = [];
    switchTab('home', true);
  }

  function toggleLang() {
    state.lang = state.lang === 'en' ? 'ne' : 'en';
    persist(STORAGE_LANG, state.lang);
    triggerHaptic();
    render();
  }

  function setTheme(theme) {
    state.theme = theme;
    persist(STORAGE_THEME, theme);
    applyTheme();
    triggerHaptic();
    render();
  }

  function togglePin(id) {
    state.pins = state.pins.includes(id)
      ? state.pins.filter((p) => p !== id)
      : [...state.pins, id];
    persist(STORAGE_PINS, JSON.stringify(state.pins));
    triggerHaptic();
    render();
  }

  async function loadBundledRates() {
    try {
      const [npRes, fxRes, intlRes] = await Promise.all([
        fetch('/data/live-rates.json'),
        fetch('/data/forex-rates.json'),
        fetch('/data/international-rates.json'),
      ]);
      if (!npRes.ok && !fxRes.ok && !intlRes.ok) return false;
      const payload = {
        updatedAt: new Date().toISOString(),
        nepal: npRes.ok ? await npRes.json() : null,
        forex: fxRes.ok ? await fxRes.json() : null,
        intl: intlRes.ok ? await intlRes.json() : null,
      };
      state.rates = payload;
      persist(STORAGE_RATES, JSON.stringify(payload));
      render();
      return true;
    } catch (_) {
      return false;
    }
  }

  async function refreshRates(notifyUser) {
    if (!state.online) {
      if (!state.rates) await loadBundledRates();
      return;
    }
    const bust = Date.now();
    try {
      const [npRes, fxRes, intlRes, calRes] = await Promise.all([
        fetch(`${SITE_BASE}/data/live-rates.json?_t=${bust}`, { cache: 'no-store' }),
        fetch(`${SITE_BASE}/data/forex-rates.json?_t=${bust}`, { cache: 'no-store' }),
        fetch(`${SITE_BASE}/data/international-rates.json?_t=${bust}`, { cache: 'no-store' }),
        fetch(`${SITE_BASE}/data/calendar-events.json?_t=${bust}`, { cache: 'no-store' }).catch(() => null),
      ]);
      if (npRes.ok || fxRes.ok || intlRes.ok) {
        const payload = {
          updatedAt: new Date().toISOString(),
          nepal: npRes.ok ? await npRes.json() : state.rates?.nepal || null,
          forex: fxRes.ok ? await fxRes.json() : state.rates?.forex || null,
          intl: intlRes.ok ? await intlRes.json() : state.rates?.intl || null,
        };
        state.rates = payload;
        persist(STORAGE_RATES, JSON.stringify(payload));
      } else {
        await loadBundledRates();
      }
      if (calRes && calRes.ok) {
        const calJson = await calRes.json();
        if (calJson && Array.isArray(calJson.events)) {
          state.liveCalEvents = calJson.events;
          persist(STORAGE_CAL_EVENTS, JSON.stringify(calJson.events));
        }
      }
      render();
      if (notifyUser) showToast(t().updated);
    } catch (_) {
      const ok = await loadBundledRates();
      if (notifyUser && ok) showToast(t().updated);
    }
  }

  function getNrbRates() {
    const raw = state.rates?.forex?.nrb_rates;
    return Array.isArray(raw) ? raw : [];
  }

  function getFxConvertedText() {
    if (state.fxAmount === '' || state.fxAmount === null || state.fxAmount === undefined) return 'Rs. --';
    const amt = Number(state.fxAmount);
    if (Number.isNaN(amt) || amt < 0) return 'Rs. --';
    const list = getNrbRates();
    const row = list.find((r) => r.iso3 === state.fxIso);
    if (!row) return 'Rs. --';
    const unit = Number(row.unit) || 1;
    const sell = Number(row.sell) || 0;
    const npr = (amt / unit) * sell;
    return `Rs. ${npr.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  }

  function formatDelta(diff) {
    if (!diff) return '';
    const isUp = diff > 0;
    const sign = isUp ? '+' : '';
    return `<span class="delta-pill ${isUp ? 'up' : 'down'}">${sign}${Number(diff).toLocaleString('en-IN')}</span>`;
  }

  function formatDeltaPct(pct) {
    if (typeof pct !== 'number' || Number.isNaN(pct) || pct === 0) return '';
    const isUp = pct > 0;
    const sign = isUp ? '+' : '';
    return `<span class="delta-pill ${isUp ? 'up' : 'down'}">${sign}${pct.toFixed(2)}%</span>`;
  }

  function renderGoldSilverCard(compact) {
    const c = t();
    const gCurr = state.rates?.nepal?.gold?.tolaNPR?.current;
    const gPrev = state.rates?.nepal?.gold?.tolaNPR?.previous;
    const gDiff = gCurr && gPrev ? gCurr - gPrev : 0;

    const sCurr = state.rates?.nepal?.silver?.tolaNPR?.current;
    const sPrev = state.rates?.nepal?.silver?.tolaNPR?.previous;
    const sDiff = sCurr && sPrev ? sCurr - sPrev : 0;

    const intlG = state.rates?.intl?.gold?.spotUSD;
    const intlGPct = state.rates?.intl?.gold?.changePercent24h;
    const intlS = state.rates?.intl?.silver?.spotUSD;
    const intlSPct = state.rates?.intl?.silver?.changePercent24h;

    const rateDate = state.rates?.nepal?.rate_date || '';
    const fxHighlight = ['USD', 'AUD', 'GBP', 'EUR', 'AED', 'SAR', 'QAR', 'MYR', 'JPY'];
    const fxList = getNrbRates().filter((r) => fxHighlight.includes(r.iso3));

    const metalPills = [
      { id: 'platinum-intl', label: state.lang === 'ne' ? 'प्लाटिनम' : 'Platinum', val: state.rates?.intl?.platinum?.spotUSD ? `$${Number(state.rates.intl.platinum.spotUSD).toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '--' },
      { id: 'palladium-intl', label: state.lang === 'ne' ? 'प्यालेडियम' : 'Palladium', val: state.rates?.intl?.palladium?.spotUSD ? `$${Number(state.rates.intl.palladium.spotUSD).toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '--' },
      { id: 'copper-intl', label: state.lang === 'ne' ? 'तामा / lb' : 'Copper / lb', val: state.rates?.intl?.copper?.spotUSD ? `$${Number(state.rates.intl.copper.spotUSD).toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '--' },
      { id: 'btc-intl', label: 'BTC / USD', val: state.rates?.intl?.btcusd?.spotUSD ? `$${Number(state.rates.intl.btcusd.spotUSD).toLocaleString('en-US', { maximumFractionDigits: 0 })}` : '--' },
      { id: 'dubai-gold', label: state.lang === 'ne' ? 'दुबई सुन' : 'Dubai Gold', val: state.lang === 'ne' ? 'हेर्नुहोस्' : 'View AED' },
      { id: 'uk-gold', label: state.lang === 'ne' ? 'UK सुन' : 'UK Gold', val: state.lang === 'ne' ? 'हेर्नुहोस्' : 'View GBP' },
    ];

    return `
      <section class="card">
        <div class="card-head">
          <h3 class="card-title">${esc(c.todayRates)}</h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="refresh-btn" id="btn-refresh-rates">${ICONS.refresh}<span>${esc(c.refresh)}</span></button>
            ${compact ? `<button type="button" class="card-action" data-switch-tab="rates">${state.lang === 'ne' ? 'थप हेर्नुहोस्' : 'Check More'} ${ICONS.arrowRight}</button>` : ''}
          </div>
        </div>

        <div class="rate-subhead">
          <span>${state.lang === 'ne' ? 'नेपाल सुन र चाँदी (FENEGOSIDA)' : 'Nepal Gold & Silver (Per Tola)'}</span>
        </div>
        <div class="rate-split-grid">
          <button type="button" class="rate-tile" data-open-tool="gold-np">
            <div class="rate-tile-top">
              <span class="rate-label">${esc(c.goldLabel)}</span>
              <span class="rate-tag gold">NP</span>
            </div>
            <div class="rate-price">${gCurr ? `Rs. ${Number(gCurr).toLocaleString('en-IN')}` : esc(c.tapRefresh)}</div>
            <div class="rate-meta-row">
              <span>${esc(rateDate || c.perTola)}</span>
              ${formatDelta(gDiff)}
            </div>
          </button>
          <button type="button" class="rate-tile" data-open-tool="silver-np">
            <div class="rate-tile-top">
              <span class="rate-label">${esc(c.silverLabel)}</span>
              <span class="rate-tag silver">NP</span>
            </div>
            <div class="rate-price">${sCurr ? `Rs. ${Number(sCurr).toLocaleString('en-IN')}` : esc(c.tapRefresh)}</div>
            <div class="rate-meta-row">
              <span>${esc(rateDate || c.perTola)}</span>
              ${formatDelta(sDiff)}
            </div>
          </button>
        </div>

        <div class="rate-subhead">
          <span>${state.lang === 'ne' ? 'अन्तर्राष्ट्रिय सुन र चाँदी (USD/oz)' : 'International Gold & Silver (Spot)'}</span>
        </div>
        <div class="rate-split-grid">
          <button type="button" class="rate-tile" data-open-tool="intl-gold">
            <div class="rate-tile-top">
              <span class="rate-label">${esc(c.intlGoldLabel)}</span>
              <span class="rate-tag global">XAU</span>
            </div>
            <div class="rate-price">${intlG ? `$${Number(intlG).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : esc(c.tapRefresh)}</div>
            <div class="rate-meta-row">
              <span>${esc(c.spotOz)}</span>
              ${formatDeltaPct(intlGPct)}
            </div>
          </button>
          <button type="button" class="rate-tile" data-open-tool="intl-gold">
            <div class="rate-tile-top">
              <span class="rate-label">${esc(c.intlSilverLabel)}</span>
              <span class="rate-tag global">XAG</span>
            </div>
            <div class="rate-price">${intlS ? `$${Number(intlS).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : esc(c.tapRefresh)}</div>
            <div class="rate-meta-row">
              <span>${esc(c.spotOz)}</span>
              ${formatDeltaPct(intlSPct)}
            </div>
          </button>
        </div>

        ${compact ? `
          <div class="fx-strip" aria-label="Global metals and crypto">
            ${metalPills.map((m) => `
              <button type="button" class="fx-pill metal-pill" data-open-tool="${m.id}">
                <span class="fx-iso">${esc(m.label)}</span>
                <span class="fx-val">${esc(m.val)}</span>
              </button>
            `).join('')}
          </div>
          ${fxList.length ? `
            <div class="rate-subhead" style="margin-top:12px;">
              <span>${state.lang === 'ne' ? 'नेपाली रुपैयाँ (NPR) विनिमय दर' : 'NPR Exchange Rates (NRB)'}</span>
              <button type="button" class="card-action" data-switch-tab="rates">${state.lang === 'ne' ? 'सबै दर' : 'Check More'} ${ICONS.arrowRight}</button>
            </div>
            <div class="fx-strip" aria-label="NRB forex rates">
              ${fxList.map((r) => `
                <button type="button" class="fx-pill" data-open-tool="forex-np">
                  <span class="fx-iso">${esc(r.iso3)}${Number(r.unit) > 1 ? ` (${r.unit})` : ''}</span>
                  <span class="fx-val">Rs. ${esc(r.sell)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        ` : ''}
      </section>
    `;
  }

  function renderFxConverterCard() {
    const c = t();
    const list = getNrbRates();
    if (!list.length) return '';
    return `
      <section class="card">
        <div class="card-head">
          <h3 class="card-title">${esc(c.forexCalc)}</h3>
          <button type="button" class="card-action" data-open-tool="forex-np">${esc(c.seeAll)} ${ICONS.arrowRight}</button>
        </div>
        <div class="fx-calc">
          <input id="fx-amount-input" class="fx-input" type="number" inputmode="decimal" min="0" step="any" value="${esc(state.fxAmount)}" aria-label="Amount" />
          <select id="fx-iso-select" class="fx-select" aria-label="Currency">
            ${list.map((r) => `<option value="${esc(r.iso3)}" ${r.iso3 === state.fxIso ? 'selected' : ''}>${esc(r.iso3)}</option>`).join('')}
          </select>
        </div>
        <div class="fx-result">
          <span>NRB Sell Rate</span>
          <strong id="fx-result-value">${esc(getFxConvertedText())}</strong>
        </div>
        <div class="fx-presets" role="group" aria-label="Quick amounts">
          ${[100, 500, 1000, 5000].map((v) => `
            <button type="button" class="fx-preset-btn ${Number(state.fxAmount) === v ? 'active' : ''}" data-fx-preset="${v}">${v.toLocaleString('en-US')}</button>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderToolGrid(list) {
    if (!list.length) {
      return `<div class="card empty-state">${esc(t().noResults)}</div>`;
    }
    return `
      <div class="tool-grid">
        ${list.map((tool) => {
          const pinned = state.pins.includes(tool.id);
          const name = state.lang === 'ne' && tool.titleNe ? tool.titleNe : tool.title;
          const desc = state.lang === 'ne' && tool.descNe ? tool.descNe : tool.desc;
          return `
            <div class="tool-tile" role="button" tabindex="0" data-open-tool="${tool.id}">
              <div class="tool-tile-head">
                <span class="tool-icon-sm tone-${tool.tone}" aria-hidden="true">${ICONS[tool.icon] || ICONS.tools}</span>
                <button type="button" class="pin-icon-btn ${pinned ? 'active' : ''}" data-pin="${tool.id}" aria-label="Pin ${esc(name)}">
                  ${pinned ? ICONS.pinFilled : ICONS.pin}
                </button>
              </div>
              <div>
                <strong>${esc(name)}</strong>
                <span class="desc">${esc(desc)}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderSearchBar() {
    const c = t();
    return `
      <div class="search-box">
        <span class="search-icon" aria-hidden="true">${ICONS.search}</span>
        <input id="tool-search" class="search-input" type="text" inputmode="search" value="${esc(state.search)}" placeholder="${esc(c.searchPlaceholder)}" autocomplete="off" />
        ${state.search ? '<button type="button" id="search-clear-btn" class="search-clear" aria-label="Clear search">&times;</button>' : ''}
      </div>
    `;
  }

  function formatSw(ms) {
    const totalCs = Math.floor(Math.max(0, ms) / 10);
    const cs = totalCs % 100;
    const totalSec = Math.floor(totalCs / 100);
    const sec = totalSec % 60;
    const min = Math.floor(totalSec / 60) % 60;
    const hr = Math.floor(totalSec / 3600);
    const p2 = (n) => String(n).padStart(2, '0');
    return hr > 0 ? `${p2(hr)}:${p2(min)}:${p2(sec)}.${p2(cs)}` : `${p2(min)}:${p2(sec)}.${p2(cs)}`;
  }

  function formatTm(ms) {
    const totalSec = Math.ceil(Math.max(0, ms) / 1000);
    const sec = totalSec % 60;
    const min = Math.floor(totalSec / 60) % 60;
    const hr = Math.floor(totalSec / 3600);
    const p2 = (n) => String(n).padStart(2, '0');
    return `${p2(hr)}:${p2(min)}:${p2(sec)}`;
  }

  function playChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      [0, 0.22, 0.44].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.18, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.19);
      });
    } catch (_) {}
  }

  function getNoteDaysUntil(noteDateIso) {
    const { iso } = getNptTodayParts();
    const todayMs = Date.parse(`${iso}T00:00:00Z`);
    const targetMs = Date.parse(`${noteDateIso}T00:00:00Z`);
    if (Number.isNaN(targetMs)) return null;
    return Math.round((targetMs - todayMs) / 86400000);
  }

  function getUpcomingNotes() {
    return (state.notes || [])
      .map((n) => ({ ...n, daysLeft: getNoteDaysUntil(n.date) }))
      .filter((n) => n.daysLeft !== null && n.daysLeft >= 0 && n.daysLeft <= 3)
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }

  async function scheduleNoteNotifications(note) {
    const ln = getCapPlugin('LocalNotifications');
    const offsets = [];
    if (note.notifySameDay) offsets.push({ daysBefore: 0, label: 'Today' });
    if (note.notify2Days) offsets.push({ daysBefore: 2, label: 'In 2 days' });
    if (note.notify3Days) offsets.push({ daysBefore: 3, label: 'In 3 days' });

    const baseNum = Math.abs(Number(note.id) || Date.now()) % 10000000;
    const notifications = [];
    for (let i = 0; i < offsets.length; i++) {
      const off = offsets[i];
      const dt = new Date(`${note.date}T${note.time || '09:00'}:00`);
      if (Number.isNaN(dt.getTime())) continue;
      dt.setDate(dt.getDate() - off.daysBefore);
      if (dt.getTime() <= Date.now()) continue;
      notifications.push({
        id: baseNum * 10 + i,
        title: `${note.title} (${off.label})`,
        body: note.body ? note.body : `Reminder for ${note.date} (${off.label})`,
        schedule: { at: dt, allowWhileIdle: true },
      });
    }

    if (ln && notifications.length) {
      try {
        const perm = await ln.checkPermissions();
        if (perm.display !== 'granted') {
          await ln.requestPermissions();
        }
        await ln.schedule({ notifications });
      } catch (_) {}
    } else if ('Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch (_) {}
    }
  }

  async function cancelNoteNotifications(noteId) {
    const ln = getCapPlugin('LocalNotifications');
    if (!ln) return;
    const baseNum = Math.abs(Number(noteId) || 0) % 10000000;
    try {
      await ln.cancel({
        notifications: [{ id: baseNum * 10 }, { id: baseNum * 10 + 1 }, { id: baseNum * 10 + 2 }],
      });
    } catch (_) {}
  }

  function renderUtilityView() {
    const mode = state.activeUtility || 'stopwatch';
    const isNe = state.lang === 'ne';

    const tabsHtml = `
      <div class="util-quick-strip" style="margin-bottom:12px;">
        <button type="button" class="util-quick-btn ${mode === 'stopwatch' ? 'active' : ''}" data-open-util="stopwatch">
          ${ICONS.clock}<span>${isNe ? 'स्टपवाच' : 'Stopwatch'}</span>
        </button>
        <button type="button" class="util-quick-btn ${mode === 'timer' ? 'active' : ''}" data-open-util="timer">
          ${ICONS.clock}<span>${isNe ? 'टाइमर' : 'Timer'}</span>
        </button>
        <button type="button" class="util-quick-btn ${mode === 'notes' ? 'active' : ''}" data-open-util="notes">
          ${ICONS.book}<span>${isNe ? 'नोट/रिमाइन्डर' : 'Notes'}</span>
        </button>
      </div>
    `;

    if (mode === 'stopwatch') {
      return `
        ${tabsHtml}
        <section class="card">
          <div class="card-head">
            <h3 class="card-title">${isNe ? 'स्टपवाच' : 'Stopwatch'}</h3>
            <button type="button" class="card-action" id="btn-util-back">${esc(t().back)}</button>
          </div>
          <div id="sw-display" class="clock-display">${formatSw(swState.elapsedMs)}</div>
          <div class="util-btn-row">
            <button type="button" id="sw-toggle-btn" class="util-btn primary">${swState.running ? (isNe ? 'रोक्नुहोस्' : 'Pause') : (isNe ? 'सुरु गर्नुहोस्' : 'Start')}</button>
            <button type="button" id="sw-lap-btn" class="util-btn">${isNe ? 'ल्याप' : 'Lap'}</button>
            <button type="button" id="sw-reset-btn" class="util-btn danger">${isNe ? 'रिसेट' : 'Reset'}</button>
          </div>
          ${swState.laps.length ? `
            <div class="lap-list">
              ${swState.laps.map((l, idx) => `
                <div class="lap-row">
                  <span>Lap ${swState.laps.length - idx}</span>
                  <strong>${formatSw(l)}</strong>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </section>
      `;
    }

    if (mode === 'timer') {
      const presets = [1, 5, 10, 15, 30];
      return `
        ${tabsHtml}
        <section class="card">
          <div class="card-head">
            <h3 class="card-title">${isNe ? 'काउन्टडाउन टाइमर' : 'Countdown Timer'}</h3>
            <button type="button" class="card-action" id="btn-util-back">${esc(t().back)}</button>
          </div>
          <div id="tm-display" class="clock-display">${formatTm(tmState.remainingMs)}</div>
          <div class="fx-presets" style="margin-bottom:12px;">
            ${presets.map((m) => `<button type="button" class="fx-preset-btn" data-tm-preset="${m}">${m} min</button>`).join('')}
          </div>
          <div class="timer-input-grid">
            <div class="timer-input-box">
              <label>Hrs</label>
              <input id="tm-hr" type="number" min="0" max="99" value="0" />
            </div>
            <div class="timer-input-box">
              <label>Min</label>
              <input id="tm-min" type="number" min="0" max="59" value="5" />
            </div>
            <div class="timer-input-box">
              <label>Sec</label>
              <input id="tm-sec" type="number" min="0" max="59" value="0" />
            </div>
          </div>
          <div class="util-btn-row">
            <button type="button" id="tm-set-btn" class="util-btn">${isNe ? 'सेट' : 'Set'}</button>
            <button type="button" id="tm-toggle-btn" class="util-btn primary">${tmState.running ? (isNe ? 'रोक्नुहोस्' : 'Pause') : (isNe ? 'सुरु' : 'Start')}</button>
            <button type="button" id="tm-reset-btn" class="util-btn danger">${isNe ? 'रिसेट' : 'Reset'}</button>
          </div>
        </section>
      `;
    }

    // Notes & Reminders
    const { iso } = getNptTodayParts();
    const sortedNotes = [...(state.notes || [])].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    return `
      ${tabsHtml}
      <section class="card">
        <div class="card-head">
          <h3 class="card-title">${isNe ? 'नोट र रिमाइन्डर' : 'Notes & Event Reminders'}</h3>
          <button type="button" class="card-action" id="btn-util-back">${esc(t().back)}</button>
        </div>
        <p class="muted" style="margin-top:0;">${isNe ? 'जन्मदिन वा महत्त्वपूर्ण मिति सेभ गर्नुहोस्, २-३ दिन अगाडि र त्यही दिन रिमाइन्डर पाउनुहोस्।' : 'Save birthdays or future dates (e.g. 6 months ahead) and get reminders 2-3 days before and on the day.'}</p>
        <form id="note-form" class="note-form">
          <input id="note-title" class="note-field" type="text" placeholder="${isNe ? 'शीर्षक (जस्तै: आमाको जन्मदिन)' : 'Title (e.g. Mom Birthday, Tax Deadline)'}" required />
          <div style="display:grid;grid-template-columns:1fr 120px;gap:8px;">
            <input id="note-date" class="note-field" type="date" value="${esc(iso)}" required />
            <input id="note-time" class="note-field" type="time" value="09:00" />
          </div>
          <input id="note-body" class="note-field" type="text" placeholder="${isNe ? 'थप विवरण (ऐच्छिक)' : 'Optional note or details'}" />
          <div class="note-check-row">
            <label><input type="checkbox" id="note-rem-3" checked /> 3 days before</label>
            <label><input type="checkbox" id="note-rem-2" checked /> 2 days before</label>
            <label><input type="checkbox" id="note-rem-0" checked /> On the day</label>
          </div>
          <button type="submit" class="util-btn primary">${isNe ? 'नोट सेभ गर्नुहोस्' : 'Save Note & Schedule Reminder'}</button>
        </form>
      </section>

      <section class="card">
        <div class="card-head">
          <h3 class="card-title">${isNe ? 'सेभ गरिएका नोटहरू' : 'Saved Notes'} (${sortedNotes.length})</h3>
        </div>
        ${sortedNotes.length ? sortedNotes.map((n) => {
          const d = getNoteDaysUntil(n.date);
          const badge = d === null ? '' : d === 0 ? 'Today!' : d > 0 ? `In ${d} day${d === 1 ? '' : 's'}` : `${Math.abs(d)}d ago`;
          const isSoon = d !== null && d >= 0 && d <= 3;
          return `
            <div class="note-item">
              <div>
                <div style="font-weight:700;font-size:14px;">${esc(n.title)}</div>
                <div class="muted" style="margin:2px 0;">${esc(n.date)} ${n.time ? `· ${esc(n.time)}` : ''}${n.body ? `: ${esc(n.body)}` : ''}</div>
                ${badge ? `<span class="note-badge ${isSoon ? 'soon' : ''}">${esc(badge)}</span>` : ''}
              </div>
              <button type="button" class="note-del-btn" data-del-note="${esc(n.id)}">Delete</button>
            </div>
          `;
        }).join('') : `<p class="muted" style="margin:0;">${isNe ? 'अहिलेसम्म कुनै नोट छैन।' : 'No saved notes yet.'}</p>`}
      </section>
    `;
  }

  function renderHome() {
    const c = t();
    const q = state.search.trim().toLowerCase();
    if (q) {
      const results = TOOLS.filter((tool) => (
        tool.title.toLowerCase().includes(q) ||
        (tool.titleNe && tool.titleNe.toLowerCase().includes(q)) ||
        tool.desc.toLowerCase().includes(q) ||
        (tool.descNe && tool.descNe.toLowerCase().includes(q)) ||
        tool.kw.toLowerCase().includes(q)
      ));
      return `
        ${renderSearchBar()}
        <div class="section-label">${esc(c.allToolsTitle)} (${results.length})</div>
        ${renderToolGrid(results)}
      `;
    }

    const { dateFull } = getNptTodayParts();
    const festivals = getUpcomingFestivals();
    const upcomingNotes = getUpcomingNotes();
    const pinnedTools = TOOLS.filter((tool) => state.pins.includes(tool.id));

    return `
      ${upcomingNotes.length ? `
        <div class="reminder-banner">
          <div>
            <div class="reminder-banner-title">${state.lang === 'ne' ? 'आउँदै गरेका रिमाइन्डर' : 'Upcoming Reminders'}</div>
            <div class="reminder-banner-list">
              ${upcomingNotes.map((n) => `<div>• <strong>${esc(n.title)}</strong>: ${n.daysLeft === 0 ? (state.lang === 'ne' ? 'आज' : 'Today') : `${n.daysLeft}d left (${esc(n.date)})`}</div>`).join('')}
            </div>
          </div>
          <button type="button" class="card-action" data-open-util="notes">${state.lang === 'ne' ? 'हेर्नुहोस्' : 'View'}</button>
        </div>
      ` : ''}
      <div class="desktop-grid-2 desktop-grid-2-gap">
        <section class="patro-hero">
          <div class="patro-hero-top">
            <div>
              <div class="patro-today-label">${esc(c.todayLabel)}</div>
              <div class="patro-date-main">${state.lang === 'ne' ? 'नेपाली पात्रो २०८३' : 'Nepali Patro 2083'}</div>
              <div class="patro-date-sub">${esc(dateFull)}</div>
            </div>
            <button type="button" class="patro-open-btn" data-switch-tab="calendar">
              <span>${esc(c.openPatro)}</span>${ICONS.arrowRight}
            </button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-label">${state.lang === 'ne' ? 'सुन (तोला)' : 'Gold / tola'}</div>
              <div class="hero-stat-val">${state.rates?.nepal?.gold?.tolaNPR?.current ? `Rs. ${Number(state.rates.nepal.gold.tolaNPR.current).toLocaleString('en-IN')}` : '--'}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-label">NRB USD</div>
              <div class="hero-stat-val">${getNrbRates().find((r) => r.iso3 === 'USD')?.sell || '--'}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-label">${state.lang === 'ne' ? 'नेपाल टुलहरू' : 'Nepal Tools'}</div>
              <div class="hero-stat-val">${TOOLS.length}</div>
            </div>
          </div>
          ${festivals.length ? `
            <div class="festival-strip">
              ${festivals.map((f) => `
                <span class="festival-pill">
                  <span>${esc(state.lang === 'ne' ? f.nameNe : f.nameEn)}</span>
                  <span class="festival-days">${f.days === 0 ? esc(c.today) : `${f.days}${esc(c.daysLeft)}`}</span>
                </span>
              `).join('')}
            </div>
          ` : ''}
        </section>

        <section class="card">
          <div class="card-head">
            <h3 class="card-title">${esc(c.quickTools)}</h3>
            <button type="button" class="card-action" data-switch-tab="tools">${esc(c.seeAll)} ${ICONS.arrowRight}</button>
          </div>
          <div class="shortcut-grid">
            ${SHORTCUTS.map((s) => `
              <button type="button" class="shortcut-item" data-shortcut="${s.action}">
                <span class="shortcut-icon tone-${s.tone}" aria-hidden="true">${ICONS[s.icon]}</span>
                <span class="shortcut-label">${esc(state.lang === 'ne' ? s.labelNe : s.labelEn)}</span>
              </button>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="desktop-grid-2-gap">
        <div class="section-label">${state.lang === 'ne' ? 'दैनिक उपयोगी टुलहरू' : 'Clock & Notes Utilities'}</div>
        <div class="util-quick-strip" style="margin-bottom:12px;">
          <button type="button" class="util-quick-btn" data-open-util="stopwatch">
            ${ICONS.clock}<span>${state.lang === 'ne' ? 'स्टपवाच' : 'Stopwatch'}</span>
          </button>
          <button type="button" class="util-quick-btn" data-open-util="timer">
            ${ICONS.clock}<span>${state.lang === 'ne' ? 'टाइमर' : 'Timer'}</span>
          </button>
          <button type="button" class="util-quick-btn" data-open-util="notes">
            ${ICONS.book}<span>${state.lang === 'ne' ? 'नोट र रिमाइन्डर' : 'Notes & Alerts'}</span>
          </button>
        </div>
        ${renderGoldSilverCard(true)}
      </div>

      <div class="section-label">${esc(c.pinnedTitle)}</div>
      ${renderToolGrid(pinnedTools.length ? pinnedTools : TOOLS.slice(0, 4))}

      <p class="muted" style="margin:14px 2px 2px;font-size:11.5px;text-align:center;">
        Interactive Bikram Sambat Patro (2000 to 2090 BS) with daily Tithi, Nakshatra, public holidays, and Bibaha Sait.
      </p>
    `;
  }

  function renderRates() {
    const c = t();
    const list = getNrbRates();
    const rateTools = TOOLS.filter((tool) => tool.cat === 'rates');
    return `
      <div class="desktop-grid-2-rates desktop-grid-2-gap">
        ${renderGoldSilverCard(false)}
        ${renderFxConverterCard()}
      </div>
      ${list.length ? `
        <section class="card">
          <div class="card-head">
            <h3 class="card-title">${esc(c.nrbTableTitle)}</h3>
            <span class="muted" style="margin:0;font-size:11px;">${esc(state.rates?.forex?.date || '')}</span>
          </div>
          <table class="fx-table">
            <thead>
              <tr>
                <th>${esc(c.currency)}</th>
                <th class="num">${esc(c.unit)}</th>
                <th class="num">${esc(c.buy)}</th>
                <th class="num">${esc(c.sell)}</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((r) => `
                <tr>
                  <td><strong>${esc(r.iso3)}</strong></td>
                  <td class="num">${esc(r.unit)}</td>
                  <td class="num">${esc(r.buy)}</td>
                  <td class="num"><strong>${esc(r.sell)}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </section>
      ` : ''}
      <div class="section-label">${esc(c.rateToolsTitle)}</div>
      ${renderToolGrid(rateTools)}
    `;
  }

  function renderTools() {
    const c = t();
    const q = state.search.trim().toLowerCase();
    const filtered = TOOLS.filter((tool) => {
      if (state.cat !== 'all' && tool.cat !== state.cat) return false;
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        (tool.titleNe && tool.titleNe.toLowerCase().includes(q)) ||
        tool.desc.toLowerCase().includes(q) ||
        tool.kw.toLowerCase().includes(q)
      );
    });

    const cats = [
      { id: 'all', label: c.catAll },
      { id: 'calendar', label: c.catCalendar },
      { id: 'rates', label: c.catRates },
      { id: 'finance', label: c.catFinance },
      { id: 'bills', label: c.catBills },
      { id: 'utilities', label: c.catUtilities },
    ];

    return `
      ${renderSearchBar()}
      <div class="chip-row" role="group" aria-label="Category filter">
        ${cats.map((ct) => `<button type="button" class="chip-btn ${state.cat === ct.id ? 'active' : ''}" data-cat="${ct.id}">${esc(ct.label)}</button>`).join('')}
      </div>
      <div class="section-label">${esc(c.allToolsTitle)} (${filtered.length})</div>
      ${renderToolGrid(filtered)}
    `;
  }

  function renderMore() {
    const c = t();
    return `
      <section class="card">
        <div class="card-head"><h3 class="card-title">${esc(c.moreLang)}</h3></div>
        <div class="mode-pills">
          <button type="button" class="mode-pill ${state.lang === 'en' ? 'active' : ''}" data-select-lang="en">English (EN)</button>
          <button type="button" class="mode-pill ${state.lang === 'ne' ? 'active' : ''}" data-select-lang="ne">नेपाली (NE)</button>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h3 class="card-title">${esc(c.moreTheme)}</h3></div>
        <div class="mode-pills">
          <button type="button" class="mode-pill ${state.theme !== 'dark' ? 'active' : ''}" data-select-theme="light">${esc(c.light)}</button>
          <button type="button" class="mode-pill ${state.theme === 'dark' ? 'active' : ''}" data-select-theme="dark">${esc(c.dark)}</button>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h3 class="card-title">${esc(c.moreSources)}</h3></div>
        <p class="muted">${esc(c.moreSourcesDesc)}</p>
        <ul class="source-list">
          ${OFFICIAL_SOURCES.map((s) => `
            <li class="source-item">
              <span>${esc(s.name)}</span>
              <a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>
            </li>
          `).join('')}
        </ul>
      </section>

      <section class="card">
        <div class="card-head"><h3 class="card-title">${esc(c.morePrivacy)}</h3></div>
        <p class="muted">${esc(c.morePrivacyDesc)}</p>
        <div class="mode-pills">
          <button type="button" class="mode-pill" data-open-path="/privacy/" data-open-title="${esc(c.privacy)}">${esc(c.privacy)}</button>
          <button type="button" class="mode-pill" data-open-path="/terms/" data-open-title="${esc(c.terms)}">${esc(c.terms)}</button>
        </div>
      </section>

      <section class="card">
        <div class="row-between">
          <span class="muted" style="margin:0;">NepaCalc v1.0.0 (${TOOLS.length} Nepal Tools)</span>
          <button type="button" class="refresh-btn" data-open-path="/contact/" data-open-title="${esc(c.contact)}">${esc(c.contact)}</button>
        </div>
      </section>
    `;
  }

  function render() {
    const c = t();
    els.topSub.textContent = c.topSub;
    els.langBtn.textContent = state.lang === 'en' ? 'ने' : 'EN';
    if (els.headerBackBtn) {
      els.headerBackBtn.classList.toggle('hidden', state.tab === 'home' && state.tabHistory.length === 0);
    }
    els.offlineBanner.textContent = c.offlineBanner;
    els.offlineBanner.classList.toggle('hidden', state.online);

    const isCal = state.tab === 'calendar';
    els.calPane.classList.toggle('hidden', !isCal);
    els.main.classList.toggle('hidden', isCal);

    const searchHadFocus = document.activeElement && document.activeElement.id === 'tool-search';
    const selStart = searchHadFocus ? document.activeElement.selectionStart : null;

    if (!isCal) {
      if (state.tab === 'utility' && state.activeUtility) els.main.innerHTML = renderUtilityView();
      else if (state.tab === 'home') els.main.innerHTML = renderHome();
      else if (state.tab === 'rates') els.main.innerHTML = renderRates();
      else if (state.tab === 'tools') els.main.innerHTML = renderTools();
      else els.main.innerHTML = renderMore();
    }

    const tabs = [
      { id: 'home', icon: 'home', label: c.tabs.home },
      { id: 'calendar', icon: 'calendar', label: c.tabs.calendar },
      { id: 'rates', icon: 'rates', label: c.tabs.rates },
      { id: 'tools', icon: 'tools', label: c.tabs.tools },
      { id: 'more', icon: 'more', label: c.tabs.more },
    ];
    els.nav.innerHTML = tabs.map((tb) => `
      <button type="button" class="nav-btn ${state.tab === tb.id ? 'active' : ''}" data-tab="${tb.id}">
        <span class="nav-icon-wrap" aria-hidden="true">${ICONS[tb.icon]}</span>
        <span>${esc(tb.label)}</span>
      </button>
    `).join('');

    // Events
    els.nav.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    els.main.querySelectorAll('[data-switch-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-switch-tab')));
    });

    els.main.querySelectorAll('[data-shortcut]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-shortcut');
        if (action.startsWith('tab:')) switchTab(action.slice(4));
        else if (action.startsWith('tool:')) openTool(action.slice(5));
      });
    });

    els.main.querySelectorAll('[data-open-tool]').forEach((el) => {
      el.addEventListener('click', () => openTool(el.getAttribute('data-open-tool')));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTool(el.getAttribute('data-open-tool'));
        }
      });
    });

    els.main.querySelectorAll('[data-open-path]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPath(btn.getAttribute('data-open-path'), btn.getAttribute('data-open-title') || 'NepaCalc');
      });
    });

    els.main.querySelectorAll('[data-pin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        togglePin(btn.getAttribute('data-pin'));
      });
    });

    els.main.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cat = btn.getAttribute('data-cat');
        triggerHaptic();
        render();
      });
    });

    els.main.querySelectorAll('[data-select-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('data-select-lang') !== state.lang) toggleLang();
      });
    });

    els.main.querySelectorAll('[data-select-theme]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.getAttribute('data-select-theme')));
    });

    const refreshBtn = document.getElementById('btn-refresh-rates');
    if (refreshBtn) refreshBtn.addEventListener('click', () => refreshRates(true));

    const fxAmt = document.getElementById('fx-amount-input');
    const fxSel = document.getElementById('fx-iso-select');
    const fxRes = document.getElementById('fx-result-value');
    if (fxAmt && fxSel && fxRes) {
      fxAmt.addEventListener('input', () => {
        state.fxAmount = fxAmt.value;
        fxRes.textContent = getFxConvertedText();
      });
      fxSel.addEventListener('change', () => {
        state.fxIso = fxSel.value;
        fxRes.textContent = getFxConvertedText();
      });
    }

    els.main.querySelectorAll('[data-fx-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fxAmount = Number(btn.getAttribute('data-fx-preset'));
        triggerHaptic();
        render();
      });
    });

    const searchInput = document.getElementById('tool-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        render();
      });
      if (searchHadFocus) {
        searchInput.focus();
        if (selStart !== null) searchInput.setSelectionRange(selStart, selStart);
      }
    }

    const clearBtn = document.getElementById('search-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.search = '';
        render();
        const next = document.getElementById('tool-search');
        if (next) next.focus();
      });
    }

    // Native Utility bindings (Stopwatch, Timer, Notes)
    els.main.querySelectorAll('[data-open-util]').forEach((btn) => {
      btn.addEventListener('click', () => openUtility(btn.getAttribute('data-open-util')));
    });

    const utilBackBtn = document.getElementById('btn-util-back');
    if (utilBackBtn) utilBackBtn.addEventListener('click', goBackPrevious);

    const swToggle = document.getElementById('sw-toggle-btn');
    const swLap = document.getElementById('sw-lap-btn');
    const swReset = document.getElementById('sw-reset-btn');
    const swDisp = document.getElementById('sw-display');
    if (swToggle && swDisp) {
      const tickSw = () => {
        if (!swState.running) return;
        const now = performance.now();
        swState.elapsedMs += now - swState.lastTick;
        swState.lastTick = now;
        const d = document.getElementById('sw-display');
        if (d) d.textContent = formatSw(swState.elapsedMs);
        swState.rafId = requestAnimationFrame(tickSw);
      };
      if (swState.running) {
        cancelAnimationFrame(swState.rafId);
        swState.rafId = requestAnimationFrame(tickSw);
      }
      swToggle.addEventListener('click', () => {
        if (swState.running) {
          swState.running = false;
          cancelAnimationFrame(swState.rafId);
        } else {
          swState.running = true;
          swState.lastTick = performance.now();
          swState.rafId = requestAnimationFrame(tickSw);
        }
        triggerHaptic();
        render();
      });
      if (swLap) {
        swLap.addEventListener('click', () => {
          if (swState.elapsedMs > 0) {
            swState.laps.unshift(swState.elapsedMs);
            triggerHaptic();
            render();
          }
        });
      }
      if (swReset) {
        swReset.addEventListener('click', () => {
          swState.running = false;
          cancelAnimationFrame(swState.rafId);
          swState.elapsedMs = 0;
          swState.laps = [];
          triggerHaptic();
          render();
        });
      }
    }

    const tmToggle = document.getElementById('tm-toggle-btn');
    const tmReset = document.getElementById('tm-reset-btn');
    const tmSet = document.getElementById('tm-set-btn');
    const tmDisp = document.getElementById('tm-display');
    if (tmToggle && tmDisp) {
      const startTimerLoop = () => {
        clearInterval(tmState.intervalId);
        tmState.intervalId = setInterval(() => {
          if (!tmState.running) return;
          const rem = Math.max(0, tmState.endAt - Date.now());
          tmState.remainingMs = rem;
          const d = document.getElementById('tm-display');
          if (d) d.textContent = formatTm(rem);
          if (rem <= 0) {
            tmState.running = false;
            clearInterval(tmState.intervalId);
            playChime();
            triggerHaptic();
            showToast(state.lang === 'ne' ? 'टाइमर समाप्त भयो!' : 'Timer finished!');
            render();
          }
        }, 200);
      };
      if (tmState.running) startTimerLoop();

      els.main.querySelectorAll('[data-tm-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mins = Number(btn.getAttribute('data-tm-preset')) || 1;
          tmState.running = false;
          clearInterval(tmState.intervalId);
          tmState.totalMs = mins * 60 * 1000;
          tmState.remainingMs = tmState.totalMs;
          triggerHaptic();
          render();
        });
      });

      if (tmSet) {
        tmSet.addEventListener('click', () => {
          const h = Math.max(0, Number(document.getElementById('tm-hr')?.value || 0));
          const m = Math.max(0, Number(document.getElementById('tm-min')?.value || 0));
          const s = Math.max(0, Number(document.getElementById('tm-sec')?.value || 0));
          const ms = (h * 3600 + m * 60 + s) * 1000;
          if (ms > 0) {
            tmState.running = false;
            clearInterval(tmState.intervalId);
            tmState.totalMs = ms;
            tmState.remainingMs = ms;
            triggerHaptic();
            render();
          }
        });
      }

      tmToggle.addEventListener('click', () => {
        if (tmState.running) {
          tmState.running = false;
          clearInterval(tmState.intervalId);
        } else {
          if (tmState.remainingMs <= 0) tmState.remainingMs = tmState.totalMs;
          tmState.running = true;
          tmState.endAt = Date.now() + tmState.remainingMs;
          startTimerLoop();
        }
        triggerHaptic();
        render();
      });

      if (tmReset) {
        tmReset.addEventListener('click', () => {
          tmState.running = false;
          clearInterval(tmState.intervalId);
          tmState.remainingMs = tmState.totalMs;
          triggerHaptic();
          render();
        });
      }
    }

    const noteForm = document.getElementById('note-form');
    if (noteForm) {
      noteForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = (document.getElementById('note-title')?.value || '').trim();
        const date = document.getElementById('note-date')?.value || '';
        const time = document.getElementById('note-time')?.value || '09:00';
        const body = (document.getElementById('note-body')?.value || '').trim();
        if (!title || !date) return;
        const note = {
          id: String(Date.now()),
          title,
          date,
          time,
          body,
          notify3Days: Boolean(document.getElementById('note-rem-3')?.checked),
          notify2Days: Boolean(document.getElementById('note-rem-2')?.checked),
          notifySameDay: Boolean(document.getElementById('note-rem-0')?.checked),
        };
        state.notes = [...(state.notes || []), note];
        persist(STORAGE_NOTES, JSON.stringify(state.notes));
        await scheduleNoteNotifications(note);
        triggerHaptic();
        showToast(state.lang === 'ne' ? 'नोट र रिमाइन्डर सेभ भयो' : 'Note & reminders saved!');
        render();
      });
    }

    els.main.querySelectorAll('[data-del-note]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-del-note');
        state.notes = (state.notes || []).filter((n) => n.id !== id);
        persist(STORAGE_NOTES, JSON.stringify(state.notes));
        await cancelNoteNotifications(id);
        triggerHaptic();
        render();
      });
    });
  }

  // Global quick search overlay (works from every tab & inside any open tool)
  function renderGlobalSearchResults(query) {
    if (!els.gsResults) return;
    const q = (query || '').trim().toLowerCase();
    const list = q
      ? TOOLS.filter((tool) => (
          tool.title.toLowerCase().includes(q) ||
          (tool.titleNe && tool.titleNe.toLowerCase().includes(q)) ||
          tool.desc.toLowerCase().includes(q) ||
          (tool.descNe && tool.descNe.toLowerCase().includes(q)) ||
          tool.kw.toLowerCase().includes(q)
        ))
      : TOOLS.slice(0, 14);
    if (!list.length) {
      els.gsResults.innerHTML = `<div class="empty-state">${esc(t().noResults)}</div>`;
      return;
    }
    els.gsResults.innerHTML = list.map((tool) => {
      const name = state.lang === 'ne' && tool.titleNe ? tool.titleNe : tool.title;
      const desc = state.lang === 'ne' && tool.descNe ? tool.descNe : tool.desc;
      return `
        <button type="button" class="gs-item" data-gs-tool="${tool.id}">
          <span class="tool-icon-sm tone-${tool.tone}" aria-hidden="true">${ICONS[tool.icon] || ICONS.tools}</span>
          <span class="gs-item-copy">
            <strong>${esc(name)}</strong>
            <span>${esc(desc)}</span>
          </span>
          <span aria-hidden="true" style="color:var(--muted);">${ICONS.arrowRight}</span>
        </button>
      `;
    }).join('');
    els.gsResults.querySelectorAll('[data-gs-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-gs-tool');
        closeGlobalSearch();
        openTool(id);
      });
    });
  }

  function openGlobalSearch() {
    if (!els.gsModal || !els.gsInput) return;
    els.gsInput.placeholder = t().searchPlaceholder;
    els.gsClose.textContent = state.lang === 'ne' ? 'बन्द' : 'Cancel';
    els.gsModal.classList.remove('hidden');
    els.gsClear.classList.toggle('hidden', !els.gsInput.value);
    renderGlobalSearchResults(els.gsInput.value);
    setTimeout(() => els.gsInput.focus(), 20);
    triggerHaptic();
  }

  function closeGlobalSearch() {
    if (!els.gsModal) return;
    els.gsModal.classList.add('hidden');
    if (els.gsInput) els.gsInput.value = '';
    if (els.gsClear) els.gsClear.classList.add('hidden');
  }

  if (els.globalSearchBtn) els.globalSearchBtn.addEventListener('click', openGlobalSearch);
  if (els.viewerSearchBtn) els.viewerSearchBtn.addEventListener('click', openGlobalSearch);
  if (els.gsClose) els.gsClose.addEventListener('click', closeGlobalSearch);
  if (els.gsModal) {
    els.gsModal.addEventListener('click', (e) => {
      if (e.target === els.gsModal) closeGlobalSearch();
    });
  }
  if (els.gsInput) {
    els.gsInput.addEventListener('input', () => {
      els.gsClear.classList.toggle('hidden', !els.gsInput.value);
      renderGlobalSearchResults(els.gsInput.value);
    });
  }
  if (els.gsClear) {
    els.gsClear.addEventListener('click', () => {
      els.gsInput.value = '';
      els.gsClear.classList.add('hidden');
      renderGlobalSearchResults('');
      els.gsInput.focus();
    });
  }
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openGlobalSearch();
    } else if (e.key === 'Escape' && els.gsModal && !els.gsModal.classList.contains('hidden')) {
      closeGlobalSearch();
    }
  });

  // Top bar actions
  els.langBtn.addEventListener('click', toggleLang);
  if (els.brandHomeBtn) els.brandHomeBtn.addEventListener('click', goHome);
  if (els.headerBackBtn) els.headerBackBtn.addEventListener('click', goBackPrevious);

  // Preferences hydration
  async function hydratePreferences() {
    const prefs = getCapPlugin('Preferences');
    if (!prefs) return;
    try {
      const [langRes, themeRes, pinsRes, ratesRes] = await Promise.all([
        prefs.get({ key: STORAGE_LANG }),
        prefs.get({ key: STORAGE_THEME }),
        prefs.get({ key: STORAGE_PINS }),
        prefs.get({ key: STORAGE_RATES }),
      ]);
      if (langRes.value) state.lang = langRes.value;
      if (themeRes.value) state.theme = themeRes.value;
      if (pinsRes.value) state.pins = safeParse(pinsRes.value, state.pins);
      if (ratesRes.value) state.rates = safeParse(ratesRes.value, state.rates);
      applyTheme();
      render();
    } catch (_) {}
  }

  // Network listeners
  async function initNetwork() {
    const net = getCapPlugin('Network');
    if (net) {
      try {
        const s = await net.getStatus();
        state.online = s.connected;
        render();
        net.addListener('networkStatusChange', (st) => {
          state.online = st.connected;
          render();
          if (st.connected) refreshRates(false);
        });
        return;
      } catch (_) {}
    }
    window.addEventListener('online', () => { state.online = true; render(); refreshRates(false); });
    window.addEventListener('offline', () => { state.online = false; render(); });
  }

  // Hardware back button
  function initBackButton() {
    const appPlugin = getCapPlugin('App');
    if (!appPlugin) return;
    try {
      appPlugin.addListener('backButton', ({ canGoBack }) => {
        if ((els.gsModal && !els.gsModal.classList.contains('hidden')) || state.activeTool || state.tabHistory.length > 0 || state.tab !== 'home') {
          goBackPrevious();
          return;
        }
        if (state.search) { state.search = ''; render(); return; }
        if (canGoBack) window.history.back();
        else appPlugin.exitApp();
      });
    } catch (_) {}
  }

  applyTheme();
  updateClock();
  setInterval(updateClock, 30000);
  render();
  hydratePreferences();
  initNetwork();
  initBackButton();
  refreshRates(false);

  // Auto-refresh live rates when app returns to foreground (daily freshness)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refreshRates(false);
  });
  setInterval(() => refreshRates(false), 6 * 60 * 60 * 1000);

  // Register PWA service worker for desktop/browser install (skip inside native Capacitor shell)
  const isNativeCap = Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!isNativeCap && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
})();
