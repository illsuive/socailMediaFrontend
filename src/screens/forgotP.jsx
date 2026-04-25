import '../css/screenCss/forgotP.css';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner'; // Assuming you use react-hot-toast

const ForgotPassword = () => {
    // Controls which form is visible: 1 (Email), 2 (OTP), 3 (New Password)
    const navigate = useNavigate()
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false); // Toggle state
    const [email, setEmail] = useState(localStorage.getItem('last_signup_email') || '');
    const [otp, setOtp] = useState('');
    const [passwords, setPasswords] = useState({
        newPassword: '',
        confirmPassword: '',
    });

    // STEP 1: Send OTP to Email
    const handleSendOtp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/forgot-password`, { email });
            if (res.data.success) {
                toast.success(res.data.message);
                setStep(2); // Move to OTP verification
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send OTP");
        }
    };

    // STEP 2: Verify OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/verify-mail-otp`, { 
                email, 
                otp 
            });
            if (res.data.success) {
                toast.success(res.data.message);
                setStep(3); // Move to password change
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid OTP");
        }
    };

    // STEP 3: Reset Password
const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/change-password`, { 
                email, 
                newPassword: passwords.newPassword,
                confirmPassword: passwords.confirmPassword
            });
            
            if (res.data.success) {
                toast.success("Password changed! Redirecting to login...");
                
                // Redirect to login page after a short delay so user can see the toast
                setTimeout(() => {
                    navigate('/login'); 
                }, 2000);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to change password");
        }
    };

    return (
        <div className="forgot-password-container">
            {/* Header logic based on step */}
            <h1>{step === 1 ? 'Forgot Password' : step === 2 ? 'Verify OTP' : 'Reset Password'}</h1>
            <p>
                {step === 1 && "Enter your email address to receive a 6-digit code."}
                {step === 2 && `Enter the code sent to ${email}`}
                {step === 3 && "Enter your new password below."}
            </p>

            {/* STEP 1 FORM */}
            {step === 1 && (
                <form onSubmit={handleSendOtp}>
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                    <button type="submit">Send OTP</button>
                </form>
            )}

            {/* STEP 2 FORM */}
            {step === 2 && (
                <form onSubmit={handleVerifyOtp}>
                    <input 
                        type="text" 
                        placeholder="6-digit OTP" 
                        maxLength="6"
                        value={otp} 
                        onChange={(e) => setOtp(e.target.value)} 
                        required 
                    />
                    <button type="submit">Verify Code</button>
                    <button type="button" onClick={() => setStep(1)} className="back-btn">Back</button>
                </form>
            )}

            {/* STEP 3 FORM */}
          {step === 3 && (
                <form onSubmit={handleChangePassword}>
                    <div className="password-input-wrapper" style={{ position: 'relative' }}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="New Password" 
                            value={passwords.newPassword}
                            onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                            required 
                        />
                        <span 
                            onClick={() => setShowPassword(!showPassword)}
                            style={{ position: 'absolute', right: '10px', top: '30%', cursor: 'pointer' }}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Confirm New Password" 
                        value={passwords.confirmPassword}
                        onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                        required 
                    />

                    <button type="submit">Update Password</button>
                </form>
            )}
        </div>
    );
};

export default ForgotPassword;