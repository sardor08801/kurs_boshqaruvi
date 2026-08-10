"use client";
import React, { useState, useEffect, useRef } from 'react';

// --- Ikonkalar (SVG formatida) ---
const IconBrandLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" className="mr-3 shadow-md rounded-xl transition-transform hover:scale-105 duration-300">
    <defs>
      <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4f46e5" />
        <stop offset="100%" stopColor="#9333ea" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="10" fill="url(#logo-grad)" />
    <path d="M12 9H17C19.2091 9 21 10.7909 21 13C21 14.8875 19.6917 16.471 17.9157 16.8906L21.5 23H18.25L15.125 17H14.5V23H12V9ZM14.5 11.5V14.5H17C17.8284 14.5 18.5 13.8284 18.5 13C18.5 12.1716 17.8284 11.5 17 11.5H14.5Z" fill="white"/>
    <circle cx="23" cy="8" r="3" fill="#facc15" className="animate-pulse" />
  </svg>
);

const IconDashboard = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>;
const IconUsers = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const IconChart = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>;
const IconTrophy = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>;
const IconGraduation = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>;
const IconMenu = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconBell = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconUserPlus = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>;
const IconCalendar = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const IconCheckCircle = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const IconClock = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const IconHistory = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>;
const IconEdit = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const IconTrash = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;
const IconMoreVertical = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconSun = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconVerified = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#1da1f2"><path d="M22.5 12.5l-2.43 2.9.46 3.76-3.71.86-1.92 3.32-3.4-.96-3.4.96-1.92-3.32-3.71-.86.46-3.76L.5 12.5l2.43-2.9-.46-3.76 3.71-.86 1.92-3.32 3.4.96 3.4-.96 1.92 3.32 3.71.86-.46 3.76 2.43 2.9zm-13.06 4.31l7.07-7.07-1.41-1.41-5.66 5.66-2.83-2.83-1.41 1.41 4.24 4.24z"/></svg>;
const IconMail = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>;
const IconPhone = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const IconMapPin = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const IconWallet = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"></path><circle cx="18" cy="12" r="1"></circle></svg>;

const coursesList = ["Frontend Dasturlash", "Backend Dasturlash", "Fullstack Dasturlash", "UX/UI Dizayn", "Data Science", "SMM va Marketing", "Mobile Dasturlash"];

const mockSchedule = [
  { id: 1, course: "Frontend Dasturlash", days: "Dush - Chor - Juma", time: "14:00 - 16:00", room: "Xona-1 (Lovelace)", teacher: "Umarov Sanjar" },
  { id: 2, course: "Backend Dasturlash", days: "Sesh - Pay - Shanba", time: "16:30 - 18:30", room: "Xona-2 (Turing)", teacher: "Qosimov Aziz" },
  { id: 6, course: "Fullstack Dasturlash", days: "Dush - Chor - Juma", time: "19:00 - 21:00", room: "Xona-6 (Torvalds)", teacher: "Jalilov Bekzod" },
  { id: 3, course: "UX/UI Dizayn", days: "Dush - Chor - Juma", time: "18:30 - 20:30", room: "Xona-3 (Jobs)", teacher: "Nazarova Madina" },
  { id: 4, course: "SMM va Marketing", days: "Sesh - Pay - Shanba", time: "14:00 - 16:00", room: "Xona-4 (Ogilvy)", teacher: "Botirov Sherzod" },
  { id: 5, course: "Data Science", days: "Dush - Juma - Yaksh", time: "09:00 - 11:00", room: "Xona-5 (Newton)", teacher: "Rustamov Jasur" },
];

