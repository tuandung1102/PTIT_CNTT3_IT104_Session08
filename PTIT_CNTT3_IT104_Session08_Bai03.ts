function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse();
}

const numberArray = [1, 2, 3, 4, 5];
const stringArray = ["a", "b", "c"];
const mixedArray = [1, "hello", true];

const reversedNumbers = reverseArray(numberArray);
const reversedStrings = reverseArray(stringArray);
const reversedMixed = reverseArray(mixedArray);

console.log(reversedNumbers); 
console.log(reversedStrings);
console.log(reversedMixed); 