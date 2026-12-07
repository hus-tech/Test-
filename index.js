document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");
    
    form.addEventListener("submit", function(event) {
        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value.trim();

        if (username === "" || password === "") {
            showAlert("⚠️ يرجى ملء جميع الحقول!", "red"); // ✅ رسالة تنبيه واضحة
            event.preventDefault(); // ✅ منع الإرسال إذا كان هناك خطأ
        } else {
            smoothTransition("page2.html"); // ✅ انتقال سلس بعد التحقق
        }
    });
});

/* وظيفة لإنشاء تنبيه أنيق */
function showAlert(message, color) {
    let alertBox = document.createElement("div");
    alertBox.textContent = message;
    alertBox.style.position = "fixed";
    alertBox.style.top = "10px";
    alertBox.style.left = "50%";
    alertBox.style.transform = "translateX(-50%)";
    alertBox.style.backgroundColor = color;
    alertBox.style.color = "white";
    alertBox.style.padding = "10px 20px";
    alertBox.style.borderRadius = "8px";
    alertBox.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
    alertBox.style.fontSize = "16px";
    alertBox.style.zIndex = "1000";

    document.body.appendChild(alertBox);

    setTimeout(() => {
        alertBox.remove(); // ✅ إخفاء التنبيه بعد 3 ثوانٍ
    }, 3000);
}

/* وظيفة لتحسين انتقال الصفحة */
function smoothTransition(destination) {
    document.body.classList.add("hide"); // ✅ تفعيل تأثير الخروج التدريجي
    setTimeout(() => {
        window.location.href = destination; // ✅ الانتقال بعد التأثير
    }, 500); // ✅ التأخير لجعل الانتقال أكثر سلاسة
}
