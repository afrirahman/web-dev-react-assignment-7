import React from 'react';

const Navbar = () => {
    return (
        <div >
            <div className="navbar bg-base-[background: var(--N S, rgba(255, 255, 255, 1));] shadow-sm flex justify-around items-center">
  <div >
    <a className="  w-60 h-8 "><span className='text-3xl font-medium text-[#003EA4]'>Auction</span><span className='font-bold text-3xl text-[#FFD337]'>Gallery</span></a>
  </div>

  <div className='flex items-center justify-items-center gap-10'> 
    <p className='nav-p'>Home</p>
    <p className='nav-p'>Auctions</p>
    <p className='nav-p'>Categories</p>
    <p className='nav-p'>How to works</p>
  </div>

  <div className='flex items-center justify-items-center gap-5'>
    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
    <div className="indicator">
    
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
       
        
          <span className="badge badge-xs badge-primary indicator-item">8</span>
        </div>
        </div>
    <div className="avatar">
  <div className="w-10 h-10 rounded-full">
    <img src="https://i.postimg.cc/4NMM43Cr/male.jpg" />
  </div>
  </div>
  </div>
  
     
        </div>
        </div>
    );
};

export default Navbar;