// 
// 
// 1.Reverse the String 

// const str1="mahesh"
// console.log(str1.split("")) //[ 'm', 'a', 'h', 'e', 's', 'h' ]
// console.log(str1.split("").reverse()) //[ 'h', 's', 'e', 'h', 'a', 'm' ]
// console.log(str1.split("").reverse().join("")) //hseham

// Approach 2 with Travsersal 
// let str1Ans=""
// for(i=str1.length-1;i>=0;i--){
//   str1Ans+=str1[i];
// }
// console.log("Ans: "+str1Ans) //hseham

// Approach 3 With reduce (reduce notes check below)

// const str1="mahesh"
// console.log((str1.split("").reduce((ans,cVal)=>[cVal,...ans],[])).join(""))


// **Pattern:** String → Array → Reverse → String

// **Understanding:**

// - `split("")` – Converts string into an array of characters.
// - `reverse()` – Reverses array elements (modifies original array).
// - `join("")` – Converts array back into a string.

// **Key Takeaways:**

// - Strings are immutable in JavaScript.
// - `reverse()` works on arrays, not directly on strings.
// - `join("")` combines elements without a separator.

// **Complexity:**

// - Time: O(n)
// - Space: O(n) – Extra array is created.

// **Interview Note:** Remember the `split → reverse → join` pattern for simple string reversal.

// We'll follow this same short format for every upcoming problem.

// 
// Approach 3: With Unshift
// const arrRev=(arr)=>{
//   const ans=[];
//   for(let a of arr)ans.unshift(a);
//   return ans;
// }
// console.log(arrRev([1,2,3,4,5])); //[ 5, 4, 3, 2, 1 ]




// 
// 
// Let's see how we can use the reduce method 
// /1. Find teh Sum of Array
// const arr1=[1,2,3,4,5];
// console.log(arr1.reduce((sum,cVal)=>sum+cVal,0)) //15

// /2. Count the Occurences
// const arr12=["banana","cashew","apple","almonds","banana","cashew"]
// console.log(arr12.reduce((fruits,fruit)=>{
//   fruits[fruit]=(fruits[fruit] || 0)+1; return fruits},{})) //{ banana: 2, cashew: 2, apple: 1, almonds: 1 }

// /3.Finding the Max
// const arr13=[14, 82, 3, 95, 41];
// console.log(arr13.reduce((max,no)=>no>max?no:max,0))

// /4. Flatten the Array
// const arr14=[[1, 2], [3, 4], [5]]
// console.log(arr14.reduce((ansArr,cVal)=>ansArr.concat(cVal),[]))

// /5. Group by role 
// const arr15 = [
//   { name: "Aarav", role: "dev" },
//   { name: "Meera", role: "design" },
//   { name: "Rohan", role: "dev" }
// ];
// console.log(arr15.reduce((rolesObject,cObj)=>{
//   if(!rolesObject[cObj.role])
//     rolesObject[cObj.role]=[];
//   rolesObject[cObj.role].push(cObj.name);
//   return rolesObject;
// },{})) //{ dev: [ 'Aarav', 'Rohan' ], design: [ 'Meera' ] }

//  /6. Remove Duplictaes
// const arr16=[1, 2, 2, 3, 4, 4, 5];
// console.log(arr16.reduce((ansArr,cVal)=>{ansArr.includes(cVal)?null:ansArr.push(cVal);
//   return ansArr;
// },[])) //[ 1, 2, 3, 4, 5 ]


// 
// /## **4. JavaScript&#x20;**`reduce()`**&#x20;– Practical Notes**

// **Definition:** `reduce()` processes array elements one by one and accumulates them into a single result. The result can be a number, string, array, or object.

// ### **Basic understanding**

// - `accumulator` – Stores the result from previous iterations.
// - `currentValue` – Current element being processed.
// - `initialValue` – Starting value of the accumulator.
// - `return` – Updates the accumulator for the next iteration.

// ### **Patterns we practised**

// | Problem           | Accumulator    | Initial Value |
// | ----------------- | -------------- | ------------- |
// | Sum of Array      | Sum            | `0`           |
// | Count Occurrences | Object         | `{}`          |
// | Find Maximum      | Maximum number | `0`\*         |
// | Flatten Array     | Array          | `[]`          |
// | Group by Role     | Object         | `{}`          |
// | Remove Duplicates | Array          | `[]`          |

