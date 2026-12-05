
class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let numsv = [];  // Initialize numsv as an empty array
        for (let i = 0; i < nums.length; i++) {
            if (numsv.includes(nums[i])) {  // Check if nums[i] is already in numsv
                return true;
            } else {
                numsv.push(nums[i]);  // Add nums[i] to numsv if not already present
            }
        }
        return false;  // Return false if no duplicates are found
    }
}
    
