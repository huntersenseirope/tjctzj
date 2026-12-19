// free signals: https://194-242-56-10.sslip.io/m/gh
import React from 'react';
import {Link} from "@mui/material";

const ShowMoreUsers = ({showMoreCallback}) => {
    return (
        <Link
            component="button"
            variant="body2"
            onClick={showMoreCallback}>
            Show more
        </Link>
    );
};


export default ShowMoreUsers;