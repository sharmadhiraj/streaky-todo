import {useCallback, useEffect, useState} from "react";

export type ThemeChoice = "system" | "light" | "dark";

const KEY = "streaky-todo:theme";
const ORDER: ThemeChoice[] = ["system", "light", "dark"];

const readChoice = (): ThemeChoice => {
    try {
        const saved = localStorage.getItem(KEY);
        return ORDER.find((choice) => choice === saved) ?? "system";
    } catch {
        return "system";
    }
};

export const useTheme = () => {
    const [theme, setTheme] = useState<ThemeChoice>(readChoice);

    useEffect(() => {
        if (theme === "system") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.dataset.theme = theme;
        }
        try {
            localStorage.setItem(KEY, theme);
        } catch {
            // Theme still applies for this visit when storage is blocked.
        }
    }, [theme]);

    const cycle = useCallback(() => setTheme((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]), []);

    return {theme, cycle};
};
