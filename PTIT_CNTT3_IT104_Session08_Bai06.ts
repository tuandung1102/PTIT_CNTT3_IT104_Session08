function findElement<T>(arr: T[], value: T): T | undefined {
    return arr.find(item => item === value);
}

const numberArray = [1, 2, 3, 4, 5];
console.log(findElement(numberArray, 3)); 
console.log(findElement(numberArray, 6));

const stringArray = ["apple", "banana", "orange"];
console.log(findElement(stringArray, "banana")); 
console.log(findElement(stringArray, "grape")); 

interface User {
    id: number;
    name: string;
}
const userArray: User[] = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Bob" }
];
console.log(findElement(userArray, { id: 2, name: "Jane" })); 
console.log(findElement(userArray, userArray[1])); 