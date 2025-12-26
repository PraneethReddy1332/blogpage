import './App.css'
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login'
import Registration from './Pages/Registration/Registration';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import CategoryBlogs from './Pages/Home/CategoryBlogs/CategoryBlogs';
function App() {
 

  return (
    <>
    {/* <Login /> */}
     {/* <Registration /> */}
     <Navbar />
    
     <CategoryBlogs />
     <Footer />
     
   
    </>
  );
}

export default App;
