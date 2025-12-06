const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const myData = {
    nickname: "พอช",
    fullname: "นายจิราธิวัฒน์ ศิรวัฒน์เมธา",
    age: "16 ปี",
    class: "มัธยมศึกษาปีที่ 5",
    school: "High School Student" 
};

app.get('/profile', (req, res) => {
    setTimeout(() => {
        res.json(myData);
    }, 500);
});

const PORT = 3003;
app.listen(PORT, () => {
    console.log(`Server รันอยู่ที่ http://localhost:${PORT}`);
});