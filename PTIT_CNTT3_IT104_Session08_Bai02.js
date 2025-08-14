function printMessage(condition, trueMessage, falseMessage) {
    if (condition) {
        console.log(trueMessage);
    }
    else {
        console.log(falseMessage);
    }
}
var isGreeting = true;
printMessage(isGreeting, "Xin chào", "Tạm biệt");
