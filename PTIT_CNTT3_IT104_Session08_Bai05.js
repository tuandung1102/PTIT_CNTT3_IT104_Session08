function findFirstEven(arr, predicate) {
    return arr.find(predicate);
}
var numbers = [1, 3, 4, 6, 7, 8];
var firstEvenNumber = findFirstEven(numbers, function (num) { return typeof num === 'number' && num % 2 === 0; });
console.log(firstEvenNumber);
var items = [
    { value: 1, name: "Item1" },
    { value: 3, name: "Item2" },
    { value: 4, name: "Item3" },
    { value: 6, name: "Item4" }
];
var firstEvenItem = findFirstEven(items, function (item) { return item.value % 2 === 0; });
console.log(firstEvenItem);
var oddNumbers = [1, 3, 5, 7];
var noEven = findFirstEven(oddNumbers, function (num) { return typeof num === 'number' && num % 2 === 0; });
console.log(noEven);
