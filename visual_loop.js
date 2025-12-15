document.addEventListener('DOMContentLoaded', () => {
    // --- VISUAL LOOP: AUTOMATED SEQUENCER ---

    // Elements
    const studentNode = document.querySelector('.student-node');
    const parentNode = document.querySelector('.parent-node');
    const schoolNode = document.querySelector('.school-node');
    const hatNode = document.querySelector('.hat-node');
    const trajectoryPath = document.getElementById('trajectory-path');
    const universe = document.querySelector('.universe');
    const bgNodes = document.querySelectorAll('.bg-node');

    // State
    let activeScenario = 'idle';

    // Start Loop
    startLoop();

    function startLoop() {
        console.log("Starting Loop Sequence");

        let cycleTime = 30000; // 30 seconds total cycle

        runSequence();
        setInterval(runSequence, cycleTime);
    }

    function runSequence() {
        console.log("Sequence Start (0s)");

        // 0s: Reset & Student
        resetState();
        activateScenario('student');

        // 5s: Parent
        setTimeout(() => {
            console.log("Parent (5s)");
            activateScenario('parent');
        }, 5000);

        // 10s: School
        setTimeout(() => {
            console.log("School (10s)");
            activateScenario('school');
        }, 10000);

        // 15s: Hat (Landing & Highlights)
        setTimeout(() => {
            console.log("Hat (15s)");
            triggerHatPhase();
        }, 15000);

        // 20s: Component Alignment (The Path)
        setTimeout(() => {
            console.log("Path Alignment (20s)");
            triggerAlignmentPhase();
        }, 20000);

        // 25s: Constellation (Finale)
        setTimeout(() => {
            console.log("Constellation (25s)");
            triggerConstellationPhase();
        }, 25000);
    }

    // --- SCENARIO HELPERS ---

    function activateScenario(type) {
        // Reset effects local to actors if switching between them, 
        // but for loop we want cumulative flow? 
        // Prompt says "Student 5s, Parent 5s...". Usually this implies switching focus.
        // Let's reset previous actor highlights but keep actor visible.

        // Resetting 'jumping' or 'impulse' from previous step
        studentNode.classList.remove('jumping', 'pushed-by-parent', 'pushed-by-school');
        parentNode.classList.remove('impulse-active', 'dimmed');
        schoolNode.classList.remove('impulse-active', 'dimmed');

        // Clear BG highlights from previous step
        bgNodes.forEach(n => n.classList.remove('highlight-active', 'global-dim', 'lit-lev-2'));

        switch (type) {
            case 'student':
                studentNode.classList.add('jumping');
                highlightNodes(['phys-ed', 'robotics', 'guitar']);
                dimNonTargets(['phys-ed', 'robotics', 'guitar']);
                break;

            case 'parent':
                parentNode.classList.add('impulse-active');
                studentNode.classList.add('pushed-by-parent');
                highlightNodes(['guitar', 'gnesinka', 'music-school', 'musician']);
                // Dim student previous?
                dimNonTargets(['guitar', 'gnesinka', 'music-school', 'musician', 'phys-ed']);
                break;

            case 'school':
                schoolNode.classList.add('impulse-active');
                parentNode.classList.add('dimmed');
                studentNode.classList.add('pushed-by-school');
                highlightNodes(['phys-ed', 'russian', 'physics', 'math']);
                dimNonTargets(['phys-ed', 'russian', 'physics', 'math']);
                break;
        }
    }

    // --- HAT PHASES (Broken down for sequencer) ---

    // Hat Target List
    const careerTargets = [
        'school',        // 1. School (Start Star)
        'phys-ed', 'guitar', 'robotics',
        'math', 'physics',
        'solid-state-phys',
        'bauman', 'physicist',
        'rosatom'        // Last.
    ];

    function triggerHatPhase() {
        // Reset previous scenario effects
        studentNode.classList.remove('jumping', 'pushed-by-parent', 'pushed-by-school');
        parentNode.classList.remove('impulse-active', 'dimmed');
        schoolNode.classList.remove('impulse-active', 'dimmed');
        parentNode.style.opacity = 0.3; // Manual dim for focus
        schoolNode.style.opacity = 0.3;

        // Fly Hat
        hatNode.classList.add('transformed');

        // Land logic
        setTimeout(() => {
            const studentRect = studentNode.getBoundingClientRect();
            // studentNode.offsetLeft matches visual center
            const targetLeft = studentNode.offsetLeft;
            const targetTop = studentNode.offsetTop;

            hatNode.style.setProperty('left', `${targetLeft}px`, 'important');
            hatNode.style.setProperty('top', `${targetTop - 50}px`, 'important');
            hatNode.classList.add('worn');

            // Highlight Career Nodes
            highlightNodes(careerTargets);
            dimNonTargets(careerTargets);

        }, 600);
    }

    function triggerAlignmentPhase() {
        alignNodesToTrajectory(careerTargets);
        moveSupportBehindStudent();
    }

    function triggerConstellationPhase() {
        turnToConstellation(careerTargets);
    }

    function resetState() {
        console.log("Resetting State");

        // Reset Actors
        studentNode.classList.remove('jumping', 'pushed-by-parent', 'pushed-by-school');
        studentNode.style.transform = ''; // Clear custom transforms

        parentNode.classList.remove('impulse-active', 'dimmed');
        parentNode.style.left = ''; parentNode.style.top = ''; parentNode.style.opacity = '';

        schoolNode.classList.remove('impulse-active', 'dimmed');
        schoolNode.style.left = ''; schoolNode.style.top = ''; schoolNode.style.opacity = '';

        // Reset Hat
        hatNode.classList.remove('transformed', 'worn');
        hatNode.style.left = ''; hatNode.style.top = ''; // Reset to CSS default

        // Reset Universe
        universe.classList.remove('starry-night');

        // Reset Nodes
        bgNodes.forEach(n => {
            n.classList.remove('highlight-active', 'global-dim', 'lit-lev-2', 'star-node', 'brightest');
            n.style.transform = '';
            n.style.left = '';
            n.style.top = '';
            n.style.transition = ''; // clear overriding transition
        });

        // Reset Trajectory
        trajectoryPath.setAttribute('d', '');
        document.querySelector('.trajectory-layer').classList.remove('trajectory-active');
        trajectoryPath.setAttribute('stroke', 'rgba(212, 255, 63, 0.6)'); // Reset color
    }

    // --- HELPER LOGIC (Copied & Adapted) ---

    function highlightNodes(ids) {
        ids.forEach(id => {
            const n = document.querySelector(`[data-id="${id}"]`);
            if (n) {
                n.classList.remove('global-dim');
                n.classList.add('highlight-active');
            }
        });
    }

    function dimNonTargets(activeIds) {
        const activeSet = new Set(activeIds);
        bgNodes.forEach(n => {
            if (!activeSet.has(n.dataset.id)) {
                n.classList.remove('highlight-active');
                n.classList.add('global-dim');
            }
        });
    }

    function moveSupportBehindStudent() {
        const sx = studentNode.offsetLeft;
        const sy = studentNode.offsetTop;
        const offX = -80;
        const offY = 80;

        // Parent
        parentNode.style.transition = "all 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
        parentNode.style.left = `${sx + offX}px`;
        parentNode.style.top = `${sy + offY}px`;
        parentNode.style.opacity = 1;
    }

    function alignNodesToTrajectory(nodeIds) {
        const startX = studentNode.offsetLeft;
        const startY = studentNode.offsetTop;
        const endX = window.innerWidth * 0.90;
        const endY = window.innerHeight * 0.15;

        // Logical Order (must match targets effectively)
        // We use the full careerTargets list here as it covers everything including school
        const logicalOrder = [
            'school',
            'phys-ed', 'guitar', 'robotics',
            'math', 'physics',
            'solid-state-phys',
            'bauman', 'physicist',
            'rosatom'
        ];

        const waveOffsets = [20, -40, 40, -20, 50, 0, -60, 30, -20, 0];
        const count = logicalOrder.length;
        const totalDX = endX - startX;
        const totalDY = endY - startY;

        let pathD = `M ${startX} ${startY}`;

        logicalOrder.forEach((id, index) => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (!node) return;

            const t = (index + 1) / (count + 0.5);
            let lx = startX + totalDX * t;
            let ly = startY + totalDY * t;
            ly += waveOffsets[index] || 0;

            node.style.transition = "all 2.0s cubic-bezier(0.34, 1.56, 0.64, 1)";
            node.style.left = `${lx}px`;
            node.style.top = `${ly}px`;
            node.style.transform = `translate(-50%, -50%) scale(1.5)`;

            pathD += ` L ${lx} ${ly}`;
        });

        if (trajectoryPath) {
            trajectoryPath.setAttribute('d', pathD);
            document.querySelector('.trajectory-layer').classList.add('trajectory-active');
        }
    }

    function turnToConstellation(nodeIds) {
        universe.classList.add('starry-night');
        nodeIds.forEach(id => {
            const n = document.querySelector(`[data-id="${id}"]`);
            if (n) {
                n.classList.add('star-node');
                if (id === 'rosatom') n.classList.add('brightest');
            }
        });
        trajectoryPath.setAttribute('stroke', 'rgba(255, 255, 255, 0.3)');
    }

});
