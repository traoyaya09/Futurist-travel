import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import clsx from 'clsx';

const Layout = () => {
  const data = localStorage.getItem("user");
  const user = JSON.parse(data);
  const navigate = useNavigate();
  const location = useLocation();


  const logOut = () => {
    navigate('/')
    localStorage.setItem("user", JSON.stringify([]));
  }

  return (
    <>
      <header class="header">
        <nav class="navbar">

              <ul className="nabar-it">
                        <li class="navbar-item">
                          <Link
                            to="/"
                          
                          >Home</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/places"
                            
                          >Places</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/hotel"
                            
                          >Hotel</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/blog"
                            
                          >Blog</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/enquiry"
                            
                          >Enquiry</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/about"
                            
                          >About</Link>
                        </li>
                        <li class="navbar-item">
                          <Link
                            to="/contact"
                            
                          >contact</Link>
                        </li>
                        
              </ul>
      </nav>
      <nav class="navb">
           {
            typeof user?.length === 'undefined' || user?.length === 0 ?
                              
              <ul class="navb-t">
                    <li class="navb-item">
                      <Link to="/login" >Log in</Link>
                    </li>
                    <li class="navb-item">
                      <Link to="/registration" >Sign Up</Link>
                    </li>
                </ul>
                      :
              <ul class="navb-t">
                      <li class="navb-item">
                       <button onClick={() => navigate('/profile')} >Profile</button>
                      </li>
                      <li class="navb-item">
                        <button onClick={() => logOut()} >Log Out</button>
                      </li>
                                  
              </ul>
                            }
      </nav>
      </header>

      <Outlet>
        
      <div class="footer">
      <div class="box-container">
          <div class="box">

              <h3> quick link</h3>
              <a href="http://localhost:3000/"> <i class="fas fa-angle-right"></i> home</a>
              <a href="http://localhost:3000/places"> <i class="fas fa-angle-right"></i> package</a>
              <a href="http://localhost:3000/hotel"> <i class="fas fa-angle-right"></i> hotel</a>
              <a href="http://localhost:3000/login"> <i class="fas fa-angle-right"></i> login</a>
              <a href="http://localhost:3000/registration"> <i class="fas fa-angle-right"></i> sign in now</a>
          </div>


          <div class="box">
              <h3> extra link</h3>
              <a href="http://localhost:3000/enquiry"> <i class="fas fa-angle-right"></i> ask questions</a>
              <a href="http://localhost:3000/createBlog"> <i class="fas fa-angle-right"></i> create a new blog</a>
              <a href="http://localhost:3000/about"> <i class="fas fa-angle-right"></i> about us</a>
              <a href="http://localhost:3000/about"> <i class="fas fa-angle-right"></i> privacy policy</a>
              <a href="http://localhost:3000/contact"> <i class="fas fa-angle-right"></i> contact us</a>
          </div>


          <div class="box">
              <h3> contact info</h3>
              <a href="tel:+86 177-7193-1748"> <i class="fas fa-phone"></i> +86 177-7193-1748 </a>
              <a href="tel:+86 182-4008-1487"> <i class="fas fa-phone"></i> +86 182-4008-1487 </a>
              <a href="mailto:traoyaya09@gmail.com"> <i class="fas fa-envelope"></i> traoyaya09@gmail.com </a>
              <a href="https://gaode.com/search?id=B02CF00C77&city=420303&geoobj=115.621223%7C39.340065%7C118.234763%7C40.539816&query_type=IDQ&query=%E6%B9%96%E5%8C%97%E6%B1%BD%E8%BD%A6%E5%B7%A5%E4%B8%9A%E5%AD%A6%E9%99%A2&zoom=8.75"> <i class="fas fa-map"></i> shiyan, china -hubei university of automotive technology </a>
          </div>

          <div class="box">
              <h3> follow us</h3>
              <a href="#"> <i class="fab fa-facebook"></i> facebook </a>
              <a href="#"> <i class="fab fa-twitter"></i> twitter </a>
              <a href="#"> <i class="fab fa-instagram"></i> instagram </a>
              <a href="#"> <i class="fab fa-wechat"></i> wechat </a>
          </div>

      </div>
      <div class="credit"> created by <span> futurist express </span> | all rights reserved! </div>

     </div>
        </Outlet> 

      
    </>
  )
};

export default Layout;