// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
exports.newNetworkModulesP2PNetworkClientIdentity = function newNetworkModulesP2PNetworkClientIdentity() {
    /*
    This module represents the P2P Network Client running at the moment.
    */
    let thisObject = {

        node: undefined,
        blockchainAccount: undefined,
        userProfile: undefined,
        initialize: initialize,
        finalize: finalize
    }

    return thisObject

    function finalize() {
        thisObject.node = undefined
        thisObject.blockchainAccount = undefined
    }

    async function initialize(
        node,
        userProfile,
        blockchainAccount
    ) {
        thisObject.node = node
        thisObject.userProfile = userProfile
        thisObject.blockchainAccount = blockchainAccount
    }
}