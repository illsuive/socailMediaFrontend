import '../css/screenCss/signup.css'
import { useState } from 'react';

import { Eye, EyeOff, Moon, Loader2 } from 'lucide-react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const SignupPage = () => {
    const navigate = useNavigate();

    // State Management
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        dateOfbirth: '',
        gender: ''
    });

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Signup Logic
    const handleSignup = async () => {
        const { firstName, lastName, email, password, dateOfbirth, gender } = formData;

        if (!firstName || !lastName || !email || !password || !dateOfbirth || !gender) {
            toast.error("All fields are required to join the orbit");
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/register`, formData, {
                headers: { 'Content-Type': 'application/json' },
                withCredentials: true
            });

            if (res.data.success) {
                toast.success(res.data.message || "Account created! Redirecting...");

                localStorage.setItem('last_signup_email', formData.email);

                // Reset form
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    password: '',
                    dateOfbirth: '',
                    gender: ''
                });

                setTimeout(() => navigate('/login'), 1500);
            }
        } catch (error) {
            
            const backendError = error.response?.data?.message || "Internal Server Error";
            toast.error(backendError);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-container relative">
            <div className="form-header">
                <div className="logo-section">
                    <Moon size={32} />
                    <h1>MoonMedia</h1>
                </div>
                <p>Join the constellation. Connect with the world under one sky.</p>
            </div>

            <div className="form-body">
                <div className="intro-text">
                    <h3>Create your profile</h3>
                    <p>Tell us a bit about yourself to get started.</p>
                </div>

                <div className="input-group-row">
                    <div>
                        <label htmlFor="firstName">First Name</label>
                        <input
                            id="firstName"
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder='John'
                        />
                    </div>
                    <div>
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            id="lastName"
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder='Doe'
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder='john.doe@example.com'
                    />
                </div>

                <div className="password-wrapper">
                    <label htmlFor="password">Create Password</label>
                    <div className="input-with-icon">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder='••••••••'
                        />
                        <button
                            type="button"
                            className="toggle-btn"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div className="input-group-row">
                    <div>
                        <label htmlFor="dateOfbirth">Birthday</label>
                        <input
                            id="dateOfbirth"
                            type="date"
                            name="dateOfbirth"
                            value={formData.dateOfbirth}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="gender">Gender</label>
                        <select
                            id="gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">Select...</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={handleSignup}
                    disabled={loading}
                    className="submit-btn flex items-center justify-center gap-3 w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin text-white" size={18} strokeWidth={2.5} />
                            <span>Launching...</span>
                        </>
                    ) : (
                        "Launch your profile"
                    )}
                </button>

                <footer className="form-footer mt-4">
                    <p>Already a member? <Link to="/login">Sign in</Link></p>
                </footer>
            </div>
        </div>
    );
};

export default SignupPage;