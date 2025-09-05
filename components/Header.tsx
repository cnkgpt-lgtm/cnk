
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  users: User[];
  currentUser: User;
  onUserChange: (email: string) => void;
}

const Header: React.FC<HeaderProps> = ({ users, currentUser, onUserChange }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg className="w-8 h-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
          <span className="text-xl font-bold text-slate-800">Arsip Digital Cerdas</span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-slate-500 hidden sm:inline">Role Pengguna:</span>
          <select
            value={currentUser.email}
            onChange={(e) => onUserChange(e.target.value)}
            className="bg-slate-100 border border-slate-300 rounded-md py-1 px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {users.map((user) => (
              <option key={user.email} value={user.email}>
                {user.role} ({user.email.split('@')[0]})
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
