// Сделать функцию, которая параметром будет принимать массив и элемент и возвращать следующий за ним элемент.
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

function getNext(arr, item) {
  // for(let el of arr){
  //     console.log(el, arr.indexOf(el))
  // }
  let currentIndex = arr.indexOf(item)
  //console.log(currentIndex + 1)
  if (currentIndex == arr.length - 1) {
    pagination.innerHTML = `1/${arr.length}`
    return arr[0]
  } else pagination.innerHTML = `${currentIndex + 2}/${arr.length}`
  return arr[currentIndex + 1]
}

function getPrev(arr, item) {
  let currentIndex = arr.indexOf(item)
  if (currentIndex == 0) {
    pagination.innerHTML = `${arr.length}/${arr.length}`
    return arr[arr.length - 1]
  } else pagination.innerHTML = `${currentIndex}/${arr.length}`
  return arr[currentIndex - 1]
}

function setNextImg(){
  let currentImg = img.getAttribute("src")
  let nextImg = getNext(pathes, currentImg)
  img.setAttribute("src", nextImg)
}

right.addEventListener("click", function () {
  setNextImg()
})

left.addEventListener("click", function () {
  let currentImg = img.getAttribute("src")
  let prevImg = getPrev(pathes, currentImg)
  img.setAttribute("src", prevImg)
  console.log(img)
})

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
