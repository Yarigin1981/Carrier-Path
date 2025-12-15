# Документация: Карта карьерных траекторий
## Интеграция с реальными данными (v2)

### 📁 Структура данных для интеграции:

#### 1. **Подключение базы ВУЗов (297 университетов)**
```javascript
// Импорт из universities_data_9_11_25__v2_.js
const realUniversitiesData = [...]; // 297 ВУЗов

// Фильтрация по локации студента
function filterUniversitiesByLocation(student) {
    return realUniversitiesData.filter(uni => 
        uni.city === student.location || 
        uni.region === "Центральный ФО"
    );
}

// Ранжирование по соответствию профилю
function rankUniversities(student, universities) {
    return universities.map(uni => ({
        ...uni,
        matchScore: calculateMatch(student.preferredDirection, uni.direction)
    })).sort((a, b) => b.matchScore - a.matchScore);
}
```

#### 2. **Подключение базы компаний Сколково (120+ компаний)**
```javascript
// Импорт из skolkovo_expanded_database_100_9_11_25__v2_.json
fetch('skolkovo_expanded_database_100_9_11_25__v2_.json')
    .then(response => response.json())
    .then(data => {
        const companies = extractCompanies(data.companies);
        renderCompaniesOcean(companies);
    });

// Фильтрация по карьерным трекам
function filterCompaniesByCareer(student, companies) {
    return companies.filter(company => 
        company.internships && 
        company.career_tracks.some(track => 
            matchesStudentInterests(track, student.interests)
        )
    );
}
```

### 🔄 Алгоритм построения траектории:

1. **Анализ профиля студента:**
   - Навыки и интересы
   - Достижения и проекты
   - Локация и мобильность
   - Академические результаты

2. **Matching Score для ВУЗов:**
   ```javascript
   function calculateUniversityMatch(student, university) {
       let score = 0;
       
       // Соответствие направления (40%)
       if (student.preferredDirection === university.direction) {
           score += 40;
       }
       
       // Локация (20%)
       if (student.location === university.city) {
           score += 20;
       }
       
       // Рейтинг ВУЗа (20%)
       score += (university.score / 10) * 20;
       
       // Мультидисциплинарность (20%)
       if (university.multi && student.interests.length > 2) {
           score += 20;
       }
       
       return score;
   }
   ```

3. **Matching Score для компаний:**
   ```javascript
   function calculateCompanyMatch(student, company) {
       let score = 0;
       
       // Соответствие сектора интересам (30%)
       if (student.targetSectors.includes(company.cluster)) {
           score += 30;
       }
       
       // Наличие стажировок (25%)
       if (company.internships) {
           score += 25;
       }
       
       // Соответствие технологий навыкам (25%)
       const techMatch = company.tech.filter(tech => 
           student.skills.includes(tech)
       ).length;
       score += (techMatch / company.tech.length) * 25;
       
       // Карьерные треки (20%)
       if (company.career_tracks.some(track => 
           matchesCareerInterests(track, student)
       )) {
           score += 20;
       }
       
       return score;
   }
   ```

### 🎮 Элементы геймификации:

#### Система достижений:
```javascript
const achievements = {
    'explorer': {
        name: 'Исследователь океанов',
        description: 'Изучил более 50 ВУЗов',
        icon: '🔍',
        points: 100
    },
    'networker': {
        name: 'Нетворкер',
        description: 'Установил связи с 10 компаниями',
        icon: '🤝',
        points: 150
    },
    'pathfinder': {
        name: 'Первопроходец',
        description: 'Построил полную траекторию',
        icon: '🗺️',
        points: 200
    }
};
```

#### Прогресс-треккер:
```javascript
class StudentProgress {
    constructor(studentId) {
        this.studentId = studentId;
        this.visitedUniversities = [];
        this.contactedCompanies = [];
        this.completedTests = [];
        this.earnedBadges = [];
    }
    
    calculateCompleteness() {
        const tasks = [
            this.hasProfile(),
            this.hasSkillsAssessment(),
            this.hasCareerGoal(),
            this.hasUniversityShortlist(),
            this.hasCompanyTargets()
        ];
        
        return (tasks.filter(Boolean).length / tasks.length) * 100;
    }
}
```

### 🔗 API endpoints для backend:

