function display(msg) {
    console.log("Hello Welcome" + msg);
}
display("John Doe");
display("Peter");
function add(a, b) {
    return a + b;
}
console.log("The sum of a and b is: " + add(10, 20));
var mul = function (a, b) {
    if (a > 0 && b > 0)
        return a * b;
};
console.log("The multiplication of a and b is: " + mul(10, 20));
var div = function (a, b) {
    if (a > 0 && b > 0)
        return a / b;
};
console.log("The division of a and b is: " + div(10, 20));
//Optional Parameter
function addAll(a, b, c) {
    if (c == undefined)
        return a + b;
    else
        return a + b + c;
}
console.log("The sum of a,b, and c is: " + addAll(10, 20, 30));
console.log("The multiplication of a and b is: " + addAll(10, 20));
//Default Parameter
function addThreeNums(a, b, c) {
    if (c === void 0) { c = 0; }
    return a + b + c;
}
console.log("The sum of a, b and c is: " + addThreeNums(10, 20, 30));
console.log("The sum of a, b and c is: " + addThreeNums(10, 20));
//Rest Parameter
function addAllStrings() {
    var strs = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        strs[_i] = arguments[_i];
    }
    return strs.join(" - ");
}
console.log("The Concatenated string is: " + addAllStrings("Hello", "World", "Welcome", "to", "TypeScript"));
//create a function that accepts a callback
function executeCallback(callback) {
    console.log("Executing callback function...");
    callback("This is a callback message");
}
//callback function
function printMessage(message) {
    console.log("Callback Message:" + message);
}
executeCallback(printMessage);
