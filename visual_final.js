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

                // Move Support Behind Student (Parent & School)
                moveSupportBehindStudent();

            }, 2500);

            // 4. Final Transformation (Constellation)
            setTimeout(() => {
                turnToConstellation(careerTargets);
            }, 5000); // Wait for alignment to finish (2.5s + 1.5s transit = 4s. 5s is safe)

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

    function moveSupportBehindStudent() {
        // Parent goes Behind-Left (Support)
        const sx = studentNode.offsetLeft;
        const sy = studentNode.offsetTop;

        const offX = -80; // Left
        const offY = 80;  // Down

        // Parent
        parentNode.style.transition = "all 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
        parentNode.style.left = `${sx + offX}px`;
        parentNode.style.top = `${sy + offY}px`;
        parentNode.classList.remove('impulse-active', 'dimmed');
        parentNode.style.opacity = 1;

        // School is NO LONGER here. It participates in the Star Trajectory.
    }

    function alignNodesToTrajectory(nodeIds) {
        // Sequence: Student -> School(Start Star) -> Nodes -> Rosatom(End Star)
        // Constellation shape: "Big Dipper / Wavy / Wide"

        const startX = studentNode.offsetLeft;
        const startY = studentNode.offsetTop;

        const endX = window.innerWidth * 0.90;
        const endY = window.innerHeight * 0.15; // Slightly lower than very top to allow wave

        // Add School to the START of the chain
        // Original careerTargets did NOT include school, so we need to add it manually or assume nodeIds has it?
        // CareerTargets in handleHatClick usually has 'math', 'physics' etc. but logic below uses a hardcoded list 'logicalOrder'.
        // We must update the hardcoded list.

        // Wavy Offsets (Y-axis deviation from the diagonal line)
        // 0 -> School (Front Right of Student)
        const logicalOrder = [
            'school',        // 1. School (Start Star)
            'phys-ed',
            'guitar',
            'robotics',
            'math',
            'physics',
            'solid-state-phys',
            'bauman',
            'physicist',
            'rosatom'        // Last.
        ];

        // Offsets to create "Constellation Shape" (Zig-zag / Wide)
        // Values are perpendicular pixels roughly (or just Y offset)
        const waveOffsets = [
            20,   // School (Down a bit)
            -40,  // Phys Ed (Up)
            40,   // Guitar (Down wide)
            -20,  // Robotics (Up)
            50,   // Math (Down deep)
            0,    // Physics (On line)
            -60,  // Solid State (High Up)
            30,   // Bauman (Down)
            -20,  // Physicist
            0     // Rosatom (Anchor)
        ];

        const count = logicalOrder.length;
        const totalDX = endX - startX;
        const totalDY = endY - startY;

        let pathD = `M ${startX} ${startY}`;

        logicalOrder.forEach((id, index) => {
            const node = document.querySelector(`[data-id="${id}"]`);
            if (!node) return;

            // Normalize progress
            // We want School to be close to Student, Rosatom at End.
            // Let School be at t=0.15
            const t = (index + 1) / (count + 0.5); // Spread them out

            // Linear position
            let lx = startX + totalDX * t;
            let ly = startY + totalDY * t;

            // Apply Wave
            // We need perpendicular vector or just Y offset? 
            // Requests says "directed but not straight".
            // Let's just add Y offset for simplicity/robustness.
            ly += waveOffsets[index] || 0;

            // Move Node
            node.style.transition = "all 2.0s cubic-bezier(0.34, 1.56, 0.64, 1)"; // Slower, more majestic
            node.style.left = `${lx}px`;
            node.style.top = `${ly}px`;

            // School needs to scale too?
            // .star-node resets scale to 1.0 but .highlight-active sets 2.0.
            // visual_final.css .star-node has !important on scale(1.0).
            // We want stars to be visible. Let's force scale here.
            node.style.transform = `translate(-50%, -50%) scale(1.5)`;

            // Add to Path
            pathD += ` L ${lx} ${ly}`;

            // Special handling if we want to ensure School is styled correctly as a "Star" later
        });

        // Draw Line
        if (trajectoryPath) {
            trajectoryPath.setAttribute('d', pathD);
            document.querySelector('.trajectory-layer').classList.add('trajectory-active');
        }
    }

    function turnToConstellation(nodeIds) {
        // Need to add 'school' to the list of stars if it wasn't passed in nodeIds
        // nodeIds comes from handleHatClick targets.
        // We should add 'school' to that list or just handle it here.

        const extendedList = ['school', ...nodeIds];

        // 1. Darken Universe
        universe.classList.add('starry-night');

        // 2. Transform Nodes to Stars
        extendedList.forEach(id => {
            const n = document.querySelector(`[data-id="${id}"]`);
            if (n) {
                n.classList.add('star-node');
                if (id === 'rosatom') n.classList.add('brightest');
            }
        });

        trajectoryPath.setAttribute('stroke', 'rgba(255, 255, 255, 0.3)');
    }

});
