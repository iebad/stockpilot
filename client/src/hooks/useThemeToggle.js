import { useDispatch, useSelector } from "react-redux"
import { setTheme } from "../redux/slices/themeSlice";
import api from "../services/api";

const useThemeToggle = () => {
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.theme.theme);

    const handleThemeToggle = async () => {
        const newTheme = theme === "light" ? "dark" : "light";

        dispatch(setTheme(newTheme));

        try {
            await api.patch("/api/settings/theme", {
                theme : newTheme
            })
        } catch (error) {
            dispatch(setTheme(theme));
            console.error("Failed to save theme");
            console.log("Failed to save theme", error);
        }
    }

    return { theme, handleThemeToggle };
}

export default useThemeToggle;