// *For maximum, `0` works for the given positive numbers. For general arrays, use the first element or `-Infinity`.*

// ### **Important concepts to remember**

// 1. **Implicit return:** Use when returning a single expression.
// 2. **Explicit return:** Use `{}` when writing multiple statements. Don't forget `return accumulator`.
// 3. **Ternary operator:** Short alternative for simple `if-else` conditions.
// 4. **Object frequency pattern:**

// `obj[key] = (obj[key] || 0) + 1`

// Gets the existing count or starts at `0`, then increments it.

// 5\. **Grouping pattern:**

// - Check whether the key exists.
// - If not, initialize an empty array.
// - Push the required value into that array.

// 6\. **Duplicate removal:** Use `includes()` to check whether an element already exists before pushing it.

// ### **Most important takeaway**

// `reduce()` is not limited to calculating sums. By changing the initial value and accumulator type, we can build:

// - Numbers → Sum, count, maximum.
// - Objects → Frequency counting, grouping.
// - Arrays → Flattening, removing duplicates.

// **Remember:** The initial value determines what type of result you're building, and the returned accumulator carries that result into the next iteration.








// 
// 
// 2. Is Palindrome or not 
// const isPalindrome=(s)=>{
//   const modifiedS=s.toLowerCase().replace(/[^a-z0-9]/g,"")
//   return modifiedS===modifiedS.split("").reverse().join("")
// }
// const str2="hello There, This is Mahesh.";
// console.log(isPalindrome(str2));//false

// const str2="A man, a plan, a canal: Panama";
// console.log(isPalindrome(str2)) //true

// without modifying 
// const isPalindrome=(s)=>{
//   console.log("s: ",s.toLowerCase()," s.split: "+s.split("").reverse().join("").toLowerCase());
//   return s.toLowerCase()===(s.split("").reverse().join("").toLowerCase())
// }

// const str2="A man, a plan, a canal: Panama";
// console.log(isPalindrome(str2)) //false


// Approach 2:Pointer Approach
// const isPalindrome=(s)=>{
//   const s1=s.toLowerCase().replace(/[^a-z0-9]/g,"");
//   let left=0,right=s1.length-1;
//   while(left<=right){
//     if(s1[left]!==s1[right])
//       return false;
//     left++, right--;
//   }
//   return true;
// }

// const str2="A man, a plan, a canal: Panama";
// console.log(isPalindrome(str2)) //true

// **Pattern:** String Normalization + Reverse Comparison

// **Understanding:**

// - `toLowerCase()` – Makes comparison case-insensitive.
// - `replace(/[^a-z0-9]/g, "")` – Removes spaces, punctuation, and special characters.
// - `split("")` → `reverse()` → `join("")` – Reverses the string.
// - Compare original normalized string with reversed string.

// **Why is the second approach failing?**

// - It doesn't remove spaces or punctuation.
// - `"A man, a plan, a canal: Panama"` contains spaces and special characters.
// - Lowercase conversion alone isn't enough.

// **Key Takeaways:**

// - Normalize strings before comparing when the problem ignores case and special characters.
// - Regex `[^a-z0-9]` matches anything other than letters and digits.
// - `g` flag ensures all matching characters are replaced.

// **Complexity:**

// - Time: O(n)
// - Space: O(n) – Creates normalized and reversed strings.

// **Interview Note:** Always check problem requirements: Should spaces, punctuation, and uppercase/lowercase differences be ignored?

// **New pattern learned:** String normalization before comparison.





// 
// 
// 3. Count Voewls in the String
// vowelsCount=(s)=>{
  // s=s.toLowerCase();
  // with includes
  // let count=0,Voewls="aeiou"
  // for (let i = 0; i < s.length; i++) {
  //   if(Voewls.includes(s[i]))
  //     count++;
  //   Voewls.match()
  // }
  // return count;

  // with match and short syntax
//   return (s.toLowerCase().match(/[aeiou]/ig) || []).length; //here i is for case insensitivity , so toLowerCase is redundant

// }
// console.log(vowelsCount("Mahesh"));//2
// console.log(vowelsCount("Aniket Atole"));//6


