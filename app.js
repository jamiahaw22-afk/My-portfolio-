const { useState, useEffect } = React;

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-brand">Portfolio</div>
            <div className="nav-links">
                <a href="#hero">Home</a>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
};

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <h1>Hi, I'm a CS Student</h1>
            <p>Welcome to my sleek and professional portfolio. I specialize in building top tier applications and AI integrated software.</p>
            <a href="#contact"><button className="hero-btn">Get In Touch</button></a>
        </section>
    );
};

const About = () => {
    return (
        <section id="about">
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
                <p>
                    I am a deeply passionate Computer Science student who loves tackling challenging problems. 
                    From developing algorithms to architecting complex web applications, I enjoy building software 
                    that is not only functional but also beautiful and smooth.
                </p>
                <p>
                    My core interests lie in Artificial Intelligence, modern Web Development, and creating 
                    experiences that are seamless and impactful. I believe in continuous learning, which 
                    keeps me driven to explore new tools like Google AI and advanced frameworks.
                </p>
            </div>
        </section>
    );
};

const Projects = () => {
    return (
        <section id="projects">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
                <div className="project-card">
                    <h3>AI Workshop with Google AI</h3>
                    <p>
                        A comprehensive workshop focusing on integrating Google's powerful AI models into everyday developer workflows. I participated in and contributed to the sessions demonstrating deep AI concepts.
                    </p>
                    <div className="tech-stack">
                        <span className="tech-tag">Google AI</span>
                        <span className="tech-tag">Machine Learning</span>
                        <span className="tech-tag">Python</span>
                    </div>
                </div>
                <div className="project-card">
                    <h3>Antigravity Portfolio</h3>
                    <p>
                        My personal portfolio developed using modern web technologies alongside Antigravity AI functionality, demonstrating strong command of developer tools, UX design, and prompt engineering.
                    </p>
                    <div className="tech-stack">
                        <span className="tech-tag">React</span>
                        <span className="tech-tag">CSS</span>
                        <span className="tech-tag">Antigravity</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    const [status, setStatus] = useState('');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Message sent successfully!');
        e.target.reset();
        setTimeout(() => setStatus(''), 3000);
    };

    return (
        <section id="contact">
            <h2 className="section-title">Contact Me</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" required placeholder="John Doe" />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                    <label>Message</label>
                    <textarea rows="5" required placeholder="Hello! I loved your portfolio..."></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
                {status && <p style={{marginTop: '1rem', color: '#8b5cf6', textAlign: 'center'}}>{status}</p>}
            </form>
        </section>
    );
};

const Footer = () => {
    return (
        <footer>
            <p>&copy; {new Date().getFullYear()} CS Student Portfolio. All Rights Reserved.</p>
        </footer>
    );
}

const App = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <About />
            <Projects />
            <Contact />
            <Footer />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
