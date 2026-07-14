
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });

  window.showToast = function (message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3400);
  };

  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      showToast('Demo only — the form has been validated, but no data was transmitted.');
      form.reset();
    });
  });

  const memberSearch = document.querySelector('#member-search');
  const memberZone = document.querySelector('#member-zone');
  const memberCrop = document.querySelector('#member-crop');
  const memberCards = [...document.querySelectorAll('.member-card')];
  const noResults = document.querySelector('#member-no-results');
  function filterMembers() {
    if (!memberCards.length) return;
    const q = (memberSearch?.value || '').toLowerCase();
    const zone = memberZone?.value || '';
    const crop = memberCrop?.value || '';
    let visible = 0;
    memberCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const ok = (!q || text.includes(q)) && (!zone || card.dataset.zone === zone) && (!crop || card.dataset.crops.includes(crop));
      card.hidden = !ok;
      if (ok) visible++;
    });
    if (noResults) noResults.style.display = visible ? 'none' : 'block';
  }
  [memberSearch, memberZone, memberCrop].forEach(el => el?.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', filterMembers));

  const resSearch = document.querySelector('#resource-search');
  const resType = document.querySelector('#resource-type');
  const resources = [...document.querySelectorAll('.resource-item')];
  const resNo = document.querySelector('#resource-no-results');
  function filterResources() {
    if (!resources.length) return;
    const q = (resSearch?.value || '').toLowerCase();
    const type = resType?.value || '';
    let visible = 0;
    resources.forEach(item => {
      const ok = (!q || item.textContent.toLowerCase().includes(q)) && (!type || item.dataset.type === type);
      item.hidden = !ok;
      if (ok) visible++;
    });
    if (resNo) resNo.style.display = visible ? 'none' : 'block';
  }
  [resSearch, resType].forEach(el => el?.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', filterResources));

  const previewBtn = document.querySelector('#preview-dashboard');
  if (previewBtn) {
    previewBtn.addEventListener('click', () => {
      document.querySelector('.login-form')?.classList.add('hidden');
      document.querySelector('.dashboard-preview')?.classList.add('active');
    });
  }
  document.querySelector('#exit-preview')?.addEventListener('click', () => {
    document.querySelector('.login-form')?.classList.remove('hidden');
    document.querySelector('.dashboard-preview')?.classList.remove('active');
  });
})();
