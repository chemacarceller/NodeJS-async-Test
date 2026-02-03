// npm install node-fetch@2

const fetch = require('node-fetch');

// function that generates a synchronous delay of ms
// returning a promise
function delaySync(ms) {
    return new Promise((resolve, reject) => {
        let start = Date.now();
        let now = start;
        while (now - start < ms) now = Date.now();
        resolve("foo");
    });
}

// function that generates an asynchronous delay of ms
// returning a promise
function delayASync(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {resolve("foo");}, ms);
    });               
}
        
// main functions
// resolves the promises of the synchronous and the asynchronous delay
// Notice : Even if a promise resolves, if the code to be executed is synchronous, all script code is paused; this can be seen because the text "After" does not appear until the promise has resolved.
// Notice : If the promise code is asynchronous, `await` only pauses the code within the `async` function; the rest of the code remains uninterrupted. This is evident because the `After` text appears immediately after the asynchronous function is called, before the promise is resolved.
//          In this case the text "Await finished" then appears once the promise has been resolved.

const FuncSync = async () => {
    try {
         console.log("Await Beginning FuncSync");
         // It doesn't matter here whether we use `await` or not, because since the `delaySync` function is synchronous, it will block all script execution.
         await delaySync(5000);
         console.log("Await Finished FuncSync");
    } 
    catch (error) {
         console.log(error);
    }
}

const FuncAsync = async () => {
    try {

        console.log("Await Beginning FuncAsync");

        // Can be used with await what stops the code or without not blocking the code
        // await delayASync(5000);
        await delayASync(5000);

        // API request. The `await` is mandatory, so that fetch doesn't block the code, to garantee that the result is available to continue processing
        r = await fetch("https://api.chucknorris.io/jokes/random");
        data = await r.json();
        console.log(data.value);

        console.log("Await Finished FuncAsync");

    } catch (error) {
        console.log(error);
    }

}


console.log("Before Sync");
FuncSync();
console.log("After Sync");

console.log("Before Async");
FuncAsync();
console.log("After Async");

// Notice : the exit messages follow the order of the function calls, not the order of the function completions regarding to the nodejs event loop