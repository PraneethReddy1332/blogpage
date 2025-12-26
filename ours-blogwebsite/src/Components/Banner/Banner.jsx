import './Banner.css';


function Banner() {
  return (
    <div className="banner">
      <img
        src="/media/Banner.jpg"
        alt="Banner"
        className="banner-img"
      style={{objectFit:'cover'}} />

      <div className="banner-overlay">
        <h1>Welcome To Our Blogs</h1>
      </div>
    </div>
  );
}

export default Banner;
