/* ===== Pixtor edu — محرّك دروس بايثون (py-course.js) =====
   بيعمل أربع حاجات:
   1) تبويبات الدرس: الشرح / الفيديو.
   2) فهرس الدروس من py-chapters.js في الشريط الجانبي (وفوق الموبايل).
   3) شرح الفيديو من videos.json.
   4) محرر كود جوه كل مثال: بيشغّل بايثون في المتصفح بـ Pyodide.
*/
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------- 1) تبويبات الدرس ---------- */
  (function tabs() {
    var host = document.getElementById('tabs');
    if (!host) return;
    var TABS = [['lesson', 'الشرح'], ['video', 'الفيديو']];
    host.innerHTML = TABS.map(function (t) {
      return '<a href="#' + t[0] + '" data-v="' + t[0] + '">' + t[1] + '</a>';
    }).join('');
    function route() {
      var h = '';
      try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
      if (!TABS.some(function (t) { return t[0] === h; })) h = 'lesson';
      $$('.view').forEach(function (v) { v.hidden = v.id !== 'v-' + h; });
      $$('#tabs a').forEach(function (a) {
        if (a.dataset.v === h) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      window.scrollTo(0, 0);
    }
    addEventListener('hashchange', route);
    route();
  })();

  /* ---------- 2) فهرس الدروس ---------- */
  (function index() {
    var CH = window.PY_CHAPTERS || [];
    if (!CH.length) return;
    var here = '';
    try { here = decodeURIComponent((location.pathname.split('/').pop() || '')).toLowerCase(); } catch (e) {}
    var topics = $$('.py-topic');
    var html = '';
    var lastGroup = '';
    CH.forEach(function (c) {
      if (c.group && c.group !== lastGroup) {
        html += '<p class="py-grp">' + esc(c.group) + '</p>';
        lastGroup = c.group;
      }
      var on = (c.slug + '.html') === here;
      html += '<a class="py-idx-a' + (on ? ' cur' : '') + '" href="' + esc(c.slug) + '.html"' +
        (on ? ' aria-current="page"' : '') + '>' +
        '<span class="py-idx-n">' + esc(c.num) + '</span>' +
        '<span class="py-idx-t">' + esc(c.title) + '</span></a>';
      if (on && topics.length) {
        html += '<div class="py-topics">' + topics.map(function (t, k) {
          return '<a class="py-topic-a" href="#' + esc(t.id) + '">' + esc(t.getAttribute('data-title') || ('موضوع ' + (k + 1))) + '</a>';
        }).join('') + '</div>';
      }
    });
    var side = $('.py-side-body');
    var count = String(CH.length).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
    if (side) {
      side.innerHTML = '<a class="py-side-h" href="lab-python.html">دروس بايثون<span>' + count + ' درسًا</span></a>' + html;
    }
    var mob = $('.py-idxm-body');
    if (mob) mob.innerHTML = html;
  })();


  /* ---------- 2ب) موضوع واحد ظاهر، والتنقل بالهاش ---------- */
  (function topicRoute() {
    var topics = $$('.py-topic');
    if (!topics.length) return;
    function route() {
      var h = '';
      try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
      var found = null;
      topics.forEach(function (t) { if (t.id === h) found = t; });
      if (!found) found = topics[0];
      topics.forEach(function (t) { t.hidden = (t !== found); });
      $$('.py-topic-a').forEach(function (a) {
        a.classList.toggle('cur', a.getAttribute('href') === '#' + found.id);
        if (a.getAttribute('href') === '#' + found.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      var mob = document.querySelector('.py-idxm');
      if (mob) mob.open = false;
    }
    addEventListener('hashchange', route);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.py-topic-a');
      if (!a) return;
      var mob = document.querySelector('.py-idxm');
      if (mob) mob.open = false;
    }, true);
    route();
  })();

  /* ---------- 3) شرح الفيديو ---------- */
  (function video() {
    var host = document.getElementById('vidHost');
    if (!host) return;
    var slug = host.getAttribute('data-slug') || '';
    var css = document.createElement('style');
    css.textContent = '.vidwrap{display:grid;gap:10px}#vidHost .vidthumb{position:relative;display:block;width:100%;padding:0;border:0;background:#000;border-radius:12px;overflow:hidden;cursor:pointer;aspect-ratio:16/9}#vidHost .vidthumb img{width:100%;height:100%;object-fit:cover;display:block}#vidHost .vidplay{position:absolute;inset:0;display:grid;place-items:center;font-size:34px;color:#fff;background:rgba(0,0,0,.28);text-shadow:0 2px 10px rgba(0,0,0,.5)}#vidHost .vidtitle{margin:0;font-weight:600;color:var(--fg,#10242C)}#vidHost .vidframe{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}#vidHost .vidframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}';
    document.head.appendChild(css);
    function idFrom(u) {
      if (!u) return '';
      u = String(u).trim();
      if (/^[A-Za-z0-9_-]{11}$/.test(u)) return u;
      var m = u.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/);
      return m ? m[1] : '';
    }
    function show(id, title) {
      var wrap = document.createElement('div');
      wrap.className = 'vidwrap';
      wrap.innerHTML = '<button class="vidthumb" type="button" aria-label="تشغيل الفيديو"><img alt="" loading="lazy" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg"><span class="vidplay" aria-hidden="true">&#9654;</span></button>' +
        (title ? '<p class="vidtitle">' + esc(title) + '</p>' : '');
      host.innerHTML = '';
      host.appendChild(wrap);
      wrap.querySelector('.vidthumb').addEventListener('click', function () {
        var f = document.createElement('div');
        f.className = 'vidframe';
        f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + esc(title || 'شرح الدرس') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
        wrap.innerHTML = '';
        wrap.appendChild(f);
      });
    }
    try {
      fetch('videos.json?v=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var e = d && d.lessons && d.lessons[slug];
          var id = idFrom(e && e.youtube);
          if (id) show(id, (e && e.title) || '');
        })
        .catch(function () {});
    } catch (e) {}
  })();

  /* ---------- 4) محرّر الكود ومحرّك بايثون ---------- */
  var PY_VER = '0.29.5';
  var PY_BASE = 'https://cdn.jsdelivr.net/pyodide/v' + PY_VER + '/full/';
  var pyPromise = null;
  var pyLoaded = false;

  function loadPy() {
    if (pyPromise) return pyPromise;
    pyPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = PY_BASE + 'pyodide.js';
      s.onload = function () {
        window.loadPyodide({ indexURL: PY_BASE }).then(function (py) {
          try { py.setStdin({ stdin: function () { return ''; } }); } catch (e) {}
          pyLoaded = true;
          resolve(py);
        }, reject);
      };
      s.onerror = function () { reject(new Error('مش قادر أوصل لملفات المحرّك.')); };
      document.head.appendChild(s);
    });
    return pyPromise;
  }

  function autoSize(ta) {
    ta.style.height = 'auto';
    var h = ta.scrollHeight + 2;
    ta.style.height = Math.min(h + 4, 1400) + 'px';
  }

  function setBusy(ex, busy, msg) {
    var st = ex.querySelector('.ex-st');
    var btn = ex.querySelector('.ex-run');
    if (st) {
      st.textContent = msg || '';
      st.classList.toggle('busy', !!busy);
    }
    if (btn) btn.disabled = !!busy;
  }

  function showOut(ex, text, kind) {
    var wrap = ex.querySelector('.ex-out-wrap');
    var out = ex.querySelector('.ex-out');
    if (!wrap || !out) return;
    wrap.hidden = false;
    out.classList.remove('err', 'empty');
    if (kind) out.classList.add(kind);
    out.textContent = text;
  }

  function runEx(ex) {
    var src = ex.querySelector('.ex-src');
    if (!src) return;
    var code = src.value;
    var hasInput = /(^|[^\w.])input\s*\(/.test(code);
    var note = hasInput
      ? 'ملحوظة: input() مش بتشتغل جوه المحرر لأن مفيش كيبورد للبرنامج يقرا منه. حط القيمة جوه الكود على طول.\n\n'
      : '';
    showOut(ex, '', '');
    setBusy(ex, true, pyLoaded ? 'بيشتغل…' : 'بيحمّل محرّك بايثون أول مرة… (ثواني)');
    loadPy().then(function (py) {
      var buf = '';
      var paint = function (t) { buf += t; showOut(ex, buf, ''); };
      try {
        py.setStdout({ batched: function (t) { paint(t + '\n'); } });
        py.setStderr({ batched: function (t) { paint(t + '\n'); } });
      } catch (e) {}
      var ns = py.globals.get('dict')();
      return py.runPythonAsync(code, { globals: ns }).then(function () {
        if (!buf.replace(/\s/g, '')) {
          showOut(ex, note ? note.trim() : 'الكود اشتغل تمام، من غير أي مخرجات.', 'empty');
        } else if (note) {
          showOut(ex, note + buf, '');
        }
      }, function (err) {
        var msg = (err && (err.message || err.type)) || String(err);
        showOut(ex, note + msg, 'err');
      }).then(function () {
        try { ns.destroy && ns.destroy(); } catch (e) {}
      });
    }).catch(function (err) {
      showOut(ex, 'مش قادر أحمّل محرّك بايثون. اتأكد إن النت شغّال وجرّب «تشغيل» تاني.\n' + ((err && err.message) || ''), 'err');
    }).then(function () {
      setBusy(ex, false, '');
    });
  }

  (function editors() {
    $$('.ex').forEach(function (ex) {
      var src = ex.querySelector('.ex-src');
      if (!src) return;
      src.__orig = src.value;
      autoSize(src);
      src.addEventListener('input', function () { autoSize(src); });
      src.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
          e.preventDefault();
          var a = src.selectionStart, b = src.selectionEnd;
          src.value = src.value.slice(0, a) + '    ' + src.value.slice(b);
          src.selectionStart = src.selectionEnd = a + 4;
          autoSize(src);
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          runEx(ex);
        }
      });
      var run = ex.querySelector('.ex-run');
      if (run) run.addEventListener('click', function () { runEx(ex); });
      var reset = ex.querySelector('.ex-reset');
      if (reset) reset.addEventListener('click', function () {
        src.value = src.__orig;
        autoSize(src);
        var wrap = ex.querySelector('.ex-out-wrap');
        if (wrap) wrap.hidden = true;
        setBusy(ex, false, '');
        src.focus();
      });
    });
  })();

  /* ---------- 5) أسئلة الاختيار من متعدد ---------- */
  (function quiz() {
    $$('.q').forEach(function (q) {
      var ans = parseInt(q.getAttribute('data-ans'), 10);
      var opts = $$('.opt', q);
      var fb = q.querySelector('.q-fb');
      var again = q.querySelector('.q-again');
      if (!opts.length) return;
      function pick(i) {
        if (q.dataset.done) return;
        q.dataset.done = '1';
        var ok = i === ans;
        q.classList.add(ok ? 'ok' : 'no');
        opts.forEach(function (o, j) {
          o.disabled = true;
          if (j === ans) o.classList.add('good');
        });
        if (!ok) opts[i].classList.add('bad');
        if (fb) {
          var why = q.getAttribute('data-why') || '';
          fb.textContent = (ok ? 'صح ✓ ' : 'مش صح. الإجابة الصحيحة: ' + (opts[ans] ? opts[ans].textContent.trim() : '') + '. ') + why;
          fb.classList.add('on');
        }
        if (again) again.hidden = false;
      }
      opts.forEach(function (o, i) { o.addEventListener('click', function () { pick(i); }); });
      if (again) again.addEventListener('click', function () {
        delete q.dataset.done;
        q.classList.remove('ok', 'no');
        opts.forEach(function (o) { o.disabled = false; o.classList.remove('good', 'bad'); });
        if (fb) { fb.textContent = ''; fb.classList.remove('on'); }
        again.hidden = true;
      });
    });
  })();

  /* ---------- 6) تحميل المحرّك مقدّمًا عند المرور على زرار التشغيل ----------
     على الكمبيوتر (فأرة) بنحمّل المحرّك أول ما المؤشر يقف على «تشغيل» فيبقى جاهز.
     على الموبايل مفيش مرور، فمفيش تحميل غير لما الطالب يدوس تشغيل بنفسه. */
  (function prefetch() {
    var done = false;
    function warm() {
      if (done) return;
      done = true;
      loadPy().catch(function () {});
    }
    document.addEventListener('pointerenter', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('.ex-run')) warm();
    }, true);
  })();
})();
