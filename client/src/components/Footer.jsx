import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="mt-auto py-5 border-top border-secondary" style={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)' }}>
            <div className="container">
                <div className="row g-4 mb-5">
                    <div className="col-lg-4">
                        <Link className="navbar-brand d-flex align-items-center gap-2 mb-3" to="/" style={{ fontSize: '1.8rem' }}>
                            <i className="bi bi-stars" style={{ color: 'var(--gold-accent)' }}></i>
                            AuraCuisine
                        </Link>
                        <p className="text-secondary pe-lg-5">
                            Revolutionizing the home cooking experience with AI-powered culinary intelligence.
                            Turn your pantry ingredients into masterpieces.
                        </p>
                        <div className="d-flex gap-3 mt-4">
                            <a href="#" className="text-secondary fs-5 hover-gold"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="text-secondary fs-5 hover-gold"><i className="bi bi-twitter-x"></i></a>
                            <a href="#" className="text-secondary fs-5 hover-gold"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="text-secondary fs-5 hover-gold"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>
                    <div className="col-sm-6 col-lg-2 ms-lg-auto">
                        <h5 className="text-light fw-bold mb-4">Quick Links</h5>
                        <ul className="list-unstyled d-grid gap-2">
                            <li><Link to="/" className="text-secondary text-decoration-none hover-light">Home</Link></li>
                            <li><Link to="/search" className="text-secondary text-decoration-none hover-light">Explore Recipes</Link></li>
                            <li><Link to="/dashboard" className="text-secondary text-decoration-none hover-light">My Pantry</Link></li>
                        </ul>
                    </div>
                    <div className="col-sm-6 col-lg-2">
                        <h5 className="text-light fw-bold mb-4">Company</h5>
                        <ul className="list-unstyled d-grid gap-2">
                            <li><a href="#" className="text-secondary text-decoration-none hover-light">About Us</a></li>
                            <li><a href="#" className="text-secondary text-decoration-none hover-light">Privacy Policy</a></li>
                            <li><a href="#" className="text-secondary text-decoration-none hover-light">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-3">
                        <h5 className="text-light fw-bold mb-4">Newsletter</h5>
                        <p className="text-secondary small">Get weekly culinary inspiration delivered to your inbox.</p>
                        <div className="input-group">
                            <input type="email" className="form-control" placeholder="Email address" style={{ background: 'rgba(30, 41, 59, 0.5)' }} />
                            <button className="btn btn-primary" type="button">Join</button>
                        </div>
                    </div>
                </div>
                <div className="pt-4 border-top border-secondary text-center">
                    <p className="text-secondary small mb-0">
                        &copy; {new Date().getFullYear()} AuraCuisine AI. Crafted with <i className="bi bi-heart-fill text-danger mx-1"></i> for food lovers.
                    </p>
                </div>
            </div>
            <style jsx>{`
                .hover-gold:hover { color: var(--gold-accent) !important; transform: translateY(-2px); }
                .hover-light:hover { color: white !important; padding-left: 5px; }
                .list-unstyled li { transition: all 0.3s ease; }
                .hover-gold { transition: all 0.3s ease; display: inline-block; }
            `}</style>
        </footer>
    );
};

export default Footer;
