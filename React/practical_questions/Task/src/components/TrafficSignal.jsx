import React, { useEffect, useState } from "react";

const TrafficSignal = () => {
  // useEffect(() => {
  //   let count=0;
  //   const OneMin = 2 * 1000;
  //   const timerId = setInterval(
  //     () =>{ 
  //       count=count+1;
  //       console.log(`Runs Every 2 Seconds with Count ${count}`);
      

  //   if(count==5){
  //     clearInterval(timerId);
  //     console.log("Interval has Cleared")
  //   }
  //   },
  //     OneMin,
  //   );
  //   return () => clearInterval(timerId);
  // }, []);

  // 
  // 
  // Let's Simulate the Rocket Launch 
  // const [count,setCount]=useState(11);
  // useEffect(()=>{
  //   console.log("Let's Start the Countdown")
  //   const timerId=setInterval(()=>{
  //     console.log(`${count}`)
  //     setCount((c)=>c-1);
  //     if(count===-1){
  //       clearInterval(timerId);
  //       console.log("And There u go....... Rocket Launched")
  //     }
  //   },1000)
  //   return ()=>clearInterval(timerId);
  // },[])

  // 
  // 
  // LET"S SEE THE TRAFFIC SIGNAL 
  // const [signal,setSignal]=useState("");
  // useEffect(()=>{
    // const timerId=setInterval(()=>{
    //   if(signal==="green")
    //     setSignal("red");
    //   if(signal==="red")
    //     setSignal("yellow")
    //   if(signal==="yellow")
    //     setSignal("green")
    //   if(signal==="")
    //     setSignal("green")
    // },1000)
    // we were not getting the current signal, for taht we were adding it in the dependency which causes the rerender 
    //below approach just takes the current signal value by the callback,
  //       const timerId=setInterval(()=>{
  //         setSignal((prev)=>{ if(prev==="red") return "yellow";
  //           if(prev==="yellow") return "green";
  //           return "red";
  //         })
  //   },1000)
  //   return()=>clearInterval(timerId)
  // // },[signal])
  // },[])

  // 
  // 
  // Let's set the diff count for each signal
  // const SIGNAL_CONFIG={
  //   red:{duration:5,next:"yellow"},
  //   yellow:{duration:2,next:"green"},
  //   green:{duration:5,next:"red"},
  // }
  // const [signal,setSignal]=useState("red");
  // useEffect(()=>{
  //   const {duration,next}=SIGNAL_CONFIG[signal]
  //   const TimerId=setTimeout(()=>{setSignal(next)},Number(duration*1000))
  //   return ()=> clearTimeout(TimerId);
  // },[signal])


  // 
  // LET"S REVISE ROCKET LAUNCH AND TRAFFIC SIGNAL 

  // const [time,setTime]=useState(11);
  // useEffect(()=>{
  //   const timerId=setInterval(()=>{
  //     setTime((prevTime)=>{
  //       console.log("p: ",prevTime," time: ",time)
  //       if(prevTime<=0){
  //         clearInterval(timerId);
  //         return 0;
  //       }
  //       return prevTime-1;
  //   })
  // },1000);
  //   return ()=>clearInterval(timerId);
  // },[])


  // 
  // Traffic Signal

  // with the TimeOut 
  // const [signal,setSignal]=useState("red");
  // const SIGNAL_CONFIG={
  //   red:{duration:5000,next:"yellow"},
  //   yellow:{duration:1000,next:"green"},
  //   green:{duration:5000,next:"red"},
  // }
  // useEffect(()=>{
  //   const timer=setTimeout(()=>{
  //     setSignal(SIGNAL_CONFIG[signal].next)
  //   },SIGNAL_CONFIG[signal].duration)
  //   return ()=> clearTimeout(timer);

  // },[signal])


  // 
  // with timeInterval 
  // const [signal,setSignal]=useState("red");
  // useEffect(()=>{
  //   const timer=setInterval(()=>{
  //     setSignal((prevSignal)=>{
  //       console.log("signal: ",prevSignal)
  //       if(prevSignal==="red") return "yellow"
  //       if(prevSignal==="yellow") return "green"
  //       return "red";
  //     })
  //   },5000)
  //   return ()=>clearInterval(timer);
  // },[])
  




  return (
    <section className="flex p-10 justify-center flex-col items-center gap-10">
      <h1 className=" text-4xl font-semibold">Traffic Signal Simulation</h1>
      {/* <main>
        <div className="border-2 p-6 flex flex-col gap-3 bg-gray-200"> 
          <div className={`w-30 h-30 rounded-full ${signal==="red"? "bg-red-700" : "bg-red-700/50" }`}></div>
          <div className={`w-30 h-30 rounded-full ${signal==="yellow"? "bg-yellow-600" : "bg-yellow-600/50"} `}></div>
          <div className={`w-30 h-30 rounded-full ${signal==="green"? "bg-green-600" : "bg-green-700/50 "}`}></div>
        </div>
      </main> */}
      {/* <main>
        {count<0?"And There u go....... Rocket Launched":count===11?"Let's Start the Countdown":`${count}`}
      </main> */}


      {/*  */}
      {/* LET"S REVISE ROCKET LAUNCH AND TRAFFIC SIGNAL */}
      {/* Roket Launch */}
      {/* {time===11?"Let's Launch this thing with....": (time===0?"And There we go it's went off":`${time}`)} */}

      {/*  */}
      {/* Let's see the Traffic Signal */}
      <main className="border-2 p-4 bg-gray-200 flex flex-col justify-center gap-4">
        <div className={`rounded-full w-30 h-30 ${signal==="red"? "bg-red-600": "bg-red-600/50"}`}></div>
        <div className={`rounded-full w-30 h-30 ${signal==="yellow"? "bg-yellow-600": "bg-yellow-600/50"}`}></div>
        <div className={`rounded-full w-30 h-30 ${signal==="green"? "bg-green-600": "bg-green-600/50"}`}></div>


      </main>


    </section>
  );
};

