const fs = require("fs");

// 0) Beolvasás
const utazok = fs.readFileSync("utazok.csv", "utf-8")
  .split("\n")
  .filter(sor => sor.trim())
  .map(sor => {
    const [nev, varos, datum, indulas] = sor.trim().split(";");
    return { nev, varos, datum, indulas };
  });

console.log(`0) ${utazok.length} utazó adata beolvasva`);

// 1) Városok
const varosok = [...new Set(utazok.map(u => u.varos))];
console.log(`1) Összesen ${varosok.length} városba utaztak`);
const valasztott = varosok[Math.floor(Math.random() * varosok.length)];
const db = utazok.filter(u => u.varos === valasztott).length;
console.log(`   Közülük egy véletlenszerűen kiválasztott: ${valasztott}`);
console.log(`   Ebbe a városba ${db} utazó érkezett`);

// 2) Legkorábbi indulás és délelőtti utazások
const idok = utazok.map(u => u.indulas);
const legkorabbi = idok.reduce((a, b) => a < b ? a : b);
console.log(`2) Legkorábbi indulás: ${legkorabbi}`);
const delelott = utazok.filter(u => parseInt(u.indulas.split(":")[0]) < 12).length;
console.log(`   Összesen ${delelott} utazás kezdődött délelőtt`);

// 3) Havi statisztika
const honapok = {};
utazok.forEach(u => {
  const ho = u.datum.slice(0, 2);
  honapok[ho] = (honapok[ho] || 0) + 1;
});
console.log("3) Utazások száma hónaponként:");
Object.keys(honapok).sort().forEach(ho => {
  console.log(`   ${ho}.hó : ${honapok[ho]} utazás`);
});

// 4) Többször szereplő vezetéknevek
const vezeteknevek = {};
utazok.forEach(u => {
  const vezetek = u.nev.split(" ")[0];
  vezeteknevek[vezetek] = (vezeteknevek[vezetek] || 0) + 1;
});
const tobbszor = Object.keys(vezeteknevek).filter(n => vezeteknevek[n] > 1).sort();
console.log("4) Többször szereplő vezetéknevek:");
console.log("   " + tobbszor.join(" ") + " ");

// 5) Napok ahol kettőnél többen utaztak
const napok = {};
utazok.forEach(u => {
  napok[u.datum] = (napok[u.datum] || 0) + 1;
});
const tobbNapos = Object.entries(napok)
  .filter(([, db]) => db > 2)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([nap, db]) => `${nap}(${db})`)
  .join(" ");
console.log(`5) Ugyanazon a napon kettőnél több utazás: ${tobbNapos} `);

// 6) Szegedre utazók kiírása
const szegediek = utazok.filter(u => u.varos === "Szeged");
const tartalom = szegediek.map(u => `${u.nev} (${u.datum} ${u.indulas})`).join("\n") + "\n";
fs.writeFileSync("szeged.txt", tartalom, "utf-8");
console.log("6) Szegedre utazók kiírva a szeged.txt fájlba");
