function numRandom() {
  return Math.floor(Math.random() * 5) + 1;
}

function pariOdispari(numero) {
  if (numero % 2 === 0) {
    return "pari";
  } else {
    return "dispari";
  }
}


const sceltaUtente = prompt("Scegli pari o dispari").toLowerCase();  // converto in minuscolo
const numUtente = parseInt(prompt("Inserisci un numero da 1 a 5")); //parseint per convertire i numeri in interi

const numComputer = numRandom();
console.log("Numero computer:", numComputer);

const somma = numUtente + numComputer;
console.log("Somma:", somma);

const risultato = pariOdispari(somma); //verifico se i numeri sommati danno come risultato pari o dispari
console.log("Risultato:", risultato);


if (sceltaUtente === risultato) {
  console.log("Hai vinto!");
} else {
  console.log("Ha vinto il computer!");
}