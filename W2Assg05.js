// if-else, switch case

// Function to launch browser
function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Launching Chrome browser");
    } else {
        console.log("Launching another browser");
    }
}

// Function to run tests
function runTests(testType) {
    switch (testType) {
        case "smoke": console.log("Running Smoke Tests");
            break;

        case "sanity": console.log("Running Sanity Tests");
            break;

        case "regression": console.log("Running Regression Tests");
            break;

        default: console.log("Running Smoke Tests");
    }
}


// Calling the functions
launchBrowser("chrome");
launchBrowser("firefox");

runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("performance");
