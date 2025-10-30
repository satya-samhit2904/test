const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const next1 = document.getElementById('next1');
const back1 = document.getElementById('back1');
const progress = document.getElementById('progress');

next1.addEventListener('click', () => {
  step1.classList.remove('active');
  step2.classList.add('active');
  progress.style.width = '100%';
});

back1.addEventListener('click', () => {
  step2.classList.remove('active');
  step1.classList.add('active');
  progress.style.width = '50%';
});

document.getElementById('teacherForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Form submitted successfully!');
});
