// ============================================================
// ALIEN RACES ENCYCLOPEDIA — Shared Application Logic
// ============================================================

// ---- Theme Management ----
const ThemeManager = {
  init() {
    const saved = localStorage.getItem('alien-races-theme');
    const theme = saved || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    this.updateIcon(theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('alien-races-theme', next);
    this.updateIcon(next);
  },

  updateIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }
};

// ---- Search ----
const SearchManager = {
  init() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;

    // Close on background click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });

    // Search input
    const input = document.getElementById('search-input');
    if (input) {
      input.addEventListener('input', () => this.search(input.value));
    }

    // Keyboard shortcut: Ctrl+K or /
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) {
        e.preventDefault();
        this.open();
      }
    });
  },

  open() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.add('active');
    const input = document.getElementById('search-input');
    if (input) {
      input.value = '';
      input.focus();
    }
    this.search('');
  },

  close() {
    const overlay = document.getElementById('search-overlay');
    if (overlay) overlay.classList.remove('active');
  },

  search(query) {
    const resultsContainer = document.getElementById('search-results');
    const hintEl = document.getElementById('search-hint');
    if (!resultsContainer) return;

    if (!query.trim()) {
      // Show all races
      const allRaces = RACE_DATA;
      resultsContainer.innerHTML = allRaces.map(r => this.renderResult(r)).join('');
      if (hintEl) hintEl.textContent = `Showing all ${allRaces.length} races`;
      return;
    }

    const results = searchRaces(query);
    if (results.length === 0) {
      resultsContainer.innerHTML = '<div class="search-empty">No races found matching your search.</div>';
      if (hintEl) hintEl.textContent = '';
      return;
    }

    resultsContainer.innerHTML = results.map(r => this.renderResult(r)).join('');
    if (hintEl) hintEl.textContent = `${results.length} result${results.length !== 1 ? 's' : ''} found`;
  },

  renderResult(race) {
    const cat = getCategoryById(race.category);
    const catClass = `cat-${race.category}`;
    const href = race.isMajor ? `races/${race.id}.html` : `${cat.page}#race-${race.id}`;
    return `
      <a href="${href}" class="search-result-item" onclick="SearchManager.close()">
        <span class="search-result-icon">${cat.icon}</span>
        <div class="search-result-info">
          <div class="search-result-name">${race.name}</div>
          <div class="search-result-desc">${race.description}</div>
        </div>
        <span class="search-result-cat ${catClass}">${cat.shortName}</span>
      </a>
    `;
  }
};

// ---- Random Race ----
function goToRandomRace() {
  const race = getRandomRace();
  const cat = getCategoryById(race.category);
  const href = race.isMajor ? `races/${race.id}.html` : `${cat.page}#race-${race.id}`;
  window.location.href = href;
}

// ---- Navigation ----
const NavManager = {
  init() {
    // Highlight current page in nav
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });

    // Mobile toggle
    const toggle = document.getElementById('nav-mobile-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });
    }
  }
};

// ---- Compare Queue (localStorage) ----
const CompareQueue = {
  KEY: 'alien-races-compare',

  get() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch {
      return [];
    }
  },

  add(raceId) {
    const queue = this.get();
    if (queue.includes(raceId)) {
      this.remove(raceId);
      return false;
    }
    if (queue.length >= 2) {
      queue.shift(); // Remove oldest if 2 already
    }
    queue.push(raceId);
    localStorage.setItem(this.KEY, JSON.stringify(queue));
    return true;
  },

  remove(raceId) {
    const queue = this.get().filter(id => id !== raceId);
    localStorage.setItem(this.KEY, JSON.stringify(queue));
  },

  clear() {
    localStorage.removeItem(this.KEY);
  },

  goToCompare() {
    const queue = this.get();
    const params = queue.length > 0 ? `?races=${queue.join(',')}` : '';
    window.location.href = `compare.html${params}`;
  }
};

