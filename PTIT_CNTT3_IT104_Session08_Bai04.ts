function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const obj1 = { name: "John", age: 30 };
const obj2 = { city: "Hanoi", job: "Developer" };

const merged = mergeObjects(obj1, obj2);

console.log(merged); 

const obj3 = { id: 1, active: true };
const obj4 = { scores: [90, 85, 88] };

const merged2 = mergeObjects(obj3, obj4);

console.log(merged2); 