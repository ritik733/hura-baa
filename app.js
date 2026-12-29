/* ==========================================================================
   हुरा बा गौ सेवा संस्थान — Interactive Logic
   Zero-dependency vanilla JS:
   1. Full-page Hindi <-> English switcher (Hindi default!)
   2. Donation section bilingual toggle (Hindi+EN / Hindi / English)
   3. Seva amount chips + custom input synced to live Aabhar-Patra preview
   4. One-click copy for Account No., IFSC, 80G, Reg. No., Email with toast
   5. WhatsApp pre-filled confirmation message generator (8905912191)
   6. Clean QR zoom modal, mobile drawer, print preview, scroll reveal
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '918905912191';

  /* Full-page Hindi/English translation dictionary */
  const i18n = {
    hi: {
      skip: 'मुख्य विषय पर जाएँ',
      regLabel: 'रजि. नं.',
      taxShort: '80G छूट प्राप्त',
      brandName: 'हुरा बा गौ सेवा संस्थान',
      brandSub: 'करजू, जिला प्रतापगढ़ (राजस्थान) • स्था. 2015',
      navAbout: 'परिचय',
      navSeva: 'गौ सेवा',
      navDonate: 'दान व 80G',
      navFestivals: 'वार्षिक पर्व',
      navCommittee: 'कार्यकारिणी',
      navFaq: 'सामान्य प्रश्न',
      navContact: 'सम्पर्क',
      ctaDonateNav: 'दान करें',
      ctaDonateHero: 'गौ सेवार्थ दान करें',
      ctaWhatsapp: 'व्हाट्सएप पर जुड़ें',
      ctaWhatsappHero: 'व्हाट्सएप: 8905912191',
      heroEyebrow: '॥ जय गौ माता ॥ • स्थापना वर्ष 2015 • 80G प्रमाणित',
      heroTitle: 'हुरा बा गौ सेवा संस्थान',
      heroSubtitle: '600+ गौवंश का पावन आश्रय — करजू, जिला प्रतापगढ़ (राजस्थान)। “गौ माता की सेवा साक्षात् परमात्मा की सेवा के समान है।”',
      stat1: 'संरक्षित गौवंश',
      stat2: 'स्थापना वर्ष',
      stat3: 'आयकर छूट प्राप्त',
      stat4: 'वार्षिक पावन पर्व',
      plaqueEst: 'स्थापना वर्ष 2015 • पंजीकृत गौ सेवा ट्रस्ट',
      regFull: 'पंजीयन संख्या / Reg. No.',
      taxFull: '80G प्रमाण पत्र क्रमांक',
      addrShort: 'स्थान / Location',
      aboutEyebrow: 'हमारा परिचय एवं संकल्प',
      aboutTitle: 'तन, मन और धन से समर्पित निस्वार्थ गौ सेवा',
      aboutP1: 'ग्राम करजू (प्रतापगढ़, राजस्थान) में वर्ष 2015 से संचालित हुरा बा गौ सेवा संस्थान आश्रयहीन, वृद्ध एवं घायल गौवंश को सुरक्षित आश्रय, स्वच्छ जल, पौष्टिक चारा और प्रेमपूर्ण देखभाल प्रदान करने हेतु समर्पित है।',
      aboutP2: 'आपके एवं समाज के उदार भामाशाहों के सहयोग से आज संस्थान में 600+ गौवंश की नियमित सेवा संभव हो पा रही है। संस्थान धारा 80G के तहत पंजीकृत है, जिससे आयकरदाता अपने दान पर नियमानुसार आयकर छूट प्राप्त कर सकते हैं।',
      quoteText: '“गौ माता की कृपा आप एवं आपके परिवार पर सदैव बनी रहे, ईश्वरीय कृपा से आप इसी तरह दान-पुण्य करते रहें। गौ माता की सेवा साक्षात् परमात्मा की सेवा के समान है।”',
      quoteFooter: '— हुरा बा गौ सेवा संस्थान परिवार, करजू',
      muhimTag: 'गौ शाला की विशेष मुहिम',
      muhimText: 'जन्मदिन व शुभ कार्य पर गौमाता को लापसी, गुड़ व हरी घास का भोग लगाकर मनायें।',
      muhimBtn: 'भोग बुक करें',
      sevaEyebrow: 'हमारी प्रमुख सेवाएँ',
      sevaTitle: 'आपका हर सहयोग गौवंश का जीवन संवारता है',
      sevaDesc: 'संस्थान में प्रतिदिन चारा, पोषण, सुरक्षित आश्रय और सांस्कृतिक पर्वों का नियमित आयोजन किया जाता है। अपनी श्रद्धा अनुसार किसी भी सेवा संकल्प से जुड़ें।',
      seva1Title: 'लापसी, गुड़ व हरा चारा सेवा',
      seva1Desc: 'गौवंश को प्रतिदिन ताजी हरी घास, पौष्टिक सूखा चारा एवं जन्मदिन व शुभ अवसरों पर लापसी व गुड़ का भोग अर्पित किया जाता है।',
      seva1Cta: '₹1,100 से भोग सेवा करें →',
      seva2Title: '600+ गौवंश आश्रय व संरक्षण',
      seva2Desc: 'बेसहारा, वृद्ध और बीमार गौवंश के लिए स्वच्छ छायादार शेड, पेयजल व्यवस्था और समय-समय पर स्वास्थ्य देखभाल की निरंतर सेवा।',
      seva2Cta: '₹5,100 से मासिक सहयोग करें →',
      seva3Title: 'गौ पूजन, यज्ञ व वार्षिक उत्सव',
      seva3Desc: 'प्रतिवर्ष श्रीकृष्ण जन्माष्टमी, गोवर्धन पूजा, गायत्री यज्ञ और मकर संक्रांति के पावन अवसर पर सनातन परंपरा से पूजन एवं भंडारे।',
      seva3Cta: '₹2,100 से पर्व में जुड़ें →',
      festEyebrow: 'सांस्कृतिक एवं धार्मिक आयोजन',
      festTitle: 'गौशाला में मनाये जाने वाले पावन वार्षिक पर्व',
      festDesc: 'गौ शाला में प्रतिवर्ष ये मंगलमय पर्व धूमधाम व श्रद्धा के साथ मनाये जाते हैं। आप भी सपरिवार पधारने का कष्ट करें।',
      fest1Title: 'श्रीकृष्ण जन्माष्टमी',
      fest1Desc: 'गौ पूजन, विशेष भजन-कीर्तन एवं गौवंश के लिए पौष्टिक आहार व लापसी का महाभोग।',
      fest2Title: 'गोवर्धन पूजा',
      fest2Desc: 'अन्नकूट महोत्सव, पारंपरिक श्रृंगार एवं ग्रामवासियों के संग सामूहिक गौ सेवा आरती।',
      fest3Title: 'गायत्री यज्ञ',
      fest3Desc: 'विश्व कल्याण, गौवंश आरोग्य एवं क्षेत्र की सुख-समृद्धि हेतु वैदिक मंत्रोच्चारण से हवन।',
      fest4Title: 'मकर संक्रांति',
      fest4Desc: 'पुण्य दान पर्व के अवसर पर गुड़, तिल, लापसी एवं हरे चारे की विशेष तुलादान सेवा।',
      commEyebrow: 'संस्थान कार्यकारिणी',
      commTitle: 'सेवा में समर्पित प्रमुख पदाधिकारी',
      commDesc: 'संस्थान के संचालन, गौशाला दर्शन, चारा दान अथवा किसी भी जानकारी के लिए सीधे सम्पर्क करें।',
      rolePresident: 'अध्यक्ष',
      roleTreasurer: 'कोषाध्यक्ष',
      roleManager: 'प्रबन्धक',
      helpTitle: 'गौ सेवक सहायता एवं व्हाट्सएप हेल्पलाइन',
      helpSub: 'दान रसीद, स्क्रीनशॉट सत्यापन एवं त्वरित जानकारी हेतु',
      faqEyebrow: 'सहायता केंद्र • Help',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      contactEyebrow: 'हमसे सम्पर्क करें',
      contactTitle: 'गौशाला का पता एवं सीधा संवाद',
      addrLabel: 'पूर्ण पता',
      phoneLabel: 'सम्पर्क सूत्र (अध्यक्ष / प्रबन्धक / हेल्पलाइन)',
      emailLabel: 'आधिकारिक ईमेल',
      mapBtn: 'गूगल मैप पर दिशा देखें ↗',
      navGallery: 'गैलरी',
      galleryEyebrow: 'गौशाला सेवा झलकियाँ',
      galleryTitle: 'पावन गौ सेवा के सजीव दर्शन',
      galleryDesc: 'संस्थान में 600+ गौवंश की दैनिक देखभाल, हरा चारा, लापसी भोग और पावन उत्सवों की झलकियाँ।',
      galleryViewAll: 'सभी फोटो देखें',
      galleryHint: 'सभी फोटो, सम्मान, प्रमाण-पत्र एवं समाचार विवरण देखने के लिए ऊपर दिए गए बटन पर क्लिक करें।',
      galleryModalEyebrow: 'हुरा बा गौ सेवा संस्थान • फोटो संग्रह',
      galleryModalTitle: 'सम्पूर्ण गौ सेवा फोटो गैलरी',
      galleryBackHome: '← मुख्य पृष्ठ पर वापस जाएं',
      galleryPageDesc: 'यहाँ संस्थान की प्रमुख सेवा झलकियाँ, सम्मान, प्रमाण-पत्र एवं समाचार संग्रह प्रत्येक फोटो के विवरण सहित दिया गया है।',
      honorsEyebrow: 'मान्यता एवं जन-विश्वास',
      honorsTitle: 'सरकारी पंजीकरण, सम्मान एवं समाचार',
      honorsDesc: 'प्रशासनिक सम्मान, आधिकारिक प्रमाण-पत्र एवं प्रमुख समाचार-पत्रों में प्रकाशित गौशाला के सेवा कार्य — किसी भी कार्ड पर क्लिक करके बड़ा देखें।',
      honorPill1: 'सम्मान • 2021',
      honorTitle1: 'गणतंत्र दिवस पर प्रशासनिक सम्मान',
      honorDesc1: 'कलेक्टर अनुपमा जोरवाल, विधायक रामलाल मीणा व जिला प्रमुख इन्द्रा देवी मीणा द्वारा सम्मानित।',
      honorPill2: 'सरकारी पंजीकरण',
      honorTitle2: 'पंजीकरण प्रमाण-पत्र (2015-16)',
      honorDesc2: 'क्रमांक 25/प्रतापगढ़/2015-16 • राजस्थान संस्था रजिस्ट्रीकरण अधिनियम, 1958 के अंतर्गत।',
      honorPill3: 'दैनिक भास्कर',
      honorTitle3: 'बीमार गौवंश हेतु वाहन (टेम्पो) भेंट',
      honorDesc3: '18 जनवरी 2024: भामाशाह परिवार द्वारा उपचार एवं परिवहन हेतु समर्पित वाहन का लोकार्पण।',
      honorPill4: 'चित्तौड़गढ़ भास्कर',
      honorTitle4: '70 की उम्र में निस्वार्थ सेवा का जज्बा',
      honorDesc4: 'शुरुआती दौर से लावारिस गौवंश के संरक्षण की प्रेरणादायक कहानी जिसने प्रशासन को जोड़ा।',
      honorsViewAll: 'सभी समाचार व प्रमाण-पत्र देखें →',
      copyShort: 'कॉपी',
      upiPayBtn: 'UPI ऐप से सीधे पे करें',
      helpWaBtn: 'व्हाट्सएप: 8905912191',
      helpCallBtn: 'अन्य सम्पर्क: 7340047809',
      shareBtn: 'वेबसाइट शेयर करें',
      footerMotto: '॥ गौ सेवा राष्ट्र सेवा ॥ • स्था. 2015',
      footerBlessing: 'गौ शाला परिवार आपके दीर्घायु व स्वस्थ जीवन की कामना करता है। आप तन, मन और धन से गौ सेवा में लगे रहें — जय गौ माता!',
      footerLinksTitle: 'त्वरित लिंक',
      footerInfoTitle: 'आधिकारिक विवरण',
      waLabel: 'व्हाट्सएप',
      emailShort: 'ईमेल',
      footerCopy: 'हुरा बा गौ सेवा संस्थान, करजू (प्रतापगढ़)। सर्वाधिकार सुरक्षित।',
      waFabLabel: 'व्हाट्सएप / रसीद',
      stickyDonate: 'दान करें',
      stickyWhatsapp: 'व्हाट्सएप',
      qrModalTitle: 'हुरा बा गौ सेवा संस्थान — UPI QR',
      qrModalNote: 'भुगतान के बाद 8905912191 व्हाट्सएप पर स्क्रीनशॉट भेजकर 80G रसीद प्राप्त करें।',
      qrDownload: 'QR डाउनलोड करें',
      qrSendShot: 'स्क्रीनशॉट भेजें',
      filterAll: 'सभी',
      filterPhotos: 'गौशाला फोटो',
      filterHonors: 'सम्मान व प्रमाण-पत्र',
      filterPress: 'समाचार कतरनें',
      lbZoomIn: 'ज़ूम करें',
      lbZoomOut: 'फिट करें',
      lbRaw: 'मूल इमेज ↗'
    },
    en: {
      skip: 'Skip to main content',
      regLabel: 'Reg. No.',
      taxShort: '80G Tax Exempt',
      brandName: 'Hura Ba Gau Seva Sansthan',
      brandSub: 'Karju, Dist. Pratapgarh (Rajasthan) • Est. 2015',
      navAbout: 'About',
      navSeva: 'Gau Seva',
      navDonate: 'Donate & 80G',
      navFestivals: 'Festivals',
      navCommittee: 'Committee',
      navFaq: 'FAQ',
      navContact: 'Contact',
      ctaDonateNav: 'Donate',
      ctaDonateHero: 'Donate for Gau Seva',
      ctaWhatsapp: 'Chat on WhatsApp',
      ctaWhatsappHero: 'WhatsApp: 8905912191',
      heroEyebrow: '॥ Jai Gau Mata ॥ • Est. 2015 • 80G Certified',
      heroTitle: 'Hura Ba Gau Seva Sansthan',
      heroSubtitle: 'A compassionate shelter for 600+ cows & calves in Karju, Pratapgarh (Rajasthan). “Serving Gau Mata is equal to serving the Divine.”',
      stat1: 'Sheltered Cattle',
      stat2: 'Established',
      stat3: 'Tax Exemption',
      stat4: 'Annual Festivals',
      plaqueEst: 'Established 2015 • Registered Gau Seva Trust',
      regFull: 'Registration No.',
      taxFull: '80G Exemption Code',
      addrShort: 'Location',
      aboutEyebrow: 'About Our Mission',
      aboutTitle: 'Selfless Gau Seva with Heart, Body & Resources',
      aboutP1: 'Operating since 2015 in Village Karju (Pratapgarh, Rajasthan), Hura Ba Gau Seva Sansthan is dedicated to sheltering abandoned, elderly, and injured cows with clean water, fresh fodder, and loving care.',
      aboutP2: 'With the generosity of devotees and Bhamashahs, 600+ cows and calves are served every day. The Sansthan is registered under Section 80G, enabling eligible taxpayers to claim income tax deductions.',
      quoteText: '“May Gau Mata’s blessings always remain with you and your family. Serving Gau Mata is equal to serving the Supreme Divine.”',
      quoteFooter: '— Hura Ba Gau Seva Sansthan Family, Karju',
      muhimTag: 'Special Gaushala Campaign',
      muhimText: 'Celebrate birthdays & auspicious occasions by offering Lapsi, Jaggery & Green Grass to Gau Mata.',
      muhimBtn: 'Book Bhog',
      sevaEyebrow: 'Our Seva Programs',
      sevaTitle: 'Every Contribution Nurtures Sacred Lives',
      sevaDesc: 'Choose a meaningful seva pledge towards daily fodder, safe shelter, and traditional annual celebrations.',
      seva1Title: 'Lapsi, Jaggery & Green Fodder',
      seva1Desc: 'Fresh green grass, dry fodder, and special jaggery & lapsi bhog offered daily and on birthdays or family occasions.',
      seva1Cta: 'Sponsor Bhog ₹1,100 →',
      seva2Title: '600+ Cattle Shelter & Care',
      seva2Desc: 'Clean shaded sheds, drinking water, and regular health care for elderly, rescued, and sheltered cows and calves.',
      seva2Cta: 'Monthly Support ₹5,100 →',
      seva3Title: 'Gau Puja, Yajna & Festivals',
      seva3Desc: 'Traditional celebrations of Janmashtami, Govardhan Puja, Gayatri Yajna, and Makar Sankranti every year.',
      seva3Cta: 'Support Festivals ₹2,100 →',
      festEyebrow: 'Cultural & Sacred Gatherings',
      festTitle: 'Annual Festivals Celebrated at the Gaushala',
      festDesc: 'You and your family are warmly invited to join us during these auspicious celebrations.',
      fest1Title: 'Janmashtami',
      fest1Desc: 'Gau Puja, devotional bhajans, and special nutritious fodder & lapsi offering.',
      fest2Title: 'Govardhan Puja',
      fest2Desc: 'Traditional Annakut celebration, cow adornment, and community Gau Aarti.',
      fest3Title: 'Gayatri Yajna',
      fest3Desc: 'Vedic havan prayers for cow health, peace, and community prosperity.',
      fest4Title: 'Makar Sankranti',
      fest4Desc: 'Auspicious charity day offering jaggery, sesame, lapsi, and fresh green grass.',
      commEyebrow: 'Trust Committee',
      commTitle: 'Dedicated Leadership & Office Bearers',
      commDesc: 'Reach out directly for gaushala visits, fodder donations, or trust inquiries.',
      rolePresident: 'President',
      roleTreasurer: 'Treasurer',
      roleManager: 'Manager',
      helpTitle: 'Gau Sevak Help & WhatsApp Helpline',
      helpSub: 'For donation receipts, screenshot confirmation & quick support',
      faqEyebrow: 'Help Center • सहायता केंद्र',
      faqTitle: 'Frequently Asked Questions (FAQ)',
      contactEyebrow: 'Contact Us',
      contactTitle: 'Gaushala Address & Direct Contact',
      addrLabel: 'Full Address',
      phoneLabel: 'Phone Numbers (Committee & Helpline)',
      emailLabel: 'Official Email',
      mapBtn: 'Open in Google Maps ↗',
      navGallery: 'Gallery',
      galleryEyebrow: 'Gaushala Photo Gallery',
      galleryTitle: 'Glimpses of Daily Gau Seva',
      galleryDesc: 'Moments of daily care, green fodder service, shelter life, and sacred festivals for 600+ cows & calves.',
      galleryViewAll: 'View All',
      galleryHint: 'Click “View All” above to open the gallery page with all photos, honors, certificates, and press clippings.',
      galleryModalEyebrow: 'Hura Ba Gau Seva Sansthan • Photo Collection',
      galleryModalTitle: 'Full Gau Seva Photo Gallery',
      galleryBackHome: '← Back to Home',
      galleryPageDesc: 'Browse featured Gaushala photos, honors, official registration certificate, and press clippings with full descriptions.',
      honorsEyebrow: 'Recognition & Trust',
      honorsTitle: 'Govt. Registration, Honors & Press',
      honorsDesc: 'Official registration proof, civic honors, and newspaper coverage of our Gaushala — tap any card to view larger.',
      honorPill1: 'Honor • 2021',
      honorTitle1: 'Republic Day Civic Honor',
      honorDesc1: 'Honored by District Collector Anupama Jorwal, MLA Ramlal Meena, and Zila Pramukh Indra Devi Meena.',
      honorPill2: 'Govt. Registered',
      honorTitle2: 'Registration Certificate (2015-16)',
      honorDesc2: 'Reg. No. 25/Pratapgarh/2015-16 under the Rajasthan Societies Registration Act, 1958.',
      honorPill3: 'Dainik Bhaskar',
      honorTitle3: 'Rescue Tempo Donated for Cattle',
      honorDesc3: '18 Jan 2024: Dedicated transport vehicle donated by Bhamashah supporters for injured cows.',
      honorPill4: 'Chittorgarh Bhaskar',
      honorTitle4: 'Selfless Seva of 60 Cows at Age 70',
      honorDesc4: 'Inspiring early story of Hura Ba’s devotion that brought community and official support.',
      honorsViewAll: 'View All Press & Honors →',
      copyShort: 'Copy',
      upiPayBtn: 'Pay via UPI App',
      helpWaBtn: 'WhatsApp: 8905912191',
      helpCallBtn: 'Call: 7340047809',
      shareBtn: 'Share Website',
      footerMotto: '॥ Gau Seva Rashtra Seva ॥ • Est. 2015',
      footerBlessing: 'May Gau Mata bless you and your family with good health, peace, and prosperity. Jai Gau Mata!',
      footerLinksTitle: 'Quick Links',
      footerInfoTitle: 'Official Details',
      waLabel: 'WhatsApp',
      emailShort: 'Email',
      footerCopy: 'Hura Ba Gau Seva Sansthan, Karju (Pratapgarh). All rights reserved.',
      waFabLabel: 'WhatsApp / Receipt',
      stickyDonate: 'Donate',
      stickyWhatsapp: 'WhatsApp',
      qrModalTitle: 'Hura Ba Gau Seva Sansthan — UPI QR',
      qrModalNote: 'After payment, share the screenshot on WhatsApp 8905912191 to receive your 80G receipt.',
      qrDownload: 'Download QR',
      qrSendShot: 'Send Screenshot',
      filterAll: 'All',
      filterPhotos: 'Gaushala Photos',
      filterHonors: 'Honors & Docs',
      filterPress: 'Press Clippings',
      lbZoomIn: 'Zoom In',
      lbZoomOut: 'Fit View',
      lbRaw: 'Full Image ↗'
    }
  };

  /* Helpers */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatINR = (val) => {
    const num = Math.max(0, Math.round(Number(val) || 0));
    return '₹' + num.toLocaleString('en-IN');
  };

  let toastTimer;
  const showToast = (msg) => {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2600);
  };

  /* Sticky header elevation */
  const header = $('#siteHeader');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Current year */
  const yearEl = $('#currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Today's date on Aabhar-Patra preview */
  const previewDate = $('#previewDate');
  if (previewDate) {
    previewDate.textContent = new Intl.DateTimeFormat('hi-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date());
  }

  /* Mobile Drawer */
  const navToggle = $('#navToggle');
  const mobileDrawer = $('#mobileDrawer');
  navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    mobileDrawer.hidden = isOpen;
  });
  $$('a', mobileDrawer).forEach((link) => {
    link.addEventListener('click', () => {
      navToggle?.setAttribute('aria-expanded', 'false');
      if (mobileDrawer) mobileDrawer.hidden = true;
    });
  });

  /* Full-page Language Switcher (Hindi default, keeps donation bilingual or switches smoothly) */
  const donateSection = $('#donate');
  const setBiMode = (mode) => {
    if (!donateSection) return;
    donateSection.dataset.bi = mode;
    $$('.bi-toggle__btn').forEach((btn) => {
      const active = btn.dataset.biMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };
  setBiMode('both');

  $$('.bi-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => setBiMode(btn.dataset.biMode || 'both'));
  });

  let currentLang = document.documentElement.lang === 'en' ? 'en' : 'hi';
  try {
    const savedLang = localStorage.getItem('hura_lang');
    if (savedLang === 'en' || savedLang === 'hi') currentLang = savedLang;
  } catch { /* ignore storage errors */ }
  let onLanguageChanged = () => {};

  const applyLanguage = (lang, { silent = false } = {}) => {
    currentLang = lang === 'en' ? 'en' : 'hi';
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem('hura_lang', currentLang);
    } catch { /* ignore storage errors */ }
    $$('.lang-btn').forEach((b) => {
      const active = (b.dataset.lang === 'en' ? 'en' : 'hi') === currentLang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    const dict = i18n[currentLang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    onLanguageChanged(currentLang);
    if (!silent) {
      showToast(currentLang === 'hi' ? 'भाषा हिंदी में सेट की गई' : 'Language switched to English');
    }
  };

  if (currentLang === 'en') {
    applyLanguage('en', { silent: true });
  }

  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang === 'en' ? 'en' : 'hi');
    });
  });

  /* Copy to Clipboard */
  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`कॉपी हो गया / Copied: ${text}`);
    } catch {
      showToast('कृपया मैन्युअली कॉपी करें / Please copy manually');
    }
  };

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy || ''));
  });

  /* Interactive Amount Selector + Live Certificate Preview Sync */
  const chips = $$('.amount-chip');
  const customAmount = $('#customAmount');
  const amountImpact = $('#amountImpact');
  const donorAmount = $('#donorAmount');
  const donorName = $('#donorName');
  const donorCity = $('#donorCity');
  const donorMobile = $('#donorMobile');
  const donorPan = $('#donorPan');
  const paymentMode = $('#paymentMode');
  const sevaPurpose = $('#sevaPurpose');

  const previewName = $('#previewName');
  const previewCity = $('#previewCity');
  const previewPurpose = $('#previewPurpose');
  const previewAmount = $('#previewAmount');
  const previewMode = $('#previewMode');
  const upiPayBtn = $('#upiPayBtn');
  const upiPayAmount = $('#upiPayAmount');

  const UPI_BASE = 'upi://pay?pa=eazypay.8PH1Q20ACMDDP3N@icici&pn=M%2FS.HURA%20BA%20GAUSEVA%20SANSTHAN&tr=EZYS8905912191&cu=INR&mc=8398';
  const updateUpiLink = (val) => {
    if (!upiPayBtn) return;
    const clean = Math.max(0, Math.round(Number(val) || 0));
    upiPayBtn.href = clean > 0 ? `${UPI_BASE}&am=${clean}` : UPI_BASE;
    if (upiPayAmount) {
      upiPayAmount.textContent = clean > 0 ? `(${formatINR(clean)}) ↗` : '↗';
    }
  };

  const updatePreview = () => {
    if (previewName) previewName.textContent = donorName?.value.trim() || 'आपका शुभ नाम';
    if (previewCity) previewCity.textContent = donorCity?.value.trim() || 'ग्राम / शहर';
    if (previewPurpose) previewPurpose.textContent = sevaPurpose?.value || 'गौ सेवा सहयोग';
    if (previewAmount) previewAmount.textContent = `${formatINR(donorAmount?.value || 0)}/-`;
    if (previewMode) previewMode.textContent = paymentMode?.value || 'UPI / QR स्कैन';
    updateUpiLink(donorAmount?.value || 0);
  };

  const selectAmount = (val, hiText, enText) => {
    const clean = Math.max(1, Math.round(Number(val) || 1100));
    if (donorAmount) donorAmount.value = String(clean);
    chips.forEach((c) => c.classList.toggle('is-selected', Number(c.dataset.amount) === clean));
    if (amountImpact) {
      const hi = hiText || 'आपके स्वेच्छा दान से 600+ गौवंश के चारे व संरक्षण में सहयोग मिलेगा।';
      const en = enText || 'Your voluntary gift supports fodder and care for 600+ cows & calves.';
      amountImpact.innerHTML = `<strong class="tabular">${formatINR(clean)}</strong> — <span class="bi-hi">${hi}</span><span class="bi-en">${en}</span>`;
    }
    updatePreview();
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (customAmount) customAmount.value = '';
      selectAmount(chip.dataset.amount, chip.dataset.hi, chip.dataset.en);
    });
  });

  customAmount?.addEventListener('input', () => {
    const val = Number(customAmount.value);
    if (val > 0) selectAmount(val);
  });

  /* Seva card quick-select links */
  $$('[data-select-amount]').forEach((link) => {
    link.addEventListener('click', () => {
      const amt = Number(link.dataset.selectAmount);
      const purp = link.dataset.selectPurpose;
      const matchingChip = chips.find((c) => Number(c.dataset.amount) === amt);
      selectAmount(amt, matchingChip?.dataset.hi, matchingChip?.dataset.en);
      if (sevaPurpose && purp) sevaPurpose.value = purp;
      updatePreview();
    });
  });

  donorMobile?.addEventListener('input', () => {
    const digits = donorMobile.value.replace(/\D/g, '').slice(0, 10);
    if (donorMobile.value !== digits) donorMobile.value = digits;
  });

  [donorName, donorCity, donorAmount, paymentMode, sevaPurpose].forEach((el) => {
    el?.addEventListener('input', updatePreview);
    el?.addEventListener('change', updatePreview);
  });
  updatePreview();

  /* Pre-filled WhatsApp Receipt Confirmation Generator */
  $('#donorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawMobile = donorMobile?.value.replace(/\D/g, '') || '';
    if (rawMobile && rawMobile.length !== 10) {
      showToast('कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें / Please enter a valid 10-digit mobile number');
      donorMobile?.focus();
      return;
    }
    const name = donorName?.value.trim() || '—';
    const city = donorCity?.value.trim() || '—';
    const mobile = rawMobile || '—';
    const amt = formatINR(donorAmount?.value || 0);
    const mode = paymentMode?.value || 'UPI / QR स्कैन';
    const purpose = sevaPurpose?.value || 'गौ सेवा';
    const pan = donorPan?.value.trim().toUpperCase();

    const lines = [
      '॥ जय गौ माता ॥',
      'हुरा बा गौ सेवा संस्थान — दान रसीद अनुरोध (Receipt Request)',
      '----------------------------',
      `नाम / Name: ${name}`,
      `निवासी / City: ${city}`,
      `मोबाइल / Mobile: ${mobile}`,
      `राशि / Amount: ${amt}`,
      `माध्यम / Mode: ${mode}`,
      `सेवा उद्देश्य / Purpose: ${purpose}`
    ];
    if (pan) lines.push(`PAN (80G हेतु): ${pan}`);
    lines.push('----------------------------');
    lines.push('कृपया इस संदेश के साथ संलग्न भुगतान स्क्रीनशॉट की पुष्टि कर आधिकारिक 80G रसीद प्रदान करें। धन्यवाद!');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('व्हाट्सएप संदेश तैयार हो गया — कृपया स्क्रीनशॉट संलग्न करें!');
  });

  /* QR Modal */
  const qrModal = $('#qrModal');
  const openQr = () => {
    if (!qrModal) return;
    qrModal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.modal__close', qrModal)?.focus();
  };
  const closeModals = () => {
    $$('.modal').forEach((m) => { m.hidden = true; });
    document.body.style.overflow = '';
  };

  $('#openQrModal')?.addEventListener('click', openQr);
  $('#zoomQrBtn')?.addEventListener('click', openQr);
  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModals));

  /* One-click Website Share (Web Share API with WhatsApp fallback) */
  $$('[data-share-site]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const shareUrl = 'https://www.hurabagausevasansthan.com/';
      const shareTitle = 'हुरा बा गौ सेवा संस्थान, करजू (प्रतापगढ़)';
      const shareText = 'हुरा बा गौ सेवा संस्थान (स्था. 2015, 80G प्रमाणित) — 600+ गौवंश की निःस्वार्थ सेवा। देखें व सहयोग करें:';
      if (navigator.share) {
        try {
          await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`, '_blank', 'noopener,noreferrer');
    });
  });

  /* Helper: Emit WebP <picture> with JPG fallback when available */
  const createOptimizedPicture = (src, alt, { loading = 'lazy', pos = '' } = {}) => {
    const picture = document.createElement('picture');
    if (/\.jpg$/i.test(src)) {
      const source = document.createElement('source');
      source.srcset = src.replace(/\.jpg$/i, '.webp');
      source.type = 'image/webp';
      picture.appendChild(source);
    }
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.width = 800;
    img.height = 600;
    img.loading = loading;
    img.decoding = 'async';
    if (pos) img.style.objectPosition = pos;
    picture.appendChild(img);
    return picture;
  };

  /* ==========================================================================
     Gaushala Photo Gallery Carousel (0001..0022) & Full Gallery Page
     ========================================================================== */
  const DEFAULT_GALLERY_ITEMS = [
    {
      slot: '0001',
      category: 'photos',
      src: 'assets/gallery/0001.jpg',
      fit: 'cover',
      pos: 'center 20%',
      tag: { hi: 'दैनिक सेवा', en: 'Daily Seva' },
      title: { hi: 'हुरा बा एवं गौ सेवक बछड़े के साथ', en: 'Hura Ba & Gau Sevak Caring for a Calf' },
      comment: {
        hi: 'गौशाला परिसर में संस्थापक हुरा बा एवं वरिष्ठ गौ सेवक नन्हे श्वेत बछड़े की स्नेहपूर्वक देखभाल करते हुए। पीछे सुरक्षित बाड़े में अन्य गौवंश भी दिखाई दे रहा है।',
        en: 'Founder Hura Ba and a senior Gau Sevak affectionately caring for a young white calf inside the Gaushala shelter, with other sheltered cattle visible behind them.'
      }
    },
    {
      slot: '0002',
      category: 'photos',
      src: 'assets/gallery/0002.jpg',
      fit: 'cover',
      pos: 'center 20%',
      tag: { hi: 'संस्थापक', en: 'Founder' },
      title: { hi: 'गौ सेवक हुरा बा का पावन आशीर्वाद', en: 'Warm Blessings of Gau Sevak Hura Ba' },
      comment: {
        hi: 'भगवा दुपट्टा एवं रुद्राक्ष की माला धारण किए संस्थान के प्रेरणास्रोत हुरा बा, जिनका सम्पूर्ण जीवन निस्वार्थ गौ सेवा को समर्पित है।',
        en: 'Wearing a saffron scarf and rudraksha mala, Hura Ba—whose selfless devotion inspired the Gaushala—extends warm blessings from the Karju campus.'
      }
    },
    {
      slot: '0003',
      category: 'photos',
      src: 'assets/gallery/0003.jpg',
      fit: 'cover',
      pos: 'center 35%',
      tag: { hi: 'सत्संग व सभा', en: 'Community Event' },
      title: { hi: 'गौशाला आयोजन में विशाल जनसमूह की सहभागिता', en: 'Large Community Gathering at the Gaushala' },
      comment: {
        hi: 'गौ सेवा कथा एवं सभा के दौरान पंडाल में बड़ी संख्या में उपस्थित ग्रामवासी, वरिष्ठजन, माताएँ-बहनें एवं युवा; मंच के समीप पुष्पमाला पहने हुरा बा का अभिवादन करते भक्तजन।',
        en: 'Devotees, village elders, women, and youth gathered under the pandal for a Gaushala event, greeting Hura Ba wearing a marigold garland in the foreground.'
      }
    },
    {
      slot: '0004',
      category: 'photos',
      src: 'assets/gallery/0004.jpg',
      fit: 'cover',
      pos: 'center 52%',
      tag: { hi: 'चारा भंडारण', en: 'Fodder Storage' },
      title: { hi: 'गौवंश हेतु विशाल सूखा चारा भंडार शेड', en: 'Covered Dry Fodder Storage Shed' },
      comment: {
        hi: 'परिसर में फहराती भगवा ध्वजा के पास टीन शेड के नीचे सुरक्षित संचित सूखा चारा व भूसा भंडार, जिससे 600+ गौवंश को वर्षभर पोषण मिलता रहता है।',
        en: 'A large tin-roofed fodder shed beside the waving saffron flag, storing dry fodder and stacked sacks to ensure year-round nutrition for 600+ sheltered cattle.'
      }
    },
    {
      slot: '0005',
      category: 'photos',
      src: 'assets/gallery/0005.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'पक्षी सेवा', en: 'Bird Sanctuary' },
      title: { hi: 'गौशाला परिसर में बहुमंजिला पक्षी घर (चबूतरा)', en: 'Multi-Tier Bird Tower (Chabutra)' },
      comment: {
        hi: 'गौ सेवा के साथ-साथ जीव दया के प्रतीक स्वरूप परिसर में निर्मित भव्य रंगीन बहुमंजिला पक्षी निवास (चबूतरा), जिसमें सैकड़ों पक्षियों के लिए सुरक्षित आवास उपलब्ध है।',
        en: 'A tall, colorful multi-tiered bird tower (Chabutra) built on the Gaushala campus as a symbol of compassion for all creatures, offering shelter to hundreds of birds.'
      }
    },
    {
      slot: '0006',
      category: 'photos',
      src: 'assets/gallery/0006.jpg',
      fit: 'cover',
      pos: 'center 22%',
      tag: { hi: 'कथा आयोजन', en: 'Katha Event' },
      title: { hi: 'गौ शाला में कथा आयोजन', en: 'Katha Event at Gaushala' },
      comment: {
        hi: 'Aceo सर चित्तौड़ गढ़ राकेश जी पुरोहित द्वारा गौ शाला में कथा आयोजन.',
        en: 'Katha event organized at the Gaushala by ACEO Chittorgarh Shri Rakesh Ji Purohit.'
      }
    },
    {
      slot: '0007',
      category: 'photos',
      src: 'assets/gallery/0007.jpg',
      fit: 'cover',
      pos: 'center 22%',
      tag: { hi: 'जनसम्पर्क', en: 'Public Outreach' },
      title: { hi: 'भीलवाड़ा विधायक श्री अशोक कुमार कोठारी से भेंट', en: 'Meeting with Bhilwara MLA Shri Ashok Kumar Kothari' },
      comment: {
        hi: 'गौशाला के विकास एवं विस्तार कार्यों हेतु हुरा बा और संस्थान प्रतिनिधिमंडल ने भीलवाड़ा विधायक श्री अशोक कुमार कोठारी से मुलाकात कर सहयोग का आश्वासन प्राप्त किया।',
        en: 'Hura Ba and the Gaushala delegation met Bhilwara MLA Shri Ashok Kumar Kothari to discuss campus development initiatives and seek support for cattle welfare.'
      }
    },
    {
      slot: '0008',
      category: 'honors',
      src: 'assets/gallery/0008.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'पंजीकरण प्रमाण', en: 'Registration' },
      title: { hi: 'राजस्थान सरकार पंजीकरण प्रमाण-पत्र (25/प्रतापगढ़/2015-16)', en: 'Govt. of Rajasthan Registration Certificate' },
      comment: {
        hi: 'राजस्थान संस्था रजिस्ट्रीकरण अधिनियम, 1958 के अंतर्गत दिनांक 21 दिसम्बर 2015 को जारी हुरा बां गौ सेवा संस्थान, करजू (प्रतापगढ़) का आधिकारिक पंजीकरण प्रमाण-पत्र (क्रमांक: 25/प्रतापगढ़/2015-16)।',
        en: 'Official Registration Certificate (No. 25/Pratapgarh/2015-16) issued on 21 December 2015 under the Rajasthan Societies Registration Act, 1958 by the Registrar of Societies, Pratapgarh.'
      }
    },
    {
      slot: '0009',
      category: 'press',
      src: 'assets/gallery/0009.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'दैनिक भास्कर • 18 जन. 2024', en: 'Dainik Bhaskar • Jan 2024' },
      title: { hi: 'बीमार गौवंश हेतु वाहन (टेम्पो) भेंट', en: 'Rescue Tempo Donated for Injured Cattle' },
      comment: {
        hi: 'जलोदा-जागीर (बड़ीसादड़ी) समाचार (18-01-2024): भामाशाह लोकेश व्यास एवं पंकज व्यास परिवार द्वारा बीमार गौवंश के उपचार व परिवहन हेतु टेम्पो भेंट किया गया। मकर संक्रांति पर विधि-विधान से पूजन कर संस्थापक हुरा बा व पदाधिकारियों की उपस्थिति में लोकार्पण हुआ।',
        en: 'Dainik Bhaskar (18 Jan 2024): Philanthropists Lokesh Vyas and Pankaj Vyas donated a transport tempo for rescuing and treating sick cattle. Dedicated with rituals on Makar Sankranti in the presence of Hura Ba and trust committee members.'
      }
    },
    {
      slot: '0010',
      category: 'press',
      src: 'assets/gallery/0010.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'निहाल दैनिक • 21 फ़र. 2024', en: 'Press • Feb 2024' },
      title: { hi: 'नाबार्ड व राजीविका स्वयं सहायता समूह द्वारा अवलोकन', en: 'NABARD & Rajeevika SHG Study Visit' },
      comment: {
        hi: 'निहाल दैनिक समाचार (21 फरवरी 2024): नाबार्ड की वाडी परियोजना के अंतर्गत स्वयं सहायता समूह की महिलाओं एवं राजीविका टीम ने हुरा बा गौशाला का भ्रमण कर वर्मी कम्पोस्ट (ग्रीन गोल्ड), पशु आहार एवं गौअमृत उत्पादों का अवलोकन किया।',
        en: 'Nihal Dainik Samachar (21 Feb 2024): Women from self-help groups under NABARD’s Wadi project and Rajeevika visited Hura Ba Gaushala to inspect vermicompost (Green Gold), cattle feed, and Gau Amrit production.'
      }
    },
    {
      slot: '0011',
      category: 'press',
      src: 'assets/gallery/0011.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'पत्रिका समाचार', en: 'Patrika News' },
      title: { hi: 'गोकृपा कथा पोस्टर विमोचन व 111 गांवों में पीले चावल', en: 'Go-Kripa Katha Poster Release' },
      comment: {
        hi: 'राजस्थान पत्रिका समाचार: हुरा बां गौ सेवा संस्थान परिसर में 16 मार्च से आयोजित गोकृपा कथा के पोस्टर का संत सानिध्य में विमोचन किया गया। आयोजन हेतु गौ सेवकों द्वारा 111 गांवों में पीले चावल एवं पत्रिका वितरित कर निमंत्रण दिया गया।',
        en: 'Patrika News: Launch of the Go-Kripa Katha poster beginning 16 March at the Gaushala campus. Volunteers distributed traditional yellow rice and invitation booklets across 111 surrounding villages.'
      }
    },
    {
      slot: '0012',
      category: 'press',
      src: 'assets/gallery/0012.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'प्रशासनिक निरीक्षण', en: 'SDM Inspection' },
      title: { hi: 'एसडीएम श्री प्रवीण मीणा द्वारा गौशाला निरीक्षण', en: 'SDM Shri Praveen Meena Inspects Gaushala' },
      comment: {
        hi: 'बड़ीसादड़ी समाचार: उपखंड अधिकारी (SDM) प्रवीण मीणा ने करजू स्थित हुरा बा गौसेवा संस्थान का निरीक्षण कर गौवंश हेतु पेयजल, खाद्य व्यवस्था, साफ-सफाई और चिकित्सा सुविधाओं का जायजा लिया। अध्यक्ष दयाल शर्मा, कोषाध्यक्ष नारायण जणवा, डॉ. उषा निनामा एवं गौपालक हुरा बा उपस्थित रहे।',
        en: 'News Report: Sub-Divisional Magistrate (SDM) Praveen Meena inspected drinking water, fodder, hygiene, and veterinary care arrangements at the Karju campus alongside committee members, Dr. Usha Ninama, and Hura Ba.'
      }
    },
    {
      slot: '0013',
      category: 'press',
      src: 'assets/gallery/0013.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'आजीविका परिषद निरीक्षण', en: 'Jaipur Team Visit' },
      title: { hi: 'राजस्थान ग्रामीण आजीविका परिषद (जयपुर) द्वारा निरीक्षण', en: 'Rajasthan Gramin Aajeevika Parishad Inspection' },
      comment: {
        hi: 'बड़ीसादड़ी (16 दिसम्बर): जयपुर से आए राजस्थान ग्रामीण आजीविका परिषद के परियोजना अधिकारियों ने गौशाला की गौ-अमृत, पशु आहार एवं ग्रीनगोल्ड वर्मी कम्पोस्ट इकाई का निरीक्षण किया, साफ-सफाई की सराहना की तथा पौधारोपण व हुरा बा का मेवाड़ी परंपरा से सम्मान किया।',
        en: 'Press Report (16 Dec): Project officers from Rajasthan Gramin Aajeevika Parishad, Jaipur inspected the Gaushala’s Gau Amrit, cattle feed, and vermicompost units, appreciated campus cleanliness, planted trees, and honored Hura Ba in Mewari tradition.'
      }
    },
    {
      slot: '0014',
      category: 'press',
      src: 'assets/gallery/0014.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'दैनिक भास्कर • 19 जून 2018', en: 'Dainik Bhaskar • Jun 2018' },
      title: { hi: 'साध्वी सरस्वती दीदी द्वारा टीन शेड लोकार्पण', en: 'Tin Shed Inauguration by Sadhvi Saraswati Didi' },
      comment: {
        hi: 'दैनिक भास्कर (19-06-2018): हुरा बा गोसेवा धाम परिसर में नवनिर्मित टीन शेड का लोकार्पण साध्वी सरस्वती दीदी द्वारा किया गया। नलवाई ग्रामवासियों ने एक ट्रॉली हरी घास भेंट की तथा पूर्व सरपंच मीठूलाल जणवा ने ₹51,000 व जम्बूकुमार पोरवाल ने ₹10,000 देने की घोषणा की।',
        en: 'Dainik Bhaskar (19 June 2018): Sadhvi Saraswati Didi inaugurated the newly constructed tin shed with flag worship and tree planting. Nalwai villagers donated a trolley of green fodder, alongside pledges of ₹51,000 and ₹10,000.'
      }
    },
    {
      slot: '0015',
      category: 'press',
      src: 'assets/gallery/0015.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'समाचार झलक', en: 'Press Coverage' },
      title: { hi: 'साध्वी सरस्वती दीदी का स्वागत व ₹4 लाख सहयोग घोषणा', en: 'Sadhvi Saraswati Didi Visit & ₹4 Lakh Shed Pledge' },
      comment: {
        hi: 'बोहेड़ा समाचार: करजू स्थित हुरा बा गौशाला में पधारने पर साध्वी सरस्वती दीदी का सदस्यों ने माला व शाल पहनाकर स्वागत किया। साध्वी दीदी ने गौशाला के लिए लगभग ₹4 लाख मूल्य की 100 टिन छाया (शेड) देने की घोषणा की।',
        en: 'Bohera News: Gaushala members welcomed Sadhvi Saraswati Didi with garlands and shawls during her Karju visit, where she announced 100 tin sheets (worth approx. ₹4 lakh) for cattle shelter shade.'
      }
    },
    {
      slot: '0016',
      category: 'honors',
      src: 'assets/gallery/0016.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'गणतंत्र दिवस सम्मान • 2021', en: 'Republic Day Honor • 2021' },
      title: { hi: '26 जनवरी 2021 गणतंत्र दिवस समारोह में सम्मान', en: 'Republic Day 2021 Civic Honor' },
      comment: {
        hi: '26 जनवरी 2021: गणतंत्र दिवस समारोह पर जिला कलेक्टर महोदया अनुपमा जोरवाल, विधायक महोदय रामलाल मीणा एवं जिला प्रमुख इन्द्रा देवी मीणा द्वारा गौ सेवा में उत्कृष्ट कार्य हेतु संस्थान को प्रशस्ति-पत्र व स्मृति-चिह्न भेंट कर सम्मानित किया गया।',
        en: '26 January 2021: Honored at the Republic Day celebration by District Collector Anupama Jorwal, MLA Ramlal Meena, and Zila Pramukh Indra Devi Meena for dedicated service to cattle welfare.'
      }
    },
    {
      slot: '0017',
      category: 'press',
      src: 'assets/gallery/0017.jpg',
      fit: 'contain',
      pos: 'center center',
      tag: { hi: 'चित्तौड़गढ़ भास्कर • 2071', en: 'Chittorgarh Bhaskar' },
      title: { hi: '70 की उम्र में यह जज्बा, 60 गायों की निस्वार्थ सेवा', en: 'Positive Story: Selfless Care for 60 Cows at Age 70' },
      comment: {
        hi: 'चित्तौड़गढ़ भास्कर (चैत्र कृष्ण पक्ष-10, 2071 — दयाल शर्मा, बड़ीसादड़ी): करजू के 70 वर्षीय हुरा बा द्वारा लावारिस गायों को अपने कच्चे बाड़े में रखकर की जा रही निस्वार्थ सेवा पर प्रकाशित प्रेरणादायक समाचार। सेवा देखकर प्रशासन ने बाड़े को बिजली कनेक्शन, चारदीवारी व टीनशेड उपलब्ध कराने के निर्देश दिए।',
        en: 'Chittorgarh Bhaskar (Chaitra Krishna Paksha-10, 2071): Inspiring positive story on 70-year-old Hura Ba of Karju sheltering 60 abandoned cows selflessly, prompting the administration to initiate electricity, boundary wall, and shed support.'
      }
    },
    {
      slot: '0018',
      category: 'photos',
      src: 'assets/gallery/0018.jpg',
      fit: 'cover',
      pos: 'center 20%',
      tag: { hi: 'गौ सेवा अभियान', en: 'Gau Seva Campaign' },
      title: { hi: 'गो सेवा अभियान पोस्टर विमोचन', en: 'Gau Seva Campaign Poster Presentation' },
      comment: {
        hi: 'स्वामी श्री जगदीश गोपाला चार्य जी महाराज गो सेवा अभियान का पोस्टर देते हुए',
        en: 'Swami Shri Jagdish Gopalacharya Ji Maharaj presenting the Gau Seva Abhiyan poster.'
      }
    },
    {
      slot: '0019',
      category: 'photos',
      src: 'assets/gallery/0019.jpg',
      fit: 'cover',
      pos: 'center 28%',
      tag: { hi: 'प्रारंभिक झलक', en: 'Early Days' },
      title: { hi: 'गौशाला के प्रारंभिक दिनों में भक्त परिवार का दर्शन', en: 'Devotee Family Visit in Early Gaushala Days' },
      comment: {
        hi: 'खुले परिसर में गौवंश एवं संस्थापक हुरा बा के संग प्रातःकालीन गौ दर्शन हेतु पधारे श्रद्धालु परिवारजन।',
        en: 'A visiting devotee family meeting founder Hura Ba amidst the rescued indigenous cattle herd during the Gaushala’s formative days.'
      }
    },
    {
      slot: '0020',
      category: 'photos',
      src: 'assets/gallery/0020.jpg',
      fit: 'cover',
      pos: 'center 22%',
      tag: { hi: 'सेवा संकल्प', en: 'Early Journey' },
      title: { hi: 'गौवंश के संग संस्थापक हुरा बा की प्रारंभिक तस्वीर', en: 'Founder Hura Ba with the Rescued Herd' },
      comment: {
        hi: 'गौशाला के शुरुआती समय की ऐतिहासिक तस्वीर — हरे-भरे क्षेत्र में अपने आश्रित गौवंश की देखभाल करते संस्थापक हुरा बा।',
        en: 'A cherished early photograph capturing founder Hura Ba amidst lush greenery alongside the large herd of sheltered cows he cared for tirelessly.'
      }
    },
    {
      slot: '0021',
      category: 'photos',
      src: 'assets/gallery/0021.jpg',
      fit: 'cover',
      pos: 'center 25%',
      tag: { hi: 'गौ दर्शन', en: 'Shelter Visit' },
      title: { hi: 'गौवंश संरक्षण परिसर में हुरा बा व अतिथि का अवलोकन', en: 'Inspecting the Sheltered Herd with Hura Ba' },
      comment: {
        hi: 'प्रारंभिक दिनों में आश्रयस्थल में विचरण करते एवं विश्राम करते गौवंश का हुरा बा के साथ निरीक्षण करते सहयोगी अतिथि।',
        en: 'A supporter visiting the open cattle enclosure with Hura Ba, surrounded by calmly resting and grazing indigenous cows.'
      }
    },
    {
      slot: '0022',
      category: 'photos',
      src: 'assets/gallery/0022.jpg',
      fit: 'cover',
      pos: 'center 52%',
      tag: { hi: 'गौवंश आश्रय', en: 'Cattle Sanctuary' },
      title: { hi: 'संस्थान परिसर में सुरक्षित व शांत देसी गौवंश समूह', en: 'Calm Herd of Sheltered Indigenous Cattle' },
      comment: {
        hi: 'प्रारंभिक काल में हुरा बा गौशाला के सुरक्षित खुले बाड़े में विश्राम एवं विचरण करते अनेक देसी गायें व बछड़े।',
        en: 'Dozens of rescued indigenous cows and calves resting peacefully inside the open Gaushala enclosure during the shelter’s early years.'
      }
    }
  ];

  const galleryUiText = {
    hi: {
      carouselLabel: 'गौशाला फोटो स्लाइडर',
      prevBtnLabel: 'पिछली फोटो',
      nextBtnLabel: 'अगली फोटो',
      trackLabel: 'फोटो स्लाइड्स',
      markersLabel: 'फोटो चुनें',
      slideLabel: (n, total) => `${total} में से ${n}`,
      markerLabel: (n, title) => `फोटो ${n}: ${title}`,
      statusText: (n, total, title) => `फोटो ${n} / ${total}: ${title}`,
      openPhotoHint: 'बड़ा दृश्य और पूरा विवरण देखने के लिए क्लिक करें',
      fullViewHint: 'बड़ा देखें ↗'
    },
    en: {
      carouselLabel: 'Gaushala photo carousel',
      prevBtnLabel: 'Previous slide',
      nextBtnLabel: 'Next slide',
      trackLabel: 'Photo slides',
      markersLabel: 'Choose a slide',
      slideLabel: (n, total) => `${n} of ${total}`,
      markerLabel: (n, title) => `Go to slide ${n}: ${title}`,
      statusText: (n, total, title) => `Slide ${n} of ${total}: ${title}`,
      openPhotoHint: 'Click to view larger image and description',
      fullViewHint: 'Open full ↗'
    }
  };

  let galleryItems = DEFAULT_GALLERY_ITEMS.map((item) => ({
    ...item,
    isUploaded: true
  }));
  let activeGalleryFilter = 'all';
  try {
    const paramFilter = new URLSearchParams(window.location.search).get('filter');
    if (['all', 'photos', 'honors', 'press'].includes(paramFilter)) {
      activeGalleryFilter = paramFilter;
    }
  } catch { /* ignore */ }

  /* Lightbox state */
  const lightboxModal = $('#lightboxModal');
  const lightboxImg = $('#lightboxImg');
  const lightboxStage = $('#lightboxStage');
  const lightboxCounter = $('#lightboxCounter');
  const lightboxTag = $('#lightboxTag');
  const lightboxTitle = $('#lightboxTitle');
  const lightboxDesc = $('#lightboxDesc');
  const lightboxOpenRaw = $('#lightboxOpenRaw');
  const lightboxZoomBtn = $('#lightboxZoomBtn');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');
  let lightboxList = [];
  let lightboxIndex = 0;
  let lightboxZoomed = false;

  const setLightboxZoom = (zoomed) => {
    lightboxZoomed = Boolean(zoomed);
    lightboxStage?.classList.toggle('is-zoomed', lightboxZoomed);
    if (lightboxZoomBtn) {
      lightboxZoomBtn.textContent = lightboxZoomed ? i18n[currentLang].lbZoomOut : i18n[currentLang].lbZoomIn;
    }
  };

  const renderLightboxSlide = () => {
    const item = lightboxList[lightboxIndex];
    if (!item || !lightboxImg) return;
    setLightboxZoom(false);
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title[currentLang];
    if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxList.length}`;
    if (lightboxTag) lightboxTag.textContent = item.tag[currentLang];
    if (lightboxTitle) lightboxTitle.textContent = item.title[currentLang];
    if (lightboxDesc) lightboxDesc.textContent = item.comment[currentLang];
    if (lightboxOpenRaw) lightboxOpenRaw.href = item.src;
    const multi = lightboxList.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
  };

  const openLightbox = (items, startIndex = 0) => {
    if (!lightboxModal || !items.length) return;
    lightboxList = items;
    lightboxIndex = Math.max(0, Math.min(items.length - 1, startIndex));
    renderLightboxSlide();
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.lightbox__close', lightboxModal)?.focus();
  };

  const closeLightbox = () => {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    setLightboxZoom(false);
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  const stepLightbox = (dir) => {
    if (lightboxList.length < 2) return;
    lightboxIndex = (lightboxIndex + dir + lightboxList.length) % lightboxList.length;
    renderLightboxSlide();
  };

  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));
  lightboxZoomBtn?.addEventListener('click', () => setLightboxZoom(!lightboxZoomed));
  lightboxImg?.addEventListener('click', () => setLightboxZoom(!lightboxZoomed));
  $$('[data-close-lightbox]').forEach((el) => el.addEventListener('click', closeLightbox));

  document.addEventListener('keydown', (e) => {
    if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (e.key === 'Escape') closeModals();
  });

  /* Homepage Honors / Press Cards -> In-Page Lightbox */
  $$('[data-lightbox-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.dataset.lightboxSlot;
      const idx = galleryItems.findIndex((item) => item.slot === slot);
      if (idx >= 0) openLightbox(galleryItems, idx);
    });
  });

  const carouselProgressBar = $('#carouselProgressBar');
  const carouselCounterPill = $('#carouselCounterPill');

  const galleryCarousel = $('#galleryCarousel');
  const galleryTrack = $('#galleryTrack');
  const galleryMarkers = $('#galleryMarkers');
  const galleryStatus = $('#galleryStatus');
  const galleryPrevBtn = galleryCarousel?.querySelector('[data-direction="previous"]');
  const galleryNextBtn = galleryCarousel?.querySelector('[data-direction="next"]');
  const galleryPageGrid = $('#galleryPageGrid');

  let settledIndex = 0;
  let activeMarkerIndex = 0;
  let pendingTargetIndex = null;
  let pendingStartScrollLeft = null;
  let isMarkerTrip = false;
  let queuedDirection = null;
  let settleTimer = null;
  let scrollRafId = null;

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const getSlides = () => (galleryTrack ? Array.from(galleryTrack.children) : []);
  const getVisualSlides = () => getSlides().sort((a, b) => a.offsetLeft - b.offsetLeft);
  const getCenterOffset = (slide) => {
    if (!galleryTrack || !slide) return 0;
    return (slide.offsetLeft + slide.offsetWidth / 2) - (galleryTrack.scrollLeft + galleryTrack.clientWidth / 2);
  };
  const getNearestSlide = () => {
    const slides = getSlides();
    if (!slides.length) return null;
    let best = slides[0];
    let minDist = Math.abs(getCenterOffset(best));
    for (let i = 1; i < slides.length; i += 1) {
      const dist = Math.abs(getCenterOffset(slides[i]));
      if (dist < minDist) {
        minDist = dist;
        best = slides[i];
      }
    }
    return best;
  };

  const updateActiveSlideUI = (activeIdx) => {
    activeMarkerIndex = activeIdx;
    getSlides().forEach((slide) => {
      slide.classList.toggle('is-active', Number(slide.dataset.index) === activeIdx);
    });
    if (galleryMarkers) {
      Array.from(galleryMarkers.children).forEach((marker) => {
        const isCurrent = Number(marker.dataset.markerIndex) === activeIdx;
        marker.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });
    }
    const total = galleryItems.length;
    if (carouselCounterPill && total > 0) {
      carouselCounterPill.textContent = `${activeIdx + 1} / ${total}`;
    }
    if (carouselProgressBar && total > 0) {
      carouselProgressBar.style.width = `${((activeIdx + 1) / total) * 100}%`;
    }
  };

  const updateFiniteControlState = (currentIdx) => {
    const total = galleryItems.length;
    const shouldLoop = total >= 3;
    if (!galleryPrevBtn || !galleryNextBtn) return;
    if (shouldLoop) {
      galleryPrevBtn.disabled = false;
      galleryNextBtn.disabled = false;
      return;
    }
    const prevDisabled = currentIdx <= 0;
    const nextDisabled = currentIdx >= total - 1;
    const activeEl = document.activeElement;
    galleryPrevBtn.disabled = prevDisabled;
    galleryNextBtn.disabled = nextDisabled;
    if (prevDisabled && activeEl === galleryPrevBtn && !nextDisabled) {
      galleryNextBtn.focus();
    } else if (nextDisabled && activeEl === galleryNextBtn && !prevDisabled) {
      galleryPrevBtn.focus();
    }
  };

  const applyParking = (nextCurrent, anchorSlide, { lockOverflow = true } = {}) => {
    if (!galleryTrack || !anchorSlide || galleryItems.length < 3) return;
    const beforeLeft = anchorSlide.offsetLeft;
    galleryTrack.style.scrollBehavior = 'auto';
    galleryTrack.style.scrollSnapType = 'none';
    if (lockOverflow) galleryTrack.style.overflowX = 'hidden';

    if (nextCurrent === null) {
      galleryTrack.style.setProperty('--current', 'initial');
    } else {
      galleryTrack.style.setProperty('--current', String(nextCurrent));
    }

    const diff = anchorSlide.offsetLeft - beforeLeft;
    if (diff !== 0) {
      galleryTrack.scrollLeft += diff;
    }
    galleryTrack.style.scrollSnapType = '';
    galleryTrack.style.scrollBehavior = '';

    if (lockOverflow) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (galleryTrack) galleryTrack.style.overflowX = '';
        });
      });
    }
  };

  const announceSlide = (index) => {
    if (!galleryStatus || !galleryItems[index]) return;
    const ui = galleryUiText[currentLang];
    const item = galleryItems[index];
    galleryStatus.textContent = ui.statusText(index + 1, galleryItems.length, item.title[currentLang]);
  };

  const renderGalleryContent = ({ resetPosition = false } = {}) => {
    const ui = galleryUiText[currentLang];
    const total = galleryItems.length;
    if (settledIndex >= total) settledIndex = 0;

    if (galleryTrack && galleryMarkers) {
      if (galleryCarousel) galleryCarousel.setAttribute('aria-label', ui.carouselLabel);
      if (galleryPrevBtn) galleryPrevBtn.setAttribute('aria-label', ui.prevBtnLabel);
      if (galleryNextBtn) galleryNextBtn.setAttribute('aria-label', ui.nextBtnLabel);
      galleryTrack.setAttribute('aria-label', ui.trackLabel);
      galleryMarkers.setAttribute('aria-label', ui.markersLabel);

      galleryTrack.replaceChildren();
      galleryMarkers.replaceChildren();

      galleryItems.forEach((item, idx) => {
        const titleText = item.title[currentLang];
        const commentText = item.comment[currentLang];
        const tagText = item.tag[currentLang];

        // Carousel Slide (links directly to the photo on gallery.html)
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', ui.slideLabel(idx + 1, total));
        slide.dataset.index = String(idx);
        slide.dataset.markerName = ui.markerLabel(idx + 1, titleText);

        const cardLink = document.createElement('a');
        cardLink.href = `/gallery#photo-${item.slot}`;
        cardLink.className = 'gallery-card';
        cardLink.setAttribute('aria-label', `${titleText} — ${ui.openPhotoHint}`);

        const media = document.createElement('div');
        media.className = item.fit === 'contain' ? 'gallery-card__media is-contain' : 'gallery-card__media';
        media.appendChild(createOptimizedPicture(item.src, titleText, { loading: idx <= 1 ? 'eager' : 'lazy', pos: item.pos || '' }));

        const numBadge = document.createElement('span');
        numBadge.className = 'gallery-card__num tabular';
        numBadge.textContent = item.slot;

        const tagBadge = document.createElement('span');
        tagBadge.className = 'gallery-card__tag';
        tagBadge.textContent = tagText;

        media.append(numBadge, tagBadge);

        const body = document.createElement('div');
        body.className = 'gallery-card__body';
        const h3 = document.createElement('h3');
        h3.className = 'gallery-card__title';
        h3.textContent = titleText;
        const commentP = document.createElement('p');
        commentP.className = 'gallery-card__comment';
        commentP.textContent = commentText;
        body.append(h3, commentP);

        cardLink.append(media, body);
        slide.appendChild(cardLink);
        galleryTrack.appendChild(slide);

        // Carousel Marker Button
        const markerBtn = document.createElement('button');
        markerBtn.type = 'button';
        markerBtn.className = 'carousel-marker';
        markerBtn.dataset.markerIndex = String(idx);
        markerBtn.setAttribute('aria-label', ui.markerLabel(idx + 1, titleText));
        markerBtn.setAttribute('aria-current', idx === settledIndex ? 'true' : 'false');
        galleryMarkers.appendChild(markerBtn);
      });

      if (!CSS.supports('order: sibling-count()')) {
        galleryTrack.style.setProperty('--children-count', String(total));
      }

      const slides = getSlides();
      const targetSlide = slides[settledIndex] || slides[0];
      if (targetSlide) {
        if (total >= 3) {
          applyParking(settledIndex, targetSlide, { lockOverflow: false });
        } else {
          galleryTrack.style.removeProperty('--current');
        }
        if (resetPosition) {
          galleryTrack.style.scrollBehavior = 'auto';
          galleryTrack.scrollLeft += getCenterOffset(targetSlide);
          galleryTrack.style.scrollBehavior = '';
        }
      }
      updateActiveSlideUI(settledIndex);
      updateFiniteControlState(settledIndex);
    }

    if (galleryPageGrid) {
      const filterPills = $$('.filter-pill');
      filterPills.forEach((pill) => {
        const active = pill.dataset.filter === activeGalleryFilter;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-selected', String(active));
      });
      const visibleItems = activeGalleryFilter === 'all'
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeGalleryFilter);

      galleryPageGrid.replaceChildren();
      visibleItems.forEach((item, visIdx) => {
        const titleText = item.title[currentLang];
        const commentText = item.comment[currentLang];
        const tagText = item.tag[currentLang];

        const gridCard = document.createElement('article');
        gridCard.className = 'gallery-grid-card';
        gridCard.id = `photo-${item.slot}`;

        const mediaBtn = document.createElement('button');
        mediaBtn.type = 'button';
        mediaBtn.className = 'gallery-grid-card__media-btn';
        mediaBtn.setAttribute('aria-label', `${titleText} — ${ui.openPhotoHint}`);
        mediaBtn.addEventListener('click', () => openLightbox(visibleItems, visIdx));

        const gridMedia = document.createElement('div');
        gridMedia.className = item.fit === 'contain' ? 'gallery-grid-card__media is-contain' : 'gallery-grid-card__media';
        gridMedia.appendChild(createOptimizedPicture(item.src, titleText, { loading: visIdx < 6 ? 'eager' : 'lazy', pos: item.pos || '' }));
        const zoomChip = document.createElement('span');
        zoomChip.className = 'gallery-grid-card__zoom';
        zoomChip.textContent = ui.fullViewHint;
        gridMedia.appendChild(zoomChip);
        mediaBtn.appendChild(gridMedia);

        const caption = document.createElement('div');
        caption.className = 'gallery-grid-card__caption';
        const meta = document.createElement('div');
        meta.className = 'gallery-grid-card__meta';
        const slotSpan = document.createElement('span');
        slotSpan.className = 'tabular';
        slotSpan.textContent = `#${item.slot}`;
        const catSpan = document.createElement('span');
        catSpan.textContent = tagText;
        meta.append(slotSpan, catSpan);

        const gridTitle = document.createElement('h2');
        gridTitle.className = 'gallery-grid-card__title';
        gridTitle.textContent = titleText;

        const gridComment = document.createElement('p');
        gridComment.className = 'gallery-grid-card__comment';
        gridComment.textContent = commentText;

        caption.append(meta, gridTitle, gridComment);
        gridCard.append(mediaBtn, caption);
        galleryPageGrid.appendChild(gridCard);
      });
    }
  };

  const stepCarousel = (dir) => {
    const slides = getSlides();
    if (!slides.length || !galleryTrack) return;
    if (isMarkerTrip) {
      queuedDirection = dir;
      return;
    }

    const visualSlides = getVisualSlides();
    const refSlide = pendingTargetIndex !== null ? slides[pendingTargetIndex] : getNearestSlide();
    const refVisIdx = Math.max(0, visualSlides.indexOf(refSlide));
    const shouldLoop = slides.length >= 3;
    const nextVisIdx = shouldLoop
      ? (refVisIdx + dir + visualSlides.length) % visualSlides.length
      : Math.max(0, Math.min(visualSlides.length - 1, refVisIdx + dir));
    const targetSlide = visualSlides[nextVisIdx];
    const targetIndex = Number(targetSlide.dataset.index);

    pendingTargetIndex = targetIndex;
    pendingStartScrollLeft = galleryTrack.scrollLeft;
    updateActiveSlideUI(targetIndex);

    const delta = getCenterOffset(targetSlide);
    if (Math.abs(delta) < 1) {
      handleCarouselSettle({ force: true });
      return;
    }
    galleryTrack.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  };

  const jumpToSlide = (targetIndex) => {
    const slides = getSlides();
    if (!galleryTrack || !slides[targetIndex]) return;
    const shouldLoop = slides.length >= 3;

    if (targetIndex === settledIndex && pendingTargetIndex === null) return;

    if (shouldLoop) {
      isMarkerTrip = true;
      const anchor = getNearestSlide() || slides[settledIndex];
      applyParking(null, anchor, { lockOverflow: false });
    }

    const targetSlide = slides[targetIndex];
    pendingTargetIndex = targetIndex;
    pendingStartScrollLeft = galleryTrack.scrollLeft;
    updateActiveSlideUI(targetIndex);

    const delta = getCenterOffset(targetSlide);
    if (Math.abs(delta) < 1) {
      handleCarouselSettle({ force: true });
      return;
    }
    galleryTrack.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  };

  function handleCarouselSettle({ force = false } = {}) {
    if (!galleryTrack) return;
    if (
      !force &&
      pendingTargetIndex !== null &&
      pendingStartScrollLeft !== null &&
      Math.abs(galleryTrack.scrollLeft - pendingStartScrollLeft) < 1
    ) {
      return;
    }

    const nearest = getNearestSlide();
    if (!nearest) return;
    const newIndex = Number(nearest.dataset.index);
    const replayDir = queuedDirection;

    pendingTargetIndex = null;
    pendingStartScrollLeft = null;
    isMarkerTrip = false;
    queuedDirection = null;

    if (galleryItems.length >= 3) {
      applyParking(newIndex, nearest, { lockOverflow: replayDir === null });
    }
    updateActiveSlideUI(newIndex);
    updateFiniteControlState(newIndex);

    if (newIndex !== settledIndex) {
      settledIndex = newIndex;
      announceSlide(newIndex);
    }

    if (replayDir !== null) {
      stepCarousel(replayDir);
    }
  }

  if (galleryTrack) {
    renderGalleryContent({ resetPosition: true });

    galleryPrevBtn?.addEventListener('click', () => stepCarousel(-1));
    galleryNextBtn?.addEventListener('click', () => stepCarousel(1));

    galleryMarkers?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-marker-index]');
      if (!btn) return;
      jumpToSlide(Number(btn.dataset.markerIndex));
    });

    galleryTrack.addEventListener(
      'scroll',
      () => {
        if (pendingTargetIndex === null) {
          if (scrollRafId === null) {
            scrollRafId = requestAnimationFrame(() => {
              scrollRafId = null;
              const nearest = getNearestSlide();
              if (nearest) {
                const idx = Number(nearest.dataset.index);
                if (idx !== activeMarkerIndex) {
                  updateActiveSlideUI(idx);
                }
              }
            });
          }
        }
        if (!('onscrollend' in window)) {
          clearTimeout(settleTimer);
          settleTimer = setTimeout(handleCarouselSettle, 120);
        }
      },
      { passive: true }
    );

    if ('onscrollend' in window) {
      galleryTrack.addEventListener('scrollend', handleCarouselSettle);
    }

    window.addEventListener('resize', () => {
      const currentSlide = getSlides()[settledIndex];
      if (currentSlide && pendingTargetIndex === null) {
        galleryTrack.style.scrollBehavior = 'auto';
        galleryTrack.scrollLeft += getCenterOffset(currentSlide);
        galleryTrack.style.scrollBehavior = '';
      }
    });
  }

  if (galleryPageGrid) {
    renderGalleryContent({ resetPosition: false });
    $$('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeGalleryFilter = pill.dataset.filter || 'all';
        renderGalleryContent({ resetPosition: false });
      });
    });
  }

  onLanguageChanged = () => {
    renderGalleryContent({ resetPosition: false });
    if (lightboxModal && !lightboxModal.hidden) renderLightboxSlide();
  };

  /* Load gallery photos from assets/gallery/ via server manifest */
  (async () => {
    try {
      const resp = await fetch('./gallery-manifest.json', { cache: 'no-store' });
      if (!resp.ok) return;
      const manifest = await resp.json();
      const uploadedMap = manifest?.items && typeof manifest.items === 'object' ? manifest.items : {};
      const customCaptions = manifest?.captions && typeof manifest.captions === 'object' ? manifest.captions : {};
      const uploadedCount = Object.keys(uploadedMap).length;

      if (uploadedCount === 0 && Object.keys(customCaptions).length === 0) return;

      const merged = DEFAULT_GALLERY_ITEMS.map((base) => {
        const cap = customCaptions[base.slot] || {};
        const uploadedSrc = uploadedMap[base.slot];
        return {
          slot: base.slot,
          category: base.category || 'photos',
          src: uploadedSrc || base.src,
          fit: base.fit || 'cover',
          pos: base.pos || 'center center',
          isUploaded: Boolean(uploadedSrc),
          tag: {
            hi: cap.tag?.hi || base.tag.hi,
            en: cap.tag?.en || base.tag.en
          },
          title: {
            hi: cap.title?.hi || base.title.hi,
            en: cap.title?.en || base.title.en
          },
          comment: {
            hi: cap.comment?.hi || base.comment.hi,
            en: cap.comment?.en || base.comment.en
          }
        };
      });

      galleryItems = uploadedCount >= 1 ? merged.filter((item) => item.isUploaded) : merged;
      settledIndex = 0;
      renderGalleryContent({ resetPosition: true });
    } catch {
      /* Default gallery items already rendered */
    }
  })();

  /* Animated Stats Counter (respects reduced motion) */
  const statEls = $$('[data-count]');
  if (statEls.length && !prefersReducedMotion() && 'IntersectionObserver' in window) {
    const animateStat = (el) => {
      const target = Number(el.dataset.count) || 0;
      const start = Number(el.dataset.start) || 0;
      const suffix = el.dataset.suffix || '';
      const duration = 850;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(start + (target - start) * eased);
        el.textContent = `${val}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const statIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            statIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach((el) => statIO.observe(el));
  }

  /* Clean Path Routing for Homepage Sections (/about, /donate, /seva, etc.) */
  const SECTION_ROUTES = new Set(['about', 'seva', 'honors', 'donate', 'festivals', 'committee', 'faq', 'contact']);
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const isGalleryPage = Boolean(galleryPageGrid);

  const scrollToSectionId = (id, behavior = 'smooth') => {
    if (!id || id === 'home') {
      window.scrollTo({ top: 0, behavior });
      return true;
    }
    const target = document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({ behavior, block: 'start' });
    return true;
  };

  if (isHttp && !isGalleryPage) {
    const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const seg = cleanPath.replace(/^\/+/, '');
    const hashId = window.location.hash.replace(/^#/, '');

    // Upgrade legacy /index.html#about or /#about to /about without reloading
    if ((cleanPath === '/' || cleanPath === '/index.html') && SECTION_ROUTES.has(hashId)) {
      history.replaceState(null, '', `/${hashId}`);
      requestAnimationFrame(() => scrollToSectionId(hashId, 'auto'));
    } else if (SECTION_ROUTES.has(seg)) {
      requestAnimationFrame(() => scrollToSectionId(seg, 'auto'));
    }

    // Intercept same-site section links for smooth scrolling + clean URL updates
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute('href') || '';
      let targetId = null;
      if (href === '/') {
        targetId = 'home';
      } else if (href.startsWith('/') && SECTION_ROUTES.has(href.slice(1))) {
        targetId = href.slice(1);
      } else if (href.startsWith('#') && SECTION_ROUTES.has(href.slice(1))) {
        targetId = href.slice(1);
      }
      if (!targetId) return;
      if (scrollToSectionId(targetId, 'smooth')) {
        e.preventDefault();
        const nextUrl = targetId === 'home' ? '/' : `/${targetId}`;
        if (window.location.pathname !== nextUrl || window.location.hash) {
          history.pushState(null, '', nextUrl);
        }
        if (navToggle && mobileDrawer && !mobileDrawer.hidden) {
          navToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        }
      }
    });

    window.addEventListener('popstate', () => {
      const p = window.location.pathname.replace(/\/+$/, '').replace(/^\/+/, '');
      if (SECTION_ROUTES.has(p)) {
        scrollToSectionId(p, 'smooth');
      } else if (!p && !window.location.hash) {
        scrollToSectionId('home', 'smooth');
      }
    });
  }

  /* Scroll Reveal Observer */
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px 40px 0px' }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
