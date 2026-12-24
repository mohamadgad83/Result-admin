// ==========================================================
// lib/admin-shell.js — شريط التنقل الموحد والثيم العصري للإدارة
// ==========================================================
(function () {
  const cur = (location.pathname.split('/').pop() || 'admin-dashboard.html').toLowerCase();

  // 1. حقن خط Cairo وثيم عصري موحد لجميع صفحات الإدارة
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
    #agyAdminNav{position:sticky;top:0;z-index:80;background:#fff;border-bottom:1px solid var(--adm-line);box-shadow:0 2px 12px rgba(15,23,42,.05)}
    #agyAdminNav .in{max-width:1360px;margin:auto;padding:8px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    #agyAdminNav .brand{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--adm-pri);font-size:15px;white-space:nowrap;text-decoration:none}
    #agyAdminNav .nav-groups{display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1}
    #agyAdminNav .grp{display:inline-flex;align-items:center;gap:3px;background:#f8fafc;border:1px solid var(--adm-line);border-radius:11px;padding:3px}
    #agyAdminNav .grp-lbl{font-size:10.5px;font-weight:800;color:var(--adm-muted);padding:0 6px;white-space:nowrap}
    #agyAdminNav .nav-a{display:inline-flex;align-items:center;gap:4px;padding:5px 9px;border-radius:8px;font-size:12.5px;font-weight:700;color:#334155;text-decoration:none;white-space:nowrap;transition:.15s}
    #agyAdminNav .nav-a:hover{background:#e2e8f0;color:#0f172a}
    #agyAdminNav .nav-a.active{background:var(--adm-pri);color:#fff;box-shadow:0 2px 8px rgba(15,118,110,.25)}
    #agyAdminNav .nav-end{display:flex;align-items:center;gap:6px}
    #agyAdminNav .nav-btn{border:0;border-radius:9px;padding:6px 11px;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:4px}
    #agyAdminNav .nav-btn.home{background:#f1f5f9;color:#334155}
    #agyAdminNav .nav-btn.out{background:#fee2e2;color:#b91c1c}
    #agyAdminNav .nav-btn.out:hover{background:#fecaca}
    @media (max-width:900px){
      #agyAdminNav .in{padding:8px 10px}
      #agyAdminNav .nav-groups{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px}
      #agyAdminNav .grp{flex:0 0 auto}
    }
    @media print{#agyAdminNav{display:none!important}}
  `;
  document.head.appendChild(css);

  const groups = [
    {
      label: 'شؤون الطلاب',
      items: [
        { href: 'admin-dashboard.html', icon: '📊', text: 'الرئيسية' },
        { href: 'admin-students.html', icon: '👨‍🎓', text: 'الطلاب' },
        { href: 'admin-import-export.html', icon: '📤', text: 'استيراد/تصدير' },
        { href: 'admin-fields.html', icon: '📝', text: 'الحقول' },
        { href: 'admin-edit-requests.html', icon: '✏️', text: 'التعديلات' },
        { href: 'admin-requests.html', icon: '🔓', text: 'الفتح' },
        { href: 'admin-logs.html', icon: '📋', text: 'السجل' }
      ]
    },
    {
      label: 'الكنترول',
      items: [
        { href: 'admin-control.html', icon: '🎯', text: 'الكنترول والرصد' },
        { href: 'admin-committees.html', icon: '🏛️', text: 'اللجان' },
        { href: 'teacher-portal.html', icon: '📘', text: 'المعلم' }
      ]
    },
    {
      label: 'العمليات',
      items: [
        { href: 'admin-school-ops.html', icon: '🏫', text: 'شئون المدرسة' },
        { href: 'admin-print-system.html', icon: '🖨️', text: 'الطباعة' }
      ]
    }
  ];

  function mountNav() {
    if (document.getElementById('agyAdminNav')) return;
    if (!cur.includes('school-ops')) document.body.classList.add('agy-modern');

    const nav = document.createElement('nav');
    nav.id = 'agyAdminNav';
    nav.setAttribute('aria-label', 'القائمة الإدارية الموحدة');

    const groupsHtml = groups.map(g => `
      <div class="grp">
        <span class="grp-lbl">${g.label}</span>
        ${g.items.map(it => {
          const act = (cur === it.href) || (cur === 'admin-student-detail.html' && it.href === 'admin-students.html');
          return `<a class="nav-a${act ? ' active' : ''}" href="${it.href}">${it.icon} ${it.text}</a>`;
        }).join('')}
      </div>
    `).join('');

    nav.innerHTML = `
      <div class="in">
        <a class="brand" href="admin-dashboard.html">🏫 إدارة المدرسة</a>
        <div class="nav-groups">${groupsHtml}</div>
        <div class="nav-end">
          <a class="nav-btn home" href="index.html" title="بوابة الطالب">🏠 البوابة</a>
          <button class="nav-btn out" type="button" id="agyNavOut">خروج</button>
        </div>
      </div>
    `;

    document.body.insertBefore(nav, document.body.firstChild);
    document.getElementById('agyNavOut').onclick = () => {
      if (window.Auth && Auth.adminLogout) Auth.adminLogout();
      else location.replace('admin-login.html');
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountNav);
  else mountNav();
})();
