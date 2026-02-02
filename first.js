// variables in Javascript 

// var naam = "Anmol"; // var main kya change kar sakti hoon dubara bhi same naam de sakte ho 
//  var naam = 'aman ';
// let naam ="annu " let main change kar sakte ho but same naam nhi de sakte ho
//  naam = "priya"
// const naam = "kreeti" // const main change nhi kar sakti ho or same naam bhi nhi de sakti ho
//      naam = "harneet"


//Data types in Javascript 
// let anmol = "Anmol";
// let name = anmol; // string
// const age = 25; // number
// const on = true ; // boolean
// const box = null ; // null

// console.log(typeof name);
// console.log(typeof age );
// console.log(typeof on );
// console.log(typeof box );

//Operators in Javascript
// Arithmetic Operators
//+, - , * , / , % , ++ , --
// let a=15;
// b=34;
// //c=a+b;
// //console.log(c)
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(b/a);
// console.log(b%a);



// const obj ={
//     name: "gojo",
//     age: 20,
//     data: [{ 
// name: "geto"  
//     }]
// }

// const arr =[{
//     name:"javaScript",
//     data:{
//         obj 
//     }

// }]
// console.log(arr[0].data.obj.data[0].name);

// const arr = [1,2,3,4,5];
//     "javascript"
//     10,
//     11, 
//      { name: "react" }


// const arr  = [20,33,12,25,67,] 
//  const newarr=arr.filter((item,index)=>{
//     return item % 2 ===0;
//  })
//  console.log(newarr);

//  const arr1 = [2, 4, 6, 7, 10];
//   const newarr1 = arr1.map((item, index) => {
//     return item * 3;
//   });
//   console.log(newarr1); 

//  const ayush =arr.map((item,index)=>{
//     return item >  25

//  })
//      console.log(ayush);


//     const calculation = (...arr) =>{
//              console.log(arr) 
//           return arr.map((item)=> item + 10)

//     }

//     console.log(calculation([ 1,2,3,4,5])); 


// filter method se ham koi vi array me se condition ke basis pe naya array bana sakte hai
// map method se ham koi vi array ke har ek element pe koi vi operation kar sakte hai or naya array bana sakte hai
// const arr =[2,3,4,6,7,4]
// const newarr=(arr.filter((items)=>{
//  return items>3
// }))
// console.log(newarr)




//    const arr = [2,4,6,10,12]
//    const arr1=(arr.map((items)=>{
//      return items*2

//    }))
//      console.log(arr1)






// methods in js 

//isInteger
//parseInt 
//parseFloat 
//math.round
//math.floor
//math.random
//new Date()
//getfullyear()
//getMonth()
//getDay
//getdate
//Gethour
//getMinutes
//getSeconds
//GetTime()

//moment library is used for show the time on frontend of different different country 

//setTimeout()



// let box = 50
// console.log(Number.isInteger(box))
// // Number.isInteger(50)


// let bags = 300
// console.log (Number.isInteger(bags))
// // Number.isInteger(300)




//  const arr = [23,10,1,23,19]
//     console.log(Math.max(...arr))
//    console.log(Math.min(...arr))


//    const arr7 = [45,78,98,56,12 ]
//    console.log(Math.max(...arr7))
//     console.log(Math.min(...arr7))


// const arr = [23,10,1,24]  
// arr.sort((a,b)=> a - b)
// console.log(arr)


//   const arr1 = [45,78,98,56,12 ]
//   arr1.sort((a,b)=> b - b)
//   console.log(arr1)


// const arr4 = ["banana", "apple", "mango", "cherry", "blueberry"]
// arr4.sort((a, b) => a - b)
// console.log(arr4)



  const obj = {
    name: "anmol",
    age: 25,
    city: "delhi"
  }
    console.log(obj.name)
    console.log(obj.age)
    console.log(obj.city)


    const obj1 = {

    }