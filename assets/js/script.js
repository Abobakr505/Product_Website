// تحديث السنة في الفوتر
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // إضافة تأثير للزر واتساب: فتح رابط واتساب مع رسالة جاهزة
  const whatsappBtn = document.getElementById("whatsappBtn");
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const phoneNumber = "201234567890"; // استبدل برقم هاتفك (بدون مسافات، مع رمز البلد مثل +20)
      const message = encodeURIComponent(
        "مرحبا، أريد طلب زيت حبة البركة البري الطبيعي"
      );
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // إضافة تأثير fade-in تدريجي لعناصر الفوائد
  const benefitsItems = document.querySelectorAll(".benefits li");
  benefitsItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.3}s`; // تأخير أطول لتأثير تدريجي أجمل
  });

  // إضافة تأثير smooth scroll إذا كان هناك روابط داخلية (اختياري)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // إضافة تأثير parallax خفيف للصورة (للجمال الإضافي)
  window.addEventListener("scroll", () => {
    const image = document.querySelector(".product-image");
    const scrollPosition = window.pageYOffset;
    image.style.transform = `translateY(${scrollPosition * 0.1}px)`;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const details = document.querySelector(".more");

  details.addEventListener("click", (e) => {
    const isSummary = e.target.closest("summary");
    if (!isSummary) return; // تجاهل النقر على أي شيء غير summary

    e.preventDefault(); // منع السلوك الافتراضي

    if (!details.open) {
      // فتح مع أنميشن
      details.open = true;
      requestAnimationFrame(() => {
        details.classList.add("show");
      });
    } else {
      // إخفاء مع أنميشن
      details.classList.remove("show");
      setTimeout(() => {
        details.open = false;
      }, 400); // نفس زمن transition
    }
  });
});

// تعطيل النقر بزر الماوس الأيمن
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});

// تعطيل تحديد النص والسحب
document.addEventListener("selectstart", function (e) {
  e.preventDefault();
});
document.addEventListener("dragstart", function (e) {
  e.preventDefault();
});

// تعطيل الاختصارات الخاصة بالنسخ (مثل Ctrl+C, Ctrl+V, Ctrl+U, ...)
// يُنصح بإضافة المزيد من الاختصارات حسب الحاجة
document.addEventListener("keydown", function (e) {
  // منع (Ctrl+C), (Ctrl+V), (Ctrl+U) و (F12)
  if (e.ctrlKey && (e.key === "c" || e.key === "v" || e.key === "u")) {
    e.preventDefault();
  }
  // منع F12 (فتح أدوات المطور)
  if (e.keyCode === 123) {
    e.preventDefault();
  }
});
