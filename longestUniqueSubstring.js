function longestUniqueSubstring(str){
  let left = 0; 
  let set = new Set();
  let max = 0;
  for(let right=0; right<str.length; right++){
      while(set.has(str[right])){
        set.delete(str[left]);
        left++;
      }
      set.add(str[right])
      max = Math.max(max, set.size);
      }
        return max;
  }
