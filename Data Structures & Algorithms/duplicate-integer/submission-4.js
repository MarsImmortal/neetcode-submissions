
// class Solution {
//     /**
//      * @param {number[]} nums
//      * @return {boolean}
//      */
//     hasDuplicate(nums) {
//         let numsv = [];  // Initialize numsv as an empty array
//         for (let i = 0; i < nums.length; i++) {
//             if (numsv.includes(nums[i])) {  // Check if nums[i] is already in numsv
//                 return true;
//             } else {
//                 numsv.push(nums[i]);  // Add nums[i] to numsv if not already present
//             }
//         }
//         return false;  // Return false if no duplicates are found
//     }
// }

// class Solution 
// {
//     hasDuplicate(nums)
//     {
//         for (let i =0; i<nums.length; i++)
//         {
//             for (let j=i+1; j<nums.length; j++)
//             {
//                 if (nums[i] === nums[j]){
//                     return true;
//                 }
//             }
//         }
//         return false; 
//     }
// }
// //space and time complexity = o(1) o(n^2)

// //Sorting 
// class Solution{
//     hasDuplicate(nums){
//         nums.sort((a,b)=> a-b); //time : log n
//         for (let i =0; i<nums.length; i++){ //time : n
//             if (nums[i] === nums[i+1]){
//                 return true
//             }
//         }
//         return false;
//     }
// }

// class Solution{
//     hasDuplicate(nums){
//         const seen = new Set();
//         for (const i of nums){
//             if (seen.has(i)){
//                 return true;
//             }
//             seen.add(i);
//         }
//         return false;
//     }
// }

class Solution{
    hasDuplicate(nums){
        return !(new Set(nums).size === nums.length);
    }
}    

