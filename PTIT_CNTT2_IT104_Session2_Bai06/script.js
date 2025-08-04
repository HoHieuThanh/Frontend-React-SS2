function checkEndString(longString, shortString) {
    return longString.endsWith(shortString);
}
console.log(checkEndString("Hello, world!", "world!"));
console.log(checkEndString("Hello, world!", "hello!"));