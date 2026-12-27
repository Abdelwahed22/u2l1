(function () {
  'use strict';

  const SITE_NAME = 'Pixtor edu';
  const HOME_HREF = 'index.html';

  const UNITS = [
    {
      id: 'u1',
      num: '١',
      en: 'UNIT 1',
      title: 'تكنولوجيا المعلومات والمجتمع',
      lessons: [
        {
          id: 'u1l1',
          num: '١',
          title: 'تطور تكنولوجيا المعلومات والتحول الاجتماعي',
          desc: 'مراحل تطور تكنولوجيا المعلومات، قانون مور، التغيرات الاجتماعية، والتقنيات الناشئة',
          href: 'it-evolution-social-change.html'
        },
        {
          id: 'u1l2',
          num: '٢',
          title: 'كيف يعمل الذكاء الاصطناعي',
          desc: 'الذكاء الاصطناعي والتعلم الآلي والتعلم العميق والذكاء الاصطناعي التوليدي، وخريطة المفاهيم، وخطر الهلوسة',
          href: 'ai-how-it-works.html'
        },
        {
          id: 'u1l3',
          num: '٣',
          title: 'الذكاء الاصطناعي في الحياة اليومية والصناعة',
          desc: 'الخدمات اليومية والقطاعات الصناعية، ما يبرع فيه الذكاء الاصطناعي وما يتطلب الحذر، ومشكلة الصندوق الأسود',
          href: 'ai-everyday-life-industry.html'
        },
        {
          id: 'u1l4',
          num: '٤',
          title: 'القضايا الأخلاقية المتعلقة بالذكاء الاصطناعي',
          desc: 'التحيز الخوارزمي، والخصوصية، والذكاء الاصطناعي القابل للتفسير، ومبادئ العدالة والشفافية وحماية الخصوصية والمساءلة',
          href: 'ai-ethics.html'
        }
      ]
    },
    {
      id: 'u2',
      num: '٢',
      en: 'UNIT 2',
      title: 'الأمن السيبراني',
      lessons: [
        {
          id: 'u2l1',
          num: '١',
          title: 'التشفير والمصادقة',
          desc: 'HTTPS، التشفير المتماثل والعام، TLS، الشهادات، 2FA، والتوقيع',
          href: '1.html'
        },
        {
          id: 'u2l2',
          num: '٢',
          title: 'تصميم أمان الشبكات',
          desc: 'جدار الحماية، VPN، DMZ، الدفاع في العمق، وانعدام الثقة',
          href: '2.html'
        },
        {
          id: 'u2l3',
          num: '٣',
          title: 'الاستجابة للحوادث وإدارة المخاطر',
          desc: 'الحادث الأمني، مراحل الاستجابة الست، ومصفوفة المخاطر',
          href: '3.html'
        }
      ]
    },
    {
      id: 'u3',
      num: '٣',
      en: 'UNIT 3',
      title: 'تطبيقات الويب',
      lessons: [
        {
          id: 'u3l1',
          num: '١',
          title: 'البنية العامة لتطبيقات الويب',
          desc: 'الواجهة الأمامية، الواجهة الخلفية، وقاعدة البيانات',
          href: 'web-applications-architecture.html'
        },
        {
          id: 'u3l2',
          num: '٢',
          title: 'طرق اتصال تطبيقات الويب',
          desc: 'نموذج العميل والخادم ودورة الطلب والاستجابة، وHTTP وHTTPS، وطرق GET وPOST، ورموز الحالة، وAPI وJSON',
          href: 'web-app-communication.html'
        },
        {
          id: 'u3l3',
          num: '٣',
          title: 'أساسيات تقنية الواجهة الأمامية',
          desc: 'أدوار HTML وCSS وJavaScript، وHTML الدلالية وإمكانية الوصول وSEO، والتصميم المتجاوب، وأطر العمل',
          href: 'frontend-basics.html'
        }
      ]
    },
    {
      id: 'u4',
      num: '٤',
      en: 'UNIT 4',
      title: 'تصميم الويب والوسائط',
      lessons: [
        {
          id: 'u4l1',
          num: '١',
          title: 'أنواع الوسائط وخصائصها',
          desc: 'مقارنة التلفزيون والراديو والصحيفة والموقع ووسائل التواصل، ونقاط قوة المواقع وقيودها، واختيار الوسيلة حسب الغرض والجمهور',
          href: 'media-types.html'
        },
        {
          id: 'u4l2',
          num: '٢',
          title: 'تصميم المعلومات وتجربة المستخدم للمواقع الإلكترونية',
          desc: 'شخصية المستخدم، والمخطط الهيكلي، ومبادئ CRAP (التباين والتكرار والمحاذاة والتقارب)، والتصميم المتمحور حول المستخدم، وقابلية الاستخدام وإمكانية الوصول',
          href: 'information-design-ux.html'
        },
        {
          id: 'u4l3',
          num: '٣',
          title: 'طرق تقييم المواقع الإلكترونية',
          desc: 'التقييم النوعي والكمي، وتحليلات الويب PV ومعدل الارتداد وCVR، والتقييم الإرشادي وقواعده العملية',
          href: 'evaluating-websites.html'
        },
        {
          id: 'u4l4',
          num: '٤',
          title: 'عملية التحسين التكراري للمواقع الإلكترونية',
          desc: 'دورة PDCA (خطط، نفذ، تحقق، تصرف)، والتفكير التصميمي بخطواته الخمس، واختبار A/B لتحسين الموقع بالبيانات',
          href: 'iterative-improvement.html'
        }
      ]
    },
    {
      id: 'u5',
      num: '٥',
      en: 'UNIT 5',
      title: 'جمع البيانات وتجهيزها',
      lessons: [
        {
          id: 'u5l1',
          num: '١',
          title: 'طرق جمع البيانات',
          desc: 'البيانات الأولية والثانوية، والمجتمع الإحصائي والعينة، وأخذ العينات العشوائي البسيط والطبقي، وتحيز أخذ العينات',
          href: 'data-collection.html'
        },
        {
          id: 'u5l2',
          num: '٢',
          title: 'تنظيف البيانات وتحويلها',
          desc: 'القيم المفقودة والقيم الشاذة والتكرارات، وتحويل أنواع البيانات، والتحويل الكمي والتوحيد القياسي، وإعادة التشكيل بالمحور والربط والتجميع',
          href: 'data-cleaning.html'
        },
        {
          id: 'u5l3',
          num: '٣',
          title: 'البيانات المفتوحة وواجهات برمجة التطبيقات',
          desc: 'مصادر البيانات المفتوحة الموثوقة، والوصول إلى البيانات عبر API، وشروط الاستخدام والإشارة إلى المصدر',
          href: 'open-data-apis.html'
        }
      ]
    },
    {
      id: 'u6',
      num: '٦',
      en: 'UNIT 6',
      title: 'الاستدلال الإحصائي وتصور البيانات',
      lessons: [
        {
          id: 'u6l1',
          num: '١',
          title: 'الاستدلال الإحصائي',
          desc: 'التقدير النقطي والفاصل، وفترة الثقة ومستوى الثقة، واختبار الفرضيات والقيمة الاحتمالية ومستوى الدلالة، وأخطاء النوع الأول والثاني',
          href: 'statistical-inference.html'
        },
        {
          id: 'u6l2',
          num: '٢',
          title: 'استخدام وتقييم تحليل الانحدار',
          desc: 'الانحدار البسيط والمتعدد، والمعامل ونقطة التقاطع والمتبقي، ومؤشرات R2 وRMSE وMAE، والارتباط مقابل السببية',
          href: 'regression-analysis.html'
        },
        {
          id: 'u6l3',
          num: '٣',
          title: 'تصور البيانات والتواصل',
          desc: 'اختيار الرسم البياني المناسب، والخريطة الحرارية ومخطط المستطيالت للبيانات متعددة المتغيرات، وسرد قصص البيانات، والتضليل البصري',
          href: 'data-visualisation.html'
        }
      ]
    },
    {
      id: 'u7',
      num: '٧',
      en: 'UNIT 7',
      title: 'التعلم الآلي والذكاء الاصطناعي',
      lessons: [
        {
          id: 'u7l1',
          num: '١',
          title: 'أساسيات التعلم الآلي',
          desc: 'البرمجة مقابل التعلم، والتعلم الخاضع للإشراف وغير الخاضع والمعزز، والتصنيف والسمات والتجميع، والتحيز ومشكلة الصندوق الأسود والإنسان في الحلقة',
          href: 'ml-basics.html'
        },
        {
          id: 'u7l2',
          num: '٢',
          title: 'الشبكات العصبية والتعلم العميق',
          desc: 'طبقات الإدخال والمخفية والإخراج، والوزن والانحياز ودالة التنشيط، والتدريب والخسارة والتعميم، والسمات الهرمية وأثر التعلم العميق',
          href: 'neural-networks.html'
        },
        {
          id: 'u7l3',
          num: '٣',
          title: 'نماذج اللغة الكبيرة (LLM) والذكاء الاصطناعي التوليدي',
          desc: 'التنبؤ بالرمز التالي وتوليد النص، والهلوسة، وحجم النموذج والمعلمات، وضبط RLHF، وتعدد الوسائط',
          href: 'llm-generative-ai.html'
        }
      ]
    }
  ];

  // العملي — قسم مستقل بنفس شكل الوحدة، دروسه عملية بس.
  UNITS.push({
    id: 'lab',
    pill: 'العملي',
    en: 'PRACTICAL',
    title: 'بايثون وHTML وCSS وJavaScript',
    lessons: [
      { id: 'lab-python', num: '١', title: 'بايثون', desc: 'دروس بايثون كاملة: شرح وأمثلة بمحرر كود وتمارين', href: 'lab-python.html' },
      { id: 'lab-html', num: '٢', title: 'HTML', desc: 'بنية صفحة الويب والعناصر والوسوم الدلالية', href: 'lab-html.html' },
      { id: 'lab-css', num: '٣', title: 'CSS', desc: 'التنسيق والتخطيط والتصميم المتجاوب', href: 'lab-css.html' },
      { id: 'lab-javascript', num: '٤', title: 'JavaScript', desc: 'التفاعل في المتصفح والأحداث وتغيير الصفحة بالكود', href: 'lab-javascript.html' }
    ]
  });

  const ICONS = {
    home: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>',
    chev: '<svg class="unit-chev" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    moon: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    code: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 7L4 12l5 5"/><path d="M15 7l5 5-5 5"/></svg>',
    font: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 19L9 5l5 14M6 15h6M16 12h6M19 9v6"/></svg>'
  };

  const THEME_KEY = 'onlinebook-theme';
  const LEGACY_THEME_KEYS = ['crypto-lab-theme', 'netsec-lab-theme', 'webtier-theme'];
  const BIG_KEY = 'onlinebook-big';

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function readSavedTheme() {
    try {
      const primary = localStorage.getItem(THEME_KEY);
      if (primary === 'light' || primary === 'dark') return primary;
      for (const k of LEGACY_THEME_KEYS) {
        const v = localStorage.getItem(k);
        if (v === 'light' || v === 'dark') return v;
      }
    } catch (e) {}
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  function readSavedBig() {
    try {
      return localStorage.getItem(BIG_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  // Apply saved preferences immediately before main content renders.
  applyTheme(readSavedTheme());
  document.documentElement.classList.toggle('big', readSavedBig());

  const header = document.getElementById('site-top');
  if (!header) return;
  const mount = header.querySelector('.site-nav-mount');
  if (!mount) return;

  const pageFile = decodeURIComponent((location.pathname.split('/').pop() || HOME_HREF)).toLowerCase();
  const lessonId = header.dataset.lesson || '';
  const isHome = lessonId === 'home' || (!lessonId && pageFile === HOME_HREF);
  const isLabHub = pageFile === 'lab.html';
  const isEditor = pageFile === 'editor.html';

  let activeUnit = null;
  let activeLesson = null;
  if (!isHome) {
    // Resolve the current lesson from the URL first: the filename is the one thing
    // every page gets right, so a stale data-lesson attribute can never win.
    for (const u of UNITS) {
      for (const l of u.lessons) {
        if (l.href.toLowerCase() === pageFile) { activeUnit = u; activeLesson = l; break; }
      }
      if (activeLesson) break;
    }
    // دروس بايثون العملية (py-*.html) بتنتمي لدرس «بايثون» في قسم العملي،
    // عشان العنوان فوق والوحدة النشطة يفضلوا صح في كل صفحة درس.
    if (!activeLesson && /^py-[a-z0-9-]+\.html$/.test(pageFile)) {
      for (const u of UNITS) {
        if (u.id !== 'lab') continue;
        for (const l of u.lessons) {
          if (l.id === 'lab-python') { activeUnit = u; activeLesson = l; break; }
        }
        if (activeLesson) break;
      }
    }
    // دروس HTML العملية (ht-*.html) بتنتمي لدرس «HTML» في قسم العملي،
    // عشان العنوان فوق والوحدة النشطة يفضلوا صح في كل صفحة درس.
    if (!activeLesson && /^ht-[a-z0-9-]+\.html$/.test(pageFile)) {
      for (const u of UNITS) {
        if (u.id !== 'lab') continue;
        for (const l of u.lessons) {
          if (l.id === 'lab-html') { activeUnit = u; activeLesson = l; break; }
        }
        if (activeLesson) break;
      }
    }
    // دروس HTML العملية (cs-*.html) بتنتمي لدرس «HTML» في قسم العملي،
    // عشان العنوان فوق والوحدة النشطة يفضلوا صح في كل صفحة درس.
    if (!activeLesson && /^cs-[a-z0-9-]+\.html$/.test(pageFile)) {
      for (const u of UNITS) {
        if (u.id !== 'lab') continue;
        for (const l of u.lessons) {
          if (l.id === 'lab-css') { activeUnit = u; activeLesson = l; break; }
        }
        if (activeLesson) break;
      }
    }
    // دروس JavaScript العملية (js-*.html) بتنتمي لدرس «JavaScript» في قسم العملي،
    // عشان العنوان فوق والوحدة النشطة يفضلوا صح في كل صفحة درس.
    if (!activeLesson && /^js-[a-z0-9-]+\.html$/.test(pageFile)) {
      for (const u of UNITS) {
        if (u.id !== 'lab') continue;
        for (const l of u.lessons) {
          if (l.id === 'lab-javascript') { activeUnit = u; activeLesson = l; break; }
        }
        if (activeLesson) break;
      }
    }
    // Fallback for a page served from a different path: match the data-lesson id.
    if (!activeLesson && lessonId) {
      for (const u of UNITS) {
        for (const l of u.lessons) {
          if (l.id === lessonId) { activeUnit = u; activeLesson = l; break; }
        }
        if (activeLesson) break;
      }
    }
  }

  // صفحة العملي نفسها: تتفتح وحدة «العملي» في القائمة عشان القسم يبان نشط.
  if (isLabHub && !activeUnit) {
    for (const u of UNITS) {
      if (u.id === 'lab') { activeUnit = u; break; }
    }
  }

  const brandKicker = isHome
    ? 'منصة التعلّم التفاعلي · م. أحمد عبدالواحد'
    : isEditor
      ? 'محرر الأكواد · جرّب أي كود'
      : isLabHub
      ? 'العملي · بايثون وHTML وCSS وJavaScript'
      : activeUnit && activeLesson && activeUnit.id === 'lab'
        ? `العملي · ${activeLesson.title}`
        : activeUnit && activeLesson
      ? `الوحدة ${activeUnit.num} · الدرس ${activeLesson.num}: ${activeLesson.title}`
      : 'منصة التعلّم التفاعلي';

  const unitsHtml = UNITS.map((u) => {
    const isActiveUnit = activeUnit && activeUnit.id === u.id;
    const countLabel = u.lessons.length === 1 ? 'درس ١' : `${u.lessons.length} دروس`;
    const unitLabel = u.pill || `الوحدة ${u.num}`;
    const overviewHtml = u.id === 'lab'
      ? '<a class="unit-link" role="menuitem" href="lab.html"><span class="unit-lbody"><span class="unit-ltitle">صفحة العملي</span><span class="unit-ldesc">كل المواد العملية في صفحة واحدة</span></span></a>'
      : '';
    const itemsHtml = overviewHtml + u.lessons.map((l) => {
      const isCurrent = activeLesson && activeLesson.id === l.id;
      return (
        `<a class="unit-link" role="menuitem" href="${esc(l.href)}"${isCurrent ? ' aria-current="page"' : ''}>` +
          `<span class="unit-lnum" aria-hidden="true">${esc(l.num)}</span>` +
          `<span class="unit-lbody">` +
            `<span class="unit-ltitle">${esc(l.title)}</span>` +
            `<span class="unit-ldesc">${esc(l.desc)}</span>` +
          `</span>` +
          (isCurrent ? '<span class="unit-now">الحالي</span>' : '') +
        `</a>`
      );
    }).join('');

    return (
      `<div class="unit-dd" data-unit="${esc(u.id)}">` +
        `<button class="unit-btn" type="button" aria-expanded="false" aria-haspopup="menu" data-active="${isActiveUnit ? 'true' : 'false'}">` +
          `<span class="unit-pill">${esc(unitLabel)}</span>` +
          `<span class="unit-name">${esc(u.title)}</span>` +
          ICONS.chev +
        `</button>` +
        `<div class="unit-menu" role="menu" aria-label="${esc('دروس ' + unitLabel + ': ' + u.title)}" hidden>` +
          `<div class="unit-menu-head"><span>${esc(unitLabel)} · ${esc(u.title)} (${esc(countLabel)})</span><span class="unit-menu-en">${esc(u.en)}</span></div>` +
          itemsHtml +
        `</div>` +
      `</div>`
    );
  }).join('');

  mount.innerHTML =
    `<div class="site-in">` +
      `<div class="site-bar">` +
        `<a class="site-brand" href="${esc(HOME_HREF)}" title="الصفحة الرئيسية — ${esc(SITE_NAME)}">` +
          `<span class="site-logo-wrap"><img src="logo.png" alt="${esc(SITE_NAME)}"></span>` +
          `<span class="site-brand-txt">` +
            `<span class="site-brand-t">${esc(SITE_NAME)}</span>` +
            `<span class="site-brand-k">${esc(brandKicker)}</span>` +
          `</span>` +
        `</a>` +
        `<nav class="unit-nav" aria-label="التنقل الرئيسي والوحدات">` +
          `<a class="unit-home" href="${esc(HOME_HREF)}"${isHome ? ' aria-current="page"' : ''}>${ICONS.home}<span>الرئيسية</span></a>` +
          `<a class="unit-home" href="editor.html"${isEditor ? ' aria-current="page"' : ''}>${ICONS.code}<span>محرر الأكواد</span></a>` +
          unitsHtml +
        `</nav>` +
        `<div class="site-actions">` +
          `<button class="nav-tool" id="nav-theme" type="button" aria-pressed="false"></button>` +
          `<button class="nav-tool" id="nav-big" type="button" aria-pressed="false" title="تكبير حجم الخط">` +
            `${ICONS.font}<span class="nav-tool-lbl">تكبير الخط</span>` +
          `</button>` +
        `</div>` +
      `</div>` +
    `</div>`;

  // Theme & font size controls
  const themeBtn = document.getElementById('nav-theme');
  const bigBtn = document.getElementById('nav-big');

  function syncControls() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = (dark ? ICONS.sun : ICONS.moon) + `<span class="nav-tool-lbl">${dark ? 'الوضع الفاتح' : 'الوضع الداكن'}</span>`;
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.title = dark ? 'التحويل إلى الوضع الفاتح' : 'التحويل إلى الوضع الداكن';
    themeBtn.setAttribute('aria-label', themeBtn.title);

    const isBig = document.documentElement.classList.contains('big');
    bigBtn.setAttribute('aria-pressed', String(isBig));
  }

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    syncControls();
  });

  bigBtn.addEventListener('click', () => {
    const on = document.documentElement.classList.toggle('big');
    try { localStorage.setItem(BIG_KEY, on ? '1' : '0'); } catch (e) {}
    syncControls();
  });

  syncControls();

  // Unit dropdown behavior
  const dropdowns = [...mount.querySelectorAll('.unit-dd')];

  function positionMenu(menu) {
    menu.style.insetInlineStart = '';
    menu.style.insetInlineEnd = '';
    if (window.innerWidth <= 640) return;
    const rect = menu.getBoundingClientRect();
    if (rect.left < 12) {
      menu.style.insetInlineStart = 'auto';
      menu.style.insetInlineEnd = '0';
    } else if (rect.right > window.innerWidth - 12) {
      menu.style.insetInlineStart = '0';
      menu.style.insetInlineEnd = 'auto';
    }
  }

  function closeAll(restoreFocus) {
    for (const dd of dropdowns) {
      const btn = dd.querySelector('.unit-btn');
      const menu = dd.querySelector('.unit-menu');
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
      if (restoreFocus && wasOpen) btn.focus();
    }
  }

  function openDropdown(dd) {
    closeAll(false);
    const btn = dd.querySelector('.unit-btn');
    const menu = dd.querySelector('.unit-menu');
    btn.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    positionMenu(menu);
  }

  for (const dd of dropdowns) {
    const btn = dd.querySelector('.unit-btn');
    const menu = dd.querySelector('.unit-menu');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeAll(false);
      else openDropdown(dd);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openDropdown(dd);
        const first = menu.querySelector('.unit-link');
        if (first) first.focus();
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = [...menu.querySelectorAll('.unit-link')];
      if (!items.length) return;
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    });

    dd.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !dd.contains(e.relatedTarget)) {
        closeAll(false);
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (!mount.contains(e.target)) closeAll(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll(true);
  });

  window.addEventListener('resize', () => {
    const openMenu = mount.querySelector('.unit-menu:not([hidden])');
    if (openMenu) positionMenu(openMenu);
  });

  /* ===== دروس النظرية: شريط «الدرس السابق / الدرس التالي» في آخر الدرس =====
     دروس العملي عندها شريطها (.py-pager) فمش بنضيف حاجة عليها. */
  (function lessonPager() {
    function run() {
    if (!activeUnit || !activeLesson) return;
    if (activeUnit.id === 'lab') return;
    if (isHome || isEditor || isLabHub) return;
    if (document.querySelector('.px-pn') || document.querySelector('.py-pager')) return;

    const flat = [];
    UNITS.forEach((u) => {
      if (u.id === 'lab') return;
      u.lessons.forEach((l) => flat.push({ u: u, l: l }));
    });
    const idx = flat.findIndex((x) => x.l.id === activeLesson.id);
    if (idx < 0) return;
    const prev = idx > 0 ? flat[idx - 1] : null;
    const next = idx < flat.length - 1 ? flat[idx + 1] : null;
    if (!prev && !next) return;

    if (!document.getElementById('px-pn-style')) {
      const st = document.createElement('style');
      st.id = 'px-pn-style';
      st.textContent = [
        '.px-pn{margin:26px auto 0;max-width:min(1000px,100%);padding:0 14px;display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between}',
        '.px-pn-a{flex:1 1 240px;display:grid;gap:3px;padding:12px 16px;border:1px solid var(--n-ln,#C9D7DC);border-radius:14px;background:var(--n-sf,#fff);text-decoration:none;color:var(--n-fg,#10242C);transition:transform .15s ease,border-color .15s ease}',
        '.px-pn-a:hover,.px-pn-a:focus-visible{transform:translateY(-1px);border-color:var(--n-ac,#0B7A85)}',
        '.px-pn-a.next{text-align:left}',
        '.px-pn-k{font-size:.78rem;color:var(--n-mu,#5b6472);font-weight:700;letter-spacing:.02em}',
        '.px-pn-t{font-size:.95rem;font-weight:600;line-height:1.6}',
        '@media (max-width:560px){.px-pn-a{flex:1 1 100%}}',
        '@media (prefers-reduced-motion: reduce){.px-pn-a:hover,.px-pn-a:focus-visible{transform:none}}'
      ].join('');
      document.head.appendChild(st);
    }

    const bar = document.createElement('nav');
    bar.className = 'px-pn';
    bar.setAttribute('aria-label', 'التنقل بين دروس المنهج');
    let html = '';
    if (prev) {
      html += '<a class="px-pn-a prev" href="' + esc(prev.l.href) + '">' +
        '<span class="px-pn-k">الدرس السابق</span>' +
        '<span class="px-pn-t">' + esc(prev.u.title) + ' · ' + esc(prev.l.title) + '</span></a>';
    }
    if (next) {
      html += '<a class="px-pn-a next" href="' + esc(next.l.href) + '">' +
        '<span class="px-pn-k">الدرس التالي</span>' +
        '<span class="px-pn-t">' + esc(next.u.title) + ' · ' + esc(next.l.title) + '</span></a>';
    }
    bar.innerHTML = html;

    const host = document.querySelector('main') || document.body;
    const cta = document.getElementById('px-cta');
    if (cta && cta.parentNode === host) host.insertBefore(bar, cta);
    else host.appendChild(bar);
    }
    // لازم نستنى الـ DOM يخلص، وإلا <main> مش موجود والشريط يقع فوق الصفحة.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  })();
})();

/* ===== Pixtor edu — WhatsApp CTA (sticky button + closing band) ===== */
(function () {
  'use strict';
  try {
    var NUM = '201007460135';
    var raw = (document.title || '').split('—')[0].split('|')[0].trim();
    var lesson = raw && raw.length > 2 ? raw : 'الموقع';
    var msg = 'السلام عليكم، عندي سؤال في درس: ' + lesson + '\n' + location.href;
    var url = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg);

    var CSS = [
      '.px-wa{position:fixed;inset-block-end:18px;inset-inline-start:18px;z-index:80;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#25D366;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.26);text-decoration:none;transition:transform .18s ease}',
      '.px-wa:hover,.px-wa:focus-visible{transform:scale(1.07)}',
      '.px-wa svg{width:30px;height:30px;fill:currentColor;display:block}',
      '.px-wa::after{content:"";position:absolute;inset:0;border-radius:50%;animation:px-pulse 2.6s ease-out infinite}',
      '@keyframes px-pulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}70%{box-shadow:0 0 0 18px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}',
      '@media (prefers-reduced-motion: reduce){.px-wa::after{animation:none}.px-wa:hover,.px-wa:focus-visible{transform:none}}',
      '.px-cta{margin:26px auto 0;max-width:min(1000px,100%);padding:0 14px 26px}',
      '.px-cta-in{background:linear-gradient(135deg,rgba(37,211,102,.16),rgba(37,211,102,.05));border:1px solid rgba(37,211,102,.5);border-radius:18px;padding:22px 18px;text-align:center}',
      '.px-cta-k{margin:0 0 6px;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:#1a9e52;font-weight:700}',
      '.px-cta h2{margin:0 0 8px;font-size:clamp(1.05rem,2.6vw,1.35rem);line-height:1.5}',
      '.px-cta-s{margin:0 auto 16px;max-width:46ch;color:var(--n-mu,#5b6472);font-size:.95rem;line-height:1.7}',
      '.px-cta-b{display:inline-block;background:#25D366;color:#08301a;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:999px;box-shadow:0 6px 18px rgba(37,211,102,.35)}',
      '.px-cta-b:hover{filter:brightness(1.05)}',
      '@media (max-width:560px){.px-cta{padding-bottom:86px}}'
    ].join('');

    function addStyle() {
      if (document.getElementById('px-cta-style')) return;
      var st = document.createElement('style');
      st.id = 'px-cta-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    function addBand() {
      if (document.getElementById('px-cta')) return;
      var host = document.querySelector('main') || document.body;
      var band = document.createElement('section');
      band.id = 'px-cta';
      band.className = 'px-cta';
      band.innerHTML = '<div class="px-cta-in">'
        + '<p class="px-cta-k">محتاج توضيح أسرع؟</p>'
        + '<h2>ابعتلي على واتساب وأجاوبك على الدرس ده</h2>'
        + '<p class="px-cta-s">اكتبلي الجزئية اللي وقفت عندها، وأنا أشرحها لك خطوة بخطوة — كل الشرح من كتاب الوزارة.</p>'
        + '<a class="px-cta-b" href="' + url + '" target="_blank" rel="noopener">اسأل على واتساب</a>'
        + '</div>';
      host.appendChild(band);
    }

    function addButton() {
      if (document.getElementById('px-wa')) return;
      var a = document.createElement('a');
      a.id = 'px-wa';
      a.className = 'px-wa';
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'تواصل معنا على واتساب');
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>';
      document.body.appendChild(a);
    }

    function start() { addStyle(); addBand(); addButton(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (e) { /* never break the page nav */ }
})();
