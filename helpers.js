function getNext(arr, item) {
    // for(let el of arr){
    //     console.log(el, arr.indexOf(el))
    // }
    let currentIndex = arr.indexOf(item)
    if (currentIndex == arr.length - 1) {
      return arr[0]
    } else return arr[currentIndex + 1]
  }
  
  
  function func(arr, item) {
      // for(let el of arr){
      //     console.log(el, arr.indexOf(el))
      // }
      let currentIndex = arr.indexOf(item)
      //console.log(currentIndex)
      if (currentIndex == 0) {
        return arr[arr.length - 1]
      } else return arr[currentIndex - 1]
    }
  
  const arr = ["a", "b", "c", "d", "e"]
  
  console.log(func(arr, "a")) // "b"
  console.log(func(arr, "d")) // "e"
  //func(arr, "e") // "a"