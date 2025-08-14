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
function mergeObjects(obj1, obj2) {
    return __assign(__assign({}, obj1), obj2);
}
var obj1 = { name: "John", age: 30 };
var obj2 = { city: "Hanoi", job: "Developer" };
var merged = mergeObjects(obj1, obj2);
console.log(merged);
var obj3 = { id: 1, active: true };
var obj4 = { scores: [90, 85, 88] };
var merged2 = mergeObjects(obj3, obj4);
console.log(merged2);
