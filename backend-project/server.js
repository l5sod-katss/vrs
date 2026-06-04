const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const session = require("express-session");
const bcrypt = require("bcryptjs");

const app = express();

/* ======================
   MIDDLEWARE
====================== */
app.use(bodyParser.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: "vrs_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

/* ======================
   DATABASE
====================== */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "vrs",
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

/* ======================
   AUTH APIs
====================== */

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users(username,password,role) VALUES(?,?,?)";

    db.query(
      sql,
      [username, hashedPassword, role || "Staff"],
      (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
          success: true,
          message: "User registered successfully",
        });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(401).json({
          success: false,
          message: "Invalid username",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(
        password,
        user.password
      );

      if (!match) {
        return res.status(401).json({
          success: false,
          message: "Invalid password",
        });
      }

      req.session.user = {
        id: user.user_id,
        username: user.username,
        role: user.role,
      };

      res.json({
        success: true,
        user: req.session.user,
      });
    }
  );
});

// GET CURRENT USER
app.get("/user", (req, res) => {
  if (!req.session.user) {
    return res.json(null);
  }

  res.json(req.session.user);
});

// LOGOUT
app.post("/logout", (req, res) => {
  req.session.destroy();

  res.json({
    success: true,
    message: "Logged out successfully",
  });
});

/* ======================
   CUSTOMER CRUD
====================== */

// CREATE
app.post("/customers", (req, res) => {
  const sql = `
  INSERT INTO customers
  (fullname,nationalid,phone,email,address)
  VALUES(?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      req.body.fullname,
      req.body.nationalid,
      req.body.phone,
      req.body.email,
      req.body.address,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

// READ ALL
app.get("/customers", (req, res) => {
  db.query(
    "SELECT * FROM customers ORDER BY customer_id DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

// READ ONE
app.get("/customers/:id", (req, res) => {
  db.query(
    "SELECT * FROM customers WHERE customer_id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result[0]);
    }
  );
});

// UPDATE
app.put("/customers/:id", (req, res) => {
  const sql = `
  UPDATE customers
  SET fullname=?,
      nationalid=?,
      phone=?,
      email=?,
      address=?
  WHERE customer_id=?
  `;

  db.query(
    sql,
    [
      req.body.fullname,
      req.body.nationalid,
      req.body.phone,
      req.body.email,
      req.body.address,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Customer updated",
      });
    }
  );
});

// DELETE
app.delete("/customers/:id", (req, res) => {
  db.query(
    "DELETE FROM customers WHERE customer_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Customer deleted",
      });
    }
  );
});

/* ======================
   VEHICLE CRUD
====================== */

app.post("/vehicles", (req, res) => {
  const sql = `
  INSERT INTO vehicles
  (platenumber,brand,model,year,vehicletype,purchase_price,status)
  VALUES(?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      req.body.platenumber,
      req.body.brand,
      req.body.model,
      req.body.year,
      req.body.vehicletype,
      req.body.purchase_price,
      req.body.status,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

app.get("/vehicles", (req, res) => {
  db.query("SELECT * FROM vehicles", (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

app.get("/vehicles/:id", (req, res) => {
  db.query(
    "SELECT * FROM vehicles WHERE vehicle_id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result[0]);
    }
  );
});

app.put("/vehicles/:id", (req, res) => {
  const sql = `
  UPDATE vehicles
  SET platenumber=?,
      brand=?,
      model=?,
      year=?,
      vehicletype=?,
      purchase_price=?,
      status=?
  WHERE vehicle_id=?
  `;

  db.query(
    sql,
    [
      req.body.platenumber,
      req.body.brand,
      req.body.model,
      req.body.year,
      req.body.vehicletype,
      req.body.purchase_price,
      req.body.status,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Vehicle updated" });
    }
  );
});

app.delete("/vehicles/:id", (req, res) => {
  db.query(
    "DELETE FROM vehicles WHERE vehicle_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Vehicle deleted" });
    }
  );
});

/* ======================
   RESERVATION CRUD
====================== */

app.post("/reservations", (req, res) => {
  db.query(
    `INSERT INTO reservations
    (customer_id,vehicle_id,reservation_date,start_date,end_date,reservation_status,created_by)
    VALUES(?,?,?,?,?,?,?)`,
    [
      req.body.customer_id,
      req.body.vehicle_id,
      req.body.reservation_date,
      req.body.start_date,
      req.body.end_date,
      req.body.reservation_status,
      req.body.created_by,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

app.get("/reservations", (req, res) => {
  const sql = `
  SELECT r.*,c.fullname,v.platenumber
  FROM reservations r
  JOIN customers c ON c.customer_id=r.customer_id
  JOIN vehicles v ON v.vehicle_id=r.vehicle_id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

/* ======================
   RENTAL CRUD
====================== */

app.post("/rentals", (req, res) => {
  db.query(
    `INSERT INTO rentals
    (customer_id,vehicle_id,rental_date,return_date,rental_fee,rental_status,processed_by)
    VALUES(?,?,?,?,?,?,?)`,
    [
      req.body.customer_id,
      req.body.vehicle_id,
      req.body.rental_date,
      req.body.return_date,
      req.body.rental_fee,
      req.body.rental_status,
      req.body.processed_by,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

app.get("/rentals", (req, res) => {
  const sql = `
  SELECT rt.*,c.fullname,v.platenumber
  FROM rentals rt
  JOIN customers c ON c.customer_id=rt.customer_id
  JOIN vehicles v ON v.vehicle_id=rt.vehicle_id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

/* ======================
   REPORTS
====================== */

// Dashboard Summary
app.get("/reports/summary", (req, res) => {
  const sql = `
  SELECT
  (SELECT COUNT(*) FROM customers) customers,
  (SELECT COUNT(*) FROM vehicles) vehicles,
  (SELECT COUNT(*) FROM reservations) reservations,
  (SELECT COUNT(*) FROM rentals) rentals
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result[0]);
  });
});

// Monthly Revenue
app.get("/reports/revenue", (req, res) => {
  const sql = `
  SELECT
  MONTH(rental_date) month,
  SUM(rental_fee) revenue
  FROM rentals
  GROUP BY MONTH(rental_date)
  ORDER BY MONTH(rental_date)
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

// Today's Reservations
app.get("/reports/today-reservations", (req, res) => {
  db.query(
    `
    SELECT *
    FROM reservations
    WHERE DATE(reservation_date)=CURDATE()
    `,
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
});

/* ======================
   START SERVER
====================== */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});