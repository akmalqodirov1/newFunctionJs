let btnLightMode = document.getElementById(`btnLightMode`)
let btnDarkMode = document.getElementById(`btnDarkMode`)
let btnMore = document.getElementById(`btnMoreDetails`)

let h1 = document.querySelectorAll(`h1`)
let li = document.querySelectorAll(`li`)
let p = document.querySelector(`p`)
let body = document.querySelector(`body`)

btnDarkMode.addEventListener(`click` , (e) => {
    e.preventDefault()

    alert(`Dark mode funksiyasi yoqildi`)

    p.style.color = `white`
    for(let el1 of h1){
        el1.style.color = `white`
    }
    for(let el of li){
        el.style.color = `white`
        
    }

    btnLightMode.style.color = `white`
    btnLightMode.style.backgroundColor = `#C4B5A5`
    
    btnMore.style.color = `white`

    btnDarkMode.style.color = `white`
    btnDarkMode.style.backgroundColor = `#FA9021`
    body.style.backgroundColor = `black`
})

btnLightMode.addEventListener(`click` , (e) => {
    e.preventDefault()

    alert(`Light mode funksiyasi yoqildi`)

    p.style.color = ``
    for(let el1 of h1){
        el1.style.color = ``
    }
    for(let el of li){
        el.style.color = ``
        
    }

    btnLightMode.style.color = ``
    btnLightMode.style.backgroundColor = ``
    
    btnMore.style.color = ``

    btnDarkMode.style.color = ``
    btnDarkMode.style.backgroundColor = ``
    body.style.backgroundColor = ``
    
})
