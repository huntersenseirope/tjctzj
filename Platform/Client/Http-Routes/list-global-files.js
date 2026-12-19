// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
exports.newListGlobalFilesRoute = function newListGlobalFilesRoute() {
    const thisObject = {
        endpoint: 'ListGlobalFiles',
        command: command
    }

    return thisObject

    function command(httpRequest, httpResponse) {
        SA.projects.foundations.utilities.httpResponses.respondWithProjectFolderFileList(httpResponse, 'Globals', 'UI')
    }
}