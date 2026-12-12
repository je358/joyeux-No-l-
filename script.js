
const p = new URLSearchParams(location.search);

let nom = (
    p.get("n") ||
    decodeURIComponent(location.hash.slice(1)) ||
    ""
).trim().slice(0, 30);

const zone = document.getElementById("nom");

function afficher(t) {
    zone.innerHTML = "";

    [...t].forEach((c, i) => {
        const s = document.createElement("span");

        s.textContent = c === " " ? "\u00a0" : c;
        s.style.animationDelay = (i * 0.08) + "s";

        zone.appendChild(s);
    });
}

afficher(nom ? "De la part de " + nom : "À toi et ta famille");

// ADRESSE DU SITE
// Remplace cette adresse après la publication sur GitHub Pages.

const SITE_URL = "https://tonsite.netlify.app/";

function base() {
    return location.protocol.startsWith("http")
        ? location.origin + location.pathname
        : SITE_URL;
}

function lien(n) {
    return base() + "?n=" + encodeURIComponent(n);
}

function nomSaisi() {
    return document.getElementById("saisie").value.trim();
}

function nomActuel() {
    return nomSaisi() || nom;
}

const L = document.getElementById("lien");

function montrer(n) {
    L.textContent = lien(n);
    L.style.display = "block";
}

function alerte(t) {
    L.textContent = t;
    L.style.display = "block";

    document.getElementById("saisie").focus();
}

// CRÉER LE LIEN
document.getElementById("creer").onclick = () => {

    const n = nomSaisi();

    if (!n) {
        alerte("Écris d'abord ton prénom");
        return;
    }

    montrer(n);
    afficher("De la part de " + n);
};

// PARTAGE WHATSAPP
document.getElementById("wa").onclick = (e) => {

    e.preventDefault();

    const n = nomActuel();

    if (!n) {
        alerte("Écris d'abord ton prénom");
        return;
    }

    montrer(n);

    const t =
        "🎄 " + n +
        " t'a envoyé un souhait de Noël spécial ! Ouvre vite : " +
        lien(n);

    const url = "https://wa.me/?text=" + encodeURIComponent(t);

    const w = window.open(url, "_blank");

    if (!w) {
        location.href = url;
    }
};

// COPIER LE LIEN
document.getElementById("copier").onclick = (e) => {

    const n = nomActuel();

    if (!n) {
        alerte("Écris d'abord ton prénom");
        return;
    }

    montrer(n);

    const txt = lien(n);
    const b = e.target;

    const ok = () => {
        b.textContent = "Lien copié ✓";
    };

    const secours = () => {

        const z = document.createElement("textarea");

        z.value = txt;
        z.style.position = "fixed";
        z.style.opacity = "0";

        document.body.appendChild(z);
        z.select();

        let r = false;

        try {
            r = document.execCommand("copy");
        } catch (_) {}

        z.remove();

        r
            ? ok()
            : b.textContent =
                "Appuie longuement sur le lien pour le copier";
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(txt).then(ok, secours);
    } else {
        secours();
    }
};

// ANIMATION DE NEIGE
const cv = document.getElementById("neige");
const cx = cv.getContext("2d");

let F = [];

function taille() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    cv.width = innerWidth * dpr;
    cv.height = innerHeight * dpr;

    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";

    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

taille();

addEventListener("resize", taille);

for (let i = 0; i < 90; i++) {
    F.push({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 3 + 1,
        v: Math.random() * 1 + .5
    });
}

function boucle() {

    cx.clearRect(0, 0, innerWidth, innerHeight);

    cx.fillStyle = "rgba(255,255,255,.85)";

    F.forEach(f => {

        f.y += f.v;
        f.x += Math.sin(f.y / 40) * .5;

        if (f.y > innerHeight) {
            f.y = -5;
            f.x = Math.random() * innerWidth;
        }

        cx.beginPath();
        cx.arc(f.x, f.y, f.r, 0, 7);
        cx.fill();
    });

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        requestAnimationFrame(boucle);
    }
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    boucle();
}
