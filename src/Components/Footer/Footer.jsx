import React from 'react';

const Footer = () => {
    return (
        <div className='m-30 flex flex-col gap-8 items-center'>
           <h1><span className='text-3xl font-medium text-[#003EA4]'>Auction</span><span className='font-bold text-3xl text-[#FFD337]'>Gallery</span></h1>
           <div className='flex gap-6'>
            <h3 className='section-detail'>Bid.</h3>
            <h3 className='section-detail'>Win.</h3>
            <h3 className='section-detail'>Own.</h3>
           </div>
           <div className='flex gap-15'>
            <div className='fav-item3'>Home</div>
            <div  className='fav-item3'>Auction</div >
            <div  className='fav-item3'>Categories</div>
            <div className='fav-item3'>How to Works</div>
           </div>
           <div className='fav-item3'>© 2025 AuctionHub. All rights reserved.</div>
        </div>
    );
};

export default Footer;