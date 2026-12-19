// free signals: https://194-242-56-10.sslip.io/m/gh
const { runPlatform } = require('./Launch-Scripts/runPlatform')
const { runFirstDashboards } = require('./Launch-Scripts/runDashboards')


if(process.argv.includes("dashboards")){
    runFirstDashboards(()=>runPlatform())
}
else{
    runPlatform()
}
