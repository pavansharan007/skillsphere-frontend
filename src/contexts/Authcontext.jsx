import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [teacherLoggedIn,setTeacherLoggedIn]=useState(false)
  const [loading, setLoading] = useState(true);
  const [user,setUser]=useState({})
  const[teacher,setteacher] = useState({})
  useEffect(() => {
    const init = async () => {
      await axios.get("https://skillsphere-backend-9v1t.onrender.com/user/getcurrentuser", { withCredentials: true })
      .then(res => {
        setUser(res.data.fetchuser)
        setLoggedIn(res.data.loggedIn)
      })
      .catch(() => setLoggedIn(false))
      .finally(() => setLoading(false));

      await axios.get("https://skillsphere-backend-9v1t.onrender.com/teacher/getcurrentteacher",{
        withCredentials:true
      })
      .then(res => {
        setTeacherLoggedIn(res.data.loggedIn)
        setteacher(res.data.fetchTeacher)
      })
      .catch(() => setTeacherLoggedIn(false))
      .finally(() => setLoading(false))
    }
    init()
  }, []);
  const refreshAuth = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://skillsphere-backend-9v1t.onrender.com/user/getcurrentuser", { withCredentials: true });
      setLoggedIn(res.data.loggedIn);
    } catch {
      setLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const refreshTeacherState = async() => {
    setLoading(true)
    try {
      const res= await axios.get("https://skillsphere-backend-9v1t.onrender.com/teacher/getcurrentteacher",{
        withCredentials:true
      })
      setTeacherLoggedIn(res.data.loggedIn)
    } catch {
      setTeacherLoggedIn(false)
    } finally {
      setLoading(false)
    }
  }

  const teacherLogout = async() => {
    await axios.get("https://skillsphere-backend-9v1t.onrender.com/teacher/teacherlogout",{
      withCredentials:true
    })
    setTeacherLoggedIn(false)
  }
  const logout = async () => {
    await axios.get("https://skillsphere-backend-9v1t.onrender.com/user/logout", { withCredentials: true });
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ loggedIn, loading, logout ,refreshAuth,user,teacher,
      refreshTeacherState,teacherLogout,teacherLoggedIn}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
