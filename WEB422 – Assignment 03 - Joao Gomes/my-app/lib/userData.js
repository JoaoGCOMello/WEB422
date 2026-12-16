import { getToken } from "./authenticate";

export async function addToFavourites(id) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
        method: "PUT",
        headers: {
            "Authorization": `JWT ${getToken()}`
        }
    });

    if (res.ok) {
        return await res.json();
    } else {
        throw new Error(`Unable to add favourite: ${res.status}`);
    }
}

export async function removeFromFavourites(id) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `JWT ${getToken()}`
        }
    });

    if (res.ok) {
        return await res.json();
    } else {
        throw new Error(`Unable to remove favourite: ${res.status}`);
    }
}

export async function getFavourites() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
        method: "GET",
        headers: {
            "Authorization": `JWT ${getToken()}`
        }
    });

    if (res.ok) {
        return await res.json();
    } else {
        throw new Error(`Unable to retrieve favourites: ${res.status}`);
    }
}
