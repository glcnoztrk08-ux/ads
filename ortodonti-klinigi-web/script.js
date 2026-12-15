document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            faqItems.forEach((el) => {
                el.classList.remove("active");
                el.querySelector("span").textContent = "+";
            });
            if (!isActive) {
                item.classList.add("active");
                question.querySelector("span").textContent = "−";
            }
        });
    });

    const form = document.getElementById("appointmentForm");
    const formMessage = document.getElementById("formMessage");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fullName").value.trim();
            const treatment = document.getElementById("treatment").value;

            formMessage.textContent = `Teşekkürler ${name}! "${treatment}" için ön muayene ve 3D tarama randevu talebiniz alındı. Koordinatörümüz en kısa sürede sizi arayacaktır.`;
            form.reset();
        });
    }
});
