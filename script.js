async function showProfile() {
    const btn = document.getElementById('btn-show');
    const originalText = btn.innerText;


    btn.innerText = "กำลังดึงข้อมูล...";
    btn.disabled = true;

    try {

        const response = await fetch('http://localhost:3003/profile');
        const data = await response.json();


        document.getElementById('result-box').style.display = 'block';
        

        document.getElementById('nickname').innerText = data.nickname;
        document.getElementById('fullname').innerText = data.fullname;
        document.getElementById('age').innerText = data.age;
        document.getElementById('class').innerText = data.class;


        btn.style.display = 'none'; 

    } catch (error) {
        alert("เชื่อมต่อ Server ไม่ได้");
        btn.innerText = originalText;
        btn.disabled = false;
    }
}