const button = document.querySelector("button")

function sortear() {
const min = Math.floor(document.querySelector(".num-min").value)
const max = Math.ceil(document.querySelector(".num-max").value)

const sorteado = Math.floor(Math.random() * (max - min + 1)) + min

alert(sorteado)
}

button.addEventListener("click", sortear)