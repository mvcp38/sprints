//For Each
// Ausführt die gegebene funktion für jedes einzelne element
//array.forEach((element, index, array) => {
  // your code here
//});

const fruits = ['apple', 'banana', 'mango'];

fruits.forEach((fruit, index) => {
  console.log(`${index + 1}: ${fruit}`);
});


//oder:

function mylog(fruit: string, index:  number) {
  console.log(`${index + 1}: ${fruit}`);
}

fruits.forEach(mylog);

//Map
// Erstellt ein neues Array, das die Ergebnisse der auf jedes Element angewendeten Funktion enthält
const numbers = [1, 2, 3, 4, 5];
const doubledNumbers = numbers.map((num) => num * 2);
console.log(doubledNumbers);
//doubledNumbers = [2, 4, 6, 8, 10]

// Filter
// Erstellt ein neues Array mit Elementen, für die die Funktion true zurückgibt
const filteredNumbers = numbers.filter((num) => num > 2);
console.log(filteredNumbers);
//filteredNumbers = [3, 4, 5]