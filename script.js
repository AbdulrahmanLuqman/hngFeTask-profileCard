// Home

const buttons = document.querySelectorAll(".btn");
const hobbiesButton = document.querySelector(".hobbie");
const dislikesButton = document.querySelector(".dislike");
const timeElement = document.getElementById("time");
const date = new Date();

if (timeElement) {
  timeElement.innerHTML = date.getTime();
}

const hobbiesList = [
  "Talking to my babe",
  "Coding",
  "Watching Anime",
  "Playing video games",
  "Sleeping",
];
const dislikesList = ["Loud noises", "3 guys on twitter"];

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let listItems = "";

    if (button.classList.contains("hobbie")) {
      if (hobbiesButton) hobbiesButton.classList.add("active");
      if (dislikesButton) dislikesButton.classList.remove("active");
      hobbiesList.forEach((hobby) => {
        listItems += `<li>${hobby}</li>`;
      });
    } else if (button.classList.contains("dislike")) {
      if (dislikesButton) dislikesButton.classList.add("active");
      if (hobbiesButton) hobbiesButton.classList.remove("active");
      dislikesList.forEach((dislike) => {
        listItems += `<li>${dislike}</li>`;
      });
    }

    const infoList = document.querySelector(".info");
    if (infoList) infoList.innerHTML = listItems;
  });
});

// Contact (only wire up if the form exists on the page)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  const clearErrors = () => {
    const en = document.getElementById("error-name");
    const ee = document.getElementById("error-email");
    const es = document.getElementById("error-subject");
    const em = document.getElementById("error-message");
    if (en) en.innerText = "";
    if (ee) ee.innerText = "";
    if (es) es.innerText = "";
    if (em) em.innerText = "";
  };

  const formValidation = () => {
    let isValid = true;

    // Name validation
    if (!nameInput || nameInput.value.trim() === "") {
      const en = document.getElementById("error-name");
      if (en) en.innerText = "Full name is required";
      isValid = false;
    }

    // Email validation
    if (!emailInput || emailInput.value.trim() === "") {
      const ee = document.getElementById("error-email");
      if (ee) ee.innerText = "Email is required";
      isValid = false;
    } else {
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailInput.value.match(emailPattern)) {
        const ee = document.getElementById("error-email");
        if (ee) ee.innerText = "Please enter a valid email address";
        isValid = false;
      }
    }

    // Subject validation
    if (!subjectInput || subjectInput.value.trim() === "") {
      const es = document.getElementById("error-subject");
      if (es) es.innerText = "Subject is required";
      isValid = false;
    }

    // Message validation
    if (!messageInput || messageInput.value.trim() === "") {
      const em = document.getElementById("error-message");
      if (em) em.innerText = "Message is required";
      isValid = false;
    } else if (messageInput.value.length < 10) {
      const em = document.getElementById("error-message");
      if (em) em.innerText = "Message must be at least 10 characters";
      isValid = false;
    }

    return isValid;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    clearErrors();

    if (formValidation()) {
      contactForm.reset();
      const successEl = document.getElementById("success-message");
      if (successEl) successEl.innerText = "✅ Form submitted successfully!";
    }
  };

  contactForm.addEventListener("submit", onSubmit);
}
