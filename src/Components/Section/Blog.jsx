
import { toast, ToastContainer, Slide } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const Blog = ({blog , handleCart ,addCarts , handleBidPrice}) => {


    const isFavorite =addCarts.find((favItem)=> favItem.id === blog.id);

    const handleClicked = () =>{

         toast(
        <div className="flex items-center space-x-2">
          <span className="text-black-400 font-medium ">🦄 Item Added to your Favorite Lists</span>
         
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
        <div>
<div className='flex  border-t-1  pt-7 pb-7 '>
            <div className=' flex gap-2 pl-7  items-center basis-2/4  '>
                <img className='w-[80px] rounded-[10px]' src={blog.image} alt="" />
              
                  <h3 className='section-style-2 '>{blog.title}</h3>   
            
                  
            </div>

        <div className='flex gap-35 items-center justify-center 
        '>
            <div className='flex gap-1 '>
             <svg className='w-2' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M136 24c0-13.3 10.7-24 24-24s24 10.7 24 24l0 40 56 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-114.9 0c-24.9 0-45.1 20.2-45.1 45.1 0 22.5 16.5 41.5 38.7 44.7l91.6 13.1c53.8 7.7 93.7 53.7 93.7 108 0 60.3-48.9 109.1-109.1 109.1l-10.9 0 0 40c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-40-72 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l130.9 0c24.9 0 45.1-20.2 45.1-45.1 0-22.5-16.5-41.5-38.7-44.7l-91.6-13.1C55.9 273.5 16 227.4 16 173.1 16 112.9 64.9 64 125.1 64l10.9 0 0-40z"/></svg>
              <h3 className='section-style-2'>
             
                {blog.currentBidPrice}</h3>
            </div>
             
             <div>
                   <h3 className='section-style-2'>{blog.timeLeft}</h3>
             </div>

         
            <button className='pl-4 cursor-pointer' onClick={()=>{
              handleClicked();
              handleCart(blog);
              handleBidPrice(blog.currentBidPrice,blog.id);
            }} disabled={isFavorite}>
                
             
              {isFavorite ? (
        //  SOLID HEART 
        <svg
          className="w-6 text-red-600 cursor-not-allowed"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path
            fill="currentColor"
            d="M256 464l-16.3-14.9C114.6 336.5 48 276.3 48 192
               48 125.7 101.7 72 168 72
               c37.9 0 73.4 17.6 96 45.4
               C286.6 89.6 322.1 72 360 72
               426.3 72 480 125.7 480 192
               c0 84.3-66.6 144.5-191.7 257.1L256 464z"
          />
        </svg>
      ) : (
        //  OUTLINE HEART 
        <svg
          className="w-6 text-black cursor-pointer"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="32"
            d="M256 448s-168-104-168-240
               c0-61.9 50.1-112 112-112
               43.6 0 81.9 25.5 104 62.1
               22.1-36.6 60.4-62.1 104-62.1
               61.9 0 112 50.1 112 112
               0 136-168 240-168 240z"
          />
        </svg>
      )}
                
            </button>
          
         
        </div>

    
          </div>
       
        </div>
          
        
    );
};

export default Blog;