// **Pattern:** String Traversal + Character Matching

// **Approach 1: Using&#x20;**`includes()`

// - Store vowels in a string: `"aeiou"`.
// - Traverse each character using a `for` loop.
// - Check whether the vowels string includes the current character.
// - If yes, increment `count`.

// **Approach 2: Using&#x20;**`match()`**&#x20;+ Regex**

// - `toLowerCase()` – Converts the string to lowercase.
// - `/[aeiou]/ig` – Matches all vowels.
//   - – Matches any one character from the given set.
//   - `i` – Case-insensitive matching.
//   - `g` – Finds all matches, not just the first.
// - `match()` – Returns an array of matched vowels.
// - `|| []` – Handles cases where no vowels are found (`match()` returns `null`).
// - `.length` – Gives the total number of vowels.

// **Key Takeaways:**

// - `includes()` is useful for checking whether a character exists in a string.
// - `match()` with regex is a shorter alternative for finding multiple matching characters.
// - `|| []` prevents errors when there are no matches.

// **Complexity:**

// - Time: O(n)
// - Space: O(n) for the regex approach (stores matched vowels); O(1) auxiliary space for the loop approach.

// **Interview Note:** Both approaches are simple. Prefer the loop with `includes()` when explaining your logic; use regex when a concise solution is appropriate.



// 
// 
// 4. Count Charcter Frequency
// with the object for key and value 
// const freq=(str)=>{
// const ans={}
// for(let ch of str){
//   ans[ch]=(ans[ch] || 0)+1;
// }
// return ans;
// }
// console.log(freq("mahesh")); //{ m: 1, a: 1, h: 2, e: 1, s: 1 }

// // with the array and reduce method

// const freq1=(str)=>{
// const ans=[];
// // console.log("str.split: ",str.split(""));
// // console.log("str.split: ",str.split("").reduce((acc,cval)=>cval,""));

// console.log(str.split("").reduce((acc,cval)=>{acc[cval]=(acc[cval] || 0)+1; return acc;},{}));
// }
// console.log(freq1("mahesh")); //{ m: 1, a: 1, h: 2, e: 1, s: 1 }




// **Pattern:** Object + Key-Value + Counting

// **Understanding:**

// - Use an object where each character is a key and its count is the value.
// - `ans[ch] || 0` – Get existing count or initialize with `0`.
// - Increment count using `+1`.

// **Using&#x20;**`reduce()`**:**

// - Initial value: `{}` (empty object).
// - Accumulator (`acc`) stores the frequency object.
// - Current value (`cval`) represents the current character.
// - **Always return&#x20;**`acc` so it carries forward to the next iteration.

// **Important:** Without `return acc`, the accumulator becomes `undefined` in the next iteration.

// **Key Pattern to Remember:**

// ```
// obj[key] = (obj[key] || 0) + 1;
// ```

// **Complexity:**

// - Time: O(n)
// - Space: O(k), where k is the number of distinct characters.





// 
// 
// 5. Find the first non-repeating character
// const firstNonRep=(str)=>{
//   const freq={}
//   for(let s of str) freq[s]=(freq[s] || 0)+1;

//   // as we had the object , i just travsed on the object and checke dtehvalue equal to 1 , the Object.values and Object.keys and getting the key values in array from entries is imp 
//   // for(let [key,value] of Object.entries(freq)){
//   //   // console.log("f: ",Object.keys(f))
//   //   if(value==1) return key;
//   // }

//   // we can use the fine as well 
//   return [...str].find((char)=>freq[char]===1);
// }
// console.log(firstNonRep("aabbcdd"));



// ### **6. Find the First Non-Repeating Character**

// **Pattern:** Frequency Counting + Traversal

// **Understanding:**

// 1. First traversal: Build a frequency object to count each character.
// 2. Second traversal: Find the first character whose frequency is `1`.
// 3. Return that character.

// **Two approaches:**

// - `Object.entries()` – Gives `[key, value]` pairs from an object.
// - `find()` – Returns the first element satisfying a condition.

// **Important methods:**

