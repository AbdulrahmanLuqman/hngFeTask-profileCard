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