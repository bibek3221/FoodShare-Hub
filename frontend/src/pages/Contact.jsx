import React, { useEffect, useState } from 'react';
import Breadcrumps from '../components/Breadcrumps';
import emailjs from 'emailjs-com';
import AchievementDashboard from '../components/Home/Achivement';
import MissionVisionSection from '../components/Home/MissionVisionSection';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Enables smooth scrolling
    });
  }
  , []);
  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_tzra21l',  // Replace with your EmailJS service ID
        'template_4exky2x',  // Replace with your EmailJS template ID
        e.target,
        'BK0-MLxHTWt1CzgzR'      // Replace with your EmailJS user ID
      )
      .then(
        (result) => {
          setStatus('Message sent successfully!');
          setFormData({ name: '', email: '', subject: '', message: '' });
        },
        (error) => {
          setStatus('Failed to send message. Please try again.');
        }
      );
  };

  return (
    <>
      <div>
        <Breadcrumps pagetitle="Contact us" pera="Get in touch" />
        {/* <section id="about" className="home-services pt-lg-0">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-6 col-sm-12">
                <div className="box-wrap">
                  <div className="box-wrap-grid">
                    <div className="icon">
                      <span className="fa fa-graduation-cap" />
                    </div>
                    <div className="info">
                      <p>Our</p>
                      <h4><a href="#url">Mission</a></h4>
                    </div>
                  </div>
                  <p className="mt-4">  To eliminate hunger and reduce food waste through sustainable distribution</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mt-md-0 mt-4">
                <div className="box-wrap">
                  <div className="box-wrap-grid">
                    <div className="icon">
                      <span className="fa fa-book" />
                    </div>
                    <div className="info">
                      <p>Our</p>
                      <h4><a href="#url">Vision</a></h4>
                    </div>
                  </div>
                  <p className="mt-4"> A world where everyone has access to nutritious food without waste.</p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-sm-12 mt-lg-0 mt-4">
                <div className="box-wrap">
                  <div className="box-wrap-grid">
                    <div className="icon">
                      <span className="fa fa-trophy" />
                    </div>
                    <div className="info">
                      <p>Our</p>
                      <h4><a href="#url">Goal</a></h4>
                    </div>
                  </div>
                  <p className="mt-4">To eliminate hunger and reduce food waste through sustainable distribution.</p>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        <MissionVisionSection/>
        <section className="w3l-contact-1 pb-5" id="contact">
          <div className="contacts-9 py-lg-5 py-md-4">
            <div className="container">
              <div className="d-grid contact-view">
                <div className="cont-details">
                  <h4 className="title-small">Get in touch</h4>
                  <h3 className="title-big mb-4">Feel free to contact us</h3>
                  <p className="mb-sm-5 mb-4">Start working with Us, We guarantee that you’ll be able to have any issue resolved within 24 hours.</p>
                  <div className="cont-top">
                    <div className="cont-left text-center">
                      <span className="fa fa-map-marker text-primary" />
                    </div>
                    <div className="cont-right">
                      <h6>Our head office address</h6>
                      <p className="pr-lg-5">Address here, FoodshearHub Lord Sinha Road, Elgin, Kolkata, West Bengal 700071</p>
                    </div>
                  </div>
                  <div className="cont-top margin-up">
                    <div className="cont-left text-center">
                      <span className="fa fa-phone text-primary" />
                    </div>
                    <div className="cont-right">
                      <h6>Call for help </h6>
                      <p><a href="tel:+(91) 255 999 8888">+(91) 255 999 8888</a></p>
                    </div>
                  </div>
                  <div className="cont-top margin-up">
                    <div className="cont-left text-center">
                      <span className="fa fa-envelope-o text-primary" />
                    </div>
                    <div className="cont-right">
                      <h6>Contact with our support</h6>
                      <p><a href="mailto:bibek5153k@gmail.com" className="mail">foodshearhub@gmail.com</a></p>
                    </div>
                  </div>
                </div>
                <div className="map-content-9">
                  <h5 className="mb-sm-4 mb-3">Write to us</h5>
                  <form onSubmit={handleSubmit}>
                    <div className="twice-two">
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        required
                      />
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        required
                      />
                    </div>
                    <div className="twice">
                      <input
                        type="text"
                        className="form-control"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        required
                      />
                    </div>
                    <textarea
                      className="form-control"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message"
                      required
                    />
                    <div className="text-right">
                      <button type="submit" className="btn btn-primary btn-style mt-4">
                        Send Message
                      </button>
                    </div>
                  </form>
                  {status && <p>{status}</p>}
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="map-iframe">
          <iframe
            src="https://www.google.com/maps/d/embed?mid=1eN6vtfwgpPAjXqWS2iBP0MeJxhlvJMI&ehbc=2E312F"
            width="100%"
            height={400}
            frameBorder={0}
            style={{ border: 0 }}
            allowFullScreen
          />
        </div>
      </div>
      <AchievementDashboard/>
    </>
  );
};

export default Contact;