// | Method                | Purpose                        |
// | --------------------- | ------------------------------ |
// | `Object.keys(obj)`    | Returns an array of keys       |
// | `Object.values(obj)`  | Returns an array of values     |
// | `Object.entries(obj)` | Returns key-value pairs        |
// | `find()`              | Returns first matching element |

// ### **Dot vs Bracket Notation**

// - `obj.key` – Accesses the literal property named `key`.
// - `obj[key]` – Uses the value stored in the variable `key` as the property name.

// Example:

// ```
// const freq = { a: 2, char: 99 };
// const char = "a";

// freq.char;  // 99
// freq[char]; // 2
// ```

// **Key Takeaways:**

// - Use bracket notation when the property name is stored in a variable.
// - `find()` is useful when you need the first matching element.
// - Frequency counting + second traversal is a common interview pattern.

// **Complexity:**

// - Time: O(n)
// - Space: O(k), where k is the number of distinct characters.

// **Remember:** First count, then find.



// 
// 
// Let's see how we faltten the Array
const flat=(a,depth)=>{
  // 
  // with flat and default level
  // return a.flat();
  // [ 1, 2, 3, 4, 5, 6, [ 7, 8, [ 9, 10 ] ] ]

  // 
  // with flat and depth 
  // return a.flat(Infinity)
//   [
//   1, 2, 3, 4,  5,
//   6, 7, 8, 9, 10
// ]

  // with reduce and concat, for depth 1 only
  // return a.reduce((acc,cVal)=>acc.concat(cVal),[])
  return a.reduce((acc,cVal)=>[...cVal,acc],)
  // [ 1, 2, 3, 4, 5, 6, [ 7, 8, [ 9, 10 ] ] ]

  // 
  // let's see with the recursive approach
  // let result=[];
  // for(let element of a){
  //   if(Array.isArray(element) ){
  //     result=result.concat(flat(element))
  //   }
  //   else{
  //     result.push(element);
  //   }
  //   }
  //   return result;
//     [
//   1, 2, 3, 4,  5,
//   6, 7, 8, 9, 10
// ]

// 
// if we say our array has to be 2d always, if we know the depth 
  // let result=[];
  // for(let element of a){
  //   if(Array.isArray(element) && depth>0 ){
  //     result=result.concat(flat(element,depth-1))
  //   }
  //   else{
  //     result.push(element);
  //   }
  //   }
  //   return result;

    // 
// if we say our array has to be 2d always for any dimentions (solution is wrong)
// let result=[];
// for(let element of a ){
//   if(Array.isArray(element)){
//     if(element.some((innerElement)=>Array.isArray(innerElement)))
//       result=result.concat(flat(element));
//     else
//       result.push(...element);
//   }
//   else{
//     result.push(element);
//   }
// }
// return result;
}
// const arr = [[1, 2], [3, 4],[5,6,[7,8,[9,10]]]];
// const arr = [[1, 2]];
// console.log(flat(arr,2));






// ## **7. Flatten an Array**

// **Pattern:** Array Traversal + Recursion + Accumulator

// ### **Approaches we practised**

// | Approach              | Understanding                              |
// | --------------------- | ------------------------------------------ |
// | `flat()`              | Flattens one level by default.             |
// | `flat(Infinity)`      | Flattens all nesting levels.               |
// | `reduce() + concat()` | Combines sub-arrays into an accumulator.   |
// | Recursion             | Calls the same function for nested arrays. |
// | Recursion + depth     | Decreases depth with each recursive call.  |

// ### **Important concepts**

// **1.&#x20;**`flat()`

// - `flat()` → Flattens one level.
// - `flat(2)` → Flattens two levels.
// - `flat(Infinity)` → Flattens completely.

// **2.&#x20;**`reduce() + concat()`

// - Initial value: `[]`.
// - Accumulator stores the resulting array.
// - `concat()` combines arrays without modifying the original array.

// **3. Recursion**

// - `Array.isArray()` checks whether an element is an array.
// - If yes, recursively call the same function.
// - Otherwise, push the element into the result.
// - Use `concat()` to collect the returned result from each recursive call.

// **4. Recursion with depth**

// - Pass `depth` as an additional parameter.
// - Decrease it only when entering a nested array.
// - When `depth` reaches `0`, keep remaining nested arrays as they are.

// ### **Key Takeaways**

