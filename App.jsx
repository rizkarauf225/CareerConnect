import { useState } from 'react';
import './App.css';

function App() {
const [searchTerm, setSearchTerm] = useState('');
const [savedJobs, setSavedJobs] = useState([]);
const [locationTerm, setLocationTerm] = useState('');
const [jobType, setJobType] = useState('All');
const [selectedJob, setSelectedJob] = useState(null);
const [showApplication, setShowApplication] = useState(false);
const [applicantName, setApplicantName] = useState('');
const [applicantEmail, setApplicantEmail] = useState('');
const [applicantPhone, setApplicantPhone] = useState('');
const [showLogin, setShowLogin] = useState(false);
const [showRegister, setShowRegister] = useState(false);

const [applications, setApplications] = useState(() => {
  return JSON.parse(localStorage.getItem('applications')) || [];
});

const jobs = [
  {
    title: 'Frontend Developer',
    company: 'Tech Solutions Pvt Ltd',
    location: 'Colombo, Sri Lanka',
    type: 'Full Time',
    salary: 'Rs. 80,000 - 120,000',
    description: 'We are looking for a frontend developer with knowledge of React, HTML, CSS and JavaScript.'
  },
  {
    title: 'Graphic Designer',
    company: 'Creative Studio',
    location: 'Kandy, Sri Lanka',
    type: 'Part Time',
    salary: 'Rs. 40,000 - 60,000',
    description: 'We are looking for a creative graphic designer with knowledge of Photoshop, Illustrator and design principles.'
  },
  {
    title: 'Digital Marketing Executive',
    company: 'Global Media',
    location: 'Remote',
    type: 'Remote',
    salary: 'Rs. 60,000 - 90,000',
    description: 'We are looking for a digital marketing executive with knowledge of social media, SEO and online marketing strategies.'
  }
];

const filteredJobs = jobs.filter((job) =>
  `${job.title} ${job.company}`
    .toLowerCase()
    .includes(searchTerm.toLowerCase()) &&
  job.location.toLowerCase().includes(locationTerm.toLowerCase()) &&
  (jobType === 'All' || job.type === jobType)
);

function handleApplicationSubmit(e) {
  e.preventDefault();

 const newApplication = {
  id: Date.now(),
  jobTitle: selectedJob.title,
  company: selectedJob.company,
  name: applicantName,
  email: applicantEmail,
  phone: applicantPhone,
  status: 'Submitted'
};

  const updatedApplications = [...applications, newApplication];

  setApplications(updatedApplications);

  localStorage.setItem(
    'applications',
    JSON.stringify(updatedApplications)
  );

  alert('Application submitted successfully!');

  setShowApplication(false);
  setApplicantName('');
  setApplicantEmail('');
  setApplicantPhone('');
}

function deleteApplication(id) {
  const updatedApplications = applications.filter(
    (application) => application.id !== id
  );

  setApplications(updatedApplications);

  localStorage.setItem(
    'applications',
    JSON.stringify(updatedApplications)
  );
}

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">CareerConnect</h2>

        <div className="nav-links">
  <a href="#home">Home</a>
  <a href="#jobs">Find Jobs</a>
  <a href="#companies">Companies</a>
  <a href="#about">About</a>
</div>

        <div className="nav-buttons">
  <button
    className="login-btn"
    onClick={() => {
      setShowLogin(true);
      setShowRegister(false);
    }}
  >
    Login
  </button>

  <button
    className="register-btn"
    onClick={() => {
      setShowRegister(true);
      setShowLogin(false);
    }}
  >
    Register
  </button>
</div>
      </nav>

      {/* Hero Section */}
<section className="hero" id="home">
  <div className="hero-content">
    <h1>Find Your Dream Job Today</h1>

    <p>
      Discover exciting career opportunities and connect
      with the right employers.
    </p>

    <div className="search-box">
      <input
  type="text"
  placeholder="Job title or keyword"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

 <select
    value={jobType}
    onChange={(e) => setJobType(e.target.value)}
  >
    <option value="All">All Job Types</option>
    <option value="Full Time">Full Time</option>
    <option value="Part Time">Part Time</option>
    <option value="Remote">Remote</option>
  </select>

      <input
  type="text"
  placeholder="Location"
  value={locationTerm}
  onChange={(e) => setLocationTerm(e.target.value)}
/>

      <button
  onClick={() => {
    document.querySelector('.featured-jobs')
      ?.scrollIntoView({ behavior: 'smooth' });
  }}
>
  Search Jobs
</button>

<button
  onClick={() => {
    setSearchTerm('');
    setLocationTerm('');
  }}
>
  Clear Search
</button>

    </div>

    <span className="hero-note">
      Explore thousands of opportunities and build your future.
    </span>
  </div>
</section>

{/* Popular Categories */}
<section className="categories" id="companies">
  <div className="section-heading">
    <h2>Explore Popular Categories</h2>
    <p>Find opportunities in your favourite career field.</p>
  </div>

  <div className="category-grid">

    <div className="category-card">
      <div className="category-icon">💻</div>
      <h3>Technology</h3>
      <p>120+ Jobs Available</p>
    </div>

    <div className="category-card">
      <div className="category-icon">📊</div>
      <h3>Finance</h3>
      <p>85+ Jobs Available</p>
    </div>

    <div className="category-card">
      <div className="category-icon">📢</div>
      <h3>Marketing</h3>
      <p>95+ Jobs Available</p>
    </div>

    <div className="category-card">
      <div className="category-icon">🏥</div>
      <h3>Healthcare</h3>
      <p>75+ Jobs Available</p>
    </div>

    <div className="category-card">
      <div className="category-icon">🎨</div>
      <h3>Design</h3>
      <p>60+ Jobs Available</p>
    </div>

    <div className="category-card">
      <div className="category-icon">📚</div>
      <h3>Education</h3>
      <p>50+ Jobs Available</p>
    </div>

  </div>
</section>

{/* About Us Section */}
<section className="about-section" id="about">

  <div className="section-heading">
    <h2>About CareerConnect</h2>
    <p>Connecting people with opportunities and helping careers grow.</p>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Your Career Journey Starts Here</h3>

      <p>
        CareerConnect is an online job portal designed to connect
        job seekers with potential employers.
      </p>

      <p>
        Our goal is to make job searching easier by providing
        accessible career opportunities across different industries.
      </p>
    </div>

    <div className="about-stats">
      <div>
        <h3>500+</h3>
        <p>Job Seekers</p>
      </div>

      <div>
        <h3>100+</h3>
        <p>Companies</p>
      </div>

      <div>
        <h3>50+</h3>
        <p>Job Opportunities</p>
      </div>
    </div>
  </div>

</section>

{/* Companies Section */}
<section className="companies-section" id="companies">

  <div className="section-heading">
    <h2>Top Companies</h2>
    <p>Discover companies offering exciting career opportunities.</p>
  </div>

  <div className="company-grid">

    <div className="company-card">
      <div className="company-icon">💻</div>
      <h3>Tech Solutions</h3>
      <p>Technology</p>
      <span>Colombo, Sri Lanka</span>
    </div>

    <div className="company-card">
      <div className="company-icon">🎨</div>
      <h3>Creative Studio</h3>
      <p>Design & Creativity</p>
      <span>Kandy, Sri Lanka</span>
    </div>

    <div className="company-card">
      <div className="company-icon">📢</div>
      <h3>Global Media</h3>
      <p>Marketing</p>
      <span>Remote</span>
    </div>

  </div>

</section>

{/* Featured Jobs */}
<section className="featured-jobs" id="jobs">

  <div className="section-heading">
    <h2>Featured Job Opportunities</h2>
    <p>Explore the latest opportunities from top companies.</p>
  </div>

<p className="job-count">
  Showing {filteredJobs.length} job opportunities
</p>

<p className="application-count">
  Total Applications: {applications.length}
</p>

  <div className="job-grid">

    {filteredJobs.map((job, index) => (
  <div className="job-card" key={index}>
    <span className="job-type">{job.type}</span>

    <h3>{job.title}</h3>

    <p className="company">{job.company}</p>

    <p className="job-location">
      📍 {job.location}
    </p>

    <div className="job-footer">
      <strong>{job.salary}</strong>

      <button onClick={() => setSelectedJob(job)}>
        View Details
      </button>

      <button
  onClick={() => {
    setSavedJobs((prev) =>
      prev.includes(job.title)
        ? prev.filter((title) => title !== job.title)
        : [...prev, job.title]
    );
  }}
>
  {savedJobs.includes(job.title) ? '❤️ Saved' : '♡ Save Job'}
</button>

    </div>
  </div>
))}

{filteredJobs.length === 0 && (
  <p>No jobs found. Try another search.</p>
)}


  </div>
</section>

{/* Saved Jobs Section */}
<section className="saved-jobs">
  <div className="section-heading">
    <h2>My Saved Jobs ❤️</h2>
    <p>Your favourite job opportunities.</p>
  </div>

  {savedJobs.length === 0 ? (
    <p className="no-saved-jobs">
      You haven't saved any jobs yet.
    </p>
  ) : (
    <div className="saved-job-list">
      {jobs
        .filter((job) => savedJobs.includes(job.title))
        .map((job) => (
          <div className="saved-job-card" key={job.title}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>

            <button onClick={() => setSelectedJob(job)}>
              View Details
            </button>

            <button
              onClick={() =>
                setSavedJobs((prev) =>
                  prev.filter((title) => title !== job.title)
                )
              }
            >
              Remove
            </button>
          </div>
        ))}
    </div>
  )}
</section>

{/* Job Details */}
{selectedJob && (
  <section className="job-details">
    <button
      className="back-btn"
      onClick={() => setSelectedJob(null)}
    >
      ← Back to Jobs
    </button>

    <h2>{selectedJob.title}</h2>
    <h3>{selectedJob.company}</h3>

    <p>📍 {selectedJob.location}</p>
    <p>💼 {selectedJob.type}</p>
    <p>💰 {selectedJob.salary}</p>

    <h3>Job Description</h3>
    <p>{selectedJob.description}</p>

    <button
  className="apply-btn"
  onClick={() => setShowApplication(true)}
>
  Apply Now
</button>
  </section>
)}

{/* Application Form */}
{showApplication && (
  <section className="application-form">
    <h2>Apply for {selectedJob.title}</h2>

    <form onSubmit={handleApplicationSubmit}>
      <label>Full Name</label>
      <input
        type="text"
        placeholder="Enter your full name"
        value={applicantName}
        onChange={(e) => setApplicantName(e.target.value)}
        required
      />

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter your email"
        value={applicantEmail}
        onChange={(e) => setApplicantEmail(e.target.value)}
        required
      />

      <label>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter your phone number"
        value={applicantPhone}
        onChange={(e) => setApplicantPhone(e.target.value)}
        required
      />

      <button type="submit" className="apply-btn">
        Submit Application
      </button>

      <button
        type="button"
        className="back-btn"
        onClick={() => setShowApplication(false)}
      >
        Cancel
      </button>
    </form>
  </section>
)}

{/* Applied Jobs Section */}
<section className="applied-jobs">
  <h2>Submitted Applications</h2>

  {applications.length === 0 ? (
    <p>No applications submitted yet.</p>
  ) : (
    applications.map((application) => (
      <div className="application-card" key={application.id}>
        <h3>{application.jobTitle}</h3>
        <p>Company: {application.company}</p>
        <p className="application-status">
  Status: {application.status || 'Submitted'}
</p>
        <p>Name: {application.name}</p>
        <p>Email: {application.email}</p>
        <p>Phone: {application.phone}</p>

        <button
  className="delete-btn"
  onClick={() => deleteApplication(application.id)}
>
  Delete
</button>
      </div>
    ))
  )}
</section>

{/* Contact Us Section */}
<section className="contact-section" id="contact">

  <div className="section-heading">
    <h2>Contact Us</h2>
    <p>Have questions? We'd love to hear from you.</p>
  </div>

  <div className="contact-content">

    <div className="contact-info">
      <h3>Get in Touch</h3>
      <p>📧 info@careerconnect.com</p>
      <p>📍 Sri Lanka</p>
      <p>🌐 www.careerconnect.com</p>
    </div>

    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        alert('Thank you for contacting CareerConnect!');
        e.target.reset();
      }}
    >
      <input
        type="text"
        placeholder="Your Name"
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        required
      />

      <textarea
        placeholder="Write your message..."
        rows="5"
        required
      />

      <button type="submit">Send Message</button>
    </form>

  </div>

