const p1 = document.querySelector("#p1");
let niz = [];
for (let i = 0; i < 10; i++) {
    niz[i] = Math.round(Math.random() * (5000 - 200) + 200);
}
niz[2] = 450;
niz.forEach((v) => {
    if (v > 700 && v < 2000) {
        p1.innerHTML += String(v) + "<br>";
    }
});
let vece = [];
niz.forEach((v) => {
    if (v > 1200) {
        vece.push(v);
    }
});
let smanjeni = [];
niz.forEach((v) => {
    smanjeni.push(v * 0.9);
});