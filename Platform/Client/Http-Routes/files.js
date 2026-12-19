// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
exports.newFilesRoute = function newFilesRoute() {
    const thisObject = {
        endpoint: 'Files',
        command: command
    }

    return thisObject

    function command(httpRequest, httpResponse) {
        let requestPathAndParameters = httpRequest.url.split('?') // Remove version information
        let requestPath = requestPathAndParameters[0].split('/')
        SA.projects.foundations.utilities.httpResponses.respondWithFile(global.env.PATH_TO_PLATFORM + '/UI/Data-Files/' + requestPath[2], httpResponse)
    }
}