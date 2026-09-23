/*
Throttling:
Run the function at most once in a given time interval.
Even if the event happens many times, it will execute only once per delay.

Used in scroll events, mouse hover events etc
 */
function sayHello(){
  console.log("Hello")
}

function throttle(func, delay){
  console.log("starting")
  let callTime = 0;

  return function (str) {
    const now = Date.now();

    if(now-callTime >=delay){
      callTime = now;
      func();
    }
  }
}

const throttledHello = throttle(sayHello, 500)
throttledHello()
setTimeout(()=>{
  throttledHello()
}, 300)

setTimeout(()=>{
  throttledHello()
}, 600)

setTimeout(()=>{
  throttledHello()
}, 900)

setTimeout(()=>{
  throttledHello()
}, 1200)

setTimeout(()=>{
  throttledHello()
}, 1500)