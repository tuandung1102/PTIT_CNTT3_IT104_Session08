enum WeekDays {
  Monday = "Monday",
  Tuesday = "Tuesday",
  Wednesday = "Wednesday",
  Thursday = "Thursday",
  Friday = "Friday",
  Saturday = "Saturday",
  Sunday = "Sunday"
}

function printEnumValues<T>(enumObj: T): void {
  const values = Object.values(enumObj);
  values.forEach((value, index) => {
    console.log(`${index + 1}. ${value}`);
  });
}

console.log("Danh sách các ngày trong tuần:");
printEnumValues(WeekDays);