import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-950 relative overflow-hidden text-white">
            {/* Vibrant animated decorative background blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[130px] pointer-events-none animate-pulse duration-[4000ms]" />
            <div className="absolute top-[30%] right-[-10%] w-[40%] h-[60%] rounded-full bg-secondary/30 blur-[140px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] rounded-full bg-accent/20 blur-[150px] pointer-events-none" />

            <Navbar />
            <main className="pt-24 pb-12 px-4 md:px-8 xl:px-12 w-full relative z-10">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
