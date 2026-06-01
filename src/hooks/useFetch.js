import { useState, useEffect } from "react";

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) {
            setData(null);
            setCargando(false);
            setError(null);
            return;
        }

        const fetchData = async () => {

            setCargando(true);
            setError(null);
            setData(null);

            try {
                const response = await fetch(url);
                const data = await response.json();
                setData(data);
                setCargando(false);
            } catch (error) {
                setError(error);
                setCargando(false);
            }
        }
        fetchData();
    }, [url]);

    return { data, cargando, error };
}