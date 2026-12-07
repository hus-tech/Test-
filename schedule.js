async function sendMessage() {
    let userInput = document.getElementById("user-input").value.trim().toLowerCase();
    let chatBox = document.getElementById("chat-box");

    if (userInput === "") {
        alert("⚠️ يرجى إدخال رسالة!");
        return;
    }

    let userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.textContent = "أنــت: " + userInput;
    chatBox.appendChild(userMessage);
    chatBox.scrollTop = chatBox.scrollHeight;

    document.getElementById("user-input").value = "";

    const botMessage = document.createElement("p");
    botMessage.className = "bot-message";
    botMessage.textContent = "🤖: يكتب...";
    chatBox.appendChild(botMessage);
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        let botReply = "";

        const courseList = [
            "إدارة قواعد البيانات",
            "تحليل وتصميم النظم",
            "إدارة المشاريع التقنية",
            "نظم دعم القرار",
            "إدارة المعرفة",
            "الأمن السيبراني وإدارة المخاطر"
        ];

        let isCourseFound = courseList.some(course => userInput.includes(course.toLowerCase()));

        if (isCourseFound) {
            botReply = `✅ تم إضافة مقرر **${userInput}** إلى جدولك بنجاح، يمكنك متابعة البوابة الأكاديمية للتأكد من تحديث الجدول.`;
        } else {
            botReply = "📌 لم أفهم طلبك، إذا كنت ترغب في إضافة مقرر، يرجى كتابة اسم المقرر من تخصص نظم المعلومات الإدارية.";
        }

        botMessage.textContent = "🤖: " + botReply;
        chatBox.appendChild(botMessage);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}

document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
