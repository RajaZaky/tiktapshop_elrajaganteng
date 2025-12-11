/*
    script.js
    - Keeps the existing form submit handler (if present)
    - Adds neon/orb decorative elements and a lightweight parallax/tilt interaction
*/

const scriptURL = "https://script.google.com/macros/s/AKfycbz7HgRwO94Gw_k5hNKYHGXAcjxGGjGzsyx9_drJNm62SEBiJniPWT1LHkVMgIvWunVzeQ/exec";

// --- Form submit (keeps existing behavior if the form exists) ---
const form = document.getElementById("formPendaftaran");
if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const data = {
            nama: document.getElementById("nama").value,
            program: document.getElementById("program").value,
            nik: document.getElementById("nik").value,
            alamat: document.getElementById("alamat").value,
            whatsapp: document.getElementById("wa").value,
            kelas: document.getElementById("kelas").value
        };

        fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then(() => window.location.href = "success.html")
        .catch(err => alert("Failed to fetch: " + err));
    });
}

// --- Neon orbs & parallax / tilt ---
function createOrbs() {
    const container = document.getElementById('neonLights') || document.querySelector('.neon-lights');
    if (!container) return;
    container.innerHTML = '';

    const defs = [
        {color: 'rgba(0,184,255,0.20)', size: 360, left: '6%', top: '10%'}, // bright blue
        {color: 'rgba(255,106,61,0.22)', size: 420, left: '78%', top: '68%'}, // red-orange
        {color: 'rgba(14, 168, 229, 0.12)', size: 240, left: '50%', top: '20%'}
    ];

    defs.forEach(d => {
        const el = document.createElement('div');
        el.className = 'orb';
        el.style.width = d.size + 'px';
        el.style.height = d.size + 'px';
        el.style.left = d.left;
        el.style.top = d.top;
        el.style.background = `radial-gradient(circle at 30% 30%, ${d.color}, transparent 35%)`;
        container.appendChild(el);
    });
}

function clamp(v, a, b){return Math.max(a, Math.min(b, v));}

function onMove(e){
    const x = e.clientX || (e.touches && e.touches[0].clientX) || window.innerWidth/2;
    const y = e.clientY || (e.touches && e.touches[0].clientY) || window.innerHeight/2;
    const px = (x / window.innerWidth) - 0.5; // -0.5 .. 0.5
    const py = (y / window.innerHeight) - 0.5;

    document.body.style.setProperty('--mx', (px*100 + 50) + '%');
    document.body.style.setProperty('--my', (py*100 + 50) + '%');

    const hero = document.querySelector('.jumbotron');
    if (hero){
        const rx = clamp(-py * 10, -12, 12);
        const ry = clamp(px * 12, -12, 12);
        hero.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    }

    // subtle parallax for orbs
    const orbs = document.querySelectorAll('.neon-lights .orb');
    orbs.forEach((o, i) => {
        const depth = (i + 1) * 6;
        const ox = px * depth * -1;
        const oy = py * depth * -1;
        o.style.transform = `translate(${ox}px, ${oy}px)`;
    });
}

// init
createOrbs();
window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, {passive:true});

// reset hero transform on leave
window.addEventListener('mouseleave', ()=>{const h=document.querySelector('.jumbotron'); if(h) h.style.transform='none'});

