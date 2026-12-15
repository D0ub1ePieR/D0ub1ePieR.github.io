document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isActive = navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', String(isActive));
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Publication filters (category + view toggle work together)
  const filterBtns = document.querySelectorAll('.pub-filter-btn');
  const viewBtns = document.querySelectorAll('.pub-view-btn');
  const publications = document.querySelectorAll('.publications-list .publication');

  if (publications.length > 0 && (filterBtns.length > 0 || viewBtns.length > 0)) {
    const activeFilterBtn = document.querySelector('.pub-filter-btn.active');
    const activeViewBtn = document.querySelector('.pub-view-btn.active');

    let currentCategory = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
    let currentView = activeViewBtn ? activeViewBtn.dataset.view : 'full';

    function applyFilters() {
      publications.forEach(pub => {
        const matchCategory = currentCategory === 'all' || pub.dataset.category === currentCategory;
        const matchView = currentView === 'select' ? pub.dataset.selected === 'true' : true;
        pub.style.display = matchCategory && matchView ? 'flex' : 'none';
      });
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.filter;
        applyFilters();
      });
    });

    viewBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentView = btn.dataset.view;
        applyFilters();
      });
    });

    applyFilters();
  }
});
