 console.log("JS File linked Successfully !")


 String Manipulation Functions

 Reverse String Function

 str = "Hello"

 output = "olleH"

 function ReverseString(str) {
     return str.split('').reverse().join('')
 }


 console.log(ReverseString("Test"));


 Count Caracters

 function CountCaracters(str) {
     var count = 0;
     for (var el of str) {
         if (el != " " && el != "."){
             count += 1
         }
     }
     return console.log(count)
 }




 run function
 CountCaracters("Hello World.");



Array Functions:


 function MaxMin(arr) {
     return console.log([Math.min(...arr), Math.max(...arr)])
 }

 var array = [-5, 5, 200, 10]
 MaxMin(array)


 find sum of all elements in an array

 function sum(arr) {
     var total = 0;
     for (var el of arr) {
         total += el
     }

     return total
 }


 var array = [10, 30, 40, 20]
 console.log(sum(array))


 filter function

 function filter(arr) {
     return arr.filter((el) => typeof(el) === "number");
 }

 var array = [10, false, -40, "30", null]


 console.log(filter(array))


 Factoriel
 5 * 4 * 3 * 2 * 1
 function Factorial(n) {
     var result = 1
     var i = n-1
    do {
      result *=  i
     
     i = i - 1
    
    } while (i > 0);

    return console.log(result)

     if (n === 0 || n === 1) {
        return 1
    }
     else {
           var result = 1;
     for (var i = 2; i <= n; i++) {
         result *= i;
         console.log(result)
     }
     return result;
 } 
    }



 console.log(Factorial(5))




 function factorial(n) {
   if (n === 0 || n === 1) {
     console.log(1);
     return 1;
   }
   result = n * factorial(n - 1);
   console.log(result);
   return result;
 }
 factorial(5);


 function factorial(n) {
   if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
 }
 console.log(factorial(5));



 function generateFibonacci(n) {
   if (n <= 0) return [];
  if (n === 1) return [0];
  
   const sequence = [0, 1];
   for (let i = 2; i < n; i++) {
    const nextTerm = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextTerm);
  }
  
   return sequence;
 }


 console.log(generateFibonacci(10)); 
utput: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]