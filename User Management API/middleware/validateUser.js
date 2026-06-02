const users = require("../data/users");

// Validate user input for name and email
const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  const errors = [];

  // Name validation
  if (!name || name.trim() === "") {
    errors.push("Name is required");
  } else if (name.trim().length < 3) {
    errors.push("Name must be at least 3 characters");
  }

  // Email validation
  if (!email || email.trim() === "") {
    errors.push("Email is required");
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push("Invalid email format");
    }
  }

  // Return errors or proceed to uniqueness check
  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(", ") });
  }

  // Duplicate email check (exclude current user on PUT requests)
  const currentId = req.params.id ? parseInt(req.params.id) : null;
  const duplicate = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.id !== currentId
  );

  if (duplicate) {
    return res.status(400).json({ success: false, message: "Email already exists" });
  }

  next();
};

module.exports = { validateUser };
