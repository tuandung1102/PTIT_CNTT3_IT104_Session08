function printMessage<T>(condition: boolean, trueMessage: T, falseMessage: T): void {
  if (condition) {
    console.log(trueMessage);
  } else {
    console.log(falseMessage);
  }
}

let isGreeting: boolean = true;
printMessage<string>(isGreeting, "Xin chào", "Tạm biệt");