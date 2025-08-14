function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}

const person1 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person1, { age: 31 }));

const person2 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person2, { name: 'Bob', job: 'Designer' }));


interface User {
    id: number;
    name: string;
    details: { email: string; active: boolean };
}
const user: User = { id: 1, name: 'John', details: { email: 'john@example.com', active: true } };
console.log(partialUpdate(user, { details: { email: 'john.doe@example.com' } }));
