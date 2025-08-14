var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function partialUpdate(obj, updates) {
    return __assign(__assign({}, obj), updates);
}
var person1 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person1, { age: 31 }));
var person2 = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person2, { name: 'Bob', job: 'Designer' }));
var user = { id: 1, name: 'John', details: { email: 'john@example.com', active: true } };
console.log(partialUpdate(user, { details: { email: 'john.doe@example.com' } }));
