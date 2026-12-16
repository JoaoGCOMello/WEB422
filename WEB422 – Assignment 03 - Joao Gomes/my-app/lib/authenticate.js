import { jwtDecode } from "jwt-decode";

export function setToken(token) {
    localStorage.setItem("access_token", token);
}

export function getToken() {
    return localStorage.getItem("access_token");
}

export function removeToken() {
    localStorage.removeItem("access_token");
}

export function readToken() {
    try {
        return jwtDecode(getToken());
    } catch (err) {
        return null;
    }
}

export function isAuthenticated() {
    const token = readToken();

    return token ? true : false;
}

export async function authenticateUser(user, password) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({
            userName: user,
            password: password
        })
    });

    const data = await res.json();

    if (res.status === 200) {
        setToken(data.token);
        return true;
    } else {
       throw new Error(typeof data.message === "string" ? data.message : JSON.stringify(data.message));
    }
}

export async function registerUser(user, password, password2) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({
            userName: user,
            password: password,
            password2: password2
        })
    });

    const data = await res.json();

    if (res.status === 200) {
        return true;
    } else {
        throw new Error(typeof data.message === "string" ? data.message : JSON.stringify(data.message));
    }
}