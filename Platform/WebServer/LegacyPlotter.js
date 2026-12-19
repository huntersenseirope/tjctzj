// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
﻿function getNewPlotter(pDataMineOrHost, pPlotter, pModule) {
    let functionName = pDataMineOrHost + pPlotter + pModule;
    functionName = functionName.replace(/-/g, "");
    functionName = 'new' + functionName
    return window[functionName]();
}
