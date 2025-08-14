function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((flat, current) => flat.concat(current), []);
}

const numberArray = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numberArray)); 

const stringArray = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(stringArray)); 

interface Item {
    id: number;
    name: string;
}
const itemArray: Item[][] = [
    [{ id: 1, name: "Item1" }, { id: 2, name: "Item2" }],
    [{ id: 3, name: "Item3" }],
    [{ id: 4, name: "Item4" }, { id: 5, name: "Item5" }]
];
console.log(flatten(itemArray)); 
