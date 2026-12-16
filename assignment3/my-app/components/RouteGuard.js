import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";

import { favouritesAtom } from "@/store";
import { isAuthenticated } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";

export default function RouteGuard({ children }) {
    const router = useRouter();

    const [authorized, setAuthorized] = useState(false);
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    useEffect(() => {
        async function checkAuthorization() {
            const publicPaths = ["/login", "/register"];

            if (publicPaths.includes(router.pathname)) {
                setAuthorized(true);
                return;
            }

            if (!isAuthenticated()) {
                setAuthorized(false);
                router.replace("/login");
                return;
            }

            try {
                if (favouritesList === null) {
                    setFavouritesList(await getFavourites());
                }

                setAuthorized(true);
            } catch (err) {
                console.error("Unable to retrieve favourites:", err);
                setAuthorized(false);
                router.replace("/login");
            }
        }

        setAuthorized(false);
        checkAuthorization();
    }, [router.pathname, router, favouritesList, setFavouritesList]);

    return authorized ? children : null;
}