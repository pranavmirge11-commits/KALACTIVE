// Path back to the main folder, so links also work inside product-categories
const base = document.currentScript.getAttribute('src').replace('header-footer.js', '');

document.getElementById('header-placeholder').innerHTML = `
  <header>
    <a href="${base}index.html">
      <img class="logo" src="${base}img/kalacative.logo.png" alt="कलाCTIVE Logo">
    </a>
    <nav>
      <a href="${base}index.html">Home</a>
      <a href="${base}collection.html">Categories</a>
      <a href="${base}index.html#about">About Us</a>
      <a href="#contact">Contact Us</a>
    </nav>
  </header>
`;

document.getElementById('footer-placeholder').innerHTML = `
  <footer class="footer" id="contact">
    <div class="container">
      <div>
        <h2>कलाCTIVE</h2>
        <p>Shop smart, shop stylish! Celebrating Indian heritage and handmade creations at the best prices.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <ul>
          <li><a href="${base}index.html">Home</a></li>
          <li><a href="${base}index.html#about">About Us</a></li>
          <li><a href="${base}collection.html">Categories</a></li>
        </ul>
      </div>
      <div>
        <h3>Customer Care</h3>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">My Orders</a></li>
          <li><a href="${base}Kalactive%20Return%20Policy%20(2).pdf" target="_blank">Return Policy</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </div>
      <div class="contact">
        <h3>Contact Us</h3>
        <p>Email: support@callactive.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: India</p>
      </div>
    </div>
    <div class="bottom">
      <p>© 2026 कलाCTIVE (Kalaactive). All Rights Reserved.</p>
    </div>
  </footer>
`;
