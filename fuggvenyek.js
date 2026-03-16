import { kartyakMegjelenit } from "./kartyak.js";

function frissit(lista) {
  kartyakMegjelenit(lista);
  atlageletkor(lista);
}

export function rendezesEsemenykezelo(lista) {
  let gombok = document.querySelectorAll("button");

  for (let index = 0; index < gombok.length; index++) {
    gombok[index].addEventListener("click", function () {
      let gombId = gombok[index].id;

      switch (gombId) {
        case "kor_no":
          lista.sort(function (a, b) {
            return a.atlagEletkor - b.atlagEletkor;
          });
          break;

        case "kor_csokken":
          lista.sort(function (a, b) {
            return b.atlagEletkor - a.atlagEletkor;
          });
          break;

        case "nev_no":
          lista.sort(function (a, b) {
            return a.fajnev.localeCompare(b.fajnev);
          });
          break;

        case "nev_csokken":
          lista.sort(function (a, b) {
            return b.fajnev.localeCompare(a.fajnev);
          });
          break;
      }
      frissit(lista);
    });
  }
}

export function szuresEsemenykezelo(lista) {
  const SZUROBUTTONOK = document.querySelectorAll(".szures");

  SZUROBUTTONOK.forEach(function (buttonElem) {
    buttonElem.addEventListener("click", function (event) {
      let szuro = event.target.innerText;

      const SZURT = lista.filter(function (allat) {
        return allat.tipus === szuro;
      });

      frissit(SZURT);
    });
  });
}

export function atlageletkor(lista) {
  const pElem = document.querySelector("#atlageletkor p");
  if (lista.length === 0) {
    pElem.innerText = "Az állatok átlagos várható élettartama: 0.00";
    return;
  }

  const ATLAG =
    lista.reduce(function (osszeg, a) {
      return osszeg + a.atlagEletkor;
    }, 0) / lista.length;

  const kerekitett = ATLAG.toFixed(2);

  pElem.innerText = `Az állatok átlagos várható élettartama: ${kerekitett}`;
}
