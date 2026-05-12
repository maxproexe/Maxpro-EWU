function loadSharedComponents() {
    const headerHTML = `
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <i class="fas fa-graduation-cap"></i>
                    <span>East West University</span>
                </div>
                <ul class="nav-menu">
                    <li><a href="home.html" class="nav-link">Home</a></li>
                    <li><a href="about.html" class="nav-link">About</a></li>
                    <li><a href="programs.html" class="nav-link">Programs</a></li>
                    <li><a href="admissions.html" class="nav-link">Admissions</a></li>
                    <li><a href="research.html" class="nav-link">Research</a></li>
                    <li><a href="faculty.html" class="nav-link">Faculty</a></li>
                    <li><a href="news.html" class="nav-link">News</a></li>
                    <li><a href="contact.html" class="nav-link">Contact</a></li>
                    <li><a href="student-dashboard.html" class="nav-link">Dashboard</a></li>
                    <li><a href="signin.html" class="nav-link logout" onclick="logoutUser(event)"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
                </ul>
                <div class="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    `;

    const footerHTML = `
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-section">
                    <h4>About EWU</h4>
                    <p>East West University is committed to global academic leadership, student success, and research innovation.</p>
                </div>
                <div class="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="home.html">Home</a></li>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="admissions.html">Admissions</a></li>
                        <li><a href="research.html">Research</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Contact Info</h4>
                    <p>📍 Dhaka, Bangladesh</p>
                    <p>📞 +880-2-XXXX-XXXX</p>
                    <p>📧 info@ewubd.edu</p>
                </div>
                <div class="footer-section">
                    <h4>Created By</h4>
                    <p><strong>Faiyaj Ahmed</strong> — Student Developer & Designer.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                        <a href="#"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 East West University. All rights reserved.</p>
            </div>
        </footer>
    `;

    const headerElement = document.querySelector('nav.navbar');
    if (headerElement) {
        headerElement.outerHTML = headerHTML;
    }

    const footerElement = document.querySelector('footer.footer');
    if (footerElement) {
        footerElement.outerHTML = footerHTML;
    }
}

function logoutUser(event) {
    if (event) {
        event.preventDefault();
    }
    localStorage.removeItem('currentUser');
    window.location.href = 'signin.html';
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSharedComponents);
} else {
    loadSharedComponents();
}
