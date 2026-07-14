// ==========================================
// NAVBAR BACKGROUND
// ==========================================
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(8,8,8,.85)";
        header.style.borderBottom = "1px solid rgba(255,255,255,.08)";
    } else {
        header.style.background = "rgba(8,8,8,.55)";
        header.style.borderBottom = "1px solid rgba(255,255,255,.05)";
    }
});
// ==========================================
// HERO 3D EFFECT
// ==========================================
const visual = document.querySelector(".visual");
document.addEventListener("mousemove", (e) => {
    if (!visual) return;
    const x = (window.innerWidth / 2 - e.clientX) / 35;
    const y = (window.innerHeight / 2 - e.clientY) / 35;
    visual.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;
});
// ==========================================
// FLOATING BLOBS
// ==========================================
const blobs = document.querySelectorAll(".ball");
let angle = 0;
function animateBlobs(){
    angle += 0.01;
    blobs.forEach((blob,index)=>{
        const x = Math.sin(angle + index) * 8;
        const y = Math.cos(angle + index) * 8;
        blob.style.transform =
            `translate(${x}px,${y}px)`;
    });
    requestAnimationFrame(animateBlobs);
}
animateBlobs();
// ==========================================
// FADE ON SCROLL
// ==========================================
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:.15
});
document.querySelectorAll("section").forEach(section=>{
    section.classList.add("fade");
    observer.observe(section);
});
// ==========================================
// ACHIEVEMENT CARD GLOW
// ==========================================
document.querySelectorAll(".achievement-card").forEach(card=>{
    card.addEventListener("mousemove",(e)=>{
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.backgroundPosition =
        `${x}px ${y}px`;
    });
});
// ==========================================
// CARD PARALLAX
// ==========================================
document.querySelectorAll(".card").forEach(card=>{
    card.addEventListener("mousemove",(e)=>{
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width/2)/18;
        const y = (e.clientY - rect.top - rect.height/2)/18;
        card.style.transform =
        `rotateX(${-y}deg) rotateY(${x}deg) translateY(-12px)`;
    });
    card.addEventListener("mouseleave",()=>{
        card.style.transform="rotateX(0) rotateY(0)";
    });
});
// ==========================================
// BUTTON HOVER SCALE
// ==========================================
document.querySelectorAll(".primary,.secondary").forEach(btn=>{
    btn.addEventListener("mouseenter",()=>{
        btn.style.transform="scale(1.05)";
    });
    btn.addEventListener("mouseleave",()=>{
        btn.style.transform="scale(1)";
    });
});
// ==========================================
// LOGO HOVER
// ==========================================
const logo = document.querySelector(".logo");
logo.addEventListener("mouseenter",()=>{
    logo.style.letterSpacing="8px";
});
logo.addEventListener("mouseleave",()=>{
    logo.style.letterSpacing="4px";
});
