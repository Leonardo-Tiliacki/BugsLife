const frm = document.querySelector("form");
const resp = document.querySelector("h3");
const respDobro = document.querySelector("h4");

frm.addEventListener("submit", (e) => {
  e.preventDefault();

  const numero = Number(frm.inNumero.value);
  const dobro = Number(numero + numero);

  if (numero % 2 === 0) {
    resp.innerText = `${numero} é par`;
  } else {
    resp.innerText = `${numero} é impar`;
  }

  respDobro.innerText = `Dobro: ${dobro}`;
});
