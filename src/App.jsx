

import './App.css'
import Header from './Components/Navbar/Header'
import Navbar from './Components/Navbar/Navbar'
import Blogs from './Components/Section/Blogs'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useState } from 'react';
import { ImCross } from "react-icons/im";
import Footer from './Components/Footer/Footer';
import { toast, Slide } from "react-toastify";


function App() {


  const [addCarts,setAddCarts]=useState([]);

  const [bidPrice,setBidPrice]=useState(0);

  const handleCart=(blog)=>{

    const newCarts = [...addCarts,blog];
    setAddCarts(newCarts);
   
  }

  const handleBidPrice=(price)=>{
    const newPrice = bidPrice + price;
    setBidPrice(newPrice);
   
    
  }

  const handleRemoveCart = (id,price) =>{
    const remainingCart = addCarts.filter((cartId)=> cartId.id !== id);
    setAddCarts(remainingCart);
    setBidPrice(bidPrice-price);

     toast(
        <div className="flex items-center space-x-2">
          <span className="text-black-400 font-medium ">🦄 Item Removed from your Favorite Lists</span>
         
        </div>,
        {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          transition: Slide,
          className: "bg-gradient-to-r from-pink-400 via-purple-600 to-blue-500 rounded-xl shadow-lg border-2 border-white",
          bodyClassName: "text-white text-sm font-semibold ",
        }
      );
  
  }


  return (
    <>
     
     <Navbar></Navbar>
    <Header></Header>
  
    <section className='bg-[#C8D4E9] h-auto '>


    <div className='max-w-[1560px] m-auto pt-25'>
      <h2 className='section-title pb-5'>Active Auctions</h2>
      <p className='section-detail pb-5'>Discover and bid on extraordinary items</p>
    </div>



    <div className=' max-w-[1560px] mx-auto pt-5 pb-25 flex  gap-8 items-start'>
      {/* itemDiv-1 */}

      <div className='div-1 bg-section w-7xl pl-7 pr-7 pt-15 pb-15'>

        <div className=' border-2 rounded-2xl '>
          <div className='flex  items-center  pt-5 pb-5'>
            <div className=' basis-2/4 flex'>
                   <h3 className='section-style pl-7 '>Items</h3>
            </div>


        <div className='flex gap-35 items-center justify-center  
        '>
              <h3 className='section-style pl-6'>Current Bid</h3>
            <h3 className='section-style'>Time Left</h3>
            <h3 className='section-style pr-3'>Bid Now</h3>
        </div>
        
          </div>

{/* itemDiv-2 */}
          
         
 <Blogs handleCart={handleCart} addCarts={addCarts} handleBidPrice={handleBidPrice}></Blogs>
 
 
          
        
          
         
      </div>
        </div>
          
      {/* favorite div */}
      
      <div className='div-2 bg-section w-xl '>
        
        <div className='p-7 flex gap-2 items-center justify-center'>
          <svg className=' w-7 ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M378.9 80c-27.3 0-53 13.1-69 35.2l-34.4 47.6c-4.5 6.2-11.7 9.9-19.4 9.9s-14.9-3.7-19.4-9.9l-34.4-47.6c-16-22.1-41.7-35.2-69-35.2-47 0-85.1 38.1-85.1 85.1 0 49.9 32 98.4 68.1 142.3 41.1 50 91.4 94 125.9 120.3 3.2 2.4 7.9 4.2 14 4.2s10.8-1.8 14-4.2c34.5-26.3 84.8-70.4 125.9-120.3 36.2-43.9 68.1-92.4 68.1-142.3 0-47-38.1-85.1-85.1-85.1zM271 87.1c25-34.6 65.2-55.1 107.9-55.1 73.5 0 133.1 59.6 133.1 133.1 0 68.6-42.9 128.9-79.1 172.8-44.1 53.6-97.3 100.1-133.8 127.9-12.3 9.4-27.5 14.1-43.1 14.1s-30.8-4.7-43.1-14.1C176.4 438 123.2 391.5 79.1 338 42.9 294.1 0 233.7 0 165.1 0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1l15 20.7 15-20.7z"/></svg>
          <h3 className='fav-item'>Favorite Items</h3>
           </div>

        <div className='border-t-2 border-[#DCE5F3] border-b-2 p-10  '>

          {/* cart-1 */}
          {addCarts.length === 0 &&(
               <div className='flex flex-col items-center space-y-3 '>
           <h4 className='fav-item2 '>No favorites yet</h4>
            <p className='fav-item3 w-[287px] h-[46px] text-center'>Click the heart icon on any item  to add it to your favorites</p>
          </div>
          )}
       

          {/* cart-2 */}
          {
            addCarts.map((cart)=> 

            <div className=' border-gray-400 border-2 rounded-2xl p-5 mb-5 flex items-center justify-between ' key={cart.id}> 

            <div className='flex justify-center items-center gap-2'>
              <div>
              <img className='w-[80px] border-2 rounded-2xl border-gray-400' src={cart.image} alt="" />
            </div>
            <div>
              <h3 className='w-[180px] truncate'>{cart.title}</h3>

              <div className='flex items-center  gap-1'>
                <svg className='w-2' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M136 24c0-13.3 10.7-24 24-24s24 10.7 24 24l0 40 56 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-114.9 0c-24.9 0-45.1 20.2-45.1 45.1 0 22.5 16.5 41.5 38.7 44.7l91.6 13.1c53.8 7.7 93.7 53.7 93.7 108 0 60.3-48.9 109.1-109.1 109.1l-10.9 0 0 40c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-40-72 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l130.9 0c24.9 0 45.1-20.2 45.1-45.1 0-22.5-16.5-41.5-38.7-44.7l-91.6-13.1C55.9 273.5 16 227.4 16 173.1 16 112.9 64.9 64 125.1 64l10.9 0 0-40z"/></svg>
                 <p>{cart.currentBidPrice}</p>
              </div>
             
              <p>Bids: {cart.bidsCount}</p>
            </div>
            </div>

            <div>
              <button className='btn btn-sm' onClick={() => handleRemoveCart(cart.id,cart.currentBidPrice)}><ImCross /></button>
            </div>
            
          </div>
 )
          }
          

           
        </div>

        <div className='p-7 flex justify-between items-center'> 
          <div>
            <h4 className='fav-item4'>Total bids Amount</h4>
          </div>

          <div className='flex justify-center gap-1 '>
                   <svg className='w-4' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M136 24c0-13.3 10.7-24 24-24s24 10.7 24 24l0 40 56 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-114.9 0c-24.9 0-45.1 20.2-45.1 45.1 0 22.5 16.5 41.5 38.7 44.7l91.6 13.1c53.8 7.7 93.7 53.7 93.7 108 0 60.3-48.9 109.1-109.1 109.1l-10.9 0 0 40c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-40-72 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l130.9 0c24.9 0 45.1-20.2 45.1-45.1 0-22.5-16.5-41.5-38.7-44.7l-91.6-13.1C55.9 273.5 16 227.4 16 173.1 16 112.9 64.9 64 125.1 64l10.9 0 0-40z"/></svg>
            <h4 className='fav-item4'>{bidPrice}</h4>
          </div>
       

        </div>
    
      </div>
    </div>

    </section>
    <ToastContainer/>

    <Footer></Footer>
   
   
    
    </>
  )
}

export default App
