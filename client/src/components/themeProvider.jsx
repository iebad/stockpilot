import { useEffect } from "react";
import { useSelector } from "react-redux"
import useTheme from "../hooks/useTheme";


const ThemeProvider = ({ children }) => {

    useTheme();
    
    const theme = useSelector((state) => state.theme.theme);

    useEffect(() => {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme])
    return children;
};

export default ThemeProvider;