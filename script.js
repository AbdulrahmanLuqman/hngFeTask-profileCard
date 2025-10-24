//Home

const buttons = document.querySelectorAll('.btn');
const hobbiesButton = document.querySelector('.hobbie');
const dislikesButton = document.querySelector('.dislike');
const timeInMilliseconds = document.getElementById('time');
const date = new Date();

timeInMilliseconds.textContent = date.getTime();

const hobbiesList = [
  'Talking to my babe',
  'Coding',
  'Watching Anime',
  'Playing video games',
  'Sleeping'
];
const dislikesList = [
  'Loud noises',
  '3 guys on twitter',
];

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    let listItems = '';
    let listType = '';

    if (button.classList.contains('hobbie')) {
        hobbiesButton.classList.add('active');
        dislikesButton.classList.remove('active');
        listType = 'hobbies';
        hobbiesList.forEach(hobby => {
        listItems += `<li>${hobby}</li>`;
      });
    } else if (button.classList.contains('dislike')) {
        dislikesButton.classList.add('active');
        hobbiesButton.classList.remove('active');
        listType = 'dislikes';
        dislikesList.forEach(dislike => {
        listItems += `<li>${dislike}</li>`;
      });
    }

    const infoList = document.querySelector('.info');
    infoList.innerHTML = listItems;
  });
});

//Contact

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

const clearErrors = () => {
  document.getElementById('error-name').innerText = '';
  document.getElementById('error-email').innerText = '';
  document.getElementById('error-subject').innerText = '';
  document.getElementById('error-message').innerText = '';
};

const formValidation = () => {
  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === '') {
    document.getElementById('error-name').innerText = 'Full name is required';
    isValid = false;
  }

  // Email validation
  if (emailInput.value.trim() === '') {
    document.getElementById('error-email').innerText = 'Email is required';
    isValid = false;
  } else {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailInput.value.match(emailPattern)) {
      document.getElementById('error-email').innerText = 'Please enter a valid email address';
      isValid = false;
    }
  }

  // Subject validation
  if (subjectInput.value.trim() === '') {
    document.getElementById('error-subject').innerText = 'Subject is required';
    isValid = false;
  }

  // Message validation
  if (messageInput.value.trim() === '') {
    document.getElementById('error-message').innerText = 'Message is required';
    isValid = false;
  } else if (messageInput.value.length < 10) {
    document.getElementById('error-message').innerText = 'Message must be at least 10 characters';
    isValid = false;
  }

  return isValid;
};

const onSubmit = (e) => {
  e.preventDefault();
  clearErrors();

  if (formValidation()) {
    document.getElementById('contact-form').reset();
    document.getElementById('success-message').innerText = '✅ Form submitted successfully!';
  }
};

document.getElementById('contact-form').addEventListener('submit', onSubmit);
