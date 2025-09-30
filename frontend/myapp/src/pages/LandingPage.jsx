import React, { useState } from 'react'

import HERO_IMG from '../assets/HERO_IMG.jpeg'
import { APP_FEATURES } from '../utils/data';
import { useNavigate } from 'react-router-dom';
import {LuSparkles} from 'react-icons/lu';
import Modal from '../comp/Modal';
import Login from './Auth/Login';
import Signup from './Auth/Signup';
import { useContext } from 'react';
import { UserContext } from '../context/userContext';
import ProfileInfoCard from '../comp/Cards/ProfileInfoCard';

const LandingPage = () => {
  const { user } = useContext(UserContext)
  const navigate = useNavigate();
   
  const [openAuthModal , setOpenAuthModal] = useState(false);
  const [currentPage , setCurrentPage] = useState("login");

  const handleCTA = () => {
    if (!user) {
      setOpenAuthModal(true);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <>
    <div className='w-full min-h-full bg-[#103daeb3]'>
      <div className='w-[500px] bg-amber-200/20 blur-[65px] absolute top-0 left-0'/>

      <div className='container mx-auto px-9 pt-5 pb-6 pb[200px] relative z-10'>
        {/* Header */}
        <header className='flex justify-between items-center mb-16'>
          <div className='text-xl text-black font-bold'>
            Interview Prep AI
          </div>
          {user ? (
            <ProfileInfoCard/>
          ) : (
          <button
          className='bg-linear-to-r from-[#093e8e] to-[#c44be9] text-sm font-semibold text-black px-7 py-2.5 rounded-full hover:bg-black hover:text-white border border-black transition-colors cursor-pointer'
          onClick={() => setOpenAuthModal(true)}
          >
            Login / Sign Up
          </button>
          )}
        </header>

      {/* Hero Content */}
      <div className='flex flex-col md:flex-row items-center'>
        <div className='w-full md:w-1/2 pr-4 mb-8 md:mb-0'>
          <div className='flex items-center justify-left mb-2'>
            <div className='flex items-center gap-2 text[13px] text-purple-600 font-semibold bg-cyan-100 px-3 py-1 rounded-full border border-b-blue-950'>
             <LuSparkles/> AI Powered
              </div>
            </div>

            <h1 className='text-5xl text-shadow-black font-medium mb-6 leading-tight'>
              Ace Interview with <br/>
              <span className='text-transparent bg-clip-text bg-[radial-gradient(circle,_#7F00FF_0%,_#0072ff_100%)] bg-[length:200%_200%] animate-text-shine font-semibold'>
                AI Powered
              </span>{" "}
              Learning
            </h1>
          </div>

          <div className='w-full md:w-1/2'>
            <p className='text-[17px] text-shadow-black mr-0 md:mr-20 mb-6'>
              Get role-specific questions, expend answers when you need them, dive deeper into concepts, and organize everthing youe way.
              From preparation to mastry - your ultimate interview toolkit is here.
            </p>

            <button
            className='bg-cyan-200 text-sm font-semibold text-black px-7 py-2.5 rounded-full hover:bg-cyan-600 hover:text-black border border-blue-950 hover:border-cyan-300 transition-colors cursor-pointer'
            onClick={handleCTA}
            >
              Get Started
             </button>

             </div>
            </div>
           </div>
         </div>
          
          {/* Hero IMG Content */}
        <div className='w-full min-h-full relative z-10'>
          <div>
            <section className='flex items-center justify-center'>
              <img
              src={HERO_IMG}
              alt='HERO_IMG.png'
              className='w-[90vw] rounded-lg'
              />

            </section>
          </div>
        
        <div className='w-full min-h-full bg-[#103daeb3] mt-10'>
          <div className='container mx-auto px-4 pt-10 pb-20'>
            <section className='mt-5'>
              <h2 className='text-2xl font-medium text-center mb-12'>
                Features That Make You Shine
              </h2>
               
              <div className='flex flex-col items-center gap-8'>
                {/* First 3 Cards */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 w-full'>
                  {APP_FEATURES.slice(0.3).map((feature) => (
                    <div 
                      key={feature.id}
                      className='bg-[#17a185b6] P-6  shadow-xs hover:shadow-lg shadow-blue-500 transition border border-black-500'
                       >
                     <h3 className='text-base font-semibold mb-5'>
                      {feature.title}
                     </h3>
                     <p className='text-black'>{feature.description}</p>
                     </div>
                  ))}
                </div>
                
                
              </div>
            </section>
          </div>
        </div>
          
          <div className='text-sm bg-gray-50 text-secondary text-center p-5 mt-5'>
            Made With ♥️..... Happy Coding
          </div>
        </div>

        <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage("login");
        }}
        hideHeader
        >
          <div>
            {currentPage === "login" && (
              <Login setCurrentPage={setCurrentPage} />
            )}
            {currentPage === "signup" && (
              <Signup setCurrentPage={setCurrentPage} />
            )}
          </div>
        </Modal>
      </>

  );
};

export default LandingPage;