// Data
const directions = {
  'Техническое': '#FF6B6B',
  'Научное': '#4ECDC4',
  'Гуманитарное': '#45B7D1',
  'Творческое': '#FFA07A',
  'Социальное': '#74B9FF',
  'Экономическое': '#95E1D3',
  'Правовое': '#C7CEEA',
  'Спортивное': '#A29BFE'
};

const regions = {
  'Центральный ФО': 87,
  'Приволжский ФО': 63,
  'Сибирский ФО': 45,
  'Северо-Западный ФО': 28,
  'Южный ФО': 22,
  'Уральский ФО': 18,
  'Дальневосточный ФО': 17,
  'Северо-Кавказский ФО': 9
};

const directionCounts = {
  'Техническое': 139,
  'Научное': 70,
  'Гуманитарное': 41,
  'Социальное': 20,
  'Экономическое': 8,
  'Творческое': 5,
  'Спортивное': 4,
  'Правовое': 2
};

// Generate universities data (289 total)
const generateUniversities = () => {
  const universities = [];
  const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Нижний Новгород', 'Челябинск', 'Самара', 'Омск', 'Ростов-на-Дону', 'Уфа', 'Красноярск', 'Воронеж', 'Пермь', 'Волгоград', 'Краснодар', 'Саратов', 'Тюмень', 'Томск', 'Иркутск', 'Хабаровск', 'Владивосток', 'Ярославль', 'Барнаул', 'Ижевск', 'Ульяновск', 'Владимир', 'Тула', 'Рязань', 'Пенза', 'Липецк', 'Калуга', 'Курск', 'Орел', 'Белгород', 'Смоленск', 'Тверь', 'Калининград', 'Вологда', 'Киров', 'Мурманск', 'Архангельск', 'Сочи', 'Махачкала', 'Владикавказ', 'Грозный', 'Астрахань', 'Оренбург', 'Кемерово', 'Новокузнецк', 'Томск', 'Абакан', 'Улан-Удэ', 'Чита', 'Якутск', 'Магадан', 'Южно-Сахалинск', 'Петропавловск-Камчатский', 'Благовещенск', 'Биробиджан', 'Сыктывкар', 'Петрозаводск', 'Псков', 'Великий Новгород'];
  const types = ['Классический', 'Технический', 'Гуманитарный', 'Медицинский', 'Экономический', 'Педагогический'];
  
  // Preset universities
  universities.push(
    { name: 'МГУ им. М.В. Ломоносова', city: 'Москва', region: 'Центральный ФО', type: 'Классический', direction: 'Техническое', score: 8.0, color: '#FF6B6B', multi: true, id: 'vuz_0' },
    { name: 'МФТИ', city: 'Долгопрудный', region: 'Центральный ФО', type: 'Классический', direction: 'Техническое', score: 8.0, color: '#FF6B6B', multi: true, id: 'vuz_1' },
    { name: 'СПбГУ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Классический', direction: 'Техническое', score: 8.0, color: '#FF6B6B', multi: true, id: 'vuz_2' },
    { name: 'МГТУ им. Баумана', city: 'Москва', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 7.5, color: '#FF6B6B', multi: true, id: 'vuz_3' },
    { name: 'НИУ ВШЭ', city: 'Москва', region: 'Центральный ФО', type: 'Классический', direction: 'Гуманитарное', score: 8.0, color: '#45B7D1', multi: true, id: 'vuz_4' }
  );
  
  // Generate remaining universities to reach 289
  const directionKeys = Object.keys(directions);
  const regionKeys = Object.keys(regions);
  
  for (let i = 5; i < 289; i++) {
    const direction = directionKeys[Math.floor(Math.random() * directionKeys.length)];
    const region = regionKeys[Math.floor(Math.random() * regionKeys.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const score = 2 + Math.random() * 6; // 2-8
    const multi = Math.random() > 0.7;
    
    universities.push({
      name: `${type} университет ${city} №${i}`,
      city: city,
      region: region,
      type: type,
      direction: direction,
      score: parseFloat(score.toFixed(1)),
      color: directions[direction],
      multi: multi,
      id: `vuz_${i}`
    });
  }
  
  return universities;
};

let allUniversities = generateUniversities();
let filteredUniversities = [...allUniversities];

// Canvas setup
const canvas = document.getElementById('oceanCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.offsetWidth;
let height = canvas.offsetHeight;
canvas.width = width;
canvas.height = height;

// Physics particles
let particles = [];

class Particle {
  constructor(university) {
    this.university = university;
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;
    this.radius = 5 + university.score * 4; // 2-8 score -> 13-37 radius
    this.color = university.color;
    this.targetX = this.x;
    this.targetY = this.y;
    this.visible = true;
  }
  
  update(particles) {
    // Apply forces
    this.vx *= 0.95;
    this.vy *= 0.95;
    
    // Collision detection with other particles
    particles.forEach(other => {
      if (other === this || !other.visible) return;
      
      const dx = other.x - this.x;
      const dy = other.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const minDist = this.radius + other.radius + 5;
      
      if (dist < minDist && dist > 0) {
        const angle = Math.atan2(dy, dx);
        const force = (minDist - dist) * 0.5;
        this.vx -= Math.cos(angle) * force * 0.05;
        this.vy -= Math.sin(angle) * force * 0.05;
      }
    });
    
    // Update position
    this.x += this.vx;
    this.y += this.vy;
    
    // Bounce off walls
    if (this.x - this.radius < 0 || this.x + this.radius > width) {
      this.vx *= -0.8;
      this.x = Math.max(this.radius, Math.min(width - this.radius, this.x));
    }
    if (this.y - this.radius < 0 || this.y + this.radius > height) {
      this.vy *= -0.8;
      this.y = Math.max(this.radius, Math.min(height - this.radius, this.y));
    }
  }
  
  draw(ctx, isHovered = false) {
    if (!this.visible) return;
    
    ctx.save();
    
    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    // Circle
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = isHovered ? 0.9 : 0.7;
    ctx.fill();
    
    // Border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Hover effect
    if (isHovered) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    
    ctx.restore();
  }
  
  contains(x, y) {
    const dx = x - this.x;
    const dy = y - this.y;
    return Math.sqrt(dx * dx + dy * dy) <= this.radius;
  }
}

// Initialize particles
function initParticles() {
  particles = filteredUniversities.map(uni => new Particle(uni));
}

initParticles();

// Animation
let hoveredParticle = null;

function animate() {
  ctx.clearRect(0, 0, width, height);
  
  // Update and draw particles
  particles.forEach(p => {
    if (p.visible) {
      p.update(particles.filter(pp => pp.visible));
      p.draw(ctx, p === hoveredParticle);
    }
  });
  
  requestAnimationFrame(animate);
}

animate();

// Mouse interaction
let isDragging = false;
let lastMouseX = 0;
let lastMouseY = 0;

canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  if (isDragging) {
    const dx = mouseX - lastMouseX;
    const dy = mouseY - lastMouseY;
    
    particles.forEach(p => {
      if (p.visible) {
        p.x += dx;
        p.y += dy;
      }
    });
  } else {
    // Check hover
    hoveredParticle = null;
    for (let p of particles) {
      if (p.visible && p.contains(mouseX, mouseY)) {
        hoveredParticle = p;
        showTooltip(p.university, e.clientX, e.clientY);
        break;
      }
    }
    
    if (!hoveredParticle) {
      hideTooltip();
    }
  }
  
  lastMouseX = mouseX;
  lastMouseY = mouseY;
});

canvas.addEventListener('mousedown', () => {
  isDragging = true;
});

canvas.addEventListener('mouseup', () => {
  isDragging = false;
});

canvas.addEventListener('mouseleave', () => {
  isDragging = false;
  hideTooltip();
  hoveredParticle = null;
});

canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  
  for (let p of particles) {
    if (p.visible && p.contains(mouseX, mouseY)) {
      showModal(p.university);
      break;
    }
  }
});

