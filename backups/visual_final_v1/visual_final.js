document.addEventListener('DOMContentLoaded', () => {
    // --- STAGE 1 LOGIC: VOTING & PHYSICS ---

    const nodes = document.querySelectorAll('.node');
    const resetBtn = document.getElementById('reset-btn');

    // State
    const MAX_SELECTED = 5;
    let activeNodes = new Set();

    // Main Elements
    const studentNode = document.querySelector('.student-node');
    const parentNode = document.querySelector('.parent-node');
    const schoolNode = document.querySelector('.school-node');

    // Demo Targets (All mapped by ID now)
    const demoTargets = document.querySelectorAll('.demo-target');

    // Voting Configuration (Who votes for what)
    // Keys are Main Actor IDs, Values are Arrays of Target IDs
    // Voting Configuration (Who votes for what)
    // Keys are Main Actor IDs, Values are Arrays of Target IDs
    const VOTES = {
        'student': ['football', 'robots'], // Only Football and Robots as requested
        'parent': ['yandex', 'sber', 'mgu', 'hse', 'letovo', 'phystech', 'physics'], // ROI focused + Overlaps
        'school': ['math', 'physics', 'chemistry', 'mgu'] // Academics + Uni connection
    };

    // Initialize
    nodes.forEach(node => {
        // Only attach generic handler if it's NOT the Hat (Hat has its own specific handler below)
        if (!node.classList.contains('hat-node')) {
            node.addEventListener('click', () => handleNodeClick(node));
        }
    });

    resetBtn.addEventListener('click', resetAll);

    function handleNodeClick(node) {
        let id = node.dataset.id;
        if (!id) return; // Ignore non-id nodes

        // Main Actors Logic
        if (['student', 'parent', 'school'].includes(id)) {
            if (activeNodes.has(id)) {
                activeNodes.delete(id);
                node.classList.remove('active');
            } else {
                if (activeNodes.size >= MAX_SELECTED) return;
                activeNodes.add(id);
                node.classList.add('active');
            }
            updateVisuals(id, activeNodes.has(id));
        } else {
            // Background node clicks could just toggle themselves as "Active" (Level 2)
            node.classList.toggle('active');
        }
    }

    function updateVisuals(lastChangedId, isAdded) {
        const hasStudent = activeNodes.has('student');
        const hasParent = activeNodes.has('parent');
        const hasSchool = activeNodes.has('school');

        // 1. Calculate Votes for every demo target
        let voteCounts = {}; // { nodeId: count }

        // Init counts
        demoTargets.forEach(n => {
            if (n.dataset.id) voteCounts[n.dataset.id] = 0;
        });

        // Tally votes from active main actors
        activeNodes.forEach(actorId => {
            if (VOTES[actorId]) {
                VOTES[actorId].forEach(targetId => {
                    if (voteCounts[targetId] !== undefined) {
                        voteCounts[targetId]++;
                    }
                });
            }
        });

        // 2. Apply Brightness Levels
        demoTargets.forEach(n => {
            const id = n.dataset.id;
            const count = voteCounts[id] || 0;

            // Remove old levels
            n.classList.remove('lit-lev-2', 'lit-lev-3', 'lit-lev-4', 'lit-lev-5');

            // NOTE: We do NOT remove target-highlight here to avoid conflict with Hat logic
            // But if we wanted Voting to Override Hat, we would. 
            // Better: Let target-highlight be separate class handled by C CSS specificity (it uses !important)

            if (count > 0) {
                // Formula: Level = Count + 1 (Base Level is 1)
                // So 1 vote -> Level 2. 2 votes -> Level 3.
                let level = count + 1;
                if (level > 5) level = 5; // Cap at 5

                n.classList.add(`lit-lev-${level}`);
            }
        });

        // 3. Main Actor Effects (Pulse, Physics)

        // Student Pulse
        if (hasStudent) studentNode.classList.add('pulsing');
        else studentNode.classList.remove('pulsing');

        // Parent Physics (Move to Student)
        if (hasParent && hasStudent) {
            parentNode.classList.add('paired-with-student');
            studentNode.classList.add('pushed-by-parent');
        } else {
            parentNode.classList.remove('paired-with-student');
            studentNode.classList.remove('pushed-by-parent');
        }

        // School Physics (Move to Student)
        if (hasSchool && hasStudent) {
            schoolNode.classList.add('paired-with-student');
            studentNode.classList.add('pushed-by-school');
        } else {
            schoolNode.classList.remove('paired-with-student');
            studentNode.classList.remove('pushed-by-school');
        }
    }

    function resetAll() {
        location.reload(); // Simple reload to clear everything including Hat state
    }


    // --- STAGE 4 LOGIC: HAT & TRAJECTORY ---

    const hatNode = document.querySelector('.hat-node');
    const trajectoryPath = document.getElementById('trajectory-path');
    const skolkovoNode = document.querySelector('[data-id="skolkovo-gym"]');
    const mguNode = document.querySelector('[data-id="mgu"]'); // Example Uni target

    let isHatActive = false;

    if (hatNode) {
        hatNode.addEventListener('click', handleHatClick);
    }

    function handleHatClick(e) {
        e.stopPropagation(); // prevent other click handlers

        if (isHatActive) return;
        isHatActive = true;

        // 1. Transform to Hat
        hatNode.classList.add('transformed');

        // 2. Wait, then fly to Student
        setTimeout(() => {
            // Calculate EXACT current position of the student (center)
            const studentRect = studentNode.getBoundingClientRect();
            // We need to account for the fact that hatNode is absolutely positioned relative to the parent (.universe)
            // Assuming .universe matches window or we can use offsetLeft/Top if student is direct child. 
            // Both are direct children of .universe.

            // However, studentNode might be transformed (translate(-50%, -50%)). 
            // offsetLeft gives the position of the top-left corner (ignoring transform for layout, but we need visual center).
            // Actually, studentNode uses `left: X%`, `top: Y%` and `translate(-50%, -50%)`.
            // So `studentNode.offsetLeft` is the X% point. `studentNode.offsetTop` is the Y% point.
            // If we use those, we target the center anchor of the student.

            // Let's rely on computed styles to get the exact pixel values of the student's anchor point (left/top)
            // But wait, if we want to visually land ON the student, we should arguably target the visual center.
            // studentNode.offsetLeft is exactly that center point because of the translate(-50%, -50%).

            const targetLeft = studentNode.offsetLeft;
            const targetTop = studentNode.offsetTop;

            // Apply these to the hat
            // We need to override the CSS !important rule for .worn or set it here.
            // To reliably override `left: 25% !important` in CSS, we need inline `!important`.

            hatNode.style.setProperty('left', `${targetLeft}px`, 'important');
            // Adjust top slightly so hat sits ON HEAD, not in center of face. 
            // Student size is 120px. Radius 60px. Hat should be maybe 60px higher?
            // Actually, let's target center for now and let the CSS `rotate` and `scale` handle the visual offset if needed?
            // The original .worn had top: 44% vs student top: 50%. A 6% diff.
            // 6% of height... let's say ~40-50px. 
            // Let's try `targetTop - 40` px.

            hatNode.style.setProperty('top', `${targetTop - 40}px`, 'important');

            hatNode.classList.add('worn');

            // 3. After landing, Show Trajectory & Highlight Path
            setTimeout(() => {
                showTrajectory();
            }, 1000); // Wait for flight (0.8s transition)

        }, 600);
    }

    function showTrajectory() {
        // Calculate coords for line: Student -> Skolkovo -> Uni

        // We need exact current position of Student because physics might have moved it!
        // So we use getBoundingClientRect

        const studentRect = studentNode.getBoundingClientRect();
        const startX = studentRect.left + studentRect.width / 2;
        const startY = studentRect.top + studentRect.height / 2;

        // Skolkovo coords (approx hardcoded or dynamic?)
        // Let's use getBoundingClientRect if node usually exists
        let midX, midY, endX, endY;

        if (skolkovoNode) {
            const r = skolkovoNode.getBoundingClientRect();
            midX = r.left + r.width / 2;
            midY = r.top + r.height / 2;
        } else {
            midX = window.innerWidth * 0.10;
            midY = window.innerHeight * 0.10;
        }

        if (mguNode) {
            const r = mguNode.getBoundingClientRect();
            endX = r.left + r.width / 2;
            endY = r.top + r.height / 2;
        } else {
            endX = window.innerWidth * 0.60;
            endY = window.innerHeight * 0.30;
        }

        const pathD = `M ${startX} ${startY} L ${midX} ${midY} L ${endX} ${endY}`;

        if (trajectoryPath) {
            trajectoryPath.setAttribute('d', pathD);
            document.querySelector('.trajectory-layer').classList.add('trajectory-active');
        }

        // Highlight Nodes
        if (skolkovoNode) skolkovoNode.classList.add('target-highlight');
        if (mguNode) mguNode.classList.add('target-highlight');

        // Maybe light up subjects too?
        const phys = document.querySelector('[data-id="physics"]');
        const math = document.querySelector('[data-id="math"]');
        if (phys) phys.classList.add('target-highlight');
        if (math) math.classList.add('target-highlight');
    }

});
