import React from "react"; 
import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlog/TrendingBlog";
import blogs from "../../Utils/MockData";
function Home(){
    return(
        <>
         <Banner /> 
        <div>
            <h1>Read blogs from</h1>
            <div className="my-2"></div>
            <div className="d-flex justify-content-between">
                <div className="card" style={{width: '18rem'}}>
                     <img src="/media/programming.jpg" className="card-img-top" alt="..."/>
                      <div className="card-body">
                         <h5 className="card-title">Programming</h5>   
                     </div>
                </div>     

                <div className="card" style={{width: '18rem'}}>
                     <img src="/media/cooking.jpg" className="card-img-top" alt="..."/>
                      <div className="card-body">
                         <h5 className="card-title">cooking</h5>   
                     </div>
                </div>     

                 <div className="card" style={{width: '18rem'}}>
                     <img src="/media/Fitness.jpg" className="card-img-top" alt="..."/>
                      <div className="card-body">
                         <h5 className="card-title">Fitness</h5>   
                     </div> 
                 </div>        



           </div>
            </div>  
        
        <div className="trending-blocks-section">
            <h1>Trending Blogs</h1>
                  <div className="all-trending-blogs d-flex jusify-content-between flex-wrap row-gap-3">
                    {
                        blogs.map(blog=> 
                        <TrendingBlog blog={blog} />
                            
                        )
                    }
                 
                   </div>
            </div>
        
        </>
        
    ); 
}
export default Home;