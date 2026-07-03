document.addEventListener("DOMContentLoaded", () => {
    // ดึง Elements สลับหน้าแบบเนี้ยบๆ
    const tabProfile = document.getElementById("tab-profile");
    const tabProjects = document.getElementById("tab-projects");
    
    const viewProfile = document.getElementById("view-profile");
    const viewProjects = document.getElementById("view-projects");

    // ฟังก์ชันในการสลับแท็บเมนู
    function switchTab(activeTab, inactiveTab, activeView, inactiveView) {
        if(activeTab.classList.contains("active")) return; // ถ้ากดแท็บเดิมไม่ต้องรันซ้ำ

        // เปลี่ยนสถานะปุ่ม
        inactiveTab.classList.remove("active");
        activeTab.classList.add("active");

        // ทำแอนิเมชันจางหาย (Fade Out) หน้าจอเก่าก่อน
        inactiveView.style.opacity = "0";
        inactiveView.style.transform = "translateY(15px)";

        setTimeout(() => {
            inactiveView.classList.remove("active");
            activeView.classList.add("active");

            // ทำแอนิเมชันค่อยๆ ปรากฏ (Fade In) หน้าจอใหม่ขึ้นมาอย่างพรีเมียม
            setTimeout(() => {
                activeView.style.opacity = "1";
                activeView.style.transform = "translateY(0)";
            }, 50);
        }, 300);
    }

    // ลิงก์เหตุการณ์ตอนกดแท็บข้อมูลส่วนตัว
    tabProfile.addEventListener("click", () => {
        switchTab(tabProfile, tabProjects, viewProfile, viewProjects);
    });

    // ลิงก์เหตุการณ์ตอนกดแท็บไปดูผลงาน
    tabProjects.addEventListener("click", () => {
        switchTab(tabProjects, tabProfile, viewProjects, viewProfile);
    });
});