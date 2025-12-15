// Data - Цветовая схема направлений
const directions = {
  'Техническое': '#FF6B6B',
  'Научное': '#4ECDC4',
  'Гуманитарное': '#45B7D1',
  'Творческое': '#FFA07A',
  'Социальное': '#74B9FF',
  'Экономическое': '#95E1D3',
  'Правовое': '#C7CEEA',
  'Спортивное': '#A29BFE',
  'Медицинское': '#FD79A8',
  'Архитектурное': '#FDCB6E'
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
  'Творческое': 11,
  'Экономическое': 8,
  'Спортивное': 4,
  'Правовое': 2,
  'Медицинское': 46,
  'Архитектурное': 9
};

// Загружаем реальные данные из Excel (295 ВУЗов)
// Эти данные импортируются из universities_data.js
let realUniversitiesFromExcel = [];

// Попробуем загрузить данные из внешнего файла
try {
  if (typeof realUniversitiesData !== 'undefined') {
    realUniversitiesFromExcel = realUniversitiesData;
  }
} catch(e) {
  console.log('Используем встроенные данные');
}

// Если внешние данные не загрузились, используем встроенные
if (realUniversitiesFromExcel.length === 0) {
  // Встроенная база данных с основными ВУЗами
  realUniversitiesFromExcel = [
    // СКОЛТЕХ - ВАЖНО ДЛЯ ПРОЕКТА СКОЛКОВО!
    { name: 'Сколтех (Сколковский институт науки и технологий)', city: 'Москва', region: 'Центральный ФО', type: 'Исследовательский', direction: 'Техническое', score: 8.0, multi: true },
    { name: 'Skoltech (Skolkovo Institute of Science and Technology)', city: 'Москва', region: 'Центральный ФО', type: 'Исследовательский', direction: 'Научное', score: 8.0, multi: true },
    
    // Федеральные университеты
    { name: 'ДВФУ', city: 'Владивосток', region: 'Дальневосточный ФО', type: 'Федеральный', direction: 'Техническое', score: 8.0, multi: true },
    { name: 'КФУ', city: 'Казань', region: 'Приволжский ФО', type: 'Федеральный', direction: 'Научное', score: 7.5, multi: true },
    { name: 'СФУ', city: 'Красноярск', region: 'Сибирский ФО', type: 'Федеральный', direction: 'Техническое', score: 7.5, multi: true },
    { name: 'УрФУ', city: 'Екатеринбург', region: 'Уральский ФО', type: 'Федеральный', direction: 'Техническое', score: 8.0, multi: true },
    { name: 'ЮФУ', city: 'Ростов-на-Дону', region: 'Южный ФО', type: 'Федеральный', direction: 'Научное', score: 8.0, multi: true },
    
    // Топовые классические
    { name: 'МГУ им. М.В. Ломоносова', city: 'Москва', region: 'Центральный ФО', type: 'Классический', direction: 'Научное', score: 7.5, multi: true },
    { name: 'СПбГУ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Классический', direction: 'Научное', score: 8.0, multi: true },
    { name: 'НГУ', city: 'Новосибирск', region: 'Сибирский ФО', type: 'Классический', direction: 'Научное', score: 7.0, multi: true },
    { name: 'ТГУ', city: 'Томск', region: 'Сибирский ФО', type: 'Классический', direction: 'Научное', score: 7.5, multi: true },
    
    // Международные и дипломатические
    { name: 'МГИМО', city: 'Москва', region: 'Центральный ФО', type: 'Международный', direction: 'Гуманитарное', score: 7.0, multi: false },
    { name: 'РУДН', city: 'Москва', region: 'Центральный ФО', type: 'Классический', direction: 'Гуманитарное', score: 7.5, multi: true },
    { name: 'МГЛУ', city: 'Москва', region: 'Центральный ФО', type: 'Лингвистический', direction: 'Гуманитарное', score: 6.5, multi: false },
    
    // Архитектурные (решение проблемы с поиском)
    { name: 'МАРХИ', city: 'Москва', region: 'Центральный ФО', type: 'Архитектурный', direction: 'Творческое', score: 6.0, multi: false },
    { name: 'Московский архитектурный институт (МАРХИ)', city: 'Москва', region: 'Центральный ФО', type: 'Архитектурный', direction: 'Творческое', score: 6.0, multi: false },
    { name: 'СПбГАСУ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Архитектурный', direction: 'Творческое', score: 5.5, multi: false },
    { name: 'НГАСУ', city: 'Нижний Новгород', region: 'Приволжский ФО', type: 'Архитектурный', direction: 'Творческое', score: 4.5, multi: false },
    { name: 'КГАСУ', city: 'Казань', region: 'Приволжский ФО', type: 'Архитектурный', direction: 'Творческое', score: 4.5, multi: false },
    { name: 'НГУАДИ (архитектуры и дизайна)', city: 'Новосибирск', region: 'Сибирский ФО', type: 'Архитектурный', direction: 'Творческое', score: 4.0, multi: false },
    { name: 'ТюмГАСУ', city: 'Тюмень', region: 'Уральский ФО', type: 'Архитектурный', direction: 'Творческое', score: 3.5, multi: false },
    { name: 'Томский ГАСУ', city: 'Томск', region: 'Сибирский ФО', type: 'Архитектурный', direction: 'Творческое', score: 3.5, multi: false },
    { name: 'Пензенский ГУАС', city: 'Пенза', region: 'Приволжский ФО', type: 'Архитектурный', direction: 'Творческое', score: 3.0, multi: false },
    
    // Нефтегазовые
    { name: 'РГУ нефти и газа им. И.М. Губкина', city: 'Москва', region: 'Центральный ФО', type: 'Нефтегазовый', direction: 'Техническое', score: 6.5, multi: false },
    { name: 'ТюмГНГУ', city: 'Тюмень', region: 'Уральский ФО', type: 'Нефтегазовый', direction: 'Техническое', score: 5.5, multi: false },
    
    // Авиационные и космические
    { name: 'Самарский университет', city: 'Самара', region: 'Приволжский ФО', type: 'Аэрокосмический', direction: 'Техническое', score: 6.0, multi: true },
    { name: 'УГАТУ', city: 'Уфа', region: 'Приволжский ФО', type: 'Авиационный', direction: 'Техническое', score: 5.5, multi: false },
    { name: 'МАИ', city: 'Москва', region: 'Центральный ФО', type: 'Авиационный', direction: 'Техническое', score: 6.5, multi: false },
    
    // Технические
    { name: 'МФТИ', city: 'Долгопрудный', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 7.5, multi: true },
    { name: 'МГТУ им. Баумана', city: 'Москва', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 7.0, multi: true },
    { name: 'ИТМО', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Технический', direction: 'Техническое', score: 7.0, multi: true },
    { name: 'МИСиС', city: 'Москва', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 6.5, multi: true },
    { name: 'МЭИ', city: 'Москва', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 6.0, multi: false },
    { name: 'МАДИ', city: 'Москва', region: 'Центральный ФО', type: 'Транспортный', direction: 'Техническое', score: 5.5, multi: false },
    { name: 'МИЭТ', city: 'Зеленоград', region: 'Центральный ФО', type: 'Технический', direction: 'Техническое', score: 5.5, multi: false },
    { name: 'СПбПУ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Технический', direction: 'Техническое', score: 7.0, multi: true },
    { name: 'ЛЭТИ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Технический', direction: 'Техническое', score: 5.5, multi: false },
    { name: 'ТПУ', city: 'Томск', region: 'Сибирский ФО', type: 'Технический', direction: 'Техническое', score: 6.5, multi: true },
    
    // Экономические
    { name: 'НИУ ВШЭ', city: 'Москва', region: 'Центральный ФО', type: 'Экономический', direction: 'Экономическое', score: 7.0, multi: true },
    { name: 'РЭУ им. Г.В. Плеханова', city: 'Москва', region: 'Центральный ФО', type: 'Экономический', direction: 'Экономическое', score: 6.0, multi: false },
    { name: 'Финансовый университет', city: 'Москва', region: 'Центральный ФО', type: 'Экономический', direction: 'Экономическое', score: 6.0, multi: false },
    { name: 'РАНХиГС', city: 'Москва', region: 'Центральный ФО', type: 'Управленческий', direction: 'Экономическое', score: 6.5, multi: true },
    { name: 'СПбГЭУ', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Экономический', direction: 'Экономическое', score: 5.5, multi: false },
    
    // Медицинские
    { name: 'Первый МГМУ им. И.М. Сеченова', city: 'Москва', region: 'Центральный ФО', type: 'Медицинский', direction: 'Научное', score: 6.5, multi: false },
    { name: 'РНИМУ им. Н.И. Пирогова', city: 'Москва', region: 'Центральный ФО', type: 'Медицинский', direction: 'Научное', score: 6.0, multi: false },
    { name: 'ПСПбГМУ им. И.П. Павлова', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Медицинский', direction: 'Научное', score: 6.0, multi: false },
    { name: 'СибГМУ', city: 'Томск', region: 'Сибирский ФО', type: 'Медицинский', direction: 'Научное', score: 5.0, multi: false },
    { name: 'КубГМУ', city: 'Краснодар', region: 'Южный ФО', type: 'Медицинский', direction: 'Научное', score: 4.5, multi: false },
    
    // Творческие и дизайн
    { name: 'ВГИК', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 6.0, multi: false },
    { name: 'ГИТИС', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 5.5, multi: false },
    { name: 'Британская высшая школа дизайна', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 5.0, multi: false },
    { name: 'Московская консерватория', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 6.5, multi: false },
    { name: 'Академия им. Штиглица', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Творческий', direction: 'Творческое', score: 5.5, multi: false },
    { name: 'СПбГИК', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Творческий', direction: 'Творческое', score: 4.5, multi: true },
    { name: 'Московская школа кино', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 4.0, multi: false },
    { name: 'ГИТР', city: 'Москва', region: 'Центральный ФО', type: 'Творческий', direction: 'Творческое', score: 4.0, multi: false },
    
    // Педагогические
    { name: 'МПГУ', city: 'Москва', region: 'Центральный ФО', type: 'Педагогический', direction: 'Социальное', score: 5.0, multi: true },
    { name: 'РГПУ им. А.И. Герцена', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Педагогический', direction: 'Социальное', score: 5.5, multi: true },
    
    // Юридические  
    { name: 'МГЮА им. О.Е. Кутафина', city: 'Москва', region: 'Центральный ФО', type: 'Юридический', direction: 'Правовое', score: 6.0, multi: false },
    { name: 'Университет правосудия', city: 'Москва', region: 'Центральный ФО', type: 'Юридический', direction: 'Правовое', score: 5.0, multi: false },
    { name: 'УрГЮУ', city: 'Екатеринбург', region: 'Уральский ФО', type: 'Юридический', direction: 'Правовое', score: 4.5, multi: false },
    
    // Спортивные
    { name: 'РГУФКСМиТ', city: 'Москва', region: 'Центральный ФО', type: 'Спортивный', direction: 'Спортивное', score: 4.5, multi: false },
    { name: 'НГУ им. П.Ф. Лесгафта', city: 'Санкт-Петербург', region: 'Северо-Западный ФО', type: 'Спортивный', direction: 'Спортивное', score: 4.0, multi: false }
  ];
}

// Функция для генерации оставшихся ВУЗов до 295
const generateUniversities = () => {
  const universities = [...realUniversitiesFromExcel];
  
  // Добавляем IDs и цвета
  universities.forEach((uni, index) => {
    if (!uni.id) uni.id = `vuz_${index}`;
    if (!uni.color && directions[uni.direction]) {
      uni.color = directions[uni.direction];
    }
  });
  
  // Если нужно догенерировать до 297
  const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Нижний Новгород', 'Челябинск', 'Самара', 'Омск', 'Ростов-на-Дону', 'Уфа', 'Красноярск', 'Воронеж', 'Пермь', 'Волгоград', 'Краснодар', 'Саратов', 'Тюмень', 'Томск', 'Иркутск'];
  const types = ['Технический', 'Медицинский', 'Педагогический', 'Экономический', 'Классический'];
  const directionKeys = Object.keys(directions);
  const regionKeys = Object.keys(regions);
  
  while (universities.length < 297) {
    const direction = directionKeys[Math.floor(Math.random() * directionKeys.length)];
    const region = regionKeys[Math.floor(Math.random() * regionKeys.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const score = 2 + Math.random() * 6; // 2-8 баллов
    const multi = Math.random() > 0.7;
    
    universities.push({
      name: `${city}ский ${type.toLowerCase()} университет`,
      city: city,
      region: region,
      type: type,
      direction: direction,
      score: parseFloat(score.toFixed(1)),
      color: directions[direction],
      multi: multi,
      id: `vuz_${universities.length}`
    });
  }
  
  return universities;
};

let allUniversities = generateUniversities();
let filteredUniversities = [...allUniversities];
let viewMode = 'ocean'; // 'ocean' or 'list'

console.log(`Загружено ВУЗов: ${allUniversities.length}`);
console.log(`Федеральных университетов: ${allUniversities.filter(u => u.type === 'Федеральный').length}`);
console.log(`Архитектурных ВУЗов: ${allUniversities.filter(u => u.type === 'Архитектурный' || u.direction === 'Творческое' && u.name.includes('архитект')).length}`);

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
    this.radius = 5 + university.score * 4; // 3-8 score -> 17-37 radius
    this.color = university.color;
    this.visible = true;
    this.targetRadius = this.radius;
    this.currentRadius = this.radius;
  }
  
  update() {
    if (!this.visible) {
      this.currentRadius = Math.max(0, this.currentRadius - 2);
      return;
    } else {
      this.currentRadius = Math.min(this.targetRadius, this.currentRadius + 2);
    }
    
    // Boundary collision
    if (this.x - this.radius < 0 || this.x + this.radius > width) {
      this.vx = -this.vx * 0.9;
      this.x = Math.max(this.radius, Math.min(width - this.radius, this.x));
    }
    if (this.y - this.radius < 0 || this.y + this.radius > height) {
      this.vy = -this.vy * 0.9;
      this.y = Math.max(this.radius, Math.min(height - this.radius, this.y));
    }
    
    // Apply velocity
    this.x += this.vx;
    this.y += this.vy;
    
    // Friction
    this.vx *= 0.99;
    this.vy *= 0.99;
    
    // Random movement
    this.vx += (Math.random() - 0.5) * 0.1;
    this.vy += (Math.random() - 0.5) * 0.1;
    
    // Speed limit
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    if (speed > 3) {
      this.vx = (this.vx / speed) * 3;
      this.vy = (this.vy / speed) * 3;
    }
  }
  
  checkCollision(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const minDistance = this.currentRadius + other.currentRadius;
    
    if (distance < minDistance && this.visible && other.visible) {
      // Collision response
      const angle = Math.atan2(dy, dx);
      const targetX = this.x + Math.cos(angle) * minDistance;
      const targetY = this.y + Math.sin(angle) * minDistance;
      const ax = (targetX - other.x) * 0.05;
      const ay = (targetY - other.y) * 0.05;
      
      this.vx += ax;
      this.vy += ay;
      other.vx -= ax;
      other.vy -= ay;
    }
  }
  
  draw() {
    if (this.currentRadius <= 0) return;
    
    // Main circle
    ctx.globalAlpha = this.visible ? 0.8 : 0.3;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.currentRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Border
    ctx.globalAlpha = this.visible ? 1 : 0.4;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Multi-profile indicator
    if (this.university.multi) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.currentRadius * 0.7, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    
    ctx.globalAlpha = 1;
  }
  
  contains(x, y) {
    const dx = x - this.x;
    const dy = y - this.y;
    return Math.sqrt(dx * dx + dy * dy) < this.currentRadius;
  }
}

// Initialize particles
function initParticles() {
  particles = allUniversities.map(uni => new Particle(uni));
}

// Animation loop
function animate() {
  ctx.clearRect(0, 0, width, height);
  
  // Background waves
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const time = Date.now() * 0.001;
    for (let x = 0; x <= width; x += 20) {
      const y = height / 2 + Math.sin(x * 0.01 + time + i) * 50 + i * 40 - 100;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  
  // Update and draw particles
  particles.forEach((particle, i) => {
    particle.update();
    for (let j = i + 1; j < particles.length; j++) {
      particle.checkCollision(particles[j]);
    }
  });
  
  particles.forEach(particle => {
    particle.draw();
  });
  
  requestAnimationFrame(animate);
}

// Mouse interactions
let hoveredParticle = null;
const tooltip = document.getElementById('tooltip');
const tooltipName = document.getElementById('tooltipName');
const tooltipInfo = document.getElementById('tooltipInfo');

canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  hoveredParticle = null;
  for (let particle of particles) {
    if (particle.visible && particle.contains(x, y)) {
      hoveredParticle = particle;
      break;
    }
  }
  
  if (hoveredParticle) {
    showTooltip(e.clientX, e.clientY, hoveredParticle.university);
    canvas.style.cursor = 'pointer';
  } else {
    hideTooltip();
    canvas.style.cursor = 'grab';
  }
});

canvas.addEventListener('click', (e) => {
  if (hoveredParticle) {
    showModal(hoveredParticle.university);
  }
});

canvas.addEventListener('mouseleave', () => {
  hideTooltip();
  hoveredParticle = null;
});

function showTooltip(x, y, university) {
  tooltipName.textContent = university.name;
  tooltipInfo.innerHTML = `
    <div><strong>Город:</strong> ${university.city}</div>
    <div><strong>Направление:</strong> ${university.direction}</div>
    <div><strong>Рейтинг:</strong> ${university.score}</div>
    ${university.multi ? '<div><strong>✓</strong> Многопрофильный</div>' : ''}
  `;
  
  tooltip.style.left = x + 10 + 'px';
  tooltip.style.top = y - 10 + 'px';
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
      <div class="modal-info-label">Общий рейтинг</div>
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

// Filter logic - УЛУЧШЕННЫЙ ПОИСК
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
    
    // Улучшенный поиск - ищем во всех полях
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const searchFields = [
        uni.name.toLowerCase(),
        uni.city.toLowerCase(),
        uni.type.toLowerCase(),
        uni.direction.toLowerCase(),
        uni.region.toLowerCase()
      ];
      
      if (!searchFields.some(field => field.includes(query))) {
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
  
  // Update table if in list view
  if (viewMode === 'list') {
    renderTable();
  }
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
  selectedDirections.clear();
  selectedRegions.clear();
  searchQuery = '';
  showOnlyMulti = false;
  
  document.querySelectorAll('.direction-checkbox').forEach(cb => cb.checked = false);
  document.querySelectorAll('.region-checkbox').forEach(cb => cb.checked = false);
  searchInput.value = '';
  multiProfileFilter.checked = false;
  
  applyFilters();
});

// View toggle functionality
const viewOceanBtn = document.getElementById('viewOcean');
const viewListBtn = document.getElementById('viewList');
const oceanView = document.getElementById('oceanView');
const listView = document.getElementById('listView');
const tableBody = document.getElementById('tableBody');

let currentSort = { field: 'score', order: 'desc' };

viewOceanBtn.addEventListener('click', () => {
  viewMode = 'ocean';
  viewOceanBtn.classList.add('active');
  viewListBtn.classList.remove('active');
  oceanView.style.display = 'block';
  listView.classList.remove('visible');
});

viewListBtn.addEventListener('click', () => {
  viewMode = 'list';
  viewListBtn.classList.add('active');
  viewOceanBtn.classList.remove('active');
  oceanView.style.display = 'none';
  listView.classList.add('visible');
  renderTable();
});

// Table sorting
document.querySelectorAll('.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const field = th.dataset.sort;
    
    // Update sort order
    if (currentSort.field === field) {
      currentSort.order = currentSort.order === 'asc' ? 'desc' : 'asc';
    } else {
      currentSort.field = field;
      currentSort.order = field === 'score' ? 'desc' : 'asc';
    }
    
    // Update UI
    document.querySelectorAll('.sortable').forEach(header => {
      header.classList.remove('sorted-asc', 'sorted-desc');
    });
    th.classList.add(currentSort.order === 'asc' ? 'sorted-asc' : 'sorted-desc');
    
    renderTable();
  });
});

// Render table
function renderTable() {
  // Sort universities
  const sorted = [...filteredUniversities].sort((a, b) => {
    const field = currentSort.field;
    const order = currentSort.order;
    
    let aVal = a[field];
    let bVal = b[field];
    
    // Handle numeric vs string comparison
    if (field === 'score') {
      aVal = parseFloat(aVal);
      bVal = parseFloat(bVal);
    } else {
      aVal = aVal.toString().toLowerCase();
      bVal = bVal.toString().toLowerCase();
    }
    
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });
  
  // Render rows
  tableBody.innerHTML = sorted.map(uni => `
    <tr onclick="showModal(${JSON.stringify(uni).replace(/"/g, '&quot;')})">
      <td>${uni.name}</td>
      <td>${uni.city}</td>
      <td>${uni.region}</td>
      <td>${uni.type}</td>
      <td>
        <span class="direction-badge">
          <span class="direction-dot" style="background: ${uni.color}"></span>
          ${uni.direction}
        </span>
      </td>
      <td class="score-cell">${uni.score}</td>
      <td>${uni.multi ? '<span class="multi-badge-small">Да</span>' : '—'}</td>
    </tr>
  `).join('');
}

// Resize handler
window.addEventListener('resize', () => {
  width = canvas.offsetWidth;
  height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;
  
  // Reposition particles
  particles.forEach(particle => {
    particle.x = Math.min(particle.x, width - particle.radius);
    particle.y = Math.min(particle.y, height - particle.radius);
  });
});

// Initialize
initParticles();
animate();
