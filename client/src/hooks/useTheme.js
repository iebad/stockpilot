import { useEffect } from "react";
import api from "../services/api";
import { setTheme } from "../redux/slices/themeSlice";
import { useDispatch } from "react-redux";

const useTheme = () => {
    const dispatch = useDispatch();

    useEffect(() => {
      const fetchTheme = async () => {
        try {
            const response = await api.get("/api/auth/me");

            dispatch(setTheme(response.data.user.theme || "light"));
        } catch (error) {
            console.error("Failed to load theme", error);
        }
      }
    
      fetchTheme();
    }, [dispatch])
}


export default useTheme;