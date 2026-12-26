// ==========================================================
// lib/admin-shell.js — شريط التنقل الموحد (قوائم منسدلة منظمة + ثيم عصري)
// ==========================================================
(function () {
  const cur = (location.pathname.split('/').pop() || 'admin-dashboard.html').toLowerCase();

  if (!document.getElementById('agy-cairo-font')) {
    const lnk = document.createElement('link');
    lnk.id = 'agy-cairo-font';
    lnk.rel = 'stylesheet';
    lnk.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
    document.head.appendChild(lnk);
  }

  const css = document.createElement('style');
  css.id = 'agy-admin-theme';
  css.textContent = `
    :root{--adm-bg:#f4f7fb;--adm-card:#ffffff;--adm-line:#e2e8f0;--adm-text:#0f172a;--adm-muted:#64748b;--adm-pri:#0f766e;--adm-pri2:#115e59;--adm-sh:0 6px 24px rgba(15,23,42,.06)}
    body.agy-modern{background:var(--adm-bg)!important;color:var(--adm-text);font-family:'Cairo',Tahoma,sans-serif!important;padding:0!important;margin:0!important}
    body.agy-modern *{font-family:'Cairo',Tahoma,sans-serif}
    body.agy-modern .container{max-width:1360px!important;padding:16px 18px!important;margin:0 auto!important}
    body.agy-modern .card{background:var(--adm-card)!important;border:1px solid var(--adm-line)!important;border-radius:16px!important;box-shadow:var(--adm-sh)!important;padding:20px!important}
    body.agy-modern h1,body.agy-modern h2,body.agy-modern h3,body.agy-modern h4{color:var(--adm-pri)}
    body.agy-modern .admin-header{border-bottom:1.5px solid var(--adm-line)!important;padding-bottom:12px!important;margin-bottom:16px!important}
    body.agy-modern th{background:#0f766e!important;color:#fff!important}
    body.agy-modern .admin-header a[href="admin-dashboard.html"],
    body.agy-modern .admin-header a[href="index.html"],
    body.agy-modern .admin-header .btn-logout,
    body.agy-modern .admin-header .btn-red{display:none!important}
    #agyAdminNav{position:sticky;top:0;z-index:90;background:#fff;border-bottom:1px solid var(--adm-line);box-shadow:0 2px 12px rgba(15,23,42,.05)}
    #agyAdminNav .in{max-width:1360px;margin:auto;padding:8px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    #agyAdminNav .brand{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--adm-pri);font-size:15px;white-space:nowrap;text-decoration:none;margin-inline-end:6px}
    #agyAdminNav .nav-menus{display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1}
    #agyAdminNav .dd{position:relative}
    #agyAdminNav .dd-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:10px;border:1px solid var(--adm-line);background:#f8fafc;color:#334155;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;transition:.15s;white-space:nowrap}
    #agyAdminNav .dd-btn:hover{background:#e2e8f0;color:#0f172a}
    #agyAdminNav .dd-btn.active{background:var(--adm-pri);color:#fff;border-color:var(--adm-pri)}
    #agyAdminNav .dd-menu{display:none;position:absolute;top:calc(100% + 6px);right:0;min-width:210px;background:#fff;border:1px solid var(--adm-line);border-radius:12px;box-shadow:0 12px 30px rgba(15,23,42,.14);padding:6px;z-index:100}
    #agyAdminNav .dd.open .dd-menu{display:flex;flex-direction:column;gap:2px}
    #agyAdminNav .dd-item{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;text-decoration:none;white-space:nowrap}
    #agyAdminNav .dd-item:hover{background:#f1f5f9;color:#0f766e}
    #agyAdminNav .dd-item.active{background:#f0fdfa;color:#0f766e}
    #agyAdminNav .nav-end{display:flex;align-items:center;gap:6px}
    #agyAdminNav .nav-btn{border:0;border-radius:9px;padding:7px 12px;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:4px}
    #agyAdminNav .nav-btn.home{background:#f1f5f9;color:#334155}
    #agyAdminNav .nav-btn.out{background:#fee2e2;color:#b91c1c}
    #agyAdminNav .nav-btn.out:hover{background:#fecaca}
    @media (max-width:768px){#agyAdminNav .in{padding:8px 10px;gap:6px}#agyAdminNav .dd-btn{padding:6px 10px;font-size:12px}}
    @media print{#agyAdminNav{display:none!important}}
  `;
  document.head.appendChild(css);

  const menus = [
    { type: 'link', href: 'admin-dashboard.html', label: '📊 لوحة المؤشرات' },
    {
      type: 'menu', label: '👨‍🎓 شؤون الطلاب ▾',
      items: [
        { href: 'admin-students.html', text: '👨‍🎓 قائمة الطلاب (تعديل/حذف/إضافة)' },
        { href: 'admin-import-export.html', text: '📤 استيراد وتصدير Excel' },
        { href: 'admin-fields.html', text: '📝 الحقول والأقسام والصلاحيات' },
        { href: 'admin-edit-requests.html', text: '✏️ طلبات تعديل البيانات' },
        { href: 'admin-requests.html', text: '🔓 طلبات فتح الاستمارة' },
        { href: 'admin-logs.html', text: '📋 سجل نشاط الإدارة' }
      ]
    },
    {
      type: 'menu', label: '🎯 الكنترول والرصد ▾',
      items: [
        { href: 'admin-control.html', text: '🎯 لوحة الكنترول والنتائج' },
        { href: 'admin-committees.html', text: '🏛️ تقسيم اللجان والجلوس' },
        { href: 'teacher-portal.html', text: '📘 بوابة رصد المعلم' }
      ]
    },
    {
      type: 'menu', label: '🏫 العمليات والطباعة ▾',
      items: [
        { href: 'admin-school-ops.html', text: '🏫 الغياب والتابلت والإعلانات' },
        { href: 'admin-print-system.html', text: '🖨️ منظومة الطباعة والسلوك' }
      ]
    }
  ];

  function mountNav() {
    if (document.getElementById('agyAdminNav')) return;
    if (!cur.includes('school-ops')) document.body.classList.add('agy-modern');

    const nav = document.createElement('nav');
    nav.id = 'agyAdminNav';
    nav.setAttribute('aria-label', 'القائمة الإدارية الموحدة');

    const menusHtml = menus.map((m, idx) => {
      if (m.type === 'link') {
        const act = cur === m.href;
        return `<a class="dd-btn${act ? ' active' : ''}" href="${m.href}">${m.label}</a>`;
      }
      const anyAct = m.items.some(it => cur === it.href || (cur === 'admin-student-detail.html' && it.href === 'admin-students.html'));
      const itemsHtml = m.items.map(it => {
        const act = cur === it.href || (cur === 'admin-student-detail.html' && it.href === 'admin-students.html');
        return `<a class="dd-item${act ? ' active' : ''}" href="${it.href}">${it.text}</a>`;
      }).join('');
      return `<div class="dd" data-dd="${idx}"><button type="button" class="dd-btn${anyAct ? ' active' : ''}">${m.label}</button><div class="dd-menu">${itemsHtml}</div></div>`;
    }).join('');

    nav.innerHTML = `
      <div class="in">
        <a class="brand" href="admin-dashboard.html">🏫 مدرسة دشنا الثانوية</a>
        <div class="nav-menus">${menusHtml}</div>
        <div class="nav-end">
          <a class="nav-btn home" href="index.html" title="بوابة الطالب">🏠 بوابة الطالب</a>
          <button class="nav-btn out" type="button" id="agyNavOut">خروج</button>
        </div>
      </div>
    `;

    document.body.insertBefore(nav, document.body.firstChild);

    nav.querySelectorAll('.dd > .dd-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const parent = btn.parentElement;
        const wasOpen = parent.classList.contains('open');
        nav.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open'));
        if (!wasOpen) parent.classList.add('open');
      });
    });
    document.addEventListener('click', () => nav.querySelectorAll('.dd.open').forEach(d => d.classList.remove('open')));

    document.getElementById('agyNavOut').onclick = () => {
      if (window.Auth && Auth.adminLogout) Auth.adminLogout();
      else location.replace('admin-login.html');
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountNav);
  else mountNav();
})();
