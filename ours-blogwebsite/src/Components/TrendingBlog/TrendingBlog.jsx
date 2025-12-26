import './TrendingBlog.css'
function TrendingBlog({blog}) {
    let image ='';
    switch (blog.category) {
        case "Travelling":
            image="Travelling.jpg";
            break;
        case "Programming":
            image="programming.jpg";
            break;
        case "Cooking":
            image="cooking.jpg";
            break;
        case "Fitness":
            image="Fitness.jpg";
            break;
         case "Health":
            image="Health.jpg"; 
            break;    
        
    }

    console.log("Line 14: ",blog.category,"->",image);
    return (
       <>
         <div class="card" style={{width: '18rem'}}>
  <img src={'/media/${image}'} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{blog.title}</h5>
    <p class="card-text">{blog.previewDescription}</p>
    <p class="card-text">{blog.category}</p>
    
  </div>
</div>
       </>
    );
}

export default TrendingBlog;