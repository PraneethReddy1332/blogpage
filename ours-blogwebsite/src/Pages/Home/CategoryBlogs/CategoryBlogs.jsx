import React from "react";
import Banner from "../../../Components/Banner/Banner";
import TrendingBlog from "../../../Components/TrendingBlog/TrendingBlog";
import blogs from "../../../Utils/MockData";

import "./CategoryBlogs.css"
import { useState } from "react";
function CategoryBlogs(){
    const  [currentCategory,setCurrentCategory]=useState("Programming");
    return(
        <>
         <Banner /> 
 <div>
            <h1>{currentCategory}</h1>
                  <div className="all-trending-blogs d-flex jusify-content-between flex-wrap row-gap-3">
                    {
                        blogs.map(blog=> blog.category =="currentCategory" &&
                        <TrendingBlog blog={blog} />
                            
                        )
                    }
                 
                   </div>
            </div>
        
        </>
        
    ); 
}
export default CategoryBlogs;