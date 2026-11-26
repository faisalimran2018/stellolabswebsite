/**
 * StelloLabs Redesign - High-Performance Controller Script
 * Optimized, Modular, Clean JS
 */

// 1. HUD Live Camera Viewport Feeds
const HUD_FEEDS = {
    vehicle: {
        src: 'images/services/vehicle-detection.gif',
        label: 'CAM-01 // REALTIME_DETECTION_STREAM',
        box1: 'TARGET_VEHICLE #04 [99.4%]',
        box2: 'PEDESTRIAN [98.1%]'
    },
    code: {
        src: 'images/services/ai-code.gif',
        label: 'CAM-02 // NEURAL_CODE_SYNTH_STREAM',
        box1: 'AST_NODE_GENERATOR [99.8%]',
        box2: 'LINTER_VERIFIED [100%]'
    },
    medical: {
        src: 'images/services/dna-helix.gif',
        label: 'CAM-03 // BIOINFORMATICS_HELIX_ANALYSIS',
        box1: 'GENOMIC_SEQUENCE #12 [97.9%]',
        box2: 'MUTATION_SCANNER [99.1%]'
    },
    fabric: {
        src: 'images/computer-vision.png',
        label: 'CAM-04 // INDUSTRIAL_SURFACE_INSPECT',
        box1: 'WEAVE_ANOMALY #01 [96.7%]',
        box2: 'COLOR_TOLERANCE [PASS]'
    }
};

function switchHudCamera(camKey, btn) {
    document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const feed = HUD_FEEDS[camKey];
    if (!feed) return;

    const img = document.getElementById('hud-stream-img');
    const label = document.getElementById('hud-cam-label');
    const box1 = document.getElementById('bbox-tag-1');
    const box2 = document.getElementById('bbox-tag-2');

    if (img) {
        img.style.opacity = '0.3';
        setTimeout(() => {
            img.src = feed.src;
            img.style.opacity = '1';
        }, 120);
    }
    if (label) label.textContent = feed.label;
    if (box1) box1.textContent = feed.box1;
    if (box2) box2.textContent = feed.box2;
}

// 2. Interactive Console Tab Switcher
function switchConsoleTab(panelId, btn) {
    document.querySelectorAll('.console-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.console-panel').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(panelId);
    if (target) target.classList.add('active');
}

// 3. Project Category Filter
function filterProjects(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        card.style.display = (category === 'all' || categories.includes(category)) ? 'flex' : 'none';
    });
}


// 4. Live Speech Transcription Simulation Playground
let isSimulating = false;
function simulateSpeechASR() {
    if (isSimulating) return;
    isSimulating = true;

    const streamBox = document.getElementById('transcript-stream-target');
    const wordCountSpan = document.getElementById('word-count-display');
    const latencyDisplay = document.getElementById('latency-val-display');
    const btn = document.getElementById('btn-speech-sim');
    
    if (!streamBox) return;

    if (btn) btn.textContent = 'Streaming Audio Feed...';
    streamBox.innerHTML = '<span class="transcript-cursor"></span>';

    const words = [
        "Live", "audio", "ingest", "from", "official", "legislative", "chamber", "initiated.",
        "Speaker", "identified:", "Committee", "Chair.",
        "Transcribing", "speech", "stream:", "'The", "hearing", "on", "Autonomous", "Systems,",
        "Computer", "Vision", "governance,", "and", "high-performance", "inference", "is", "now", "in", "session.'",
        "•", "Audio", "clarity:", "99.4%", "•", "Latency:", "138ms", "[TRANSLATION", "PIPELINE", "ACTIVE]"
    ];

    let index = 0;
    const interval = setInterval(() => {
        if (index < words.length) {
            const word = words[index];
            const span = document.createElement('span');
            span.textContent = word + ' ';
            span.style.color = index > 15 ? 'var(--cyan-glow)' : '#E2E8F0';
            
            const cursor = streamBox.querySelector('.transcript-cursor');
            if (cursor) streamBox.insertBefore(span, cursor);

            if (wordCountSpan) wordCountSpan.textContent = (index + 1) * 7;
            if (latencyDisplay) latencyDisplay.textContent = (130 + Math.floor(Math.random() * 20)) + ' ms';
            index++;
        } else {
            clearInterval(interval);
            isSimulating = false;
            if (btn) btn.textContent = '▶ Re-run Live Transcription Simulation';
        }
    }, 110);
}

// 5. Quick-Copy Email with Toast Notification
function copyEmail(email) {
    navigator.clipboard.writeText(email).then(() => {
        let toast = document.getElementById('copy-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'copy-toast';
            toast.className = 'toast-msg';
            toast.innerHTML = '<span>✓</span> Copied ' + email + ' to clipboard!';
            document.body.appendChild(toast);
        }
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2600);
    });
}

// 6. Sticky Bottom Action Bar Scroll Trigger
window.addEventListener('scroll', () => {
    const bar = document.getElementById('sticky-action-bar');
    if (!bar) return;
    if (window.scrollY > 480) {
        bar.classList.add('visible');
    } else {
        bar.classList.remove('visible');
    }
});