export default TrafficSignal;







// # JavaScript & React Intervals (`setInterval`) Notes

// ## 1. What is `setInterval`?
// `setInterval()` is a built-in JavaScript function that repeatedly runs a block of code after a fixed delay (measured in **milliseconds**).

// ### Syntax
// ```javascript
// const timerId = setInterval(callbackFunction, delayInMilliseconds);
// ```
// * **`callbackFunction`**: The function to execute on every tick (pass a function reference or arrow function—do **not** invoke it with `()`).
// * **`delayInMilliseconds`**: Time between executions (`1000` ms = `1` second).
// * **`timerId`**: A unique positive integer automatically returned by JavaScript to identify that running timer.

// ---

// ## 2. Time Conversion Reference
// Always write out the math so your code is easy to read and prevents extra-zero bugs:
// * **1 second** = `1000` (`1 * 1000`)
// * **1 minute** = `60000` (`1 * 60 * 1000`)
// * **2 minutes** = `120000` (`2 * 60 * 1000`)
// * **1 hour** = `3600000` (`60 * 60 * 1000`)

// ---

// ## 3. Stopping an Interval (`clearInterval`)
// An interval runs forever until you stop it using `clearInterval(timerId)`.

// ### Example: Stop after 5 runs
// ```javascript
// let count = 0; // Must use 'let', not 'const'

// const timerId = setInterval(() => {
//   count++; // Increment and save the new value
//   console.log(`Tick: ${count}`);

//   // Condition MUST be checked INSIDE the callback
//   if (count === 5) {
//     clearInterval(timerId);
//     console.log("Interval cleared!");
//   }
// }, 1000);
// ```

// ---

// ## 4. Using `setInterval` Safely in React
// Never place `setInterval` directly in the body of a React component—it will create a duplicate timer every time the component re-renders. Always wrap it in `useEffect`.

// ### Standard React Pattern
// ```jsx
// import { useEffect } from "react";

// function TimerComponent() {
//   useEffect(() => {
//     const delay = 2 * 1000;

//     const timerId = setInterval(() => {
//       console.log("Running...");
//     }, delay);

//     // Cleanup function: Does NOT stop the timer while you are on the page.
//     // React only runs this when the component unmounts (or re-runs effect)
//     // to prevent duplicate overlapping timers and memory leaks.
//     return () => clearInterval(timerId);
//   }, []); // Empty array [] ensures the interval is created only once on mount
// }
// ```

// ### Key React Rules to Remember
// 1. **Always return a cleanup arrow function:** Write `return () => clearInterval(timerId);`. Calling `clearInterval(timerId)` directly without `return () =>` kills the timer immediately on startup.
// 2. **Use `useRef` for external buttons:** If you want a "Stop" button outside `useEffect` to clear the timer, store `timerId` inside `useRef(null)` so it persists across re-renders.
// 3. **Use functional state updates (`prev`):** When updating React `useState` inside `setInterval`, always use `setState((prev) => ...)` so you never read stale initial state values.
