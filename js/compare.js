// ============================================================
// ALIEN RACES ENCYCLOPEDIA — Compare Page Logic
// ============================================================

const ComparePage = {
  init() {
    this.race1Select = document.getElementById('compare-race1');
    this.race2Select = document.getElementById('compare-race2');
    this.grid = document.getElementById('compare-grid');

    if (!this.race1Select || !this.race2Select) return;

    // Populate dropdowns
    this.populateSelects();

    // Check URL params
    const params = new URLSearchParams(window.location.search);
    const racesParam = params.get('races');
    if (racesParam) {
      const ids = racesParam.split(',');
      if (ids[0] && getRaceById(ids[0])) {
        this.race1Select.value = ids[0];
      }
      if (ids[1] && getRaceById(ids[1])) {
        this.race2Select.value = ids[1];
      }
    }

    // Listen for changes
    this.race1Select.addEventListener('change', () => this.render());
    this.race2Select.addEventListener('change', () => this.render());

    // Initial render
    this.render();
  },

  populateSelects() {
    const categories = ['ufo', 'scifi', 'ancient'];

    const createOptions = () => {
      let html = '<option value="">— Select a race —</option>';
      categories.forEach(catId => {
        const cat = getCategoryById(catId);
        const races = getRacesByCategory(catId);
        html += `<optgroup label="${cat.icon} ${cat.shortName}">`;
        races.forEach(race => {
          html += `<option value="${race.id}">${race.name}</option>`;
        });
        html += '</optgroup>';
      });
      return html;
    };

    this.race1Select.innerHTML = createOptions();
    this.race2Select.innerHTML = createOptions();
  },

  render() {
    const id1 = this.race1Select.value;
    const id2 = this.race2Select.value;

    if (!id1 && !id2) {
      this.grid.innerHTML = `
        <div class="compare-empty" style="grid-column: 1 / -1;">
          <div class="compare-empty-icon">⚖️</div>
          <div class="compare-empty-text">Select two races above to compare them side by side</div>
        </div>
      `;
      return;
    }

    const race1 = id1 ? getRaceById(id1) : null;
    const race2 = id2 ? getRaceById(id2) : null;

    let html = '';

    // Card 1
    html += race1 ? this.renderCard(race1) : '<div class="compare-empty"><div class="compare-empty-icon">?</div><div class="compare-empty-text">Select a race</div></div>';

    // Card 2
    html += race2 ? this.renderCard(race2) : '<div class="compare-empty"><div class="compare-empty-icon">?</div><div class="compare-empty-text">Select a race</div></div>';

    this.grid.innerHTML = html;

    // If both selected, highlight differences
    if (race1 && race2) {
      this.highlightDifferences();
    }

    // Update URL
    const params = new URLSearchParams();
    if (id1 || id2) params.set('races', [id1, id2].filter(Boolean).join(','));
    const newUrl = params.toString() ? `compare.html?${params.toString()}` : 'compare.html';
    history.replaceState(null, '', newUrl);
  },

  renderCard(race) {
    const cat = getCategoryById(race.category);
    return `
      <div class="compare-card compare-card-${race.category}">
        <div class="compare-card-name">${race.name}</div>
        <div class="compare-card-origin">${cat.icon} ${cat.shortName} · ${race.origin}</div>

        <div class="compare-field" data-field="description">
          <div class="compare-field-label">Description</div>
          <div class="compare-field-value">${race.description}</div>
        </div>

        <div class="compare-field" data-field="origin">
          <div class="compare-field-label">Place of Origin</div>
          <div class="compare-field-value">${race.origin}</div>
        </div>

        <div class="compare-field" data-field="biology">
          <div class="compare-field-label">Biology</div>
          <div class="compare-field-value">${race.biology}</div>
        </div>

        <div class="compare-field" data-field="purpose">
          <div class="compare-field-label">Purpose</div>
          <div class="compare-field-value">${race.purpose}</div>
        </div>

        <div class="compare-field" data-field="tags">
          <div class="compare-field-label">Tags</div>
          <div class="compare-field-value">
            ${race.tags.map(t => `<span class="race-tag">${t}</span>`).join(' ')}
          </div>
        </div>
      </div>
    `;
  },

  highlightDifferences() {
    // Simple visual diff: highlight fields that differ between the two cards
    const cards = this.grid.querySelectorAll('.compare-card');
    if (cards.length < 2) return;

    const fields1 = cards[0].querySelectorAll('.compare-field');
    const fields2 = cards[1].querySelectorAll('.compare-field');

    fields1.forEach((field1, i) => {
      const field2 = fields2[i];
      if (!field2) return;

      const val1 = field1.querySelector('.compare-field-value')?.textContent.trim() || '';
      const val2 = field2.querySelector('.compare-field-value')?.textContent.trim() || '';

      if (val1 !== val2) {
        field1.querySelector('.compare-field-value')?.classList.add('highlight');
        field2.querySelector('.compare-field-value')?.classList.add('highlight');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ComparePage.init();
});