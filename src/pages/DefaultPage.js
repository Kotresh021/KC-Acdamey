import React from 'react';
import { Link } from 'react-router-dom';

function DefaultPage() {
    return (
        <div className="container">
            <div className="form-container text-center">
                <h1>Welcome to KC Academy</h1>
                <div className="mt-3">
                    <Link to="/register" className="btn" style={{ marginRight: '1rem' }}>
                        Register
                    </Link>
                    <Link to="/login" className="btn btn-secondary">
                        Login
                    </Link>
                </div>
            </div>
            <div className="container">
                <div className="page-content">
                    <div className="about-content">
                        <h2>About KC Learning Academy</h2>

                        <div className="about-section">
                            <h3>Our Mission</h3>
                            <p>
                                Welcome to <strong>KC Learning Academy</strong>, Karnataka's premier educational platform
                                dedicated to diploma students. We understand the unique challenges
                                and opportunities within the Board of Technical Examinations (BTE) curriculum and
                                are committed to providing focused, high-quality educational support.
                            </p>
                        </div>

                        <div className="about-section">
                            <h3>What We Offer</h3>
                            <div className="features-grid">
                                <div className="feature-card">
                                    <h4>📚 diploma Books</h4>
                                    <p>Comprehensive collection of textbooks across all engineering branches:</p>
                                    <ul>
                                        <li><strong>Computer Science (CSE)</strong></li>
                                        <li><strong>Mechanical (ME)</strong></li>
                                        <li><strong>Electronics & Communication (EC)</strong></li>
                                        <li><strong>Civil (CE)</strong></li>
                                    </ul>
                                </div>

                                <div className="feature-card">
                                    <h4>📊 Results Portal</h4>
                                    <p>Instant access to semester results with detailed marks cards.</p>
                                </div>

                                <div className="feature-card">
                                    <h4>📝 DCET Preparation</h4>
                                    <p>Comprehensive mock tests, sample question papers, and study materials for DCET entrance exam preparation.</p>
                                </div>

                                <div className="feature-card">
                                    <h4>🎓 Student Portal</h4>
                                    <p>Easy verification of student details and access to academic records.</p>
                                </div>
                            </div>
                        </div>

                        <div className="about-section">
                            <h3>Book Store Features</h3>
                            <p>
                                Our online book store offers a wide range of engineering textbooks from renowned authors
                                and publishers. You can easily browse, add to cart, and purchase books for your semester
                                studies at competitive prices.
                            </p>
                            <div className="benefits-list">
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Wide range of engineering books</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Competitive pricing</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Easy online purchase</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Branch-wise categorization</span>
                                </div>
                            </div>
                        </div>

                        <div className="about-section">
                            <h3>Our Expertise</h3>
                            <p>
                                Our platform is built by educators who are deeply familiar with the Karnataka
                                diploma education system. We ensure that our services align perfectly with
                                the BTE curriculum, helping you excel in your academic journey.
                            </p>
                        </div>

                        <div className="about-section">
                            <h3>Why Choose KC Academy?</h3>
                            <div className="benefits-list">
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Easy book purchasing</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Instant results access</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>DCET preparation resources</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>User-friendly platform</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Regular updates</span>
                                </div>
                                <div className="benefit-item">
                                    <span className="benefit-icon">✅</span>
                                    <span>Secure and reliable</span>
                                </div>
                            </div>
                        </div>

                        <div className="about-section">
                            <h3>Contact Information</h3>
                            <p>
                                <strong>Email:</strong> support@kcacademy.com<br />
                                <strong>Phone:</strong> +91-9876543210<br />
                                <strong>Location:</strong> Karnataka, India
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DefaultPage;