// - `some()` checks whether at least one element satisfies a condition.
// - `...` (spread) expands array elements by one level.
// - Each recursive call has its own local variables and result.
// - Always collect the returned value from recursive calls.

// ### **Complexity**

// For an array containing `n` total elements:

// - Time: O(n) for a traversal-based flattening approach.
// - Space: O(n) for the resulting array, excluding recursion stack.

// ### **Interview Note**

// **Recognize the problem requirements first:**

// - Flatten one level → `flat(1)`
// - Flatten completely → `flat(Infinity)` or recursion.
// - Flatten up to a given depth → `flat(depth)` or recursion with a depth parameter.

// **One correction in your practice code:** Your `reduce()` attempt using `[...cVal, acc]` is not the correct accumulator pattern. Remember:

// `acc.concat(cVal)` combines the accumulator with the current element.

// Also, your last custom approach for keeping the deepest arrays intact is not a general solution for every possible input structure, so don't treat it as a standard flattening pattern yet.


// 
// 
// 7, Anagram or not 

// By finding freq and comparing thrie each key
// const isAnagram=(str1,str2)=>{
//   const str1Ans= getFreq(str1);
//   const str2Ans= getFreq(str2);

//   const keys1=Object.keys(str1Ans);

//   if(str1Ans.length !== str2Ans.length) return false;
//   return keys1.every((key)=>str1Ans[key]===str2Ans[key])

// }

// const getFreq=(str)=>{
//   return str.split("").reduce((acc,cVal)=>{acc[cVal]=(acc[cVal] ||0)+1; return acc},{});
// }

// 
// LET"S REVISE THE FREQUENCY APPROACH
const isAnagram=(str1,str2)=>{
  const str1Freq=(getFreq(str1));
  const str2Freq=(getFreq(str2));

  const str1keys=Object.keys(str1Freq);
  const str2keys=Object.keys(str2Freq);
  if(str1keys.length!==str2keys.length) return false;
  return str1keys.every((key)=>str1Freq[key]===str2Freq[key])
}
const getFreq=(str)=>{
  return str.split("").reduce((freq,cVal)=>{freq[cVal]=(freq[cVal] || 0)+1;return freq;},{});

}

// By sort , check how sort works 
// const isAnagram=(a,b)=>{
//   console.log("a.toLowerCase ",a.toLowerCase().split("").sort()) //[ 'a', 'e', 'h', 'h', 'm', 's' ]
//   return a.toLowerCase().split("").sort().join("")=== b.toLowerCase().split("").sort().join("");
// }
// console.log(isAnagram("mahesh","shhema")); //true
// console.log(isAnagram("mahesh","shhemama")); //false




// ## **7. Anagram or Not**

// **What is an Anagram?**

// Two strings are anagrams if they contain exactly the same characters with the same frequency, but the order can be different.

// Example: `"mahesh"` and `"shhema"` → `true`

// There are two common approaches.

// ### **1. Frequency Counter Approach**

// **Pattern: Frequency Counting + Object Comparison**

// 1. Create a frequency object for both strings.
// 2. Use `Object.keys()` to get their unique characters.
// 3. Compare the number of unique keys.
// 4. Use `every()` to check whether each character has the same frequency in both objects.

// Example:

// ```
// "mahesh" → { m: 1, a: 1, h: 1, e: 1, s: 1 }
// "shhema" → { s: 1, h: 2, e: 1, m: 1, a: 1 }
// ```

// Correction: These strings are **not** anagrams because `h` occurs twice in the second string.

// ### **2. Sorting Approach**

// **Pattern: Sort + Compare**

// 1. Convert both strings to lowercase (if case should be ignored).
// 2. Convert strings into arrays using `split("")`.
// 3. Sort both arrays.
// 4. Convert them back to strings using `join("")`.
// 5. Compare both sorted strings.

// ```
// "mahesh" → ["a", "e", "h", "h", "m", "s"]
// "shhema" → ["a", "e", "h", "h", "m", "s"]
// ```

// Both sorted strings are equal, so they are anagrams.

// ### **Understanding&#x20;**`sort()`

// ```
// [10, 5, 20, 2].sort((a, b) => a - b);
// // [2, 5, 10, 20]
// ```

