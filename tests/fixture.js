/* Builds a DOM fixture that mirrors the structure of index.htm relevant to
   script.js. `script.js` queries the DOM at load time, so the fixture must be
   injected into document before the module is required. */

function buildFixture({ withForm = false } = {}) {
    const form = withForm
        ? `
        <form id="contact-form">
            <input type="text" name="name" />
            <button type="submit" class="btn">Send</button>
        </form>`
        : "";

    return `
    <header>
        <div class="container">
            <div class="logo"><h2>Ali Hassan</h2></div>
            <nav>
                <ul id="menu">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                </ul>
            </nav>
            <div class="menu-btn"><i class="fas fa-bars"></i></div>
        </div>
    </header>

    <section id="home" class="hero">
        <div class="hero-buttons"><a href="#contact" class="btn">Hire Me</a></div>
    </section>

    <section id="about">
        <div class="card"><h3>About</h3></div>
    </section>

    <section id="skills">
        <div class="skill-card"><h3>Blood Banking</h3></div>
    </section>

    <section class="stats">
        <div class="container">
            <div class="stat"><h2>3</h2><p>Blood Banks</p></div>
            <div class="stat"><h2>6+</h2><p>Years Experience</p></div>
            <div class="stat"><h2>100%</h2><p>Quality Commitment</p></div>
        </div>
    </section>

    <div class="timeline">
        <div class="timeline-item"><h3>Item</h3></div>
    </div>

    ${form}

    <footer>
        <div class="container">
            <h2>Ali Hassan</h2>
            <p>Medical Laboratory Technician</p>
            <p>&copy; 2020 All Rights Reserved.</p>
        </div>
    </footer>`;
}

module.exports = { buildFixture };
