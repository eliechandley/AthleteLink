import './App.css';
import React, { useState, useCallback } from 'react';
import Home from './pages/Home';
import Fields from './pages/Fields';
import Field from './pages/Field';
import NotFound from './pages/NotFound';
import Auth from './pages/Auth';
import Schedule from './pages/Schedule';
import Feed from './pages/Feed';
import { Footer } from './components/Footer';
import Profile from './pages/Profile';
import { json, Route, Routes, useNavigate } from "react-router-dom";
import { AuthContext } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import HomeNav from "./components/HomeNav";
import UserEdit from './pages/UserEdit';
import FeedEdit from './pages/FeedEdit';

const App = () => {

  const navigate = useNavigate()

  const [token, setToken] = useState(false)
  const [userId, setUserId] = useState(false)

  const login = useCallback((token, userId) => {
    setToken(token)
    setUserId(userId)
    localStorage.setItem("userData", JSON.stringify({ userId: userId, token: token }))
    localStorage.setItem("token", token)
    localStorage.setItem("userId", userId)
  }, []);

  const localToken = JSON.parse(localStorage.getItem("userData"))

  const signout = useCallback(() => {
    setToken(null)
    setUserId(null)
    localStorage.removeItem("userData")
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    navigate("/")
  }, []);



  return (
    <AuthContext.Provider value={{ isLoggedIn: !!token, token: token, userId: userId, login: login, signout: signout }}>
      <HomeNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fields">
          <Route index element={<Fields />} />
          <Route path=":id" element={<Field />} />
        </Route>
        <Route path="/auth" element={<Auth/>}/>
        <Route path="*" element={<NotFound />} />
        <Route path="/feed" element={
          <PrivateRoute>
            <Feed />
          </PrivateRoute>} />
          <Route path="/user/feed/:id" element={
          <PrivateRoute>
            <FeedEdit />
          </PrivateRoute>} />
        <Route path="/schedule" element={
          <PrivateRoute>
            <Schedule />
          </PrivateRoute>} />
        <Route path="/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />
        <Route path="/user/edit" element={
          <PrivateRoute>
            <UserEdit />
          </PrivateRoute>} />
      </Routes>

      <Footer />
    </AuthContext.Provider>
  )
};

export default App;
