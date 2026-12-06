class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len (s) != len(t):
            return False
        countS, countT = {}, {}

        for i in range (len(s)):
            countS[s[i]] = 1+countS.get(s[i],0)
            countT[t[i]] = 1+countT.get(t[i],0)
            #building the hash maps
        for c in countS:
            if countS[c]!=countT.get(c,0):
                return False
        #iterating through the hashmaps
            
        return True