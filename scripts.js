// const buttonDrawn = document.querySelector(".button-drawn")
// const drawnNumber = document.querySelector(".drawn-number")

// function drawn() {

//     const min = Math.ceil(document.querySelector(".min-input").value)
//     const max = Math.floor(document.querySelector(".max-input").value)

//     const result = Math.floor(Math.random() * (max - min + 1) + min)

//     drawnNumber.innerHTML = result

// }

// buttonDrawn.addEventListener("click", drawn)

const buttonDrawn = document.querySelector(".button-drawn");
const drawnNumber = document.querySelector(".drawn-number");
const minInput = document.querySelector(".min-input");
const maxInput = document.querySelector(".max-input");

function drawn() {
  const min = Math.ceil(minInput.value);
  const max = Math.floor(maxInput.value);

  if (isNaN(min) || isNaN(max) || min > max) {
    alert("Digite valores válidos (mínimo menor que o máximo).");
    return;
  }

  const result = Math.floor(Math.random() * (max - min + 1) + min);
  drawnNumber.innerHTML = result;
}

// Aciona o sorteio ao clicar no botão
buttonDrawn.addEventListener("click", drawn);

// Aciona o sorteio ao pressionar Enter em qualquer input
[minInput, maxInput].forEach(input => {
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault(); // Evita comportamento padrão (como enviar formulário)
      buttonDrawn.click(); // Simula clique no botão
    }
  });
});

