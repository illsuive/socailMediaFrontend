import { useState, useEffect } from 'react';
import { Eye, EyeOff, Moon, Rocket, Loader2, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../css/screenCss/login.css';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '../redux/reducers/authSlice.js'

const LoginPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // --- 2FA States ---
    const [showOTPField, setShowOTPField] = useState(false);
    const [otpToken, setOtpToken] = useState("");
    const [tempUserId, setTempUserId] = useState(null);

    const [loginData, setLoginData] = useState({
        email: localStorage.getItem('last_signup_email') || '',
        password: ''
    });

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleLogin = async () => {
        if (!loginData.email || !loginData.password) {
            toast.error("Please provide both email and password.");
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/login`, loginData, {
                withCredentials: true
            });

            if (res.data.requireOTP) {
                // 🚩 FIX: Capture the userId here
                setTempUserId(res.data.userId);
                setShowOTPField(true);
                toast.info("Authentication required");
            } else if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                navigate('/');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async () => {
        if (!otpToken || otpToken.length < 6) {
            return toast.error("Please enter the full 6-digit code.");
        }

        setLoading(true);
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/2fa/login-verify`, {
                userId: tempUserId, // This is now correctly populated from handleLogin
                token: otpToken
            }, { withCredentials: true });

            if (res.data.success) {
                // Success! Save user to Redux and go home
                dispatch(setUser(res.data.user));
                toast.success(res.data.message);
                navigate('/');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid OTP code.");
            setOtpToken(""); // Clear the field on failure for a better UX
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    return (
        <div className="login-container relative">
            <div className="login-header">
                <div className="brand-logo">
                    <Moon size={40} fill="currentColor" />
                    <h1>MoonMedia</h1>
                </div>
                {!showOTPField ? (
                    <>
                        <h2>Welcome back, Stargazer!</h2>
                        <p>Ready to see what’s happening in your orbit?</p>
                    </>
                ) : (
                    <>
                        <h2>Security Check</h2>
                        <p>Enter the code from your Authenticator App.</p>
                    </>
                )}
            </div>

            <div className="login-form">
                {!showOTPField ? (
                    <>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email" name="email" id="email"
                                value={loginData.email} onChange={handleChange}
                                placeholder="Enter your registered email"
                            />
                        </div>

                        <div className="form-group">
                            <div className="label-row">
                                <label htmlFor="password">Password</label>
                                <Link to="/forgot-password" size={14} className="forgot-link">Lost in space?</Link>
                            </div>
                            <div className="password-input-container">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password" id="password"
                                    value={loginData.password} onChange={handleChange}
                                    placeholder="Your secret code"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button onClick={handleLogin} disabled={loading} className="login-btn">
                            {loading ? <Loader2 className="animate-spin" /> : <><Rocket size={18} /> Enter the Orbit</>}
                        </button>
                    </>
                ) : (
                    <div className="otp-section animate-in fade-in zoom-in duration-300">
                        <div className="form-group">
                            <label className="flex items-center gap-2"><ShieldCheck size={18} /> 6-Digit Code</label>
                            <input
                                type="text"
                                maxLength="6"
                                placeholder="000000"
                                className="otp-input text-center text-2xl tracking-[1rem] font-bold"
                                value={otpToken}
                                onChange={(e) => setOtpToken(e.target.value)}
                            />
                        </div>
                        <button onClick={handleVerifyOTP} disabled={loading} className="login-btn bg-green-600 hover:bg-green-700">
                            {loading ? <Loader2 className="animate-spin" /> : "Verify & Login"}
                        </button>
                        <button onClick={() => setShowOTPField(false)} className="text-sm text-gray-500 mt-4 underline">
                            Go back to login
                        </button>
                    </div>
                )}

                <footer className="login-footer">
                    <p>New to the moon? <Link to="/register">Create an account</Link></p>
                </footer>
            </div>
        </div>
    );
};

export default LoginPage;