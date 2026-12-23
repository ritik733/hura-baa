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
      heroSubtitle: '400 या इससे अधिक गौवंश का पावन आश्रय — करजू, जिला प्रतापगढ़ (राजस्थान)। “गौ माता की सेवा साक्षात् परमात्मा की सेवा के समान है।”',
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
      aboutP2: 'आपके एवं समाज के उदार भामाशाहों के सहयोग से आज संस्थान में 400 या इससे अधिक गौवंश की नियमित सेवा संभव हो पा रही है। संस्थान धारा 80G के तहत पंजीकृत है, जिससे आयकरदाता अपने दान पर नियमानुसार आयकर छूट प्राप्त कर सकते हैं।',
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
      seva2Title: '400+ गौवंश आश्रय व संरक्षण',
      seva2Desc: 'बेसहारा, वृद्ध और बीमार गौवंश के लिए स्वच्छ छायादार शेड, पेयजल व्यवस्था और समय-समय पर स्वास्थ्य देखभाल की निरंतर सेवा।',
      seva2Cta: '₹5,100 से मासिक सहयोग करें →',
      seva3Title: 'गौ पूजन, यज्ञ व वार्षिक उत्सव',
      seva3Desc: 'प्रतिवर्ष श्रीकृष्ण जन्माष्टमी, गोवर्धन पूजा, गायत्री यज्ञ और मकर संक्रांति के पावन अवसर पर सनातन परंपरा से पूजन एवं भंडारे।',
      seva3Cta: '₹2,100 से पर्व में जुड़ें →',
      galleryNote: '* प्रस्तावना नोट: स्वीकृति के उपरांत इस खंड में संस्थान की वास्तविक गौशाला सेवा गैलरी व दैनिक फोटो जोड़े जा सकते हैं।',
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
      roleSecretary: 'मंत्री',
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
      galleryDesc: 'संस्थान में 400+ गौवंश की दैनिक देखभाल, हरा चारा, लापसी भोग और पावन उत्सवों की झलकियाँ।',
      galleryViewAll: 'सभी फोटो देखें',
      galleryHint: 'सभी 10 फोटो एवं उनके विवरण देखने के लिए ऊपर दिए गए बटन पर क्लिक करें।',
      galleryModalEyebrow: 'हुरा बा गौ सेवा संस्थान • फोटो संग्रह',
      galleryModalTitle: 'सम्पूर्ण गौ सेवा फोटो गैलरी',
      galleryBackHome: '← मुख्य पृष्ठ पर वापस जाएं',
      galleryPageDesc: 'यहाँ संस्थान की 10 प्रमुख सेवा झलकियाँ एवं प्रत्येक फोटो के नीचे उसका विवरण दिया गया है।',
      galleryLoadMore: 'और 10 फोटो लोड करें',
      galleryLockedBadge: 'लॉक',
      galleryLoadMoreNote: 'अगले 10 फोटो जल्द ही जोड़े जाएंगे — यह विकल्प फ़िलहाल लॉक है।'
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
      heroSubtitle: 'A compassionate shelter for 400+ cows & calves in Karju, Pratapgarh (Rajasthan). “Serving Gau Mata is equal to serving the Divine.”',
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
      aboutP2: 'With the generosity of devotees and Bhamashahs, over 400+ cows and calves are served every day. The Sansthan is registered under Section 80G, enabling eligible taxpayers to claim income tax deductions.',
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
      seva2Title: '400+ Cattle Shelter & Care',
      seva2Desc: 'Clean shaded sheds, drinking water, and regular health care for elderly, rescued, and sheltered cows and calves.',
      seva2Cta: 'Monthly Support ₹5,100 →',
      seva3Title: 'Gau Puja, Yajna & Festivals',
      seva3Desc: 'Traditional celebrations of Janmashtami, Govardhan Puja, Gayatri Yajna, and Makar Sankranti every year.',
      seva3Cta: 'Support Festivals ₹2,100 →',
      galleryNote: '* Proposal note: Real gaushala photography can be placed in this showcase once approved by the client.',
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
      roleSecretary: 'Secretary',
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
      galleryDesc: 'Moments of daily care, green fodder service, shelter life, and sacred festivals for 400+ cows & calves.',
      galleryViewAll: 'View All',
      galleryHint: 'Click “View All” above to open the gallery page with all 10 photos and comments.',
      galleryModalEyebrow: 'Hura Ba Gau Seva Sansthan • Photo Collection',
      galleryModalTitle: 'Full Gau Seva Photo Gallery',
      galleryBackHome: '← Back to Home',
      galleryPageDesc: 'Browse 10 featured Gaushala service photos with their comments below.',
      galleryLoadMore: 'Load More',
      galleryLockedBadge: 'Locked',
      galleryLoadMoreNote: 'Next 10 photos will be added soon — Load More is currently locked.'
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

  const updatePreview = () => {
    if (previewName) previewName.textContent = donorName?.value.trim() || 'आपका शुभ नाम';
    if (previewCity) previewCity.textContent = donorCity?.value.trim() || 'ग्राम / शहर';
    if (previewPurpose) previewPurpose.textContent = sevaPurpose?.value || 'गौ सेवा सहयोग';
    if (previewAmount) previewAmount.textContent = `${formatINR(donorAmount?.value || 0)}/-`;
    if (previewMode) previewMode.textContent = paymentMode?.value || 'UPI / QR स्कैन';
  };

  const selectAmount = (val, hiText, enText) => {
    const clean = Math.max(1, Math.round(Number(val) || 1100));
    if (donorAmount) donorAmount.value = String(clean);
    chips.forEach((c) => c.classList.toggle('is-selected', Number(c.dataset.amount) === clean));
    if (amountImpact) {
      const hi = hiText || 'आपके स्वेच्छा दान से 400+ गौवंश के चारे व संरक्षण में सहयोग मिलेगा।';
      const en = enText || 'Your voluntary gift supports fodder and care for 400+ cows & calves.';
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

  [donorName, donorCity, donorAmount, paymentMode, sevaPurpose].forEach((el) => {
    el?.addEventListener('input', updatePreview);
    el?.addEventListener('change', updatePreview);
  });
  updatePreview();

  /* Pre-filled WhatsApp Receipt Confirmation Generator */
  $('#donorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = donorName?.value.trim() || '—';
    const city = donorCity?.value.trim() || '—';
    const mobile = donorMobile?.value.trim() || '—';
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

  /* Print Sample Aabhar-Patra */
  $('#printCertificateBtn')?.addEventListener('click', () => {
    updatePreview();
    window.print();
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });

  /* ==========================================================================
     Gaushala Photo Gallery Carousel (0001..0010) & Full Gallery Dialog
     ========================================================================== */
  const DEFAULT_GALLERY_ITEMS = [
    {
      slot: '0001',
      placeholder: 'assets/placeholders/0001.svg',
      tag: { hi: 'दैनिक सेवा', en: 'Daily Seva' },
      title: { hi: 'प्रातःकालीन गौ सेवा व बछड़ों की देखभाल', en: 'Morning Gau Seva & Calf Care' },
      comment: {
        hi: 'प्रतिदिन सूर्योदय के साथ गौ सेवकों द्वारा बछड़ों व गौमाता की प्रेमपूर्वक देखभाल और स्वच्छता सेवा।',
        en: 'Loving morning care, grooming, and shelter cleaning for cows and calves by dedicated Gau Sevaks.'
      }
    },
    {
      slot: '0002',
      placeholder: 'assets/placeholders/0002.svg',
      tag: { hi: 'हरा चारा', en: 'Green Fodder' },
      title: { hi: 'ताज़ा हरा चारा एवं पौष्टिक आहार वितरण', en: 'Fresh Green Fodder Distribution' },
      comment: {
        hi: '400+ गौवंश के लिए प्रतिदिन ताजी हरी घास, कुट्टी एवं संतुलित सूखे चारे की नियमित व्यवस्था।',
        en: 'Daily distribution of fresh green grass, chaff, and nutritious dry fodder for 400+ sheltered cattle.'
      }
    },
    {
      slot: '0003',
      placeholder: 'assets/placeholders/0003.svg',
      tag: { hi: 'भोग मुहिम', en: 'Bhog Campaign' },
      title: { hi: 'जन्मदिन व शुभ अवसर पर लापसी-गुड़ भोग', en: 'Lapsi & Jaggery Birthday Bhog' },
      comment: {
        hi: 'भामाशाहों द्वारा जन्मदिन, विवाह वर्षगांठ व पुण्य तिथियों पर गौमाता को लापसी व गुड़ का पावन भोग।',
        en: 'Devotees celebrate birthdays and auspicious family occasions by offering traditional lapsi and jaggery.'
      }
    },
    {
      slot: '0004',
      placeholder: 'assets/placeholders/0004.svg',
      tag: { hi: 'सुरक्षित आश्रय', en: 'Safe Shelter' },
      title: { hi: 'विशाल छायादार गौशाला शेड परिसर', en: 'Spacious Shaded Gaushala Sheds' },
      comment: {
        hi: 'धूप, वर्षा और शीत ऋतु से गौवंश की रक्षा हेतु हवादार एवं स्वच्छ छायादार आश्रय स्थल।',
        en: 'Clean, well-ventilated shaded sheds protecting rescued and elderly cattle through all seasons.'
      }
    },
    {
      slot: '0005',
      placeholder: 'assets/placeholders/0005.svg',
      tag: { hi: 'जल सेवा', en: 'Water Service' },
      title: { hi: 'स्वच्छ पेयजल कुंड एवं नियमित सफाई', en: 'Clean Drinking Water Troughs' },
      comment: {
        hi: 'गौशाला परिसर में 24 घंटे ताजे व स्वच्छ पीने के पानी के कुंड तथा उनकी दैनिक धुलाई व्यवस्था।',
        en: 'Fresh, clean water troughs maintained and refilled round the clock across the gaushala campus.'
      }
    },
    {
      slot: '0006',
      placeholder: 'assets/placeholders/0006.svg',
      tag: { hi: 'स्वास्थ्य रक्षा', en: 'Health Care' },
      title: { hi: 'वृद्ध व घायल गौवंश की चिकित्सा सेवा', en: 'Veterinary Care for Injured Cows' },
      comment: {
        hi: 'आश्रयहीन, वृद्ध एवं घायल गौवंश का समय पर पशु चिकित्सकों द्वारा उपचार और विशेष पोषण देखभाल।',
        en: 'Timely veterinary treatment, wound care, and special recovery nutrition for rescued and aged cattle.'
      }
    },
    {
      slot: '0007',
      placeholder: 'assets/placeholders/0007.svg',
      tag: { hi: 'वार्षिक पर्व', en: 'Festival' },
      title: { hi: 'श्रीकृष्ण जन्माष्टमी पावन गौ पूजन', en: 'Janmashtami Sacred Gau Puja' },
      comment: {
        hi: 'जन्माष्टमी महोत्सव पर पारंपरिक गौ पूजन, भजन-कीर्तन और समूचे गौवंश के लिए विशेष महाभोग।',
        en: 'Traditional Gau Puja, devotional kirtan, and festive feast arranged for cows during Janmashtami.'
      }
    },
    {
      slot: '0008',
      placeholder: 'assets/placeholders/0008.svg',
      tag: { hi: 'अन्नकूट पर्व', en: 'Govardhan' },
      title: { hi: 'गोवर्धन पूजा एवं पारंपरिक श्रृंगार', en: 'Govardhan Puja & Adornment' },
      comment: {
        hi: 'कार्तिक माह में ग्रामवासियों के संग गोवर्धन पूजन, गौमाता का पावन श्रृंगार एवं सामूहिक आरती।',
        en: 'Community Govardhan Puja celebration featuring traditional cow adornment and evening Gau Aarti.'
      }
    },
    {
      slot: '0009',
      placeholder: 'assets/placeholders/0009.svg',
      tag: { hi: 'वैदिक यज्ञ', en: 'Vedic Yajna' },
      title: { hi: 'गायत्री यज्ञ एवं मकर संक्रांति पुण्य दान', en: 'Gayatri Yajna & Sankranti Seva' },
      comment: {
        hi: 'गौवंश के उत्तम स्वास्थ्य व क्षेत्र की सुख-शांति हेतु वैदिक हवन तथा संक्रांति पर तिल-गुड़ सेवा।',
        en: 'Vedic Gayatri Yajna prayers for cattle well-being alongside Makar Sankranti sesame and jaggery charity.'
      }
    },
    {
      slot: '0010',
      placeholder: 'assets/placeholders/0010.svg',
      tag: { hi: 'करजू परिसर', en: 'Karju Campus' },
      title: { hi: 'भक्तों का गौशाला दर्शन एवं भामाशाह सहयोग', en: 'Devotee Visits & Bhamashah Support' },
      comment: {
        hi: 'ग्राम करजू स्थित गौशाला में सपरिवार दर्शन करने पधारे भक्तजन एवं समाज के उदार दानदाता।',
        en: 'Families and Bhamashah supporters visiting the Karju gaushala campus to offer seva in person.'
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
      openPhotoHint: 'बड़ा दृश्य और पूरा विवरण देखने के लिए क्लिक करें'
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
      openPhotoHint: 'Click to view larger image and comment'
    }
  };

  let galleryItems = DEFAULT_GALLERY_ITEMS.map((item) => ({
    ...item,
    src: item.placeholder,
    isUploaded: false
  }));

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
        cardLink.href = `gallery.html#photo-${item.slot}`;
        cardLink.className = 'gallery-card';
        cardLink.setAttribute('aria-label', `${titleText} — ${ui.openPhotoHint}`);

        const media = document.createElement('div');
        media.className = 'gallery-card__media';
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = titleText;
        img.width = 800;
        img.height = 600;
        img.loading = 'lazy';
        img.decoding = 'async';

        const numBadge = document.createElement('span');
        numBadge.className = 'gallery-card__num tabular';
        numBadge.textContent = item.slot;

        const tagBadge = document.createElement('span');
        tagBadge.className = 'gallery-card__tag';
        tagBadge.textContent = tagText;

        media.append(img, numBadge, tagBadge);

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
      galleryPageGrid.replaceChildren();
      galleryItems.slice(0, 10).forEach((item) => {
        const titleText = item.title[currentLang];
        const commentText = item.comment[currentLang];
        const tagText = item.tag[currentLang];

        const gridCard = document.createElement('article');
        gridCard.className = 'gallery-grid-card';
        gridCard.id = `photo-${item.slot}`;

        const gridMedia = document.createElement('div');
        gridMedia.className = 'gallery-grid-card__media';
        const gridImg = document.createElement('img');
        gridImg.src = item.src;
        gridImg.alt = titleText;
        gridImg.width = 800;
        gridImg.height = 600;
        gridImg.loading = 'lazy';
        gridImg.decoding = 'async';
        gridMedia.appendChild(gridImg);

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
        gridCard.append(gridMedia, caption);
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

  onLanguageChanged = () => {
    renderGalleryContent({ resetPosition: false });
  };

  if (galleryPageGrid) {
    renderGalleryContent({ resetPosition: false });
  }

  /* Load user photos from assets/gallery/ (0001..0010) via server manifest */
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
          placeholder: base.placeholder,
          src: uploadedSrc || base.placeholder,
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

      galleryItems = uploadedCount >= 5 ? merged.filter((item) => item.isUploaded) : merged;
      settledIndex = 0;
      renderGalleryContent({ resetPosition: true });
    } catch {
      /* Static fallback already rendered */
    }
  })();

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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((item) => io.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
