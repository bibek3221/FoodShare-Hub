import React from 'react'
import { useNavigate } from 'react-router-dom'

const News = () => {
  const navigate = useNavigate();
  return (
    <>
    <div className="w3l-homeblock3 py-5">
          <div className="container py-lg-5 py-md-4 py-2">
            <h5 className="title-small text-center mb-1">From the news</h5>
            <h3 className="title-big text-center mb-sm-5 mb-4">Latest <span>News</span></h3>
            <div className="row top-pics">
              <div className="col-md-6">
                <div className="top-pic1">
                  <div className="card-body blog-details">
                    <a href="#blog-single" className="blog-desc">giving food to the hungry people in the world, without any discrimination
                    </a>
                    <div className="author align-items-center">
                      <img src="assets/images/profiles/team1.jpg" alt className="img-fluid rounded-circle" />
                      <ul className="blog-meta">
                        <li>
                          <a href="#author">Isabella ava</a> 
                        </li>
                        <li className="meta-item blog-lesson">
                          <span className="meta-value"> Nov 19, 2020 </span>. <span className="meta-value ml-2"><span className="fa fa-clock-o" /> 1 min</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6 mt-md-0 mt-4">
                <div className="top-pic2">
                  <div className="card-body blog-details">
                    <a href="#blog-single" className="blog-desc"> Providing the best quality of meals for all the peoples
                      
                    </a>
                    <div className="author align-items-center">
                      <img src="assets/images/profiles/team2.jpg" alt className="img-fluid rounded-circle" />
                      <ul className="blog-meta">
                        <li>
                          <a href="#author">Charlotte mia</a> 
                        </li>
                        <li className="meta-item blog-lesson">
                          <span className="meta-value"> Nov 19, 2020 </span>. <span className="meta-value ml-2"><span className="fa fa-clock-o" /> 1 min</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="top-pic3">
                    <div className="card-body blog-details">
                      <a href="#blog-single" className="blog-desc"> Reducing the hunger at the high rate in all over  
                      </a>
                      <div className="author align-items-center">
                        <img src="assets/images/profiles/team2.jpg" alt className="img-fluid rounded-circle" />
                        <ul className="blog-meta">
                          <li>
                            <a href="#author">Elizabeth</a> 
                          </li>
                          <li className="meta-item blog-lesson">
                            <span className="meta-value"> Nov 19, 2020 </span>. <span className="meta-value ml-2"><span className="fa fa-clock-o" /> 1 min</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-md-5 mt-4 text-more text-center" onClick={()=>navigate("/newsfeed")}>  
              <a href="">View All Posts <span className="pl-2 fa fa-long-arrow-right" /></a>
            </div>
          </div>
        </div>
    
    </>
  )
}

export default News
