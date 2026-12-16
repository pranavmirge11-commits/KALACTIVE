document.getElementById('header-placeholder').innerHTML = `
  <header>
    <a href="index.html">
      <img class="logo" src="img/kalacative.logo.png" alt="कलाCTIVE Logo">
    </a>
    <nav>
      <a href="index.html">Home</a>
      <a href="collection.html">Collection</a>
      <a href="products.html?cat=crafts">Shop</a>
      <a href="index.html#about">About Us</a>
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
          <li><a href="index.html">Home</a></li>
          <li><a href="index.html#about">About Us</a></li>
          <li><a href="collection.html">Collection</a></li>
          <li><a href="products.html?cat=crafts">Products</a></li>
        </ul>
      </div>
      <div>
        <h3>Customer Care</h3>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">My Orders</a></li>
          <li><a href="#">Return Policy</a></li>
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
