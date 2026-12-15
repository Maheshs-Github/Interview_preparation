import React, { useEffect, useState } from "react";

const BasicCounter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => console.log("count: ", count), [count]);
  return (
    <div className="w-full flex justify-center items-center h-screen">
      <div className="flex flex-col justify-center items-center gap-8">
        <h1 className="text-5xl font-bold">{count}</h1>
        <div className="w-full flex justify-center items-center gap-6">
          <button
            className="p-2 bg-green-400 active:bg-green-600 rounded-lg border-green-500 border-2 cursor-pointer font-semibold text-white"
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>
          <button
            className="p-2 bg-red-400 active:bg-red-600 border-2 border-red-500 cursor-pointer rounded-lg text-white font-semibold disabled:bg-gray-300"
            onClick={() => setCount(count - 1)}
            disabled={count === 0}
          >
            Decrease
          </button>
          <button
            className="p-2 bg-gray-400 active:bg-gray-600 border-2 border-gray-500 cursor-pointer rounded-lg text-white font-semibold"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default BasicCounter;

// Here are concise study notes comparing your two centering methods:

// 1. Flexbox Centering (Recommended for Layouts)

// jsx
// <div className="w-full h-screen flex justify-center items-center">
//   <div className="flex flex-col justify-center items-center gap-4">
//     <h1>{count}</h1>
//     <button>Click It</button>
//   </div>
// </div>
// Use code with caution.
// • flex: Enables Flexbox on the parent container.
// • justify-center: Centers items horizontally (along the main X-axis).
// • items-center: Centers items vertically (along the cross Y-axis).
// • h-screen: Sets container height to 100vh (required for vertical centering).
// • Use when: Centering main page content, forms, cards, or anything that should stay in the normal document flow.

// 2. Absolute + Translate Centering (Best for Overlays)

// jsx
// <div className="relative w-full h-screen">
//   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
//     <h2 className="text-black">Hello There</h2>
//   </div>
// </div>
// Use code with caution.
// • relative (on parent): Anchors the child inside this container instead of the whole browser window.
// • absolute (on child): Removes the element from normal flow so it can float over other content.
// • top-1/2 left-1/2: Moves the element's top-left corner to the exact center of the parent.
// • -translate-x-1/2 -translate-y-1/2: Shifts the element back by 50% of its own width and height for true dead-center alignment (without this, it sits slightly off-center).
// • Use when: Positioning modals, popups, loaders, or badges on top of other elements.

// Quick Cheat Sheet: All 4 Tailwind Centering Methods

// • Flexbox (Full control): flex justify-center items-center h-screen
// • CSS Grid (Shortest): grid place-items-center h-screen
// • Margin (Horizontal only): w-[600px] mx-auto (requires a set width or max-w-*)
// • Absolute (Floating): absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 (inside a relative parent)
// Would you like me to format these notes into a markdown file you can save, or add notes on responsive breakpoints and spacing?
