const button = document.querySelector("button")

function sortear() {
    const min = Math.floor(document.querySelector(".num-min").value)
    const max = Math.ceil(document.querySelector(".num-max").value)

    if(min < max){
        const sorteado = Math.floor(Math.random() * (max - min + 1)) + min
        alert(sorteado)
    }

    else{
        alert("O valor minimo deve ser MENOR que o valor máximo")
    }

}

button.addEventListener("click", sortear)