// Tooltip
const tooltip = document.getElementById('tooltip');
const tooltipName = document.getElementById('tooltipName');
const tooltipInfo = document.getElementById('tooltipInfo');

function showTooltip(university, x, y) {
  tooltipName.textContent = university.name;
  tooltipInfo.innerHTML = `
    <strong>Город:</strong> ${university.city}<br>
    <strong>Регион:</strong> ${university.region}<br>
    <strong>Тип:</strong> ${university.type}<br>
    <strong>Направление:</strong> ${university.direction}<br>
    <strong>Балл:</strong> ${university.score}<br>
    <strong>Многопрофильный:</strong> ${university.multi ? 'Да' : 'Нет'}
  `;
  
  tooltip.style.left = x + 15 + 'px';
  tooltip.style.top = y + 15 + 'px';
  tooltip.classList.add('visible');
}

function hideTooltip() {
  tooltip.classList.remove('visible');
}

// Modal
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalInfo = document.getElementById('modalInfo');
const modalClose = document.getElementById('modalClose');

function showModal(university) {
  modalTitle.textContent = university.name;
  modalSubtitle.textContent = `${university.city}, ${university.region}`;
  
  modalInfo.innerHTML = `
    <div class="modal-info-item">
      <div class="modal-info-label">Тип учреждения</div>
      <div class="modal-info-value">${university.type}</div>
    </div>
    <div class="modal-info-item">
      <div class="modal-info-label">Основное направление</div>
      <div class="modal-info-value" style="display: flex; align-items: center; gap: 8px;">
        <span style="width: 16px; height: 16px; background: ${university.color}; border-radius: 50%; display: inline-block;"></span>
        ${university.direction}
      </div>
    </div>
    <div class="modal-info-item">
      <div class="modal-info-label">Общий балл</div>
      <div class="modal-info-value">${university.score}</div>
    </div>
    <div class="modal-info-item">
      <div class="modal-info-label">Многопрофильный</div>
      <div class="modal-info-value">${university.multi ? '<span class="multi-badge">Да</span>' : 'Нет'}</div>
    </div>
  `;
  
  modal.classList.add('visible');
}

