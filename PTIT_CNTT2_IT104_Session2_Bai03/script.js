function typeConsole(type = "log") {
    if (type === "log") {
        console.log("Đây là type log");
    } else if (type === "error") {
        console.error("Đây là type error");
    } else if (type === "warn") {
        console.warn("Đây là type warn");
    }
}
typeConsole("log");
typeConsole("error");
typeConsole("warn");
typeConsole();
