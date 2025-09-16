const form= document.querySelector('#form');
const userName = document.querySelector('#User_name');
const emailId= document.querySelector('#email');
const password = document.querySelector('#password');
const cPassword= document.querySelector('#cPassword');

form.addEventListener("submit", (e)=>{
  
  if(!validation()){
    e.preventDefault();
  };
})

function validation(){
  const userNameVal =userName.value.trim();
  const emailVal=emailId.value.trim();
  const passwordVal = password.value.trim()
  const cPasswordVal = cPassword.value.trim();
  let success = true;

  if(userNameVal ===''){
    success=false;
    setError(userName,'username is required');
  }
  else{
    setSuccess(userName);
  }

  if(emailVal===''){
    success=false;
    setError(emailId, 'Email is required');
  }
  else if(!validationEmail(emailVal)){
    success=false;
    setError(emailId, 'Please Enter a Valid Email');
  }
  else{
    setSuccess(emailId);
  }

  if(passwordVal===''){
    success=false;
    setError(password,'Password is Required');
  }
  else if(passwordVal.length<8){
    success=false;
    setError(password, 'Please Enter minimum 8 Char');
  }
  else{
    setSuccess(password)
  }

  if(cPasswordVal===''){
    success=false;
    setError(cPassword, 'Confirm your Password');
  }
  else if(cPasswordVal!==passwordVal){
    success=false;
    setError(cPassword, 'Please Enter the Correct Password');
  }
  else{
    setSuccess(cPassword);
  }

  return success;
}



function setError(element, message){
  const inputGroup = element.parentElement;
  const errorElement = inputGroup.querySelector('.error')

  errorElement.innerText=message;
  inputGroup.classList.add('error')
  inputGroup.classList.remove('success')
}
function setSuccess(element){
  const inputGroup = element.parentElement;
  const errorElement = inputGroup.querySelector('.error')

  errorElement.innerText='';
  inputGroup.classList.add('success')
  inputGroup.classList.remove('error')
}

const validationEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(/^([^@\s]+)@((?:[a-z0-9-]+\.)+[a-z]{2,63})$/i);
};


// const form = document.querySelector('#form');            // was 'form' (ok), now explicit
// const userName = document.querySelector('#User_name');   // added #
// const emailId = document.querySelector('#email');        // added #
// const password = document.querySelector('#password');    // added #
// const cPassword = document.querySelector('#CPassword');  // added # and correct case

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   validation();
// });

// function validation() {
//   const userNameVal = userName.value.trim();
//   const emailVal = emailId.value.trim();
//   const passwordVal = password.value.trim();
//   const cPasswordVal = cPassword.value.trim();

//   if (userNameVal === '') {
//     setError(userName, 'Username is required');
//   } else {
//     setSuccess(userName);
//   }

//   if (emailVal === '') {
//     setError(emailId, 'Email is required');
//   } else if (!validationEmail(emailVal)) {
//     setError(emailId, 'Please enter a valid email');
//   } else {
//     setSuccess(emailId);
//   }

//   if (passwordVal === '') {
//     setError(password, 'Password is required');
//   } else if (passwordVal.length < 8) {
//     setError(password, 'Please enter minimum 8 characters');
//   } else {
//     setSuccess(password);
//   }

//   if (cPasswordVal === '') {
//     setError(cPassword, 'Confirm your password');
//   } else if (cPasswordVal !== passwordVal) {
//     setError(cPassword, 'Passwords do not match');
//   } else {
//     setSuccess(cPassword);
//   }
// }

// function setError(element, message) {                    // fixed 'massage' → 'message'
//   const inputGroup = element.parentElement;
//   const errorElement = inputGroup.querySelector('.error');
//   errorElement.innerText = message;
//   inputGroup.classList.add('error');
//   inputGroup.classList.remove('success');
// }

// function setSuccess(element) {
//   const inputGroup = element.parentElement;
//   const errorElement = inputGroup.querySelector('.error');
//   errorElement.innerText = '';
//   inputGroup.classList.add('success');
//   inputGroup.classList.remove('error');
// }

// const validationEmail = (email) => {
//   return String(email)
//     .toLowerCase()
//     .match(/^([^@\s]+)@((?:[a-z0-9-]+\.)+[a-z]{2,63})$/i);
// };