import { useEffect, useState } from "react";

export default function useDebounce<T>(value: T, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
    }, [value, delay]);

    return debouncedValue;
}