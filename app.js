const express = require('express');
const { User, Role } = require('./database');
const app = express();

app.use(express.json()); 

// --- CÂU 1: CRUD ---

// 1. CHƯA CÓ HÀM NÀY NÊN BỊ LỖI 404: Hàm tạo User mới
app.post('/users', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).send(newUser);
    } catch (error) {
        res.status(400).send({ message: "Lỗi tạo User", error: error.message });
    }
});

// 2. Get All (Chỉ lấy những User chưa bị xoá mềm)
app.get('/users', async (req, res) => {
    const users = await User.find({ deletedAt: null }).populate('role');
    res.send(users);
});

// 3. Get by ID
app.get('/users/:id', async (req, res) => {
    const user = await User.findOne({ _id: req.params.id, deletedAt: null });
    if (!user) return res.status(404).send("Không tìm thấy user");
    res.send(user);
});

// 4. Update (Bổ sung để đủ bộ CRUD)
app.put('/users/:id', async (req, res) => {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send(updatedUser);
});

// 5. Xoá mềm (Soft Delete)
app.delete('/users/:id', async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { deletedAt: new Date() });
    res.send({ message: "Đã xoá mềm thành công!" });
});

// --- CÂU 2 & 3: Xử lý Enable/Disable ---

const updateStatus = async (req, res, newStatus) => {
    const { email, username } = req.body;
    
    const user = await User.findOneAndUpdate(
        { email, username, deletedAt: null }, 
        { status: newStatus },
        { new: true }
    );

    if (!user) return res.status(404).send("Không tìm thấy user hoặc thông tin sai!");
    res.send({ message: `Đã chuyển status thành ${newStatus}`, data: user });
};

app.post('/enable', (req, res) => updateStatus(req, res, true));
app.post('/disable', (req, res) => updateStatus(req, res, false));

app.listen(3000, () => console.log("Server đang chạy ở port 3000"));