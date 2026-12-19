// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {httpRequest, POST} from './httpConfig'


function followUser(userProfileId, eventType) {
    return httpRequest('/users/follow', POST, {userProfileId: userProfileId, eventType: eventType})
}

export {
    followUser
}