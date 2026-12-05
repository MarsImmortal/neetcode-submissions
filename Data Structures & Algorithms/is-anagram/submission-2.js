
class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    // isAnagram(s, t) { //space : o(1) and time : o(n) better than the sort method. 
    //     if (s.length !== t.length) {
    //         return false;
    //     }

    //     const countS = {};
    //     const countT = {};
    //     for (let i = 0; i < s.length; i++) {
    //         countS[s[i]] = (countS[s[i]] || 0) + 1;
    //         countT[t[i]] = (countT[t[i]] || 0) + 1;
    //     }

    //     for (const key in countS) {
    //         if (countS[key] !== countT[key]) {
    //             return false;
    //         }
    //     }
    //     return true;
    // }
    // isAnagram(s,t){
    //     if (s.length !== t.length){
    //         return false;
    //     }
    //     const count = new Array(26).fill(0); //hash table for all the alphabets provision
    //     for (let i =0; i<s.length; i++){
    //         count[s.charCodeAt(i) - 'a'.charCodeAt(0)]++;
    //         count[t.charCodeAt(i) - 'a'.charCodeAt(0)] --;
    //     }
    //     return count.every(val => val ===0);

    // }

    isAnagram(s, t){
        return t.split('').sort().join() === s.split('').sort().join();

}

}
