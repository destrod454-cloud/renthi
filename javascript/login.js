    
// OTP logic
const otpInput = document.getElementById('otpInput');
const getOtpBtn = document.getElementById('getOtpBtn');
const loginBtn = document.getElementById('loginBtn');
const spinner = document.getElementById('spinner');
let otpValue = '';

getOtpBtn.addEventListener('click', () => {
  otpValue = Math.floor(1000 + Math.random() * 9000).toString();
  console.log('Generated OTP:', otpValue);

  otpInput.value = otpValue; // demo only
  loginBtn.disabled = false;

  let timeLeft = 20;
  getOtpBtn.disabled = true;
  const originalText = getOtpBtn.textContent;
  const countdown = setInterval(() => {
    getOtpBtn.textContent = `Resend (${timeLeft}s)`;
    timeLeft--;
    if (timeLeft < 0) {
      clearInterval(countdown);
      getOtpBtn.disabled = false;
      getOtpBtn.textContent = originalText;
    }
  }, 1000);
});

// Login form logic
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  spinner.style.display = 'inline-block';
  loginBtn.querySelector('span').textContent = 'Logging in...';
  loginBtn.disabled = true;

  setTimeout(() => {
    spinner.style.display = 'none';
    loginBtn.querySelector('span').textContent = 'Login';
    loginBtn.disabled = false;

    if (otpInput.value === otpValue) {
      window.location.href = "main.html";
    } else {
      alert('Incorrect OTP!');
    }
  }, 1500);
});