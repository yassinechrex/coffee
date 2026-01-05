document.addEventListener("DOMContentLoaded", () => {

  // ===== FORMULAIRE CONTACT =====
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Message envoyé avec succès !");
      form.reset();
    });
  }

  // ===== LIGHTBOX GALERIE =====
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const galleryImages = document.querySelectorAll(".gallery-img");

  if (lightbox && lightboxImg && galleryImages.length > 0) {
    galleryImages.forEach((img) => {
      img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        document.body.style.overflow = "hidden";
      });
    });

    lightboxClose?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    function closeLightbox() {
      lightbox.style.display = "none";
      lightboxImg.src = "";
      document.body.style.overflow = "auto";
    }
  }

  // ===== DARK MODE =====
  const darkModeToggle = document.getElementById("darkModeToggle");
  if (darkModeToggle) {
    if (localStorage.getItem("darkMode") === "enabled") {
      document.body.classList.add("dark-mode");
      document.querySelector("header")?.classList.add("dark-mode");
      darkModeToggle.classList.add("dark-mode");
      darkModeToggle.textContent = "☀️";
    }

    darkModeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      document.querySelector("header")?.classList.toggle("dark-mode");
      darkModeToggle.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
        darkModeToggle.textContent = "☀️";
        localStorage.setItem("darkMode", "enabled");
      } else {
        darkModeToggle.textContent = "🌙";
        localStorage.setItem("darkMode", "disabled");
      }
    });
  }

  // ===== LOCALISATION =====
  const locationDiv = document.getElementById("user-location");
  if (locationDiv) {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          try {
            const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
            const response = await fetch(url, {
              headers: { "Accept-Language": "fr" }
            });

            const data = await response.json();
            const address = data.address || {};
            const city =
              address.city ||
              address.town ||
              address.village ||
              address.county ||
              "Ville inconnue";

            const country = address.country || "";

            locationDiv.textContent = `📍 Localisation : ${city}${country ? ", " + country : ""}`;
          } catch (err) {
            locationDiv.textContent = "📍 Localisation : Impossible de récupérer la ville.";
          }
        },
        () => {
          locationDiv.textContent = "📍 Localisation : Autorisation refusée.";
        }
      );
    } else {
      locationDiv.textContent = "📍 Localisation : Non supportée par ce navigateur.";
    }
  }

  // ===== VISITEURS (compteur local) =====
  const visitDiv = document.getElementById("visit-count");
  if (visitDiv) {
    let visits = localStorage.getItem("visits");
    if (!visits) {
      visits = 0;
    }
    visits = parseInt(visits) + 1;
    localStorage.setItem("visits", visits);

    visitDiv.textContent = `👥 Visites : ${visits}`;
  }
});
