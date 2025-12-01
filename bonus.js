var createCounter = function(init) {

    x= init ;
    init = init ;  
    function increment (){
        init ++ ;
        return init  ;
    }
    function decrement (){
         init -- ;
         return init ;

    }
    function reset(){
        init = x ; 
        return init ; 
    }
    return {increment ,  decrement , reset}
    
    
};

const counter = createCounter(0);
console.log(counter.increment());
console.log(counter.reset());
console.log(counter.decrement());
