(() => {
  const MAX_SIZE = 5 * 1024 * 1024;
  const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
  const placeholder = "assets/avatar-placeholder.svg";

  document.querySelectorAll("[data-uploader]").forEach(card => {
    const kind = card.dataset.uploader;
    const input = card.querySelector(".file-input");
    const previews = [...card.querySelectorAll(".avatar-preview")];
    const feedback = card.querySelector(".feedback");
    let currentUrl = null;
    let selectedFile = null;

    const showMessage = (message, type = "") => {
      feedback.textContent = message;
      feedback.className = `feedback ${type}`;
    };

    const reset = () => {
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      currentUrl = null;
      selectedFile = null;
      input.value = "";
      previews.forEach(img => { img.src = placeholder; });
      showMessage("");
      if (kind === "premium") {
        card.querySelector(".file-name").textContent = "No File Chosen";
        card.querySelector(".file-meta").textContent = "0 MB Upload";
        card.querySelector(".progress-ring").classList.remove("has-file");
        card.querySelector(".progress-ring").style.setProperty("--progress", "0%");
        card.querySelector(".progress-badge").hidden = true;
      }
    };

    const openPicker = () => input.click();

    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      if (!ACCEPTED_TYPES.includes(file.type)) {
        reset();
        showMessage("Please choose a JPG, PNG or WEBP image.", "error");
        return;
      }
      if (file.size > MAX_SIZE) {
        reset();
        showMessage("Image must be 5MB or smaller.", "error");
        return;
      }
      if (currentUrl) URL.revokeObjectURL(currentUrl);
      selectedFile = file;
      currentUrl = URL.createObjectURL(file);
      previews.forEach(img => { img.src = currentUrl; });
      showMessage("Image selected and preview updated.", "success");

      if (kind === "premium") {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        card.querySelector(".file-name").textContent = file.name;
        card.querySelector(".file-meta").textContent = `${sizeMb} MB · ${file.type.split("/")[1].toUpperCase()}`;
        card.querySelector(".progress-ring").classList.add("has-file");
        card.querySelector(".progress-ring").style.setProperty("--progress", "100%");
        card.querySelector(".progress-badge").hidden = false;
      }
    });

    if (kind === "basic") {
      card.querySelector(".basic-select").addEventListener("click", openPicker);
      card.querySelector(".basic-cancel").addEventListener("click", reset);
    } else {
      card.querySelector(".premium-select").addEventListener("click", openPicker);
      card.querySelector(".premium-cancel").addEventListener("click", reset);
    }
  });
})();