// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
function newGovernanceReportsPositions() {
    let thisObject = {
        addHTML: addHTML,
        initialize: initialize,
        finalize: finalize
    }

    return thisObject

    function initialize() {

    }

    function finalize() {

    }

    function addHTML(tabIndex, filters) {
        return UI.projects.governance.utilities.commonTables.addHTML(
            'positions',
            'Position',
            'Positions',
            tabIndex,
            filters
        )
    }
}