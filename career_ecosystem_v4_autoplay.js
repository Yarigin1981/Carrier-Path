/**
 * CAREER ECOSYSTEM v4 - AUTO PLAY
 * Ocean Theme + Impulse Physics
 * Цикл: Ученик 5с -> Родитель 5с -> Школа 5с -> Шляпа 5с -> Путь 5с -> Созвездие 5с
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
    const legend = document.getElementById('legend');
    
    // ========== TIMING ==========
    const PHASE_DURATION = 5000;
    
    // ========== NODE MAPPINGS ==========
    const STUDENT_NODES = ['fizkultura', 'robotics', 'guitar'];
    const PARENT_NODES = ['guitar', 'gnesinki', 'music-school', 'musician'];
    const SCHOOL_NODES = ['fizkultura', 'russian', 'physics', 'math'];
    const HAT_NODES = ['fizkultura', 'robotics', 'guitar', 'math', 'physics', 'solid-physics', 'bauman', 'physicist', 'rosatom'];
    const TRAJECTORY_ORDER = ['subject', 'extra-edu', 'university', 'specialty', 'employer'];
    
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
    
    // ========== STATUS INDICATOR ==========
    function createStatusIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'phase-indicator';
        indicator.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.6);
            color: rgba(255,255,255,0.8);
            padding: 15px 30px;
            border-radius: 25px;
            font-size: 18px;
            font-weight: 500;
            z-index: 9999;
            transition: all 0.5s ease;
            border: 1px solid rgba(255,255,255,0.15);
        `;
        document.body.appendChild(indicator);
        return indicator;
    }
    
    const phaseIndicator = createStatusIndicator();
    
    function updatePhaseIndicator(text, color = '#fff') {
        phaseIndicator.textContent = text;
        phaseIndicator.style.borderColor = color + '40';
        phaseIndicator.style.boxShadow = `0 0 20px ${color}30`;
    }
    
    // ========== RESET ==========
    function resetAll() {
        document.querySelectorAll('.bg-node').forEach(node => {
            node.classList.remove('lit-lev-2', 'lit-lev-3', 'lit-lev-4', 'trajectory-aligned', 'constellation-star', 'brightest-star');
            node.style.removeProperty('left');
            node.style.removeProperty('top');
        });
        
        if (trajectoryPath) trajectoryPath.setAttribute('d', '');
        document.querySelector('.trajectory-layer')?.classList.remove('trajectory-active');
        if (constellationLines) constellationLines.innerHTML = '';
        universe.classList.remove('starry-night');
        
        [studentNode, parentNode, schoolNode].forEach(node => {
            node.classList.remove('jumping', 'passive', 'being-pushed', 'approaching', 'pushing', 'trajectory-support', 'constellation-star', 'star-flash');
            node.style.removeProperty('left');
            node.style.removeProperty('top');
        });
        
        hatNode.classList.remove('transformed', 'worn');
        hatNode.style.removeProperty('left');
        hatNode.style.removeProperty('top');
        
        if (legend) legend.style.opacity = '1';
        
        const label = document.querySelector('.constellation-label');
        if (label) label.remove();
    }
    
    // ========== PHASE 1: STUDENT ==========
    function phaseStudent() {
        updatePhaseIndicator('👦 Ученик прыгает', '#D4FF3F');
        
        studentNode.classList.add('jumping');
        parentNode.classList.add('passive');
        schoolNode.classList.add('passive');
        
        STUDENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) node.classList.add('lit-lev-4');
        });
    }
    
    // ========== PHASE 2: PARENT ==========
    function phaseParent() {
        updatePhaseIndicator('👨‍👩‍👧 Родители подлетают и прыгают вместе', '#5BA3A8');
        
        studentNode.classList.remove('jumping');
        schoolNode.classList.add('passive');
        
        STUDENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) {
                node.classList.remove('lit-lev-4');
                node.classList.add('lit-lev-2');
            }
        });
        
        // Подлетает
        parentNode.classList.remove('passive');
        parentNode.classList.add('approaching');
        
        // Через 0.8с начинают прыгать вместе
        setTimeout(() => {
            parentNode.classList.remove('approaching');
            parentNode.classList.add('pushing');
            studentNode.classList.add('being-pushed');
            
            PARENT_NODES.forEach(id => {
                const node = document.querySelector(`[data-id="${id}"]`);
                if (node) {
                    node.classList.remove('lit-lev-2');
                    node.classList.add('lit-lev-4');
                }
            });
        }, 800);
    }
    
    // ========== PHASE 3: SCHOOL ==========
    function phaseSchool() {
        updatePhaseIndicator('🏫 Школа подлетает и прыгает вместе', '#8A9A9A');
        
        studentNode.classList.remove('being-pushed');
        parentNode.classList.remove('pushing');
        parentNode.classList.add('passive');
        
        PARENT_NODES.forEach(id => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (node) {
                node.classList.remove('lit-lev-4');
                node.classList.add('lit-lev-2');
            }
        });
        
        // Подлетает
        schoolNode.classList.remove('passive');
        schoolNode.classList.add('approaching');
        
        // Прыгают вместе
        setTimeout(() => {
            schoolNode.classList.remove('approaching');
            schoolNode.classList.add('pushing');
            studentNode.classList.add('being-pushed');
            
            SCHOOL_NODES.forEach(id => {
                const node = document.querySelector(`[data-id="${id}"]`);
                if (node) {
                    node.classList.remove('lit-lev-2');
                    node.classList.add('lit-lev-4');
                }
            });
        }, 800);
    }
    
    // ========== PHASE 4: HAT ==========
    function phaseHat() {
        updatePhaseIndicator('🎓 Профориентация', '#A66CFF');
        
        document.querySelectorAll('.bg-node').forEach(node => {
            node.classList.remove('lit-lev-2', 'lit-lev-3', 'lit-lev-4');
        });
        
        studentNode.classList.remove('being-pushed');
        studentNode.classList.add('passive');
        parentNode.classList.remove('pushing');
        parentNode.classList.add('passive');
        schoolNode.classList.remove('pushing');
        schoolNode.classList.add('passive');
        
        hatNode.classList.add('transformed');
        
        setTimeout(() => {
            hatNode.classList.add('worn');
            
            setTimeout(() => {
                HAT_NODES.forEach(id => {
                    const node = document.querySelector(`[data-id="${id}"]`);
                    if (node) node.classList.add('lit-lev-4');
                });
            }, 800);
        }, 600);
    }
    
    // ========== PHASE 5: TRAJECTORY ==========
    function phaseTrajectory() {
        updatePhaseIndicator('🚀 Карьерный путь', '#FF7043');
        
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
        
        const startX = 12, startY = 75, endX = 88, endY = 15;
        
        // Родитель слева за учеником
        parentNode.style.left = `${startX - 8}%`;
        parentNode.style.top = `${startY + 2}%`;
        parentNode.classList.remove('passive');
        parentNode.classList.add('trajectory-support');
        
        // Ученик
        studentNode.style.left = `${startX - 3}%`;
        studentNode.style.top = `${startY}%`;
        studentNode.classList.remove('passive');
        studentNode.classList.add('trajectory-support');
        
        // Школа справа - первая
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
            const parentRect = parentNode.getBoundingClientRect();
            const studentRect = studentNode.getBoundingClientRect();
            const schoolRect = schoolNode.getBoundingClientRect();
            
            let pathD = `M ${parentRect.left + parentRect.width/2} ${parentRect.top + parentRect.height/2}`;
            pathD += ` L ${studentRect.left + studentRect.width/2} ${studentRect.top + studentRect.height/2}`;
            pathD += ` L ${schoolRect.left + schoolRect.width/2} ${schoolRect.top + schoolRect.height/2}`;
            
            sortedNodes.forEach(node => {
                const rect = node.getBoundingClientRect();
                pathD += ` L ${rect.left + rect.width/2} ${rect.top + rect.height/2}`;
            });
            
            trajectoryPath.setAttribute('d', pathD);
            document.querySelector('.trajectory-layer').classList.add('trajectory-active');
        }, 1000);
        
        window.trajectoryNodes = sortedNodes;
    }
    
    // ========== PHASE 6: CONSTELLATION ==========
    function phaseConstellation() {
        updatePhaseIndicator('✨ Созвездие Карьеры', '#FFD54F');
        
        universe.classList.add('starry-night');
        if (legend) legend.style.opacity = '0';
        
        [parentNode, studentNode, schoolNode].forEach(n => n.classList.add('constellation-star'));
        
        const nodes = window.trajectoryNodes || [];
        nodes.forEach(node => {
            node.classList.add('constellation-star');
            if (node.dataset.id === 'rosatom') node.classList.add('brightest-star');
        });
        
        setTimeout(() => {
            constellationLines.innerHTML = '';
            const allStars = [parentNode, studentNode, schoolNode, ...nodes];
            
            for (let i = 0; i < allStars.length - 1; i++) {
                const rect1 = allStars[i].getBoundingClientRect();
                const rect2 = allStars[i + 1].getBoundingClientRect();
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', rect1.left + rect1.width / 2);
                line.setAttribute('y1', rect1.top + rect1.height / 2);
                line.setAttribute('x2', rect2.left + rect2.width / 2);
                line.setAttribute('y2', rect2.top + rect2.height / 2);
                line.classList.add('constellation-line');
                constellationLines.appendChild(line);
            }
            
            let label = document.querySelector('.constellation-label');
            if (!label) {
                label = document.createElement('div');
                label.className = 'constellation-label';
                label.textContent = '✨ Созвездие Карьеры ✨';
                document.body.appendChild(label);
            }
            
            // Через 1 секунду - вспышка звезды ученика
            setTimeout(() => {
                studentNode.classList.add('star-flash');
            }, 1000);
            
        }, 1000);
    }
    
    // ========== ANIMATION LOOP ==========
    const phases = [
        { fn: phaseStudent, name: 'student' },
        { fn: phaseParent, name: 'parent' },
        { fn: phaseSchool, name: 'school' },
        { fn: phaseHat, name: 'hat' },
        { fn: phaseTrajectory, name: 'trajectory' },
        { fn: phaseConstellation, name: 'constellation' }
    ];
    
    let currentPhase = 0;
    
    function runPhase() {
        if (currentPhase === 0) resetAll();
        phases[currentPhase].fn();
        currentPhase = (currentPhase + 1) % phases.length;
        setTimeout(runPhase, PHASE_DURATION);
    }
    
    console.log('🎬 Career Ecosystem v4 AUTO-PLAY');
    console.log('🌊 Ocean Theme + ⚡ Impulse Physics');
    
    setTimeout(runPhase, 1000);
});
