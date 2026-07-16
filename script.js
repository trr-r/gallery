// Сделать функцию, которая параметром будет принимать массив и элемент и возвращать следующий за ним элемент.

import{getPrev, getNext} from "./helpers.js"

const right = document.querySelector("#right")
const left = document.querySelector("#left")
const img = document.querySelector("#img")
const pagination = document.querySelector(".pagination")
const autoPlay = document.querySelector("#auto_play")
const stopPlay = document.querySelector("#stop")

const pathes = ["img/papper.png", "img/rock.png", "img/scissors.png", "img/lemonade.png"]
let timerId
stopPlay.disabled = true


pagination.innerHTML = `1/${pathes.length}`


function setNextImg(){
  let currentImg = img.getAttribute("src")
  let nextImg = getNext(pathes, currentImg, pagination)
  img.setAttribute("src", nextImg)
}

function addListener(){
  right.addEventListener("click", function () {
    setNextImg()
  })
  
  left.addEventListener("click", function () {
    let currentImg = img.getAttribute("src")
    let prevImg = getPrev(pathes, currentImg, pagination)
    img.setAttribute("src", prevImg)
    console.log(img)
  })
}

addListener()


autoPlay.addEventListener("click", function(){
  timerId = setInterval(setNextImg, 1000)
  autoPlay.disabled = true
  stopPlay.disabled = false
  console.log(timerId)
})

stopPlay.addEventListener("click", function(){
  clearInterval(timerId)
  autoPlay.disabled = false
  stopPlay.disabled = true
})

export{addListener}
