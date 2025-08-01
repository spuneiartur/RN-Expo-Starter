import { jwtDecode } from 'jwt-decode';

const isJWTValid = (token) => {
    try {
        const decoded = jwtDecode(token);

        const { exp } = decoded;
        if (exp < Date.now() / 1000) {
            return false;
        }
        return true;
    } catch {
        return false;
    }
};

export default isJWTValid;
