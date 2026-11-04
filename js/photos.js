// Your two photos live in assets/. Replace the files to change them.
const PHOTOS={a:"assets/photo-a.webp",b:"assets/photo-b.webp"};
// ---- Photos (embedded) ----
document.querySelectorAll("[data-photo]").forEach(i=>{i.src=PHOTOS[i.dataset.photo]});
