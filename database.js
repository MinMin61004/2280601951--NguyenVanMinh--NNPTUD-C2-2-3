const mongoose = require('mongoose');

// Kết nối database
mongoose.connect('mongodb://127.0.0.1:27017/LabDB')
    .then(() => console.log("Kết nối MongoDB thành công!"))
    .catch(err => console.error("Lỗi kết nối:", err));

// 1. Schema cho Role
const RoleSchema = new mongoose.Schema({
    name: { type: String, unique: true, required: true },
    description: { type: String, default: "" }
}, { timestamps: true });

// 2. Schema cho User
const UserSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    fullName: { type: String, default: "" },
    avatarUrl: { type: String, default: "https://i.sstatic.net/l6OHf.png" },
    status: { type: Boolean, default: false },
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' }, // Tham chiếu đến Role
    loginCount: { type: Number, default: 0, min: 0 },
    deletedAt: { type: Date, default: null } // Dùng cho xoá mềm
}, { timestamps: true });

const Role = mongoose.model('Role', RoleSchema);
const User = mongoose.model('User', UserSchema);

module.exports = { Role, User };