// ---- Toast Notifications ----
function showToast(message, icon = '✓') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ---- Category Page: Filtering & Sorting ----
const CategoryPage = {
  currentFilter: 'all',
  currentSort: 'name',

  init(categoryId) {
    this.categoryId = categoryId;
    this.renderMajorRaces();
    this.renderMinorRaces();
    this.initControls();
  },

  renderMajorRaces() {
    const container = document.getElementById('major-races-grid');
    if (!container) return;

    let races = getMajorRaces(this.categoryId);
    races = this.applySort(races);

    container.innerHTML = races.map(race => {
      const cat = getCategoryById(race.category);
      return `
        <div class="race-card fade-in-up" data-tags="${race.tags.join(',')}" data-origin="${race.origin}">
          <div class="race-card-header">
            <div class="race-card-name">${race.name}</div>
            <span class="race-card-badge">${cat.icon} ${cat.shortName}</span>
          </div>
          <div class="race-card-desc">${race.description}</div>
          <div class="race-card-meta">
            <div class="race-card-meta-item">
              <span class="race-card-meta-label">Origin</span>
              <span class="race-card-meta-value">${race.origin}</span>
            </div>
            <div class="race-card-meta-item">
              <span class="race-card-meta-label">Biology</span>
              <span class="race-card-meta-value">${this.truncate(race.biology, 120)}</span>
            </div>
          </div>
          <div class="race-card-tags">
            ${race.tags.map(t => `<span class="race-tag">${t}</span>`).join('')}
          </div>
          <div class="race-card-actions">
            <a href="races/${race.id}.html" class="btn-learn-more">Learn More →</a>
            <button class="btn-compare-add" onclick="toggleCompare('${race.id}', this)">⚖️ Compare</button>
          </div>
        </div>
      `;
    }).join('');
  },

  renderMinorRaces() {
    const tbody = document.getElementById('minor-races-tbody');
    if (!tbody) return;

    let races = getMinorRaces(this.categoryId);
    races = this.applySort(races);

    tbody.innerHTML = races.map(race => `
      <tr id="race-${race.id}" data-tags="${race.tags.join(',')}" data-origin="${race.origin}">
        <td class="race-name-cell">${race.name}</td>
        <td>${race.description}</td>
        <td>${race.origin}</td>
        <td>${this.truncate(race.biology, 80)}</td>
        <td>${this.truncate(race.purpose, 80)}</td>
        <td><button class="btn-compare-sm" onclick="toggleCompare('${race.id}', this)">⚖️</button></td>
      </tr>
    `).join('');
  },

  initControls() {
    const filterSelect = document.getElementById('filter-tag');
    const sortSelect = document.getElementById('sort-by');

    if (filterSelect) {
      // Populate tag filter
      const races = getRacesByCategory(this.categoryId);
      const tags = new Set();
      races.forEach(r => r.tags.forEach(t => tags.add(t)));
      const sortedTags = Array.from(tags).sort();
      filterSelect.innerHTML = '<option value="all">All Tags</option>' +
        sortedTags.map(t => `<option value="${t}">${t}</option>`).join('');

      filterSelect.addEventListener('change', (e) => {
        this.currentFilter = e.target.value;
        this.applyFilters();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this.renderMajorRaces();
        this.renderMinorRaces();
      });
    }
  },

  applyFilters() {
    // Filter major race cards
    document.querySelectorAll('.race-card').forEach(card => {
      const tags = card.dataset.tags || '';
      if (this.currentFilter === 'all' || tags.includes(this.currentFilter)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });

    // Filter minor race table rows
    document.querySelectorAll('#minor-races-tbody tr').forEach(row => {
      const tags = row.dataset.tags || '';
      if (this.currentFilter === 'all' || tags.includes(this.currentFilter)) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  },

  applySort(races) {
    const sorted = [...races];
    switch (this.currentSort) {
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'origin':
        sorted.sort((a, b) => a.origin.localeCompare(b.origin));
        break;
      default:
        break;
    }
    return sorted;
  },

  truncate(str, len) {
    if (!str) return '';
    return str.length > len ? str.substring(0, len) + '…' : str;
  }
};

// ---- Toggle Compare Button ----
function toggleCompare(raceId, btn) {
  const added = CompareQueue.add(raceId);
  if (added) {
    const race = getRaceById(raceId);
    showToast(`${race.name} added to comparison`, '⚖️');
    if (btn) btn.textContent = '✓ Added';
  } else {
    const race = getRaceById(raceId);
    showToast(`${race.name} removed from comparison`, '✕');
    if (btn) btn.textContent = '⚖️ Compare';
  }
}

// ---- Race Detail Page ----
const RaceDetailPage = {
  init(raceId) {
    const race = getRaceById(raceId);
    if (!race) {
      document.querySelector('.main').innerHTML = '<p>Race not found.</p>';
      return;
    }

    const cat = getCategoryById(race.category);

    // Set category class on body
    document.body.classList.add(`category-${race.category}`);

    // Hero section
    const hero = document.getElementById('race-hero');
    if (hero) {
      hero.className = `race-detail-hero race-detail-hero-${race.category}`;
    }

    // Category badge
    const badge = document.getElementById('race-category-badge');
    if (badge) {
      badge.href = `../${cat.page}`;
      badge.innerHTML = `${cat.icon} ${cat.shortName}`;
    }

    // Name
    const nameEl = document.getElementById('race-name');
    if (nameEl) nameEl.textContent = race.name;

    // Short description
    const descEl = document.getElementById('race-short-desc');
    if (descEl) descEl.textContent = race.description;

    // Image placeholder
    const imgEl = document.getElementById('race-image-placeholder');
    if (imgEl) imgEl.textContent = cat.icon;

    // Full description
    const fullDescEl = document.getElementById('race-full-description');
    if (fullDescEl) fullDescEl.textContent = race.fullDescription || race.description;

    // Sidebar info
    const originEl = document.getElementById('race-origin');
    if (originEl) originEl.textContent = race.origin;

    const biologyEl = document.getElementById('race-biology');
    if (biologyEl) biologyEl.textContent = race.biology;

    const purposeEl = document.getElementById('race-purpose');
    if (purposeEl) purposeEl.textContent = race.purpose;

    // Tags
    const tagsEl = document.getElementById('race-tags');
    if (tagsEl) {
      tagsEl.innerHTML = race.tags.map(t => `<span class="race-tag">${t}</span>`).join('');
    }

    // Prev/Next navigation
    const nextRace = getNextRace(raceId);
    const prevRace = getPrevRace(raceId);
    const prevLink = document.getElementById('race-prev');
    const nextLink = document.getElementById('race-next');

    if (prevLink) {
      prevLink.href = `${prevRace.id}.html`;
      prevLink.innerHTML = `← ${prevRace.name}`;
    }
    if (nextLink) {
      nextLink.href = `${nextRace.id}.html`;
      nextLink.innerHTML = `${nextRace.name} →`;
    }

    // Related races
    const relatedEl = document.getElementById('race-related');
    if (relatedEl) {
      const related = getRelatedRaces(raceId, 5);
      relatedEl.innerHTML = related.map(r => {
        const rCat = getCategoryById(r.category);
        const href = r.isMajor ? `${r.id}.html` : `../${rCat.page}#race-${r.id}`;
        return `
          <a href="${href}" class="related-race-item">
            <span class="related-race-icon">${rCat.icon}</span>
            <span class="related-race-name">${r.name}</span>
          </a>
        `;
      }).join('');
    }

    // Compare button
    const compareBtn = document.getElementById('race-compare-btn');
    if (compareBtn) {
      compareBtn.addEventListener('click', () => {
        toggleCompare(raceId, compareBtn);
      });
    }

    // Update page title
    document.title = `${race.name} — Alien Races Encyclopedia`;
  }
};

// ---- Initialize on DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  NavManager.init();
  SearchManager.init();
});