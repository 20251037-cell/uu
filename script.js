document.addEventListener('DOMContentLoaded', () => {
  // 年份
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 手機導覽開關
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    siteNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 返回頂端
  const backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 作品頁：篩選 + 搜尋
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('#itemList .item');
  const searchInput = document.getElementById('searchInput');
  const emptyState = document.getElementById('emptyState');

  let currentFilter = 'all';
  let currentKeyword = '';

  const applyFilter = () => {
    let visibleCount = 0;

    items.forEach((item) => {
      const typeOk = currentFilter === 'all' || item.dataset.type === currentFilter;
      const text = item.textContent.toLowerCase();
      const keywordOk = !currentKeyword || text.includes(currentKeyword);
      const show = typeOk && keywordOk;
      item.classList.toggle('hidden', !show);
      if (!show) {
        const detail = item.querySelector('details');
        if (detail) detail.open = false;
      }
      if (show) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentKeyword = searchInput.value.trim().toLowerCase();
      applyFilter();
    });
  }

  // 聯絡表單驗證
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.classList.remove('error');

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = '請填寫姓名、電郵和訊息。';
        status.classList.add('error');
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        status.textContent = '請輸入有效的電郵地址。';
        status.classList.add('error');
        return;
      }

      const topic = subject ? `（主題：${subject}）` : '';
      status.textContent = `謝謝你，${name}！訊息已送出${topic}。這是示範表單，未實際發送。`;
      form.reset();
    });
  }

  // 進場動畫
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});