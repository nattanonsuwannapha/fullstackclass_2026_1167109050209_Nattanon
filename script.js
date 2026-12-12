// ทำงานเฉพาะหน้าที่มีฟอร์มติดต่อ
const form = document.getElementById("contactForm");

if (form) {
    const fields = [
        { id: "name",    label: "ชื่อ" },
        { id: "email",   label: "อีเมล" },
        { id: "subject", label: "หัวข้อ" },
        { id: "message", label: "ข้อความ" }
    ];

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showError(id, text) {
        document.getElementById(id).classList.add("invalid");
        document.getElementById(id + "Error").textContent = text;
    }

    function clearError(id) {
        document.getElementById(id).classList.remove("invalid");
        document.getElementById(id + "Error").textContent = "";
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let isValid = true;

        fields.forEach(function (f) {
            const input = document.getElementById(f.id);
            const value = input.value.trim();
            clearError(f.id);

            if (value === "") {
                showError(f.id, "กรุณากรอก" + f.label);
                isValid = false;
            } else if (f.id === "email" && !emailPattern.test(value)) {
                showError(f.id, "รูปแบบอีเมลไม่ถูกต้อง");
                isValid = false;
            }
        });

        if (isValid) {
            alert("ส่งข้อความเสร็จสิ้น");
            form.reset();
        }
    });

    // ลบข้อความ error ทันทีเมื่อผู้ใช้เริ่มพิมพ์ใหม่
    fields.forEach(function (f) {
        document.getElementById(f.id).addEventListener("input", function () {
            clearError(f.id);
        });
    });
}
