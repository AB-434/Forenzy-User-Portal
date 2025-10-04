import { useState, useEffect } from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Dashboard from './Dashboard'
import SignupPage from './SignupPage'
import Navbar from './components/Navbar'
import ScannerPage from './ScannerPage'
import Reports from './Reports'
import SubscriptionPlan from './SubscriptionPlan'
import ProtectedRoute from './components/ProtectedRoute'
import { isAuthenticated } from './utils/auth'
import { initializeSession, setupSessionCleanup } from './utils/sessionManager'


function App() {

    let [listOfDomains, setListOfDomains] = useState([]);
    const [serviceCards, setServiceCards] = useState([]);



    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Initialize session management
        initializeSession();
        setupSessionCleanup();
        setIsLoggedIn(isAuthenticated());
        
        // Listen for storage changes to update auth state
        const handleStorageChange = () => {
            setIsLoggedIn(isAuthenticated());
        };
        
        window.addEventListener('storage', handleStorageChange);
        
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);
    
    // Function to update auth state
    const updateAuthState = () => {
        setIsLoggedIn(isAuthenticated());
    };



    return (
        <>
            <BrowserRouter>
                {isLoggedIn && <Navbar />}
                <div className={isLoggedIn ? "main-content" : "login-content"}>
                <Routes>
                    <Route path='/login' element={!isLoggedIn ? <SignupPage login={true} updateAuthState={updateAuthState} /> : <Navigate to="/dashboard" replace />} />
                    <Route path='/signup' element={!isLoggedIn ? <SignupPage login={false} updateAuthState={updateAuthState} /> : <Navigate to="/dashboard" replace />} />
                    <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path='/scan' element={<ProtectedRoute><ScannerPage listOfDomains={listOfDomains || []} setListOfDomains={setListOfDomains} serviceCards={serviceCards} setServiceCards={setServiceCards} /></ProtectedRoute>} />
                    <Route path='/report' element={<ProtectedRoute><Reports /></ProtectedRoute>} />
                    <Route path='/plans' element={<ProtectedRoute><SubscriptionPlan /></ProtectedRoute>} />
                    <Route path='/' element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
                </Routes>
                </div>
            </BrowserRouter>
        </>
    )
}

export default App
