var timer = null;

export const  debounce=(fn,wait)=>{
  return function(){
      if(timer !== null){
          clearTimeout(timer);
      }
      timer = setTimeout(fn,wait);
  }
}

