


const modalBtns = document.querySelectorAll("[data-modal]")
const modal = document.querySelector(".modal")
const modalClose = document.querySelector("[data-close]")

const tabheader__items = document.querySelectorAll(".tabheader__item")
const tabcontents = document.querySelectorAll(".tabcontent")

const current = document.querySelector("#current")
const total = document.querySelector("#total")

const prev = document.querySelector(".offer__slider-prev")
const next = document.querySelector(".offer__slider-next")

const slides = document.querySelectorAll(".offer__slide")



modalBtns.forEach(btn => {
    btn.onclick = () => modal.classList.add("show", "fade")
})

modalClose.onclick = () => modal.classList.remove("show", "fade")


tabheader__items.forEach((item, index) => {
    item.onclick = () => {
        tabheader__items.forEach(el => el.classList.remove("tabheader__item_active"))
        item.classList.add("tabheader__item_active")
        tabShow(index)
    }
})

tabShow(0)
function tabShow(index) {
    tabcontents.forEach(tab => tab.classList.add("hide", "fade"))
    tabcontents[index].classList.remove("hide")
}


//Slider
let slideIDX = 0
next.onclick = () => {
    slideIDX++
    slideShow()
}

prev.onclick = () => {
    slideIDX--
    slideShow()
}

slideShow(slideIDX)
function slideShow() {
    slides.forEach(slide => slide.classList.add("hide", "fade"))
    if (slideIDX > slides.length - 1) {
        slideIDX = 0
    } else if (slideIDX < 0) {
        slideIDX = slides.length - 1 //3
    }
    slides[slideIDX].classList.remove("hide")
    current.textContent = (slideIDX + 1).toString().padStart(2, "0")
    total.textContent = slides.length.toString().padStart(2, "0")
}


const genderButtons = document.querySelectorAll("#gender .calculating__choose-item")
const activityButtons = document.querySelectorAll("#activity .calculating__choose-item")
const userInputs = document.querySelectorAll("#userInputs input")
const calculating__result = document.querySelector(".calculating__result span")

let userData = {
    gender: "women",
    weight: null,
    height: null,
    age: null,
}

genderButtons.forEach(btn => {
    btn.onclick = () => {
        genderButtons.forEach(el => el.classList.remove("calculating__choose-item_active"))
        btn.classList.add("calculating__choose-item_active")
       

        userData.gender = btn.dataset.gender
         calc()
    }
})


activityButtons.forEach(btn => {
    btn.onclick = () => {
        activityButtons.forEach(el => el.classList.remove("calculating__choose-item_active"))
        btn.classList.add("calculating__choose-item_active")

        userData.activity = btn.dataset.ratio
        calc()
    }
})


userInputs.forEach(input => {
    input.oninput = () => {
        userData[input.id] = input.value
    }
})



function calc() {
    let result = 0
    let {gender, weight, height, age, activity} = userData
    
    if (gender === "women") {
        result =  655.1 + (9.563 * weight) + (1.85 * height) - (4.676 * age);
    } else {
        result = 66.5 + (13.75 * weight) + (5.003 * height) - (6.775 * age)
    }


    calculating__result.textContent = Math.round(result * activity)
    
}

const form = document.querySelector(".order__form")
const inputs = form.querySelectorAll("input")
let formData = {}

form.onsubmit = (e) => {
    e.preventDefault()

   
    inputs.forEach(input => {
        formData[input.name] = input.value
    })

    console.log(formData)

}

const days = document.querySelectorAll(".day")
const hours = document.querySelectorAll(".hour")
const minutes = document.querySelectorAll(".minutes")
const seconds = document.querySelectorAll(".seconds")

setInterval(() => {
    const date = new Date()
    const day = date.getDate().toString().padStart(2, "0")
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    const year = date.getFullYear()

    days.forEach(el => el.textContent = day)
    hours.forEach(el => el.textContent = date.getHours().toString().padStart(2, "0"))
    minutes.forEach(el => el.textContent = date.getMinutes().toString().padStart(2, "0"))
    seconds.forEach(el => el.textContent = date.getSeconds().toString().padStart(2, "0"))
} , 1000)

