document.addEventListener('DOMContentLoaded', () => {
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
    const VOTES = {
        'student': ['football', 'robots', 'letovo', 'phystech'], // Likes Interests + Schools
        'parent': ['yandex', 'sber', 'mgu', 'hse', 'letovo', 'phystech', 'physics'], // ROI focused + Overlaps
        'school': ['math', 'physics', 'chemistry', 'mgu'] // Academics + Uni connection
    };

    // Initialize
    nodes.forEach(node => {
        node.addEventListener('click', () => handleNodeClick(node));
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
            // But for now, let's keep the system focused on the Trinity effects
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

            // We rely on CSS transition for the Student's "move away" effect
            // We can still bump the Parent for impact effect
            if ((lastChangedId === 'parent' || lastChangedId === 'student') && isAdded) {
                // optional: bump parent? triggerBump(parentNode);
            }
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

    function triggerBump(node) {
        node.classList.remove('bumping');
        void node.offsetWidth; // Reflow
        node.style.setProperty('--tx', '-50%');
        node.style.setProperty('--ty', '-50%');
        node.classList.add('bumping');
    }

    function resetAll() {
        activeNodes.clear();
        nodes.forEach(n => {
            n.classList.remove('active', 'pulsing', 'paired-with-student', 'bumping');
            n.classList.remove('lit-lev-2', 'lit-lev-3', 'lit-lev-4', 'lit-lev-5');
        });
    }
});
