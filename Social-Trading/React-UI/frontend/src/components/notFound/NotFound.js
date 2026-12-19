// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {useEffect} from 'react';
import {useNavigate} from "react-router-dom";

const NotFound = () => {
    let navigate = useNavigate();
    useEffect(() => navigate("/"), [navigate])
    return null;
};

export default NotFound;
