const users = require("../data/users");

// GET /api/users — Return all users (supports ?search=value)
const getAllUsers = (req, res) => {
  const { search } = req.query;

  if (search) {
    const filtered = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: filtered,
    });
  }

  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
};

// GET /api/users/:id — Return user by ID
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid user ID" });
  }

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.status(200).json({
    success: true,
    message: "User fetched successfully",
    data: user,
  });
};

// POST /api/users — Create a new user
const createUser = (req, res) => {
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name,
    email,
  };

  users.push(newUser);
  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
};

// PUT /api/users/:id — Update an existing user
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid user ID" });
  }

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  user.name = name;
  user.email = email;

  res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: user,
  });
};

// DELETE /api/users/:id — Delete a user
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid user ID" });
  }

  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  const deleted = users.splice(index, 1)[0];
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
    data: deleted,
  });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
