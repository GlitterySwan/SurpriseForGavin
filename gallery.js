
// --- Image Modal (only if modal exists) ---
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("imageModal");
  if (!modal) return; // stop if no modal on this page

  const modalImg = document.getElementById("modalImg");
  const captionText = document.getElementById("caption");
  const closeBtn = document.querySelector(".close");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const images = document.querySelectorAll(".flower-img");

  let currentIndex = 0;

  function showImage(index) {
    modalImg.src = images[index].src;
    captionText.textContent = images[index].alt;
  }

  // Open modal
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      currentIndex = index;
      showImage(currentIndex);
    });
  });

  // Navigation
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  document.addEventListener("keydown", (e) => {
    if (modal.style.display === "block") {
      if (e.key === "ArrowLeft") prevBtn.click();
      if (e.key === "ArrowRight") nextBtn.click();
      if (e.key === "Escape") modal.style.display = "none";
    }
  });
});

// --- Toggle Gallery/Carousel ---
const toggleButton = document.getElementById("toggleMode");
const galleryMode = document.getElementById("galleryMode");
const carouselMode = document.getElementById("carouselMode");

let swiper; // to store swiper instance

toggleButton.addEventListener("click", () => {
  if (galleryMode.classList.contains("hidden")) {
    // Switch to Gallery
    galleryMode.classList.remove("hidden");
    carouselMode.classList.add("hidden");
    toggleButton.textContent = "Switch to Carousel Mode";
  } else {
    // Switch to Carousel
    galleryMode.classList.add("hidden");
    carouselMode.classList.remove("hidden");
    toggleButton.textContent = "Switch to Gallery Mode";

    // Init Swiper if not already
    if (!swiper) {
      swiper = new Swiper(".mySwiper", {
        loop: true,
        slidesPerView: 2,
        centeredSlides: true,
        spaceBetween: 20,
        effect: "coverflow",
        coverflowEffect: {
          rotate: 0,
          stretch: 0,
          depth: 150,
          modifier: 2.2,
          slideShadows: false,
        },
      });
    }
  }
});