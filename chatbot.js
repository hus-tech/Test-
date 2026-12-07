async function sendMessage() {
    let userInput = document.getElementById("user-input").value.trim().toLowerCase();
    let chatBox = document.getElementById("chat-box");

    // التحقق إذا كانت الرسالة فارغة
    if (userInput === "") {
        alert("⚠️ يرجى إدخال رسالة!");
        return;
    }

    // عرض رسالة المستخدم
    let userMessage = document.createElement("p");
    userMessage.className = "user-message";
    userMessage.textContent = "👤 " + userInput;
    chatBox.appendChild(userMessage);

    // التمرير التلقائي لأسفل صندوق الدردشة
    chatBox.scrollTop = chatBox.scrollHeight;

    // تنظيف مربع الإدخال
    document.getElementById("user-input").value = "";

    // عرض رسالة المؤقتة أثناء معالجة الطلب
    const botMessage = document.createElement("p");
    botMessage.className = "bot-message";
    botMessage.textContent = "🤖 يكتب...";
    chatBox.appendChild(botMessage);
    chatBox.scrollTop = chatBox.scrollHeight;

    // التحقق من محتوى المدخلات والرد على الأسئلة
    setTimeout(async () => {
        let botReply = "";

        // الردود المتعلقة بنظم المعلومات الإدارية
        const knowledgeBase = {
            "ماهو نظم المعلومات الادارية": "نظم المعلومات الإدارية (MIS) هي أنظمة معلومات تدير البيانات والموارد داخل المؤسسة لدعم اتخاذ القرارات. تساعد هذه الأنظمة في تخزين وتحليل البيانات ومراقبة العمليات اليومية.",
            "ماهو دور نظم المعلومات الادارية في الشركات": "دور نظم المعلومات الإدارية هو تحسين عملية اتخاذ القرارات داخل المؤسسات من خلال توفير البيانات الدقيقة في الوقت المناسب، وتسهيل الاتصال بين الأقسام المختلفة.",
            "ما هي أنواع نظم المعلومات الإدارية؟": "أنواع نظم المعلومات الإدارية تشمل: نظم معالجة المعاملات (TPS)، نظم دعم القرارات (DSS)، نظم معلومات الإدارة (MIS)، والنظم الخبيرة.",
            "ماهي مكونات نظم المعلومات الادارية": "مكونات نظم المعلومات الإدارية تشمل: الأفراد، البرامج، الأجهزة، البيانات، والإجراءات. هذه المكونات تعمل معًا لتسهيل معالجة البيانات وإنتاج المعلومات.",
            "كيف يتم جمع البيانات في نظم المعلومات الادارية": "يتم جمع البيانات من خلال مصادر متعددة مثل الإدخالات اليدوية، أجهزة الاستشعار، الاستبيانات، تقارير النظام، وأجهزة الكمبيوتر المتصلة بشبكة الإنترنت.",
            "ايش اسمك": "أنا مساعدك التعليمي أساعدك في دراستك وأجيب على أسئلتك وتحسين البيئة التعليمية! كيف يمكنني مساعدتك اليوم؟ 😊",
            // يمكنك إضافة المزيد من الأسئلة والإجابات هنا
            
            "مرحبا": "مرحبًا أستاذ حسام المدني! كيف يمكنني مساعدتك اليوم؟ 😊", // التعديل هنا
            "السلام عليكم": "وعليكم السلام حياك الله أستاذ حسام المدني! كيف يمكنني مساعدتك اليوم؟ 😊", // التعديل هنا
            "كيف الحال": "والله الحمدلله تمام! كيف يمكنني مساعدتك اليوم؟ 😊",
            "من هو عميد الكلية": " عميد كلية الأعمال هو د.شفيق بن مهدي عسيري هو عميد كلية الأعمال! هل تود التواصل معه ؟",
            "نعم ماهي وسيلة التواصل معه": " يمكنك التواصل معه عبر البريد الاكتروني الجامعي smassiri@jazanu.edu.sa أو بالاتصال على رقم 0173295000 تحويلةرقم 5599",
            "من هو وكيل الكلية": "وكيل كلية الأعمال للشؤون الأكاديمية هو د.عماد ال عمر زيلعي",
            "لدي اعذار غياب لمن اسلمها": "إذهب إلى وحدة شؤون الطلاب وسلمهم العذر أو قم برفع الأعذار عبر البوابة التعليمية الاكترونية",
        }

        // التحقق من الأسئلة المحددة
        if (knowledgeBase[userInput]) {
            botReply = knowledgeBase[userInput];
        } else {
            // إذا لم يتطابق مع أي موضوع، إرسال طلب إلى OpenAI API للحصول على إجابة عامة
            try {
                const response = await fetch("https://api.openai.com/v1/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer YOUR_API_KEY" // ضع مفتاح API هنا
                    },
                    body: JSON.stringify({
                        model: "gpt-4",  // أو أي نموذج آخر تفضله
                        prompt: userInput,  // إرسال السؤال إلى OpenAI
                        max_tokens: 150,
                        temperature: 0.7
                    })
                });

                // إذا كان هناك خطأ في الطلب
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                botReply = data.choices[0].text.trim();  // الرد من OpenAI
            } catch (error) {
                console.error("حدث خطأ في الاتصال بـ OpenAI API:", error);
                botReply = "🤖 عذرًا،لم أفهم طلبك مازلت أتعلم.";
            }
        }

        // تحديث الرسالة لتكون الرد من OpenAI أو الرد المحدد حسب الموضوع
        botMessage.textContent = "🤖 " + botReply;
        chatBox.appendChild(botMessage);

        // التمرير التلقائي لأسفل صندوق الدردشة بعد الرد
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000); // الرد بعد 1 ثانية
}

// إضافة مستمع للحدث عند الضغط على "Enter"
document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
