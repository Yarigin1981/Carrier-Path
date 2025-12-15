document.addEventListener('DOMContentLoaded', () => {
    // --- Shared Logic from Stage 1 (Simplified for Demo) ---
    // In a real app, we'd import this, but for the prototype file, we'll keep the essentials
    // and extend with Hat logic.

    // Elements
    const studentNode = document.querySelector('.student-node');
    const hatNode = document.querySelector('.hat-node');
    const trajectoryPath = document.getElementById('trajectory-path');
    const skolkovoNode = document.querySelector('[data-id="skolkovo-gym"]');
    const mguNode = document.querySelector('[data-id="mgu"]'); // Example Uni target
    const resetBtn = document.getElementById('reset-btn');

    // State
    let isHatActive = false;

    // Listeners
    hatNode.addEventListener('click', handleHatClick);
    resetBtn.addEventListener('click', () => location.reload()); // Simple reset for demo

    function handleHatClick() {
        if (isHatActive) return;
        isHatActive = true;

        // 1. Transform to Hat
        hatNode.classList.add('transformed');

        // 2. Wait, then fly to Student
        setTimeout(() => {
            hatNode.classList.add('worn');

            // 3. After landing, Show Trajectory & Highlight Path
            setTimeout(() => {
                showTrajectory();
            }, 1000); // Wait for flight (0.8s transition)

        }, 600);
    }

    function showTrajectory() {
        // Calculate coords for line: Student -> Skolkovo -> Uni
        // Student is fixed at 25%, 50%
        // Skolkovo is at 10%, 10% (CSS --x, --y)
        // MGU is at 60%, 30%

        // We need pixel values for SVG
        const w = window.innerWidth;
        const h = window.innerHeight;

        const startX = w * 0.25;
        const startY = h * 0.5;

        // Skolkovo pos (roughly matching CSS --x: 10%, --y: 10%)
        const midX = w * 0.10;
        const midY = h * 0.10;

        // MGU pos (roughly matching CSS --x: 60%, --y: 30%)
        const endX = w * 0.60;
        const endY = h * 0.30;

        // Draw Curve
        // M = Move to Start
        // Q = Quadratic Bezier to Mid
        // T = Continue smooth to End? Or just Line? 
        // Let's draw Student -> Skolkovo -> Uni as polyline or curve

        const pathD = `M ${startX} ${startY} L ${midX} ${midY} L ${endX} ${endY}`;

        trajectoryPath.setAttribute('d', pathD);
        document.querySelector('.trajectory-layer').classList.add('trajectory-active');

        // Highlight Nodes
        if (skolkovoNode) skolkovoNode.classList.add('target-highlight');
        if (mguNode) mguNode.classList.add('target-highlight');

        // Maybe light up subjects too?
        document.querySelector('[data-id="physics"]').classList.add('target-highlight');
        document.querySelector('[data-id="math"]').classList.add('target-highlight');
    }

    // --- Keep Basic Stage 1 Physics for Student (Optional context) ---
    // Just to keep the student alive
    studentNode.classList.add('pulsing');

    // Background nodes hover effect
    document.querySelectorAll('.bg-node').forEach(n => {
        n.addEventListener('mouseenter', () => {
            // CSS handles hover scale
        });
    });

});
