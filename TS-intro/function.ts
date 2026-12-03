// param type annotation
function add(a:number ,b:number){
    return a + b
}


let sum1 =add(12,23.4)
console.log(sum1)


// param type annotation with function return type
function add_values(a:number,b:number) : number{
     return a + b
}



//funcs that dont return a value : void 


function greeting(name : string) :void{
    console.log("Hello " , name)
}

greeting("Jack")


function hello(name ?: string) : void{
    console.log(`Hello ${name}`)
}

hello("Anne")
hello()