const DashboardView = ({ students, setActiveTab }) => {
  const recentStudents = students.slice(0, 4);
  const totalCount = students.length;

  const chartPoints = [
    "0,90",
    `20,${Math.max(20, 90 - totalCount * 18)}`,
    `40,${Math.max(30, 80 - totalCount * 12)}`,
    `60,${Math.max(10, 60 - totalCount * 22)}`,
    `80,${Math.max(15, 70 - totalCount * 15)}`,
    `100,${Math.max(5, 40 - totalCount * 10)}`
  ].join(" ");

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-colors">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl"><IconUsers /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Jami o'quvchilar</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{totalCount}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-colors">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl"><IconGraduation /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Bitiruvchilar</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">0</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-colors">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl"><IconTrophy /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">O'rtacha o'zlashtirish</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{totalCount > 0 ? '88%' : '0%'}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-colors">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl"><IconChart /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Faol kurslar</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{coursesList.length} ta</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 lg:col-span-2 transition-colors flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Oylik qabul qilingan o'quvchilar statistikasi</h3>
            <span className="text-xs font-semibold bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full">Real Vaqt (PostgreSQL)</span>
          </div>

          <div className="relative h-64 w-full pt-4">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full pb-8 overflow-visible">
              <defs>
                <linearGradient id="redGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <polygon
                points={`0,100 ${chartPoints} 100,100`}
                fill="url(#redGradient)"
              />
              <polyline
                points={chartPoints}
                fill="none"
                stroke="#ef4444"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-md transition-all duration-500"
              />
            </svg>
            
            <div className="absolute bottom-0 w-full flex justify-between text-xs text-gray-400 dark:text-gray-500 px-1">
              {['1-oy', '2-oy', '3-oy', '4-oy', '5-oy', '6-oy', '7-oy', '8-oy', '9-oy', '10-oy', '11-oy', '12-oy'].map((label, i) => (
                <span key={i}>{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center justify-between">
            Yangi qo'shilganlar
            <span className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-2 py-1 rounded-full">{recentStudents.length} ta</span>
          </h3>
          
          <div className="space-y-3 flex-1">
            {recentStudents.map((student) => (
              <div key={student.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-all border border-transparent hover:border-gray-100 dark:hover:border-gray-600 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-100 to-blue-50 dark:from-indigo-900/50 dark:to-blue-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-110 transition-transform overflow-hidden">
                  {student.image ? (
                    <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                  ) : (
                    student.avatar || 'ST'
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">{student.name}</p>
                  <p className="text-xs text-indigo-500 dark:text-indigo-400 font-medium truncate mt-0.5">{student.course}</p>
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-md border border-gray-100 dark:border-gray-700">
                   Yangi
                </div>
              </div>
            ))}
            
            {recentStudents.length === 0 && (
               <div className="flex flex-col items-center justify-center h-full text-gray-400 py-10">
                  <IconUsers />
                  <p className="text-sm mt-2">Hozircha o'quvchilar yo'q</p>
               </div>
            )}
          </div>
          
          <button 
            onClick={() => setActiveTab('students')}
            className="w-full mt-4 py-2.5 text-sm text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-900/20 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors flex items-center justify-center gap-2"
          >
            Barchasini ko'rish
          </button>
        </div>
      </div>
    </div>
  );
};

const FinanceView = ({ students, fetchStudents }) => {
  const togglePayment = async (student) => {
    const newStatus = student.payment_status === 'To\'langan' ? 'Qarzdor' : 'To\'langan';
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/students/${student.id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payment_status: newStatus })
      });
      if (res.ok) fetchStudents();
    } catch (e) {
      console.error(e);
    }
  };

  const totalPaid = students.filter(s => s.payment_status === 'To\'langan').length * 450000;
  const totalDebt = students.filter(s => s.payment_status === 'Qarzdor').length * 450000;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl"><IconWallet /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Jami Tushum (Oylik)</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{totalPaid.toLocaleString()} so'm</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl"><IconWallet /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Umumiy Qarzdorlik</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">{totalDebt.toLocaleString()} so'm</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl"><IconUsers /></div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">To'lov qilganlar</p>
            <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{students.filter(s => s.payment_status === 'To\'langan').length} ta</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">O'quvchilar To'lov Holati</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Har bir o'quvchining oylik kurs to'lovini nazorat qilish va o'zgartirish</p>
        </div>
        <div className="overflow-x-auto max-h-[50vh]">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 dark:bg-gray-700/50 sticky top-0">
              <tr>
                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300">O'quvchi</th>
                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300">Kurs yo'nalishi</th>
                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300">Telefon</th>
                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300 text-center">To'lov Holati</th>
                <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300 text-center">Amal</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-gray-400">Hech qanday o'quvchi yo'q.</td>
                </tr>
              ) : students.map((student) => (
                <tr key={student.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-700/30">
                  <td className="p-4 font-semibold text-gray-800 dark:text-gray-200">{student.name}</td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{student.course}</td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{student.phone}</td>
                  <td className="p-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${student.payment_status === 'To\'langan' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                      {student.payment_status || 'To\'langan'}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => togglePayment(student)}
                      className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-lg text-xs font-bold transition-colors"
                    >
                      Holatni o'zgartirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StudentsListView = ({ students, fetchStudents }) => {
  const [filterCourse, setFilterCourse] = useState('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);

  const menuRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredStudents = students.filter(s => {
    const matchCourse = filterCourse === 'Barchasi' || s.course === filterCourse;
    const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || (s.phone && s.phone.includes(searchQuery));
    return matchCourse && matchSearch;
  });

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/students/${id}/`, { method: 'DELETE' });
      if (res.ok) fetchStudents();
    } catch (e) {
      console.error(e);
    }
    setOpenMenuId(null);
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/students/${editingStudent.id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingStudent)
      });
      if (res.ok) {
        fetchStudents();
        setEditingStudent(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-[75vh] animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4 bg-gray-50 dark:bg-gray-800/50 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"><IconUsers /> Barcha O'quvchilar ({students.length})</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Ro'yxatni boshqarish, tahrirlash va o'chirish imkoniyati</p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <select 
            value={filterCourse}
            onChange={(e) => setFilterCourse(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium shadow-sm transition-colors"
          >
            <option value="Barchasi">Barcha yo'nalishlar</option>
            {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500"><IconSearch /></div>
            <input 
              type="text" 
              placeholder="Ism yoki telefon..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 w-full shadow-sm transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 dark:bg-gray-900/50" ref={menuRef}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStudents.map(student => (
            <div key={student.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center relative group">
              
              <button 
                onClick={() => setOpenMenuId(openMenuId === student.id ? null : student.id)}
                className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
              >
                <IconMoreVertical />
              </button>

              {openMenuId === student.id && (
                <div className="absolute top-10 right-3 bg-white dark:bg-gray-700 shadow-xl rounded-xl border border-gray-100 dark:border-gray-600 z-10 w-36 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <button 
                    onClick={() => { setEditingStudent(student); setOpenMenuId(null); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 font-medium transition-colors"
                  >
                    <IconEdit /> Tahrirlash
                  </button>
                  <button 
                    onClick={() => handleDelete(student.id)}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center gap-2 font-medium transition-colors border-t border-gray-50 dark:border-gray-600"
                  >
                    <IconTrash /> O'chirish
                  </button>
                </div>
              )}

              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-100 to-blue-50 dark:from-indigo-900/50 dark:to-blue-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-xl mb-3 shadow-inner overflow-hidden">
                {student.image ? (
                  <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                ) : (
                  student.avatar || 'ST'
                )}
              </div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">{student.name}</h3>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full mt-2 mb-3 truncate w-full">{student.course}</p>
              <div className="w-full pt-3 border-t border-gray-50 dark:border-gray-700 flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center justify-center gap-1 font-medium"><IconCalendar /> {student.date}</span>
                <span className="font-medium text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900/50 py-1 rounded-lg">{student.phone}</span>
              </div>
            </div>
          ))}
          {filteredStudents.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-400 dark:text-gray-500 font-medium flex flex-col items-center">
              <IconUsers />
              <p className="mt-2">O'quvchilar yo'q. Yangi o'quvchi qo'shing.</p>
            </div>
          )}
        </div>
      </div>

      {editingStudent && (
        <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl scale-100 animate-in zoom-in-95 duration-200 border dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2"><IconEdit /> Ma'lumotni tahrirlash</h3>
              <button onClick={() => setEditingStudent(null)} className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"><IconX /></button>
            </div>
            <form onSubmit={handleEditSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To'liq ism-familiyasi</label>
                <input 
                  type="text" required
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Telefon raqami</label>
                <input 
                  type="text" required
                  value={editingStudent.phone}
                  onChange={(e) => setEditingStudent({...editingStudent, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tanlangan Yo'nalish</label>
                <select 
                  value={editingStudent.course}
                  onChange={(e) => setEditingStudent({...editingStudent, course: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none transition-colors"
                >
                  {coursesList.map(course => <option key={course} value={course}>{course}</option>)}
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-indigo-600 dark:bg-indigo-500 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors">Saqlash</button>
                <button type="button" onClick={() => setEditingStudent(null)} className="px-6 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">Bekor qilish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const RegistrationView = ({ fetchStudents, addNotification }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', course: coursesList[0] });
  const [imageFile, setImageFile] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);

    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('phone', formData.phone);
    payload.append('course', formData.course);
    if (imageFile) {
      payload.append('image', imageFile);
    }

    try {
      const res = await fetch('http://127.0.0.1:8000/api/students/', {
        method: 'POST',
        body: payload,
      });

      if (res.ok) {
        if (addNotification) {
          addNotification("Yangi o'quvchi qo'shildi!", `${formData.name} (${formData.course}) ro'yxatga olindi.`);
        }

        setFormData({ name: '', phone: '', course: coursesList[0] });
        setImageFile(null);
        fetchStudents();
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (error) {
      console.error("Xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-[75vh] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {showToast && (
        <div className="fixed bottom-10 right-10 z-50 bg-emerald-500 dark:bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="bg-white/20 p-1 rounded-full"><IconCheckCircle /></div>
          <div>
            <p className="font-bold text-lg">Muvaffaqiyatli!</p>
            <p className="text-emerald-100 text-sm">O'quvchi ma'lumotlari va rasmi saqlandi.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 flex flex-col justify-center transition-colors">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
              <IconUserPlus /> Yangi o'quvchi qo'shish
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Ma'lumotlar va 3x4 rasmini kiriting.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">To'liq ism-familiyasi</label>
              <input 
                type="text" required placeholder="Masalan: Aliyev Vali"
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-5 py-3 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all shadow-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Telefon raqami</label>
              <input 
                type="text" required placeholder="+998 90 123 45 67"
                value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-5 py-3 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all shadow-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tanlangan Yo'nalish (Kurs)</label>
              <select 
                value={formData.course} onChange={(e) => setFormData({...formData, course: e.target.value})}
                className="w-full px-5 py-3 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all shadow-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {coursesList.map(course => <option key={course} value={course}>{course}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">O'quvchi Rasmi (3x4)</label>
              <input 
                type="file" accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 dark:bg-indigo-500 text-white py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
              >
                <IconUserPlus /> {loading ? 'Saqlanmoqda...' : 'O\'quvchini Ro\'yxatga Olish'}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-3xl border border-indigo-100 dark:border-gray-700 hidden lg:flex flex-col items-center justify-center p-8 text-center transition-colors">
          <div className="w-32 h-32 bg-white dark:bg-gray-700 rounded-full shadow-md flex items-center justify-center text-indigo-500 mb-6 overflow-hidden transition-colors">
            {imageFile ? (
              <img src={URL.createObjectURL(imageFile)} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <IconUserPlus size={48} />
            )}
          </div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Rasm Yuklash Tizimi</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-sm">Tanlangan 3x4 rasm to'g'ridan-to'g'ri PostgreSQL va Media papkasiga yoziladi.</p>
        </div>
      </div>
    </div>
  );
};

const ScheduleView = () => (
  <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
    <div className="p-8 border-b border-gray-50 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"><IconCalendar /> Kurslar Jadvali</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Darslarning boshlanish va tugash vaqtlari, shuningdek xonalar bo'yicha taqsimot</p>
      </div>
    </div>
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockSchedule.map((item) => (
          <div key={item.id} className="border border-gray-100 dark:border-gray-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 p-4 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity transform group-hover:scale-110 text-gray-900 dark:text-white">
              <IconClock />
            </div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">{item.course}</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                <span className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 dark:text-indigo-400 shrink-0"><IconCalendar /></span>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">Kunlar</p>
                  <p className="font-medium text-gray-800 dark:text-gray-200">{item.days}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                <span className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 dark:text-indigo-400 shrink-0"><IconClock /></span>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">Vaqt</p>
                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{item.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-300 border-t border-gray-50 dark:border-gray-700 pt-4">
                <span className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 dark:text-indigo-400 shrink-0"><IconUsers /></span>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">Xona va Ustoz</p>
                  <p className="font-medium text-gray-800 dark:text-gray-200">{item.room} <br/><span className="text-gray-500 dark:text-gray-400 text-sm">{item.teacher}</span></p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AttendanceView = ({ students, fetchAttendance }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [attendanceData, setAttendanceData] = useState({});

  const handleAttendanceChange = (id, status) => {
    setAttendanceData(prev => ({ ...prev, [id]: status }));
  };

  const handleSaveAttendance = async () => {
    try {
      const promises = Object.entries(attendanceData).map(([studentId, status]) =>
        fetch('http://127.0.0.1:8000/api/attendance/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ student: studentId, status })
        })
      );
      await Promise.all(promises);
      if (fetchAttendance) fetchAttendance();
      alert("Davomat bazaga muvaffaqiyatli saqlandi!");
    } catch (e) {
      console.error(e);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-[75vh] animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4 bg-gray-50 dark:bg-gray-800/50 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"><IconCheckCircle /> Davomat (Jami: {students.length})</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Bugungi kun uchun markazga kelganlarni belgilang</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <input 
            type="date" 
            defaultValue={new Date().toISOString().split('T')[0]}
            className="px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium shadow-sm transition-colors"
          />
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500"><IconSearch /></div>
            <input 
              type="text" placeholder="Ism yoki kurs bo'yicha..." 
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white w-full shadow-sm transition-colors placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white dark:bg-gray-800 sticky top-0 shadow-sm z-10 transition-colors">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 w-16">No.</th>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">O'quvchi Ismi</th>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">Yo'nalishi</th>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 border-b dark:border-gray-700 text-center">Davomat Holati</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-12 text-center text-gray-400">Hech qanday o'quvchi yo'q.</td>
                </tr>
            ) : filteredStudents.map((student, index) => (
              <tr key={student.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="p-4 text-gray-400 dark:text-gray-500 font-bold">{index + 1}</td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 flex items-center justify-center font-bold text-xs overflow-hidden">
                      {student.image ? (
                        <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                      ) : (
                        student.avatar || 'ST'
                      )}
                    </div>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{student.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-600 dark:text-gray-400 text-sm">
                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">{student.course}</span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => handleAttendanceChange(student.id, 'keldi')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${attendanceData[student.id] === 'keldi' ? 'bg-emerald-500 text-white scale-105' : 'bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300'}`}>Keldi</button>
                    <button onClick={() => handleAttendanceChange(student.id, 'sababli')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${attendanceData[student.id] === 'sababli' ? 'bg-amber-500 text-white scale-105' : 'bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300'}`}>Sababli</button>
                    <button onClick={() => handleAttendanceChange(student.id, 'kelmadi')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${attendanceData[student.id] === 'kelmadi' ? 'bg-red-500 text-white scale-105' : 'bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300'}`}>Kelmadi</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-50 dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-end shrink-0 transition-colors">
        <button onClick={handleSaveAttendance} className="bg-indigo-600 dark:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition-colors flex items-center gap-2">
          <IconCheckCircle /> Davomatni Saqlash
        </button>
      </div>
    </div>
  );
};

const AttendanceHistoryView = ({ attendanceLogs }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = attendanceLogs.filter(s => (s.student_name || '').toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-[75vh] animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 bg-white dark:bg-gray-800 transition-colors">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"><IconHistory /> Kelib-ketish tarixi</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">O'quvchilarning markazga dars uchun kirib va chiqqan vaqtlari</p>
        </div>
        <div className="flex gap-4">
          <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="px-4 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl outline-none" />
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500"><IconSearch /></div>
            <input 
              type="text" placeholder="O'quvchini izlash..." 
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl outline-none"
            />
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-800 transition-colors">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50/50 dark:bg-gray-700/50 sticky top-0 shadow-sm z-10 backdrop-blur-sm transition-colors">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300 border-b dark:border-gray-700">Sana</th>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300 border-b dark:border-gray-700">O'quvchi Ismi</th>
              <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-300 border-b dark:border-gray-700 text-center">Davomat Holati</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-12 text-center text-gray-400">Tarix ma'lumotlari yo'q.</td>
              </tr>
            ) : filteredHistory.map((record) => (
              <tr key={record.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="p-4 text-gray-500 dark:text-gray-400 text-sm font-medium">{record.date}</td>
                <td className="p-4">
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{record.student_name}</span>
                </td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${record.status === 'keldi' ? 'bg-emerald-100 text-emerald-700' : record.status === 'sababli' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                    {record.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const LeaderboardView = ({ leaderboard, fetchLeaderboard }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [course, setCourse] = useState(coursesList[0]);
  const [score, setScore] = useState('');

  const handleAddScore = async (e) => {
    e.preventDefault();
    if (!name || !score) return;

    try {
      const res = await fetch('http://127.0.0.1:8000/api/leaderboard/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, course, score: Number(score) })
      });
      if (res.ok) {
        fetchLeaderboard();
        setName('');
        setScore('');
        setIsModalOpen(false);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteLeader = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/leaderboard/${id}/`, { method: 'DELETE' });
      if (res.ok) fetchLeaderboard();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      <div className="p-8 border-b border-gray-50 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2"><IconTrophy /> Top O'quvchilar Reytingi</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Markaz bo'yicha eng yuqori natija ko'rsatgan o'quvchilar ro'yxati</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2 text-sm"
        >
          <IconUserPlus /> Ball qo'shish / Yangilash
        </button>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {leaderboard.map((student, index) => (
            <div key={student.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all bg-white dark:bg-gray-800 group">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${index === 0 ? 'bg-yellow-100 text-yellow-600' : index === 1 ? 'bg-gray-200 text-gray-600' : index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-slate-50 text-slate-400'}`}>
                  #{index + 1}
                </div>
                <div>
                  <p className="font-bold text-gray-800 dark:text-gray-100 text-lg">{student.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{student.course}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{student.score}</div>
                  <p className="text-xs text-gray-400 font-medium uppercase">Ball</p>
                </div>
                <button 
                  onClick={() => handleDeleteLeader(student.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <IconTrash size={16} />
                </button>
              </div>
            </div>
          ))}
          {leaderboard.length === 0 && (
            <div className="py-12 text-center text-gray-400">Reytingda o'quvchilar mavjud emas.</div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl border dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2"><IconTrophy /> O'quvchiga Ball Berish</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full"><IconX /></button>
            </div>
            <form onSubmit={handleAddScore} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">O'quvchi F.I.SH</label>
                <input 
                  type="text" required placeholder="Masalan: Aliyev Vali"
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kurs Yo'nalishi</label>
                <select 
                  value={course} onChange={(e) => setCourse(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none"
                >
                  {coursesList.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To'plagan Balli</label>
                <input 
                  type="number" required placeholder="Masalan: 95"
                  value={score} onChange={(e) => setScore(e.target.value)}
                  className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none"
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">Qo'shish</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-bold">Bekor qilish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const GraduatesView = () => (
  <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors p-8 text-center text-gray-400">
    <IconGraduation size={48} className="mx-auto mb-4 text-emerald-500" />
    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">Bitiruvchilar Arxiivi</h2>
    <p className="text-sm">Hozircha bitiruvchilar yo'q.</p>
  </div>
);

// --- ADMIN PROFILI ---
const AdminProfileView = ({ adminData, setAdminData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(adminData);
  const [showToast, setShowToast] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setEditForm({ ...editForm, image: imageUrl });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setAdminData(editForm);
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden relative animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors">
      {showToast && (
        <div className="absolute top-6 right-6 z-50 bg-indigo-500 text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
          <div className="bg-white/20 p-1 rounded-full"><IconCheckCircle /></div>
          <div>
            <p className="font-bold text-lg">Saqlandi!</p>
            <p className="text-indigo-100 text-sm">Profil ma'lumotlari va rasmi yangilandi.</p>
          </div>
        </div>
      )}

      <div className="h-48 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 w-full relative">
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="px-8 pb-8 relative">
        <div className="flex justify-between items-end -mt-16 mb-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 bg-white dark:bg-gray-700 overflow-hidden shadow-lg flex items-center justify-center bg-gradient-to-tr from-indigo-100 to-purple-100">
               {adminData.image ? (
                 <img src={adminData.image} alt={adminData.name} className="w-full h-full object-cover" />
               ) : (
                 <span className="text-4xl font-black text-indigo-600">{adminData.name.split(' ').map(n => n[0]).join('')}</span>
               )}
            </div>
            <div className="absolute bottom-1 right-1 bg-white rounded-full p-0.5">
               <span className="w-4 h-4 bg-emerald-500 border-2 border-white rounded-full block"></span>
            </div>
          </div>
          <div className="flex gap-3">
             <button 
                onClick={() => { setEditForm(adminData); setIsEditing(true); }}
                className="px-6 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold rounded-xl border border-indigo-100 dark:border-indigo-800/50 hover:bg-indigo-100 transition-colors">
                Tahrirlash
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
             <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                   {adminData.name}
                   <IconVerified />
                </h1>
                <p className="text-lg text-indigo-600 dark:text-indigo-400 font-bold mt-1">{adminData.role}</p>
             </div>

             <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                   <div className="text-indigo-500"><IconMail /></div>
                   <span className="font-medium text-sm">{adminData.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                   <div className="text-indigo-500"><IconPhone /></div>
                   <span className="font-medium text-sm">{adminData.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                   <div className="text-indigo-500"><IconMapPin /></div>
                   <span className="font-medium text-sm">{adminData.location}</span>
                </div>
             </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
             <div className="bg-gray-50 dark:bg-gray-900/30 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-3">O'zim haqimda</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                   {adminData.bio}
                </p>
             </div>
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl border dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2"><IconEdit /> Profilni tahrirlash</h3>
              <button onClick={() => setIsEditing(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full"><IconX /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Admin Profil Rasmi</label>
                <input 
                  type="file" accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To'liq ism (F.I.SH)</label>
                <input type="text" required value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Lavozim</label>
                <input type="text" required value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                  <input type="email" required value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Telefon</label>
                  <input type="text" required value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Qisqacha bio</label>
                <textarea rows="3" required value={editForm.bio} onChange={(e) => setEditForm({...editForm, bio: e.target.value})} className="w-full px-4 py-2 border rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none resize-none"></textarea>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">Saqlash</button>
                <button type="button" onClick={() => setIsEditing(false)} className="px-6 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-bold">Bekor qilish</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Asosiy Sahifa (Page) ---
export default function Page() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  // States for API data
  const [allStudents, setAllStudents] = useState([]);
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  // BILDIRISHNOMALAR STATE'I
  const [notifications, setNotifications] = useState([
    { id: 1, title: "PostgreSQL Ulindi", desc: "Backend server real ma'lumotlar bilan ishlamoqda.", time: "Hozirgina", fading: false }
  ]);

  // Yangi xabar qo'shish funksiyasi
  const addNotification = (title, desc) => {
    const newNotif = {
      id: Date.now(),
      title,
      desc,
      time: "Hozirgina",
      fading: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Xabarni o'qilganda yo'q qilish
  const handleDismissNotification = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, fading: true } : n));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 300);
  };

  // Fetch functions
  const fetchStudents = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/students/');
      if (res.ok) setAllStudents(await res.json());
    } catch (error) {
      console.error(error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/attendance/');
      if (res.ok) setAttendanceLogs(await res.json());
    } catch (error) {
      console.error(error);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/leaderboard/');
      if (res.ok) setLeaderboard(await res.json());
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
    fetchLeaderboard();
  }, []);

  const [adminData, setAdminData] = useState({
    name: "Ruxshona",
    role: "Boshqaruvchi",
    email: "ruxshona.admin@revolution.uz",
    phone: "+998 90 123 45 67",
    location: "Qashqadaryo viloyati, Shahrisabz shahri, Bunyodkor MFY, Ipak Yoʻli ko'chasi, 80-uy.",
    bio: "Men Revolution o'quv markazining asosiy boshqaruvchisi sifatida faoliyat yuritaman. Maqsadim - markazimizga kelgan har bir o'quvchiga sifatli ta'lim berilishini nazorat qilish, jarayonlarni raqamlashtirish va innovatsion usullarni joriy etish orqali ta'lim sifatini eng yuqori darajaga olib chiqishdir.",
    image: null
  });

  const navItems = [
    { id: 'dashboard', label: 'Bosh sahifa', icon: <IconDashboard /> },
    { id: 'students', label: 'Barcha O\'quvchilar', icon: <IconUsers /> },
    { id: 'finance', label: 'Moliya & To\'lovlar', icon: <IconWallet /> },
    { id: 'register', label: 'Yangi O\'quvchi', icon: <IconUserPlus /> },
    { id: 'attendance', label: 'Davomat', icon: <IconCheckCircle /> },
    { id: 'schedule', label: 'Dars Jadvali', icon: <IconCalendar /> },
    { id: 'history', label: 'Kelib-ketish tarixi', icon: <IconHistory /> },
    { id: 'leaderboard', label: 'Top O\'quvchilar', icon: <IconTrophy /> },
    { id: 'graduates', label: 'Bitiruvchilar', icon: <IconGraduation /> },
  ];

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100 flex overflow-hidden transition-colors duration-300">
        
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="h-16 flex items-center px-6 border-b border-gray-50 dark:border-gray-800 transition-colors">
            <IconBrandLogo />
            <span className="text-xl font-black text-gray-800 dark:text-white tracking-tight">Revolution<span className="text-indigo-600 dark:text-indigo-400">.</span></span>
          </div>
          
          <nav className="p-4 space-y-1 mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200/50 dark:shadow-indigo-900/20' 
                    : 'text-gray-500 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
          
          <div className="absolute bottom-0 w-full p-4 border-t border-gray-50 dark:border-gray-800 transition-colors">
            <div 
              onClick={() => {
                setActiveTab('admin_profile');
                setIsSidebarOpen(false);
              }}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors cursor-pointer ${
                activeTab === 'admin_profile' 
                  ? 'bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800' 
                  : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold overflow-hidden">
                {adminData.image ? (
                  <img src={adminData.image} alt={adminData.name} className="w-full h-full object-cover" />
                ) : (
                  adminData.name.split(' ').map(n => n[0]).join('')
                )}
              </div>
              <div className="flex-1 min-w-0 flex items-center justify-between">
                <div>
                   <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate flex items-center gap-1">{adminData.name.split(' ')[0]} <IconVerified /></p>
                   <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{adminData.role}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col h-screen overflow-hidden">
          
          <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-50 dark:border-gray-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 transition-colors">
            <div className="flex items-center">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 mr-4 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg lg:hidden transition-colors"
              >
                <IconMenu />
              </button>
              
              <div className="relative hidden sm:block w-64 md:w-96">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
                  <IconSearch />
                </div>
                <input 
                  type="text" 
                  className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:bg-white dark:focus:bg-gray-700 focus:border-indigo-500 dark:focus:border-indigo-400 sm:text-sm transition-colors" 
                  placeholder="O'quvchi, kurs yoki sana bo'yicha qidirish..." 
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 relative">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-gray-400 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                title={isDarkMode ? "Yorug' rejimga o'tish" : "Qorong'u rejimga o'tish"}
              >
                {isDarkMode ? <IconSun /> : <IconMoon />}
              </button>

              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-400 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative bg-gray-50 dark:bg-gray-800 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
              >
                <IconBell />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute top-12 right-0 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
                  <div className="p-4 border-b border-gray-50 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800 dark:text-white">Bildirishnomalar</h3>
                    <span className="text-xs font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-full">{notifications.length} ta yangi</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-gray-400 text-sm">Yangi bildirishnomalar yo'q</div>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => handleDismissNotification(n.id)}
                          title="O'qish uchun ustiga bosing"
                          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all duration-300 cursor-pointer select-none ${n.fading ? 'opacity-0 translate-x-10 scale-95' : 'opacity-100'}`}
                        >
                          <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{n.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{n.desc}</p>
                          <span className="text-xs text-indigo-500 font-medium mt-2 inline-block">{n.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {activeTab === 'dashboard' && <DashboardView students={allStudents} setActiveTab={setActiveTab} />}
              {activeTab === 'students' && <StudentsListView students={allStudents} fetchStudents={fetchStudents} />}
              {activeTab === 'finance' && <FinanceView students={allStudents} fetchStudents={fetchStudents} />}
              {activeTab === 'register' && <RegistrationView fetchStudents={fetchStudents} addNotification={addNotification} />}
              {activeTab === 'attendance' && <AttendanceView students={allStudents} fetchAttendance={fetchAttendance} />}
              {activeTab === 'schedule' && <ScheduleView />}
              {activeTab === 'history' && <AttendanceHistoryView attendanceLogs={attendanceLogs} />}
              {activeTab === 'leaderboard' && <LeaderboardView leaderboard={leaderboard} fetchLeaderboard={fetchLeaderboard} />}
              {activeTab === 'graduates' && <GraduatesView />}
              {activeTab === 'admin_profile' && <AdminProfileView adminData={adminData} setAdminData={setAdminData} />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}