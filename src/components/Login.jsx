import React from "react";
import logo from "../assets/Logo.jpeg";

const Login = () => {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-black overflow-hidden">
      {/* Responsive Logo Background */}
      <img
        src={logo}
        alt="Profit Planet Logo"
        className="absolute w-[60vw] max-w-[500px] min-w-[200px] h-auto mx-auto opacity-100 object-contain z-0 pointer-events-none select-none"
        style={{
          maxHeight: '50vh',
          top: '50%',
          left: '50%', // move left for desktop
          transform: 'translate(-50%, -50%)',
        }}
      />
      {/* Move logo further up for mobile */}
      <style>{`
        @media (max-width: 640px) {
          .login-logo-mobile {
            top: 20% !important;
          }
        }
      `}</style>
      <div className="relative z-10 bg-yellow bg-opacity-90 p-8 sm:p-12 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-yellow-400">Profit Planet Trader's Portal</h2>
        <form>
          <div className="mb-8">
            <label className="block  text-yellow-400 text-lg font-bold mb-3" htmlFor="email">
              Email
            </label>
            <input
              className="shadow appearance-none border bg-transparent rounded-lg w-full py-4 px-4 text-yellow-400 text-lg leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-10">
            <label className="block  text-yellow-400 text-lg font-bold mb-3" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border bg-transparent rounded-lg w-full py-4 px-4 text-gray-700 text-lg mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-black text-xl font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline w-full"
              type="submit"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