```javascript
// Получение рекомендаций
GET /api/recommendations/{studentId}
Response: {
    universities: [...], // Топ-10 рекомендованных ВУЗов
    companies: [...],    // Топ-10 подходящих компаний
    trajectories: [...]  // 3 возможные траектории
}

// Сохранение выбора студента
POST /api/student/{studentId}/preferences
Body: {
    selectedUniversities: [],
    targetCompanies: [],
    preferredTrajectory: {}
}

// Получение статистики
GET /api/analytics/trajectory/{studentId}
Response: {
    viewedUniversities: 45,
    savedCompanies: 12,
    completeness: 75,
    nextSteps: []
}
```

### 📊 Визуализация данных:

#### Тепловая карта интересов:
```javascript
function generateHeatmap(students) {
    const interestsMap = {};
    
    students.forEach(student => {
        student.interests.forEach(interest => {
            interestsMap[interest] = (interestsMap[interest] || 0) + 1;
        });
    });
    
    return createHeatmapVisualization(interestsMap);
}
```

#### Граф связей:
```javascript
class ConnectionGraph {
    constructor() {
        this.nodes = [];  // Студенты, ВУЗы, компании
        this.edges = [];  // Связи между ними
    }
    
    addConnection(from, to, weight) {
        this.edges.push({
            source: from,
            target: to,
            weight: weight,
            type: determineConnectionType(from, to)
        });
    }
    
    visualize() {
        // D3.js или Three.js для 3D визуализации
        return createForceDirectedGraph(this.nodes, this.edges);
    }
}
```

### 🚀 Roadmap развития:

#### Фаза 1 (текущая):
- ✅ Базовая визуализация траекторий
- ✅ 3 демо-профиля студентов
- ✅ Интерактивный выбор
- ✅ Анимированные связи

#### Фаза 2 (следующие 2 недели):
- [ ] Интеграция полной БД ВУЗов (297)
- [ ] Интеграция полной БД компаний (120+)
- [ ] Система фильтров и поиска
- [ ] Сохранение выбора в localStorage

#### Фаза 3 (месяц):
- [ ] Личный кабинет студента
- [ ] Система рекомендаций на ML
- [ ] Интеграция с тестированием
- [ ] Экспорт траектории в PDF

#### Фаза 4 (квартал):
- [ ] Мобильное приложение
- [ ] AR-визуализация траекторий
- [ ] Чат-бот помощник
- [ ] Интеграция с календарем мероприятий

### 💡 Инновационные фичи:

1. **"Машина времени"** - визуализация карьерного пути выпускников
2. **"Компас возможностей"** - AI-рекомендации на основе big data
3. **"Мост в будущее"** - прямая связь с HR компаний
4. **"Океан знаний"** - интеграция с образовательными платформами

### 📱 Адаптивность:

```css
/* Мобильная версия */
@media (max-width: 768px) {
    .trajectory-canvas {
        transform: rotate(90deg);
        /* Вертикальная ориентация */
    }
    
    .ocean-view {
        /* Переключение на список */
        display: list;
    }
}

/* Планшеты */
@media (max-width: 1024px) {
    .students-panel {
        /* Свайп-карусель */
        overflow-x: auto;
        scroll-snap-type: x mandatory;
    }
}
```

### 🔒 Безопасность и приватность:

```javascript
// Шифрование персональных данных
function encryptStudentData(data) {
    return CryptoJS.AES.encrypt(
        JSON.stringify(data), 
        process.env.ENCRYPTION_KEY
    ).toString();
}

// Анонимизация для аналитики
function anonymizeForAnalytics(studentData) {
    return {
        id: generateHash(studentData.id),
        grade: studentData.grade,
        direction: studentData.preferredDirection,
        // Без имени и личных данных
    };
}
```

### 📈 Метрики успеха:

1. **Engagement Rate** - время на платформе
2. **Completion Rate** - завершенные траектории
3. **Match Success** - поступления в рекомендованные ВУЗы
4. **Career Outcomes** - трудоустройство в целевые компании

---

## Контакты для интеграции:

**Backend API**: /api/v2/trajectory/
**WebSocket**: wss://career-path.skolkovo.ru/ws
**CDN ресурсы**: https://cdn.career-path.ru/

## Лицензия:
Проект "Карьерный путь" © 2025 Гимназия Сколково
