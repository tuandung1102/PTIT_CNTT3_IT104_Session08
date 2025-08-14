function findFirstEven<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
    return arr.find(predicate);
}

const numbers = [1, 3, 4, 6, 7, 8];
const firstEvenNumber = findFirstEven(numbers, (num) => typeof num === 'number' && num % 2 === 0);
console.log(firstEvenNumber); 

interface Item {
    value: number;
    name: string;
}
const items: Item[] = [
    { value: 1, name: "Item1" },
    { value: 3, name: "Item2" },
    { value: 4, name: "Item3" },
    { value: 6, name: "Item4" }
];
const firstEvenItem = findFirstEven(items, (item) => item.value % 2 === 0);
console.log(firstEvenItem); 

const oddNumbers = [1, 3, 5, 7];
const noEven = findFirstEven(oddNumbers, (num) => typeof num === 'number' && num % 2 === 0);
console.log(noEven); 