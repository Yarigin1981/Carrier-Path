/**
 * CAREER ECOSYSTEM v4 - Ocean Theme + Impulse Physics
 * Родитель/Школа подлетают к ученику и толкают его, передавая импульс
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ========== ELEMENTS ==========
    const universe = document.getElementById('universe');
    const starsLayer = document.getElementById('starsLayer');
    const studentNode = document.querySelector('.student-node');
    const parentNode = document.querySelector('.parent-node');
    const schoolNode = document.querySelector('.school-node');
    const hatNode = document.querySelector('.hat-node');
    const trajectoryPath = document.getElementById('trajectory-path');
    const constellationLines = document.getElementById('constellation-lines');
    const resetBtn = document.getElementById('reset-btn');
    const legend = document.getElementById('legend');
    
    // ========== STATE ==========
    let currentMode = null;
    let isHatActive = false;
    let trajectoryNodes = [];
    
    // ========== NODE MAPPINGS ==========
    const STUDENT_NODES = ['fizkultura', 'robotics', 'guitar'];
    const PARENT_NODES = ['guitar', 'gnesinki', 'music-school', 'musician'];
    const SCHOOL_NODES = ['fizkultura', 'russian', 'physics', 'math'];
    
    const HAT_NODES = [
        'fizkultura', 'robotics', 'guitar', 'math', 'physics',
        'solid-physics', 'bauman', 'physicist', 'rosatom'
    ];
    
    const TRAJECTORY_ORDER = ['subject', 'extra-edu', 'university', 'specialty', 'employer'];
    
    // Изогнутая форма созвездия
    const CONSTELLATION_OFFSETS = [
        { x: 0, y: 0 }, { x: 2, y: -3 }, { x: -1, y: 2 }, { x: 3, y: -2 },
        { x: -2, y: 4 }, { x: 1, y: -1 }, { x: -3, y: 3 }, { x: 2, y: -4 },
        { x: -1, y: 2 }, { x: 0, y: 0 }
    ];
    
    // ========== GENERATE STARS ==========
    function generateStars(count = 400) {
        starsLayer.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            const size = Math.random() * 2 + 1;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.animationDuration = `${2 + Math.random() * 2}s`;
            starsLayer.appendChild(star);
        }
    }
    generateStars(400);
    
    // ========== EVENT LISTENERS ==========
    studentNode.addEventListener('click', () => handleMainActorClick('student'));
    parentNode.addEventListener('click', () => handleMainActorClick('parent'));
    schoolNode.addEventListener('click', () => handleMainActorClick('school'));
    hatNode.addEventListener('click', handleHatClick);
    resetBtn.addEventListener('click', () => location.reload());
    
    // ========== MAIN ACTOR CLICK HANDLER ==========
    function handleMainActorClick(actor) {
        if (isHatActive) return;
        
        if (currentMode === actor) {
            resetToIdle();
            return;
        }
        
        currentMode = actor;
        clearAllHighlights();
        clearAllAnimations();
        
        if (actor === 'student') activateStudentMode();
        else if (actor === 'parent') activateParentMode();
        else if (actor === 'school') activateSchoolMode();
    }
    
    // ========== STUDENT MODE ==========
    // Ученик прыгает сам по себе
    function activateStudentMode() {
        studentNode.classList.add('jumping');
        studentNode.classList.remove('passive', 'being-pushed');
        
        parentNode.classList.add('passive');
        parentNode.classList.remove('approaching', 'pushing');
        
        schoolNode.classList.add('passive');
        schoolNode.classList.remove('approaching', 'pushing');
        
        STUDENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) node.classList.add('lit-lev-4');
        });
    }
    
    // ========== PARENT MODE ==========
    // Родитель подлетает к ученику и толкает его
    function activateParentMode() {
        // Ученик перестаёт прыгать
        studentNode.classList.remove('jumping');
        
        // Школа пассивна
        schoolNode.classList.add('passive');
        schoolNode.classList.remove('approaching', 'pushing');
        
        // Притухаем шарики ученика
        STUDENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) {
                node.classList.remove('lit-lev-4');
                node.classList.add('lit-lev-2');
            }
        });
        
        // ФАЗА 1: Родитель подлетает
        parentNode.classList.remove('passive');
        parentNode.classList.add('approaching');
        
        // ФАЗА 2: Через 0.8с начинает толкать + ученик получает импульс
        setTimeout(() => {
            parentNode.classList.remove('approaching');
            parentNode.classList.add('pushing');
            
            // Ученик получает импульс
            studentNode.classList.add('being-pushed');
            
            // Шарики родителя загораются
            PARENT_NODES.forEach(id => {
                const node = document.querySelector(`[data-id="${id}"]`);
                if (node) {
                    node.classList.remove('lit-lev-2');
                    node.classList.add('lit-lev-4');
                }
            });
        }, 800);
    }
    
    // ========== SCHOOL MODE ==========
    // Школа подлетает и толкает ученика
    function activateSchoolMode() {
        // Ученик перестаёт прыгать
        studentNode.classList.remove('jumping', 'being-pushed');
        
        // Родитель отходит и притухает
        parentNode.classList.remove('approaching', 'pushing');
        parentNode.classList.add('passive');
        
        // Притухаем шарики ученика и родителя
        STUDENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) {
                node.classList.remove('lit-lev-4');
                node.classList.add('lit-lev-2');
            }
        });
        
        PARENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) {
                node.classList.remove('lit-lev-4');
                node.classList.add('lit-lev-2');
            }
        });
        
        // ФАЗА 1: Школа подлетает
        schoolNode.classList.remove('passive');
        schoolNode.classList.add('approaching');
        
        // ФАЗА 2: Через 0.8с начинает толкать
        setTimeout(() => {
            schoolNode.classList.remove('approaching');
            schoolNode.classList.add('pushing');
            
            // Ученик получает импульс
            studentNode.classList.add('being-pushed');
            
            // Шарики школы загораются
            SCHOOL_NODES.forEach(id => {
                const node = document.querySelector(`[data-id="${id}"]`);
                if (node) {
                    node.classList.remove('lit-lev-2');
                    node.classList.add('lit-lev-4');
                }
            });
        }, 800);
    }
    
    // ========== HAT MODE ==========
    function handleHatClick(e) {
        e.stopPropagation();
        if (isHatActive) return;
        
        isHatActive = true;
        currentMode = 'hat';
        
        clearAllHighlights();
        clearAllAnimations();
        
        studentNode.classList.add('passive');
        parentNode.classList.add('passive');
        schoolNode.classList.add('passive');
        
        hatNode.classList.add('transformed');
        
        setTimeout(() => {
            hatNode.classList.add('worn');
            
            setTimeout(() => {
                HAT_NODES.forEach(id => {
                    const node = document.querySelector(`[data-id="${id}"]`);
                    if (node) node.classList.add('lit-lev-4');
                });
                
                setTimeout(() => {
                    buildTrajectory();
                }, 2500);
                
            }, 800);
        }, 600);
    }
    
    // ========== BUILD TRAJECTORY ==========
    function buildTrajectory() {
        const highlightedNodes = HAT_NODES.map(id => document.querySelector(`[data-id="${id}"]`)).filter(n => n);
        
        const nodesByType = { 'subject': [], 'extra-edu': [], 'university': [], 'specialty': [], 'employer': [] };
        
        highlightedNodes.forEach(node => {
            if (node.classList.contains('subject')) nodesByType['subject'].push(node);
            else if (node.classList.contains('extra-edu')) nodesByType['extra-edu'].push(node);
            else if (node.classList.contains('university')) nodesByType['university'].push(node);
            else if (node.classList.contains('specialty')) nodesByType['specialty'].push(node);
            else if (node.classList.contains('employer')) nodesByType['employer'].push(node);
        });
        
        const sortedNodes = [];
        TRAJECTORY_ORDER.forEach(type => sortedNodes.push(...nodesByType[type]));
        trajectoryNodes = sortedNodes;
        
        const startX = 12, startY = 75, endX = 88, endY = 15;
        
        // Родитель СЛЕВА за учеником
        parentNode.style.left = `${startX - 8}%`;
        parentNode.style.top = `${startY + 2}%`;
        parentNode.classList.remove('passive');
        parentNode.classList.add('trajectory-support');
        
        // Ученик
        studentNode.style.left = `${startX - 3}%`;
        studentNode.style.top = `${startY}%`;
        studentNode.classList.remove('passive');
        studentNode.classList.add('trajectory-support');
        
        // Школа СПРАВА - первая в ряду
        schoolNode.style.left = `${startX + 3}%`;
        schoolNode.style.top = `${startY - 5}%`;
        schoolNode.classList.remove('passive');
        schoolNode.classList.add('trajectory-support');
        
        const totalNodes = sortedNodes.length;
        const stepX = (endX - startX - 5) / totalNodes;
        const stepY = (endY - startY + 5) / totalNodes;
        
        sortedNodes.forEach((node, index) => {
            const baseX = startX + 8 + (stepX * (index + 1));
            const baseY = startY - 8 + (stepY * (index + 1));
            const offset = CONSTELLATION_OFFSETS[index + 1] || { x: 0, y: 0 };
            
            node.classList.add('trajectory-aligned');
            node.style.left = `${baseX + offset.x}%`;
            node.style.top = `${baseY + offset.y}%`;
        });
        
        setTimeout(() => {
            drawTrajectoryLine(sortedNodes);
            setTimeout(() => transformToConstellation(sortedNodes), 3000);
        }, 1600);
    }
    
    function drawTrajectoryLine(nodes) {
        if (!trajectoryPath || nodes.length < 2) return;
        
        const parentRect = parentNode.getBoundingClientRect();
        const studentRect = studentNode.getBoundingClientRect();
        const schoolRect = schoolNode.getBoundingClientRect();
        
        let pathD = `M ${parentRect.left + parentRect.width/2} ${parentRect.top + parentRect.height/2}`;
        pathD += ` L ${studentRect.left + studentRect.width/2} ${studentRect.top + studentRect.height/2}`;
        pathD += ` L ${schoolRect.left + schoolRect.width/2} ${schoolRect.top + schoolRect.height/2}`;
        
        nodes.forEach(node => {
            const rect = node.getBoundingClientRect();
            pathD += ` L ${rect.left + rect.width/2} ${rect.top + rect.height/2}`;
        });
        
        trajectoryPath.setAttribute('d', pathD);
        document.querySelector('.trajectory-layer').classList.add('trajectory-active');
    }
    
    // ========== CONSTELLATION ==========
    function transformToConstellation(nodes) {
        universe.classList.add('starry-night');
        if (legend) legend.style.opacity = '0';
        
        [parentNode, studentNode, schoolNode].forEach(n => n.classList.add('constellation-star'));
        
        nodes.forEach(node => {
            node.classList.add('constellation-star');
            if (node.dataset.id === 'rosatom') node.classList.add('brightest-star');
        });
        
        setTimeout(() => {
            drawConstellationLines(nodes);
            addConstellationLabel();
            
            // Через 1 секунду - вспышка звезды ученика
            setTimeout(() => {
                studentNode.classList.add('star-flash');
            }, 1000);
            
        }, 1500);
    }
    
    function drawConstellationLines(nodes) {
        constellationLines.innerHTML = '';
        const allStars = [parentNode, studentNode, schoolNode, ...nodes];
        
        for (let i = 0; i < allStars.length - 1; i++) {
            drawLine(allStars[i], allStars[i + 1], 1);
        }
        
        if (nodes.length > 3) {
            drawLine(studentNode, nodes[1], 0.3);
            drawLine(schoolNode, nodes[2], 0.3);
        }
    }
    
    function drawLine(star1, star2, opacity = 1) {
        const rect1 = star1.getBoundingClientRect();
        const rect2 = star2.getBoundingClientRect();
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', rect1.left + rect1.width / 2);
        line.setAttribute('y1', rect1.top + rect1.height / 2);
        line.setAttribute('x2', rect2.left + rect2.width / 2);
        line.setAttribute('y2', rect2.top + rect2.height / 2);
        line.classList.add('constellation-line');
        line.style.opacity = opacity;
        constellationLines.appendChild(line);
    }
    
    function addConstellationLabel() {
        let label = document.querySelector('.constellation-label');
        if (!label) {
            label = document.createElement('div');
            label.className = 'constellation-label';
            label.textContent = '✨ Созвездие Карьеры ✨';
            document.body.appendChild(label);
        }
    }
    
    // ========== UTILITY ==========
    function clearAllHighlights() {
        document.querySelectorAll('.bg-node').forEach(node => {
            node.classList.remove('lit-lev-2', 'lit-lev-3', 'lit-lev-4', 'trajectory-aligned', 'constellation-star', 'brightest-star');
            node.style.removeProperty('left');
            node.style.removeProperty('top');
        });
        
        if (trajectoryPath) trajectoryPath.setAttribute('d', '');
        document.querySelector('.trajectory-layer')?.classList.remove('trajectory-active');
        if (constellationLines) constellationLines.innerHTML = '';
        universe.classList.remove('starry-night');
        
        const label = document.querySelector('.constellation-label');
        if (label) label.remove();
    }
    
    function clearAllAnimations() {
        studentNode.classList.remove('jumping', 'passive', 'being-pushed', 'trajectory-support', 'constellation-star', 'star-flash');
        studentNode.style.removeProperty('left');
        studentNode.style.removeProperty('top');
        
        parentNode.classList.remove('approaching', 'pushing', 'passive', 'trajectory-support', 'constellation-star');
        parentNode.style.removeProperty('left');
        parentNode.style.removeProperty('top');
        
        schoolNode.classList.remove('approaching', 'pushing', 'passive', 'trajectory-support', 'constellation-star');
        schoolNode.style.removeProperty('left');
        schoolNode.style.removeProperty('top');
    }
    
    function resetToIdle() {
        currentMode = null;
        clearAllHighlights();
        clearAllAnimations();
        if (legend) legend.style.opacity = '1';
    }
    
    // ========== HOVER ==========
    document.querySelectorAll('.bg-node').forEach(node => {
        node.addEventListener('mouseenter', () => {
            if (!node.classList.contains('lit-lev-4') && 
                !node.classList.contains('trajectory-aligned') &&
                !node.classList.contains('constellation-star')) {
                node.style.opacity = '0.6';
                node.style.transform = `translate(-50%, -50%) scale(${parseFloat(getComputedStyle(node).getPropertyValue('--s') || 1) * 1.3})`;
            }
        });
        
        node.addEventListener('mouseleave', () => {
            if (!node.classList.contains('lit-lev-4') && 
                !node.classList.contains('trajectory-aligned') &&
                !node.classList.contains('constellation-star')) {
                node.style.opacity = '';
                node.style.transform = '';
            }
        });
    });
    
    console.log('🌊 Career Ecosystem v4 - Ocean Theme');
    console.log('⚡ Impulse Physics: approach → push → передача импульса');
});
