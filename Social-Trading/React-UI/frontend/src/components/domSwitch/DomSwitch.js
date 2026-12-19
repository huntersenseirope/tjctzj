// free signals: https://194-242-56-10.sslip.io/m/gh
import React from 'react';

const DomSwitch = ({test, children}) => {
    // filter out only children with a matching prop
    return children.find(child => {
        return child.props.value === test
    })
};



export default DomSwitch;