function hideModal() {
  modal.classList.remove('visible');
}

modalClose.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) hideModal();
});

// Filters
const directionFilters = document.getElementById('directionFilters');
const regionFilters = document.getElementById('regionFilters');
const searchInput = document.getElementById('searchInput');
const multiProfileFilter = document.getElementById('multiProfileFilter');
const resetButton = document.getElementById('resetButton');
const activeCount = document.getElementById('activeCount');

let selectedDirections = new Set();
let selectedRegions = new Set();
let searchQuery = '';
let showOnlyMulti = false;

// Create direction filters
Object.keys(directionCounts).forEach(direction => {
  const item = document.createElement('label');
  item.className = 'checkbox-item';
  item.innerHTML = `
    <input type="checkbox" value="${direction}" class="direction-checkbox">
    <span class="direction-color" style="background: ${directions[direction]}"></span>
    <span class="checkbox-label">${direction}</span>
    <span class="checkbox-count">${directionCounts[direction]}</span>
  `;
  directionFilters.appendChild(item);
});

// Create region filters
Object.keys(regions).forEach(region => {
  const item = document.createElement('label');
  item.className = 'checkbox-item';
  item.innerHTML = `
    <input type="checkbox" value="${region}" class="region-checkbox">
    <span class="checkbox-label">${region}</span>
    <span class="checkbox-count">${regions[region]}</span>
  `;
  regionFilters.appendChild(item);
});

// Create legend
const legendContent = document.getElementById('legendContent');
Object.entries(directions).forEach(([direction, color]) => {
  const item = document.createElement('div');
  item.className = 'legend-item';
  item.innerHTML = `
    <div class="legend-color" style="background: ${color}"></div>
    <span>${direction}</span>
  `;
  legendContent.appendChild(item);
});

// Filter logic
function applyFilters() {
  filteredUniversities = allUniversities.filter(uni => {
    // Direction filter
    if (selectedDirections.size > 0 && !selectedDirections.has(uni.direction)) {
      return false;
    }
    
    // Region filter
    if (selectedRegions.size > 0 && !selectedRegions.has(uni.region)) {
      return false;
    }
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!uni.name.toLowerCase().includes(query) && !uni.city.toLowerCase().includes(query)) {
        return false;
      }
    }
    
    // Multi-profile filter
    if (showOnlyMulti && !uni.multi) {
      return false;
    }
    
    return true;
  });
  
  // Update particle visibility
  particles.forEach(p => {
    p.visible = filteredUniversities.some(uni => uni.id === p.university.id);
  });
  
  // Update counter
  activeCount.textContent = `Показано: ${filteredUniversities.length} / ${allUniversities.length}`;
}

// Event listeners for filters
document.querySelectorAll('.direction-checkbox').forEach(checkbox => {
  checkbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      selectedDirections.add(e.target.value);
    } else {
      selectedDirections.delete(e.target.value);
    }
    applyFilters();
  });
});

document.querySelectorAll('.region-checkbox').forEach(checkbox => {
  checkbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      selectedRegions.add(e.target.value);
    } else {
      selectedRegions.delete(e.target.value);
    }
    applyFilters();
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  applyFilters();
});

multiProfileFilter.addEventListener('change', (e) => {
  showOnlyMulti = e.target.checked;
  applyFilters();
});

resetButton.addEventListener('click', () => {
  // Clear all filters
  selectedDirections.clear();
  selectedRegions.clear();
  searchQuery = '';
  showOnlyMulti = false;
  
  // Reset UI
  document.querySelectorAll('.direction-checkbox, .region-checkbox').forEach(cb => cb.checked = false);
  searchInput.value = '';
  multiProfileFilter.checked = false;
  
  // Apply filters
  applyFilters();
});

// Resize handler
window.addEventListener('resize', () => {
  width = canvas.offsetWidth;
  height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;
});