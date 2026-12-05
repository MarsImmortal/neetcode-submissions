class Solution {
    isAlphanumeric(char){
        if (char >= 'A' && char<= 'Z' ||
        char >= 'a' && char<='z' ||
        char >= '0' && char<='9')
        {
            return true;
        } 
        return false;
    }
    isPalindrome(s){
        let newStr = '';
        for (let c of s){
            if (this.isAlphanumeric(c)){
                newStr += c.toLowerCase(); 
            }
        }
        return newStr === newStr.split('').reverse().join('')

    }
}