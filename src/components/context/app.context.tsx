import React, { createContext, useContext, useEffect, useState } from "react";

interface IAppContext {
    theme: ThemeContextType;
    setTheme: (value: ThemeContextType) => void;
}
type ThemeContextType = "light" | "dark";

const AppContext = createContext<IAppContext | null>(null);

export const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [theme, setTheme] = useState<ThemeContextType>(() => {
        const initialTheme = (localStorage?.getItem("theme") ?? "dark") as ThemeContextType;
        return initialTheme;
    });

    // also on the first visit, when nothing is saved yet (the default is dark)
    useEffect(() => {
        document.documentElement.setAttribute('data-bs-theme', theme);
    }, [theme])

    return (
        <AppContext.Provider value={{
            theme, setTheme
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useCurrentApp = () => {
    const currentAppContext = useContext(AppContext);

    if (!currentAppContext) {
        throw new Error(
            "useCurrentApp has to be used within <AppContext.Provider>"
        );
    }

    return currentAppContext;
};