// - `sort()` modifies the original array.
// - By default, it sorts elements as strings.
// - `(a, b) => a - b` gives ascending numeric order.
// - `(a, b) => b - a` gives descending numeric order.
// - Negative return → `a` comes first.
// - Positive return → `b` comes first.
// - Zero → equal for sorting.

// ### **Frequency vs Sorting**

// | Approach          | Time Complexity      | Space Complexity                  |
// | ----------------- | -------------------- | --------------------------------- |
// | Frequency Counter | O(n + m)             | O(k)                              |
// | Sorting           | O(n log n + m log m) | Depends on sorting implementation |

// Here, `k` is the number of unique characters.

// **When to use which?**

// - Frequency Counter: When you need to compare character counts.
// - Sorting: When you want a simpler approach to check whether two strings contain the same characters.

// **Interview pattern to remember:**

// Whenever a problem asks whether two strings contain the same elements regardless of order, think of:

// 1. Frequency Counter
// 2. Sorting + Comparison






// 8. Capitalize the first letter of each word

// with the map+slice
// const capitalize=(str)=>{
//   console.log(str.split(" "));
//   console.log(str.split(" ").map((s)=>s.charAt(0).toUpperCase()+s.slice(1)).join(" "));
// }

// capitalize("mahesh mane");


// 
// with for of loop
// const capitalize=(str)=>{

//   console.log(str.split(" ").map((word)=>{
//     let ans="";
//     for(let i=0;i<word.length;i++){
//       if(i==0)
//        ans+=word[i].toUpperCase();
//       else
//       ans+=word[i];
//     }
    
//     return ans;

//   }).join(" "))
// }
// capitalize("mahesh mane");



// 
// Let's Revise Capitalize 
capitalize("mahesh mane");
// const capitalize=(str)=>{
//   console.log(str.split(" "))
// }
// we get RefrenceError , for function expressions 

// 
// with function declaration 
// function capitalize(str){
//   // console.log(str.split(" ").map((s)=>s));
//   console.log(str.split(" ").map((s)=>(s.charAt(0).toUpperCase()+s.slice(1))).join(" "));
// }

function capitalize(str){
  // const splitted=str.split(" ");
  // console.log("splitted: ",splitted)
  console.log(str.split(" ").map((word)=>{
    let ans=""
      for(let i=0;i<word.length;i++){
    if(i==0)
      ans+=word[i].toUpperCase();
    else
      ans+=word[i];

  }
  return ans;

  }).join(" "))
}




// ## **Capitalize – Short Notes**

// ### **1. Function Declaration vs Expression**

// ```javascript
// // Function Declaration – works before definition
// capitalize("mahesh");

// function capitalize(str) {
//   return str;
// }

// // Function Expression – ReferenceError before initialization
// const capitalize = (str) => str;
// ```

// | Type                 | Hoisting                     |
// | -------------------- | ---------------------------- |
// | Function declaration | Fully initialized            |
// | `const` / `let`      | TDZ until initialization     |
// | `var`                | Initialized with `undefined` |

// ### **2. Capitalize Logic**

// ```javascript
// function capitalize(str) {
//   return str.split(" ")
//     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }
// ```

// ### **3. Methods to Remember**

// | Method          | Purpose                  |
// | --------------- | ------------------------ |
// | `split(" ")`    | String → Array           |
// | `map()`         | Transform each element   |
// | `charAt(0)`     | Get first character      |
// | `toUpperCase()` | Convert to uppercase     |
// | `slice(1)`      | Get remaining characters |
// | `join(" ")`     | Array → String           |

// ### **4. Important&#x20;**`slice()`**&#x20;Rules**

// ```javascript
// "mahesh".slice(1);    // "ahesh"
// "mahesh".slice(0, 3); // "mah"
// "mahesh".slice(-2);   // "sh"
// ```

// - Start index included.
// - End index excluded.
// - Negative index counts from the end.
// - Does not modify the original.

// ### **5. Alternative Pattern**

// Using a loop:

// - Initialize empty string.
// - Traverse each character.
// - Capitalize when `i === 0`.
// - Append remaining characters normally.

// **Complexity:** O(n) time, O(n) space.

// **Main pattern:** `split → map → charAt + slice → join`.





