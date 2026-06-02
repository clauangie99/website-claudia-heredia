//FUNCTIONS //

//EXPERIENCE//
//Select ALL items//
const menuItems = document.querySelectorAll(".menu-item");

//CLIC EVENT//
menuItems.forEach(item => {
    item.addEventListener("click", function() {
        const targetTab = this.getAttribute("data-tab");

        //REMOVE ACTIVE FROM ITEM//
        menuItems.forEach(menuItem => {
            menuItem.classList.remove("active");
        });

        //ACTIVE CLIC ITEM//
        this.classList.add("active");

        //HIDDE ALL ITEMS//
        const allTabs = document.querySelectorAll(".tab-content");
        allTabs.forEach(tab => {
            tab.classList.remove("active");
        });

        //SHOW TAB//
        const targetContent =document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add("active");
        }

    });

});


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

//BUTTON FUNCTION PORTFOLIO//

document.querySelectorAll(".portfolio-toggle").forEach(button => {

    button.addEventListener("click", function(){

        const gallery = this.closest(".project-card").querySelector(".portfolio-gallery");

        gallery.classList.toggle("open");

    });

});

//MODAL FUNCTION//
const modal = document.getElementById("portfolio-modal");
const modalGallery = document.querySelector(".modal-gallery");
const closeBtn = document.querySelector(".modal-close");

document.querySelectorAll(".portfolio-buttom").forEach(button => {

    button.addEventListener("click", function(){

        const project = this.closest(".project-card");
        const gallery = project.querySelector(".portfolio-gallery");

        modalGallery.innerHTML = gallery.innerHTML;

        modal.style.display = "flex";

    });

});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
    }
});
