// const jwt = require('jsonwebtoken')

// module.exports = (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;
//         if (!authHeader || !authHeader.startsWith("Bearer ")) return res.status(401).json({ status: 401, message: 'Unauthorized: Token missing' });
//         const token = authHeader.split(" ")[1];

//         jwt.verify(token, process.env.JWT_KEY, (err, decoded) => {
//             if (err) { return res.status(401).json({ status: 401, message: "Unauthorized" }) }
//             if (decoded.role !== "admin") return res.status(403).json({ status: 403, message: "Admins only"})
//             req.user = decoded;
//             next();
//         })

//     } catch (error) {
//         console.log("JWT Error: ", error.message);
//         return res.status(500).json({ status: 500, message: 'Sever error' });
//     }
// }

const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.cookies.token; 
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin only" });
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

module.exports = verifyToken;
