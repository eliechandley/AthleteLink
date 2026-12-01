import {createContext} from "react";

export const AuthContext = createContext(
    {
        isLoggedIn: false,
        token: null,
        userId: null,
        login: () => { },
        signout: () => { },
    }
);

// export const AuthContextProvider = ({ children }) => {
//     const [token, setToken] = useState(false)
//     const [userId, setUserId] = useState(false)

//     const login = useCallback((token, userId) => {
//         setToken(token)
//         setUserId(userId)
//         localStorage.setItem("userData", JSON.stringify({ userId: userId, token: token }))
//     }, []);

//     const signout = useCallback(() => {
//         setToken(null)
//         setUserId(null)
//         localStorage.removeItem("userData")
//     }, []);

//     useEffect(() => {
//         const storedData = JSON.parse(localStorage.getItem("userData"))
//         if (storedData && storedData.token) {
//             login(storedData.token, storedData.userId)
//         }
//     }, [login]);

//     return (
//         <AuthContext.Provider value={{ isLoggedIn: !!token, token: token, userId: userId, login: login, signout: signout }}>
//             {children}
//         </AuthContext.Provider>
//     )

// }
