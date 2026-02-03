
function delaySync(ms) {
    return new Promise((resolve, reject) => {
        let start = Date.now();
        let now = start;
        while (now - start < ms) now = Date.now();
        resolve("foo");
    });
}


function delayASync(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {resolve("foo");}, ms);
    });               
}
        

const FuncAsync = async () => {
   try {
        s = await delaySync(5000);
        console.log(s)
        console.log("Await Finished")
    } catch (error) {
        console.log(error);
    }            


    // try {
    //     s = await delayASync(5000);
    //     console.log(s)
    //     console.log("Await Finished")
    // } catch (error) {
    //     console.log(error);
    // }

}


console.log("Antes");
FuncAsync();
console.log("Despues");
