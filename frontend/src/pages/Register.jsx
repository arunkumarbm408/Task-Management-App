import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        const success = await register(email, password);
        if (success) {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen flex w-full relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-800">
            {/* Abstract Background Shapes */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl"></div>
            <div className="absolute top-[20%] right-[-5%] w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>

            {/* Content Container */}
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row relative z-10">

                {/* Left Side - Branding */}
                <div className="flex-1 flex flex-col justify-between p-10 md:p-16 text-white">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {/* Logo Logic: Text with a yellow lemon color */}
                            <h1 className="text-4xl font-bold tracking-tight">
                                lem<span className="text-yellow-400">o</span>n<span className="text-green-400">pay</span>
                            </h1>
                        </div>
                        <p className="text-yellow-400 font-medium tracking-wider text-sm ml-1">
                            Your success is our focus
                        </p>
                    </div>

                    <div className="mt-12 md:mt-0">
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                            Join 1000<sup className="text-2xl">+</sup> Businesses
                        </h2>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight text-yellow-400 mb-4">
                            Powering Growth with
                        </h2>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                            Lemonpay!
                        </h2>
                    </div>

                    {/* Bottom left gradient orb visual */}
                    <div className="hidden md:block absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-t from-purple-600/50 to-transparent blur-2xl rounded-full translate-y-1/2 -translate-x-1/4"></div>
                </div>

                {/* Right Side - Register Form */}
                <div className="flex-1 flex items-center justify-center p-6 md:p-16">
                    <div className="w-full max-w-md backdrop-blur-sm bg-white/5 p-8 rounded-2xl border border-white/10 shadow-2xl">
                        <div className="mb-8">
                            <h3 className="text-3xl font-semibold text-white mb-2">Welcome Sign Up System</h3>
                            <p className="text-blue-200/80 text-sm">
                                Your gateway to seamless<br />transactions and easy payments.
                            </p>
                        </div>

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-blue-200/50 transition-all font-light"
                                    placeholder="mahadev@lemonpay.tech"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1">Password</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-blue-200/50 transition-all font-light"
                                    placeholder="Min 8 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1">Confirm Password</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full px-4 py-3 bg-white/20 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-blue-200/50 transition-all font-light"
                                    placeholder="Min 8 characters"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded bg-white/20 border-white/30"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-blue-200">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <Link to="/login" className="font-medium text-white hover:text-yellow-300 transition-colors">
                                        Sign In
                                    </Link>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-lg text-sm font-bold text-gray-900 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white transition-all duration-200 transform hover:scale-[1.02]"
                            >
                                Sign Up
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