</section>

{/* Footer */}
<footer className="footer">

  <div className="footer-content">

    <div className="footer-about">
      <h2>CareerConnect</h2>
      <p>
        Connecting talented people with exciting career opportunities.
        Discover your future with us.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#">Home</a>
      <a href="#">Find Jobs</a>
      <a href="#">Companies</a>
      <a href="#">About Us</a>
      <a href="#contact">Contact Us</a>
    </div>

    <div className="footer-contact">
      <h3>Contact Us</h3>
      <p>Email: info@careerconnect.com</p>
      <p>Location: Sri Lanka</p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 CareerConnect. All rights reserved.</p>
  </div>

</footer>

{showLogin && (
  <section className="auth-section">
    <h2>Welcome Back!</h2>
    <p>Login to your CareerConnect account</p>

    <form onSubmit={(e) => {
      e.preventDefault();
      alert('Demo login submitted!');
      setShowLogin(false);
    }}>
      <input type="email" placeholder="Email Address" required />
      <input type="password" placeholder="Password" required />

      <button type="submit">Login</button>
      <button type="button" onClick={() => setShowLogin(false)}>
        Close
      </button>
    </form>
  </section>
)}

{/* Login Form */}
{showLogin && (
  <section className="auth-section">
    <h2>Welcome Back!</h2>
    <p>Login to your CareerConnect account.</p>

    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert('Demo login submitted!');
        setShowLogin(false);
      }}
    >
      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter your email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Enter your password"
        required
      />

      <button type="submit">Login</button>

      <button
        type="button"
        onClick={() => setShowLogin(false)}
      >
        Close
      </button>
    </form>
  </section>
)}

{/* Register Form */}
{showRegister && (
  <section className="auth-section">
    <h2>Create an Account</h2>
    <p>Join CareerConnect and explore new opportunities.</p>

    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert('Demo registration submitted!');
        setShowRegister(false);
      }}
    >
      <label>Full Name</label>
      <input
        type="text"
        placeholder="Enter your full name"
        required
      />

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter your email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        placeholder="Create a password"
        required
      />

      <label>Confirm Password</label>
      <input
        type="password"
        placeholder="Confirm your password"
        required
      />

      <button type="submit">Create Account</button>

      <button
        type="button"
        onClick={() => setShowRegister(false)}
      >
        Close
      </button>
    </form>
  </section>
)}

    </div>
  );
}

export default App;