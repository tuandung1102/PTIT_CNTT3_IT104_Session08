function flatten(arr) {
    return arr.reduce(function (flat, current) { return flat.concat(current); }, []);
}
var numberArray = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numberArray));
var stringArray = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(stringArray));
var itemArray = [
    [{ id: 1, name: "Item1" }, { id: 2, name: "Item2" }],
    [{ id: 3, name: "Item3" }],
    [{ id: 4, name: "Item4" }, { id: 5, name: "Item5" }]
];
console.log(flatten(itemArray));
