/*
Debouncing:
Wait for some time after the last event happens, then run the function
If the event keeps happening, the timer keeps resetting

Searching for keyword in search input field
*/

function sayHello(str){
  console.log(str)
}

function Debounce(func, delay) {
  console.log("started")
  let timer;

  return function(typed){
    clearTimeout(timer)
    timer = setTimeout(()=>{
      func(typed)
    }, delay)
  }
}

const useDebounce = Debounce(sayHello, 2000)

useDebounce("A")
useDebounce("As")
useDebounce("Aslam")

