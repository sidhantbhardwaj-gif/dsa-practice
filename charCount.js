
function charCount(str){
  let map = {};
  let count = 0
  for(let i=0; i<str.length; i++){
    map[str[i]] = (map[str[i]] || 0)  + 1;
  
  }
  return  map;
}