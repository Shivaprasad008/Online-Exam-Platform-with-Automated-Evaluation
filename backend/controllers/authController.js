const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mockStore = require('../mockStore');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
};

const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (global.isMock) {
        const user = { _id: Date.now().toString(), name, email, password, role };
        mockStore.users.push(user);
        return res.status(201).json({ ...user, token: generateToken(user._id) });
    }

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ name, email, password, role });
    res.status(201).json({
        _id: user._id, name: user.name, email: user.email, role: user.role,
        token: generateToken(user._id)
    });
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (global.isMock) {
        const user = mockStore.users.find(u => u.email === email && u.password === password);
        if (user) {
            return res.json({ ...user, token: generateToken(user._id) });
        }
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id, name: user.name, email: user.email, role: user.role,
            token: generateToken(user._id)
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

module.exports = { registerUser, loginUser };
