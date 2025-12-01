// part 1 

// Q1 

function sum(){
  var num = "123"
var sum = 7 + Number(num) 
console.log(sum);
}
// sum();

//===============================// 

// Q2

function falsy (){
  var value = 0
if (!value){
    console.log('invalid');
}
else{
    console.log('valid');
}

}
// falsy();
// ==============================//

// Q3

function odds(){
  for (var i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; 
  }
  console.log(i); 
}
}
// odds()



// ==============================//

// Q4

function evens (){
  var arr = [1, 2, 3, 4, 5];
var arr2 = arr.filter((num)=> num % 2 == 0 )
console.log(arr2);
}
// evens();

// ==============================//

// Q5

function spread(){
  var arr1 = [1,2,3]
var arr2 = [4,5,6]
var arr3 = [...arr1,...arr2]
console.log(arr3);
}
// spread();

// ==============================//

// Q6
function day (){
  
function getDay(dayNumber) {
  let dayName;
  
  switch (dayNumber) {
    case 1:
      dayName = "Sunday";
      break;
    case 2:
      dayName = "Monday";
      break;
    case 3:
      dayName = "Tuesday";
      break;
    case 4:
      dayName = "Wednesday";
      break;
    case 5:
      dayName = "Thursday";
      break;
    case 6:
      dayName = "Friday";
      break;
    case 7:
      dayName = "Saturday";
      break;
    default:
      dayName = "la la mesh sa7";
  }
  
  return dayName;
}


console.log(getDay(1)); 
console.log(getDay(5)); 
console.log(getDay(10));
}
// day();

// ==============================//

// Q7

function len(){
  const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);
console.log(lengths); 
}
// len();

// =============================//

// Q8

function div(){
  function divisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return " both";
  } else if (num % 3 === 0) {
    return " by 3";
  } else if (num % 5 === 0) {
    return " by 5";
  } else {
    return "Not divisible by 3 or 5";
  }
}
console.log(divisible(15)); 
}
// div();

// =============================// 

// Q9
function squaring (){
  const square = (n)=>{
    return n * n
};
console.log(square(5)); 
}
// squaring();

//============================//

//Q10
function person (){
  function formatPerson({name, age}) {
  return `${name} is ${age} years old`;
}
const person = {name: 'badawy', age: 20};
console.log(formatPerson(person)); 
}
// person();

// ============================//

//Q11
function multipleSums (){
  function sumAll(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));
}
// multipleSums();


// ============================//

// Q12

function delaying(){
  function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayedSuccess().then(console.log); 
}
// delaying();

// ============================//

// Q13
function max (){
  function maxInArray(arr) {
  return Math.max(...arr);
}
console.log(maxInArray([1, 3, 7, 2, 4])); 
}
// max();

// ============================//

// Q14
function keys (){
  function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({name: "John", age: 30})); 
}

// keys();

// ============================//

// Q15
function split(){
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox")); 
}

// split();


//===========================//

// part 2


//Q1 
// for each can iterate over array but no control over loop like break and continue
// يععني لازم تعدي علي اللوب كلها مينفعش تفوت ولا تكسر اللوب بستخدمها لو عايز اطبق حاده علي كل اللوب  
// const arr = [1,2,3];
// arr.forEach(num => {
//   console.log(num);
// });

// for ...of can use break and continue and used for more controlling loop can be used in the repeated iterators and inn set and strings
// يعني اقدر اتحكم في اللوب اكتر واكسرها واستخدمها في حاجات تانيه زي السترينج وكده 
// const arr = [1,2,3];
// for (let num of arr) {
//   if (num === 2) continue; 
//   console.log(num);
// }

//===========================//

// Q2 
// hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of their containing scope 
// the (var) is hoisted by undefined but (let ,const) are not hoisted by undefined 
// hoisting يعني (رفع) 
//  for var  ==> undifiend  
// console.log(a);
// var a = 5;

// for let  and const ==> error 
// console.log(a);
// let a = 5;
 

// Temporal Dead Zone is like red zone its only for lat and const and its the zone from starting the scoope until initialization
// زون مينفعش تلمس فيها المتغير لحد ما تعرفه علشان هيدي ايرور بس مع  let and const only 

// for let  and const ==> error 
// console.log(a);
// let a = 5;

//===========================//

// Q3

// =
// is loosly equality بتقارن القيم بس مش النوع 
// makes type coercion بتحول النوع علشان تعمل ال equality  
// مش احسن حاجه في الداتا المهمه 

// 5 == "5"     
// 0 == false 


// ===
//  strictly equality بتقارن القيم والنوع مع بعض
// no type coercion مفيش تحويل نوع
// احسن بكتير في الداتا المهمه

// 5 === "5"  
// 0 === false

//===========================//

// Q4

// try and catch is used for error handling in JavaScript where you put the code that may throw an error in the try block and handle the error in the catch block
// لو حاسس ان في كود هيرمي ايررور بستخدمها بحط الكود في ال try  ولو في ايررور بيرجع في ال catch
// important in dealing with asynchronous code and promises cause the errors in async code are not caught by traditional error 
// but in async/await you can use try and catch to handle errors effectively
// الasync كود العادي لما بيحصب فيه ايررور مش بيطلع بالطريقه العاديه علشان كده ممكن استخدم try and catch in async/await functions 
//  tp prevent the app from crashing and handling the errors

//===========================//

// Q5

// type coercion is done by the JavaScript itself when performing a certain operation 
// var x ="5" + 1   
// var y = "5" - 1  
// console.log(x);
// console.log(y);
//5 == "5"  
// هنا java script ذات نفسه هو اللي بيحول علشان يتم العمليه زي الامثله دول 

// type conversion is done manually by the developer using functions like Number() , String() , Boolean()
// هنا بعمل انا التحويل بنفسي 
//var x = Number("123");  
//var y = String(50);  
//console.log(x);
//console.log(y);

//===========================//

