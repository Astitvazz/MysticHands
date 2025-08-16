import React from 'react';

export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">Login</h2>
        <form className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" placeholder="Enter email" className="w-full rounded-md border border-gray-300 p-2 focus:border-black focus:outline-none" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Enter password" className="w-full rounded-md border border-gray-300 p-2 focus:border-black focus:outline-none" />
          </div>
          <button className="w-full rounded-md bg-black px-4 py-2 font-medium text-white hover:bg-gray-800">Login</button>
          <p className="mt-4 text-center text-sm text-gray-600">
            Don't have an account? <a href="/register" className="text-blue-600 hover:underline">Register</a>
          </p>
        </form>
      </div>
    </div>
  );
}