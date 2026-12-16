<!DOCTYPE html>
<html>
<head>
    <title>कलाCTIVE - Header</title>

    <style>
            body {
            margin: 0;
            background-color: #F5EBDD;
            font-family: Arial;
        }

        header {
            background-color: white;
            padding: 10px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            width: 140px;
            height: 60px;
            object-fit: contain;
        }

        nav a {
            text-decoration: none;
            color: #5A3020;
            font-size: 18px;
            margin-left: 25px;
            cursor: pointer;
        }

        nav a:hover {
            color: #C07832;
        }

        html {
            scroll-behavior: smooth;
        }
  

      1   /* Footer */

    .footer {
             background: linear-gradient(135deg, #222831, #34495e);
             color: white;
             padding: 45px 8% 20px;
             border-top: 4px solid #ff9800;
             }

         /* CSS GRID */

.container {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
    gap: 30px;
}

/* Footer Headings */

.footer h2 {
    color: #ff9800;
    margin-bottom: 18px;
    font-size: 28px;
}

.footer h3 {
    color: #ff9800;
    margin-bottom: 18px;
    font-size: 18px;
}

/* Paragraph */

.footer p {
    color: #cccccc;
    line-height: 1.8;
    font-size: 14px;
}

/* Links */

.footer ul {
    list-style: none;
}

.footer ul li {
    margin-bottom: 12px;
}

.footer ul li a {
    color: #cccccc;
    text-decoration: none;
    transition: 0.3s;
}

.footer ul li a:hover {
    color: #ff9800;
    padding-left: 6px;
}

/* FLEXBOX CONTACT */

.contact {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

/* FLEXBOX BOTTOM */

.bottom {
    border-top: 1px solid #666;
    margin-top: 35px;
    padding-top: 20px;

    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
}


    </style>
</head>

  
   <body>
   
   <div id="shared-header">

    <header>

        <img class="logo"
        src="C:\Users\mirge\Downloads\TEC mini project\kalacative.logo.png"" alt="कलाCTIVE Logo">

        <nav>
            <a href="#home" onclick="showHome()">Home</a>
            <a href="#collection" onclick="showHome()">Collection</a>
            <a href="#shop" onclick="showHome()">Shop</a>
            <a href="#about" onclick="showHome()">About Us</a>
            <a href="#contact" onclick="showContact()">Contact Us</a>
        </nav>

    </header>
   </div>

<div id="shared-footer">
<footer class="footer">

<div class="container">

    <!-- About Section -->

    <div>
        <h2>Kallactive</h2>

        <p>
            Shop smart, shop stylish!
            Find your favourite products
            at the best prices.
        </p>
    </div>

    <!-- Quick Links -->

    <div>
        <h3>Quick Links</h3>

        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Products</a></li>
        </ul>
    </div>

    <!-- Customer Care -->

    <div>
        <h3>Customer Care</h3>

        <ul>
            <li><a href="#">My Account</a></li>
            <li><a href="#">My Orders</a></li>
            <li><a href="#">Return Policy</a></li>
            <li><a href="#">Contact Us</a></li>
        </ul>
    </div>

    <!-- Contact -->

    <div class="contact">
        <h3>Contact Us</h3>

        <p>Email: support@callactive.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: India</p>
    </div>

</div>

<!-- Bottom Section -->

<div class="bottom">
    <p>© 2026 Kallactive. All Rights Reserved.</p>
</div>

</footer>
</div>


</body>
</html>


