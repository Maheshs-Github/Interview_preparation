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


