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
      mapBtn: 'गूगल मैप पर दिशा देखें ↗'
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
      mapBtn: 'Open in Google Maps ↗'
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

  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang === 'en' ? 'en' : 'hi';
      document.documentElement.lang = lang;
      $$('.lang-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const dict = i18n[lang];
      $$('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
      showToast(lang === 'hi' ? 'भाषा हिंदी में सेट की गई' : 'Language switched to English');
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
