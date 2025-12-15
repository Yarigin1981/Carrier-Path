document.addEventListener('DOMContentLoaded', () => {
    // --- STAGE 5 LOGIC: NARRATIVE SCENARIOS ---

    // Elements
    const studentNode = document.querySelector('.student-node');
    const parentNode = document.querySelector('.parent-node');
    const schoolNode = document.querySelector('.school-node');
    const hatNode = document.querySelector('.hat-node');
    const trajectoryPath = document.getElementById('trajectory-path');
    const universe = document.querySelector('.universe');

    // Background Nodes (All mapped by ID)
    const bgNodes = document.querySelectorAll('.bg-node');
    const resetBtn = document.getElementById('reset-btn');

    // State
    let activeScenario = 'idle'; // 'student', 'parent', 'school', 'hat'
    let isHatActive = false;

    // Listeners
    studentNode.addEventListener('click', () => activateScenario('student'));
    parentNode.addEventListener('click', () => activateScenario('parent'));
    schoolNode.addEventListener('click', () => activateScenario('school'));
    hatNode.addEventListener('click', handleHatClick); // Special handler
    resetBtn.addEventListener('click', () => location.reload());

    // --- SCENARIO MANAGEMENT ---

    function activateScenario(type) {
        if (activeScenario === type) return; // Already active

        // Reset previous state effects
        resetState();
        activeScenario = type;

        console.log(`Activating Scenario: ${type}`);

        switch (type) {
            case 'student':
                runStudentScenario();
                break;
            case 'parent':
                runParentScenario();
                break;
            case 'school':
                runSchoolScenario();
                break;
        }
    }

    function resetState() {
        // Clear all animations and highlights
        studentNode.classList.remove('jumping', 'pushed-by-parent', 'pushed-by-school');
        parentNode.classList.remove('impulse-active', 'dimmed', 'parent-pushing');
        schoolNode.classList.remove('impulse-active', 'dimmed');

        // Clear updates on all bg nodes
        bgNodes.forEach(n => {
            n.classList.remove('highlight-active', 'global-dim', 'lit-lev-2');
            n.style.transform = ''; // Clear custom transforms (trajectory)
            n.style.left = '';
            n.style.top = '';
        });

        // Reset trajectory
        trajectoryPath.setAttribute('d', '');
        document.querySelector('.trajectory-layer').classList.remove('trajectory-active');
    }

    // --- SCENARIO 1: STUDENT (Impulsive Child) ---
    function runStudentScenario() {
        // 1. Animation: Jump logic
        studentNode.classList.add('jumping');

        // 2. Highlights (Level 4, 2x scale) - Phys Ed, Robotics, Guitar
        const targets = ['phys-ed', 'robotics', 'guitar'];
        highlightNodes(targets);

        // Dim others? Optionally dim everyone else to emphasize
        dimNonTargets(targets);
    }

    // --- SCENARIO 2: PARENT (Pushing) ---
    function runParentScenario() {
        // 1. Animation: Parent flies and springs
        parentNode.classList.add('impulse-active'); // CSS handles position & animation

        // 2. Student Interaction: Stops jumping (handled by reset), gets pushed?
        // Prompt says: "Student stops jumping... his balls dim to level 2"
        // Let's manually push him a bit to show impact
        studentNode.classList.add('pushed-by-parent');

        // 3. Highlights: Guitar, Gnesinka, Music School, Musician
        const targets = ['guitar', 'gnesinka', 'music-school', 'musician'];
        highlightNodes(targets);

        // Previous student highlights should dim to Level 2 (just a class)
        // Let's find previous student targets
        const studentTargets = ['phys-ed', 'robotics']; // Guitar is in new set, so it stays bright
        studentTargets.forEach(id => {
            const n = document.querySelector(`[data-id="${id}"]`);
            if (n) n.classList.add('lit-lev-2');
        });

        dimNonTargets([...targets, ...studentTargets]);
    }

    // --- SCENARIO 3: SCHOOL (Pushing) ---
    function runSchoolScenario() {
        // 1. Animation: School flies and springs
        schoolNode.classList.add('impulse-active');

        // 2. Parent Dims
        parentNode.classList.add('dimmed');

        // 3. Student Interaction
        studentNode.classList.add('pushed-by-school');

        // 3. Highlights: Phys Ed, Russian, Physics, Math
        const targets = ['phys-ed', 'russian', 'physics', 'math'];
        highlightNodes(targets);

        dimNonTargets(targets);
    }

    // --- SCENARIO 4: HAT (Career Guidance) ---
    function handleHatClick(e) {
        e.stopPropagation();
        if (isHatActive) return;

        // Don't fully reset state, we want to build upon the chaos? 
        // Actually prompt implies a sequence, maybe we reset highlights to show the path clearly.
        resetState();
        isHatActive = true;
        activeScenario = 'hat';

        // 1. Transform & Fly
        hatNode.classList.add('transformed');

        setTimeout(() => {
            // Land on Student (Dynamic High Precision Logic)
            const studentRect = studentNode.getBoundingClientRect();
            // studentNode.offsetLeft matches the visual center thanks to translate(-50%, -50%)
            // We use style.left/top for positioning hat
            const targetLeft = studentNode.offsetLeft;
            const targetTop = studentNode.offsetTop;

            hatNode.style.setProperty('left', `${targetLeft}px`, 'important');
            hatNode.style.setProperty('top', `${targetTop - 50}px`, 'important'); // 50px offset up
            hatNode.classList.add('worn');

            // 2. Highlight Career Path Nodes
            const careerTargets = [
                'robotics', 'phys-ed', 'guitar', // Interests
                'math', 'physics', // School
                'solid-state-phys', // Extra
                'bauman', // Uni
                'physicist', // Specialty
                'rosatom' // Employer
            ];
            highlightNodes(careerTargets);
            dimNonTargets(careerTargets);

            // 3. Trajectory Alignment (The "Line Up")
            setTimeout(() => {
                alignNodesToTrajectory(careerTargets);
            }, 2500);

        }, 600);
    }

    // --- HELPER FUNCTIONS ---

    function highlightNodes(ids) {
        ids.forEach(id => {
            const n = document.querySelector(`[data-id="${id}"]`);
            if (n) n.classList.add('highlight-active');
        });
    }

    function dimNonTargets(activeIds) {
        const activeSet = new Set(activeIds);
        bgNodes.forEach(n => {
            if (!activeSet.has(n.dataset.id)) {
                n.classList.remove('highlight-active');
                n.classList.add('global-dim');
            } else {
                n.classList.remove('global-dim');
            }
        });
    }

    function alignNodesToTrajectory(nodeIds) {
        // We want to move these nodes into a nice line/curve starting from Student
        // Sequence: Student(Start) -> Nodes -> End

        // Student pos
        const startX = studentNode.offsetLeft;
        const startY = studentNode.offsetTop;

        // End point? Let's make a diagonal line up-right or just a long curve
        // Or spiral? Let's do a simple diagonal line going Up-Right for success.

        // Define path step
        const stepX = 60;
        const stepY = -40; // Going up

        // Ordered sequence mapping (Logical flow)
        // Interests -> School -> Extra -> Uni -> Specialty -> Employer
        const logicalOrder = [
            'phys-ed', 'guitar', 'robotics', // Base
            'math', 'physics', // School
            'solid-state-phys', // Advanced
            'bauman', // Uni
            'physicist', // Specialty
            'rosatom' // Employer
        ];

        // SVG Path construction
        let pathD = `M ${startX} ${startY}`;
        let currentX = startX;
        let currentY = startY;

        logicalOrder.forEach((id, index) => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (!node) return;

            // Calculate new position
            // Let's add some randomness or curve? No, "Straight line" or "Structure" is the metaphor.
            // Let's make it a nice s-curve or straight diagonal.
            // Diagonal:
            const newX = startX + (index + 1) * 80;
            const newY = startY + (index + 1) * -50 + (Math.sin(index) * 20); // Slight wave

            // Move Node
            // We need to override the CSS variable transforms or top/left keyframes
            // Best way: set top/left directly and ensure transform is just translate(-50%, -50%)
            // Our .highlight-active sets transform scale(2). We need to preserve that.

            node.style.transition = "all 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
            node.style.left = `${newX}px`;
            node.style.top = `${newY}px`;
            // Keep the scale(2) from highlight-active
            node.style.transform = `translate(-50%, -50%) scale(2.0)`;

            // Add to Path
            pathD += ` L ${newX} ${newY}`;

            currentX = newX;
            currentY = newY;
        });

        // Draw Line
        if (trajectoryPath) {
            trajectoryPath.setAttribute('d', pathD);
            document.querySelector('.trajectory-layer').classList.add('trajectory-active');
        }
    }

});
