import React, { Component } from 'react';


const Header = () => {
    return (
    
            <header>
                    <div className='bg-img flex justify-center flex-col gap-y-5'>
                        <h1 className='banner-h1'>Bid on Unique Items from Around the World</h1>
                        <p className='banner-p'>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
                        <button className='banner-btn'>Explore Auctions</button>
        
                    </div>

            </header>
            
      
    );
};

export default Header;