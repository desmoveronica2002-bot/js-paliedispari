function parolaPalindroma (parola) {

    parola = parola.toLowerCase(); // converto in minuscolo così eventuali maiuscole non mi danno fastidio 
    return parola === parola.split('').reverse().join(''); //.split('') divide la stringa in array di caratteri / .reverse() inverte l'array/ .join('') ricompone l'array in una stringa
}


let parolaUtente = prompt("parola:");


if (parolaPalindroma(parolaUtente)) {
    alert(`La parola '${parolaUtente}' è palindroma!`);
} else {
    alert(`La parola '${parolaUtente}' non è palindroma.`);

}