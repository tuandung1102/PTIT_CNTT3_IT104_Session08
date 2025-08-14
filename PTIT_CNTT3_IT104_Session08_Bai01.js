var WeekDays;
(function (WeekDays) {
    WeekDays["Monday"] = "Monday";
    WeekDays["Tuesday"] = "Tuesday";
    WeekDays["Wednesday"] = "Wednesday";
    WeekDays["Thursday"] = "Thursday";
    WeekDays["Friday"] = "Friday";
    WeekDays["Saturday"] = "Saturday";
    WeekDays["Sunday"] = "Sunday";
})(WeekDays || (WeekDays = {}));
function printEnumValues(enumObj) {
    var values = Object.values(enumObj);
    values.forEach(function (value, index) {
        console.log("".concat(index + 1, ". ").concat(value));
    });
}
console.log("Danh sách các ngày trong tuần:");
printEnumValues(WeekDays);
