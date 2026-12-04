const p1 = document.querySelector("#p1");
const niz = new Array(10);

for (let i = 0; i < 10; i++) {
    niz[i] = Math.round(Math.random() * (5000 - 200) + 200)
}

niz.splice(3, 1, 450);

const kopija = niz.slice();
const izmedju = kopija.filter(v => v > 700 && v < 2000);
p1.innerHTML = izmedju.join("<br>");

const vece = kopija.filter(v => v > 1200);
const smanjeni = vece.map(v => v * 0.9);
