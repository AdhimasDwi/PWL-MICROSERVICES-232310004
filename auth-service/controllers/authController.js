const jwt = require("jsonwebtoken");

// LOGIN (sementara - kode asli kamu)
exports.login = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email wajib diisi",
      });
    }

    const token = jwt.sign(
      {
        email: email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.json({
      success: true,
      message: "Login berhasil",
      accessToken: token,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GOOGLE CALLBACK (Tambahan baru)
exports.googleCallback = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication failed",
      });
    }

    // Generate JWT Token untuk Google User
    const token = jwt.sign(
      {
        id: user._id || user.id,
        email: user.email,
        name: user.name,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    res.status(200).json({
      success: true,
      message: "Google Authentication Successful",
      accessToken: token,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error callback google auth",
      error: error.message,
    });
  }
};