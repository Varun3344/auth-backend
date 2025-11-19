// src/controllers/userController.js

// @desc   Get current logged-in user
// @route  GET /api/users/me
// @access Private
async function getMe(req, res) {
  // Thanks to authMiddleware, req.user is already set.
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    createdAt: req.user.createdAt
  });
}

module.exports = {
  getMe
};
