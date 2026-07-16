// function getNext(arr, item) {
//   // for(let el of arr){
//   //     console.log(el, arr.indexOf(el))
//   // }
//   let currentIndex = arr.indexOf(item)
//   if (currentIndex == arr.length - 1) {
//     return arr[0]
//   } else return arr[currentIndex + 1]
// }

// function func(arr, item) {
//   // for(let el of arr){
//   //     console.log(el, arr.indexOf(el))
//   // }
//   let currentIndex = arr.indexOf(item)
//   //console.log(currentIndex)
//   if (currentIndex == 0) {
//     return arr[arr.length - 1]
//   } else return arr[currentIndex - 1]
// }

// const arr = ["a", "b", "c", "d", "e"]

// console.log(getNext(arr, "a")) // "b"
// console.log(getNext(arr, "d")) // "e"
// //func(arr, "e") // "a"

//3. Вспомнить работу с тестами (можно по тем файлам, которые я раньше отправляла, в каком порядке и что мы настраиваем).
//И попробовать написать тесты для функции getNext из проекта с галереей
//(для удобства можно вынести ее в helpers, как удобнее будет).


function sum(a,b,el){
  el.innerHTML = a+b
}

function getNext(arr, item, pagination) {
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

function getPrev(arr, item, pagination) {
  let currentIndex = arr.indexOf(item)
  if (currentIndex == 0) {
    pagination.innerHTML = `${arr.length}/${arr.length}`
    return arr[arr.length - 1]
  } else pagination.innerHTML = `${currentIndex}/${arr.length}`
  return arr[currentIndex - 1]
}

export { sum, getNext, getPrev }
