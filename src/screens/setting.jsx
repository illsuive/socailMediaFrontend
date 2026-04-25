import { useState } from 'react';
import '../css/screenCss/setting.css'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateUser } from '../redux/reducers/authSlice'
import { toast } from 'sonner'
import axios from 'axios';
import {
    ShieldCheck,
    Lock,
    Bell,
    Eye,
    EyeOff,
    X,
    CheckCircle2,
    KeyRound
} from 'lucide-react';

const SettingScreen = () => {
    const dispatch = useDispatch()
    const { id } = useParams();
    const { user } = useSelector((state) => state.auth);

    // 2FA States
    const [openQrModal, setOpenQrModal] = useState(false);
    const [qrCode, setQrCode] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('initial');
    const [hide, setHide] = useState(false);
    // Password Reset States
    const [openResetModal, setOpenResetModal] = useState(false);
    const [resetData, setResetData] = useState({
        email: user?.email || '',
        otpToken: '',
        newPassword: '',
    });

    const settingOptions = [
        {
            group: "Security",
            items: [
                {
                    id: "2fa",
                    label: "Two-Factor Authentication",
                    icon: ShieldCheck,
                    description: "Add an extra layer of security to your orbit.",
                    isSecurity: true
                },
                {
                    id: "password",
                    label: "Change Password",
                    icon: Lock,
                    description: "Update your secret access code.",
                    isReset: true // Added flag for password reset
                }
            ]
        },
        {
            group: "Preference",
            items: [
                { id: "notif", label: "Notifications", icon: Bell, description: "Control your cosmic alerts." },
                { id: "privacy", label: "Privacy & Visibility", icon: Eye, description: "Manage who can see your constellation." }
            ]
        }
    ];

    const handleEnable2FA = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_URL}/user/2fa/setup`, { withCredentials: true });
            if (res.data.qrCode) {
                setQrCode(res.data.qrCode);
                setStep('qr');
                setOpenQrModal(true);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to setup 2FA");
        }
    };

    const confirmHandle2FA = async () => {
        if (!otp) return toast.error("Please enter the 6-digit code");
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/2fa/verify-enable`, { token: otp }, { withCredentials: true });
            if (res.data.success) {
                dispatch(updateUser({ isTwoFactorEnabled: true }));
                setOpenQrModal(false);
                setStep('initial');
                setOtp('');
                toast.success("Two-Factor Authentication enabled!");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid OTP code");
        }
    };

    const handleResetPassword = async () => {
        if (!resetData.newPassword || !resetData.otpToken) {
            return toast.error("All fields are required");
        }
        try {
            const res = await axios.post(`${import.meta.env.VITE_URL}/user/reset-password`, resetData, { withCredentials: true });
            if (res.data.success) {
                toast.success("Password updated successfully!");
                setOpenResetModal(false);
                setResetData({ ...resetData, newPassword: '', otpToken: '' });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Reset failed");
        }
    };

    return (
        <div className="setting-container">
            {/* 2FA SETUP MODAL */}
            {openQrModal && (
                <div className="moon-modal-overlay">
                    <div className="moon-modal-content">
                        <button className="close-modal" onClick={() => setOpenQrModal(false)}><X size={20} /></button>
                        {step === 'qr' ? (
                            <div className="qr-step text-center">
                                <ShieldCheck size={40} className="mx-auto mb-4 text-blue-500" />
                                <h2>Scan QR Code</h2>
                                <div className="qr-frame"><img src={qrCode} alt="2FA QR" /></div>
                                <button className="modal-primary-btn" onClick={() => setStep('verify')}>I have scanned it</button>
                            </div>
                        ) : (
                            <div className="verify-step text-center">
                                <CheckCircle2 size={40} className="mx-auto mb-4 text-green-500" />
                                <h2>Verify Code</h2>
                                <input type="text" placeholder="000000" maxLength={6} className="otp-input-field" value={otp} onChange={(e) => setOtp(e.target.value)} />
                                <button className="modal-primary-btn" onClick={confirmHandle2FA}>Activate 2FA</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* PASSWORD RESET MODAL */}
            {openResetModal && (
                <div className="moon-modal-overlay">
                    <div className="moon-modal-content">
                        <button className="close-modal" onClick={() => setOpenResetModal(false)}><X size={20} /></button>
                        <div className="reset-step text-center">
                            <KeyRound size={40} className="mx-auto mb-4 text-purple-500" />
                            <h2>Change Password</h2>
                            <p className="mb-4 text-sm opacity-70">Enter your 2FA code and new password.</p>

                            <div className="password-container">
                                <input
                                    type={hide ? "text" : "password"}
                                    placeholder="New Password"
                                    className="settings-input"
                                    value={resetData.newPassword}
                                    onChange={(e) => setResetData({ ...resetData, newPassword: e.target.value })}
                                />
                                <button className="eye-btn" onClick={() => setHide(!hide)}>
                                    {hide ? <Eye size={20} /> : <EyeOff size={20} />}
                                </button>
                            </div>
                            <input
                                type="text"
                                placeholder="6-Digit 2FA Code"
                                maxLength={6}
                                className="settings-input mt-2"
                                value={resetData.otpToken}
                                onChange={(e) => setResetData({ ...resetData, otpToken: e.target.value })}
                            />

                            <button className="modal-primary-btn mt-4" onClick={handleResetPassword}>
                                Update Password
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <header className="setting-header">
                <h1>Account Settings</h1>
                <p>Manage your presence in the MoonMedia orbit</p>
            </header>

            <main className="setting-content">
                {settingOptions.map((group, gIdx) => (
                    <section key={gIdx} className="setting-group">
                        <h2 className="group-title">{group.group}</h2>
                        <div className="options-list">
                            {group.items.map((item) => (
                                <div key={item.id} className="option-card">
                                    <div className="option-info">
                                        <div className="icon-wrapper"><item.icon size={20} /></div>
                                        <div className="text-content">
                                            <h3>{item.label}</h3>
                                            <p>{item.description}</p>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="security-action">
                                        {item.isSecurity && (
                                            user?.isTwoFactorEnabled ? (
                                                <span className="status-badge enabled">Active</span>
                                            ) : (
                                                <button onClick={handleEnable2FA} className="enable-btn">Enable 2FA</button>
                                            )
                                        )}

                                        {item.isReset && (
                                            <button
                                                disabled={!user?.isTwoFactorEnabled}
                                                onClick={() => setOpenResetModal(true)}
                                                className={`reset-btn ${!user?.isTwoFactorEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                {user?.isTwoFactorEnabled ? "Change Password" : "Enable 2FA first"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </main>
        </div>
    );
}

export default SettingScreen;