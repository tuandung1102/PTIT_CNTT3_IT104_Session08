function reverseArray(arr) {
    return arr.slice().reverse();
}
var numberArray = [1, 2, 3, 4, 5];
var stringArray = ["a", "b", "c"];
var mixedArray = [1, "hello", true];
var reversedNumbers = reverseArray(numberArray);
var reversedStrings = reverseArray(stringArray);
var reversedMixed = reverseArray(mixedArray);
console.log(reversedNumbers);
console.log(reversedStrings);
console.log(reversedMixed);
