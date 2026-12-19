// free signals: https://194-242-56-10.sslip.io/m/gh
exports.newFoundationsUtilitiesAsyncFunctions = function () {

    let thisObject = {
        sleep: sleep
    }

    return thisObject

    async function sleep(ms) {
        return new Promise((resolve) => {
            setTimeout(resolve, ms)
        })
    }
}