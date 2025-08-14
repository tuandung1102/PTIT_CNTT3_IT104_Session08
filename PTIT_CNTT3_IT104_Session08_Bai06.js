function findElement(arr, value) {
    return arr.find(function (item) { return item === value; });
}
var numberArray = [1, 2, 3, 4, 5];
console.log(findElement(numberArray, 3));
console.log(findElement(numberArray, 6));
var stringArray = ["apple", "banana", "orange"];
console.log(findElement(stringArray, "banana"));
console.log(findElement(stringArray, "grape"));
var userArray = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Bob" }
];
console.log(findElement(userArray, { id: 2, name: "Jane" }));
console.log(findElement(userArray, userArray[1]));
