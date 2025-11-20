// script.js - client-side logic for validation and dynamic dropdowns

const disposableDomains = ['tempmail.com','10minutemail.com','mailinator.com','trashmail.com'];

const countryData = {
  IN: { states: { 'MH': ['Mumbai','Pune','Nagpur'], 'DL': ['New Delhi'], 'KA':['Bengaluru'] } },
  US: { states: { 'CA':['Los Angeles','San Francisco'], 'NY':['New York'] } },
  AU: { states: { 'NSW':['Sydney'], 'VIC':['Melbourne'] } },
  GB: { states: { 'ENG':['London'], 'SCT':['Edinburgh'] } }
};

// form refs
const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const alertBox = document.getElementById('alert');

// inputs
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const country = document.getElementById('country');
const state = document.getElementById('state');
const city = document.getElementById('city');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const terms = document.getElementById('terms');

// error refs
const errs = {
  firstName: document.getElementById('err-firstName'),
  lastName: document.getElementById('err-lastName'),
  email: document.getElementById('err-email'),
  phone: document.getElementById('err-phone'),
  country: document.getElementById('err-country'),
  state: document.getElementById('err-state'),
  city: document.getElementById('err-city'),
  password: document.getElementById('err-password'),
  confirmPassword: document.getElementById('err-confirmPassword'),
  gender: document.getElementById('err-gender'),
  terms: document.getElementById('err-terms')
};

// helper validators
function isDisposableDomain(emailVal){
  const domain = emailVal.split('@')[1] || '';
  return disposableDomains.includes(domain.toLowerCase());
}

function validatePhoneForCountry(ph, countryCode){
  if(!ph) return false;
  if(countryCode === 'IN') return /^\+91\d{10}$/.test(ph);
  if(countryCode === 'US') return /^\+1\d{10}$/.test(ph);
  return /^\+\d{6,15}$/.test(ph);
}

function strengthOfPwd(pw){
  let score = 0;
  if(pw.length >= 8) score++;
  if(/[A-Z]/.test(pw)) score++;
  if(/[0-9]/.test(pw)) score++;
  if(/[^A-Za-z0-9]/.test(pw)) score++;
  if(score <=1) return 'Weak';
  if(score ===2 || score===3) return 'Medium';
  return 'Strong';
}

function updateSubmitState(){
  // basic required checks
  const genderChecked = !!form.querySelector('input[name="gender"]:checked');
  const valid = firstName.value.trim() && lastName.value.trim() && email.checkValidity() && !isDisposableDomain(email.value) && phone.value.trim() && validatePhoneForCountry(phone.value.trim(), country.value) && country.value && state.value && city.value && password.value && (password.value === confirmPassword.value) && genderChecked && terms.checked;
  submitBtn.disabled = !valid;
}

// populate states
country.addEventListener('change', ()=>{
  const c = country.value;
  state.innerHTML = '<option value="">-- Select State --</option>';
  city.innerHTML = '<option value="">-- Select City --</option>';
  if(c && countryData[c]){
    const sts = countryData[c].states;
    for(const s in sts){
      const o = document.createElement('option'); o.value = s; o.textContent = s;
      state.appendChild(o);
    }
  }
  updateSubmitState();
});

state.addEventListener('change', ()=>{
  const c = country.value; const s = state.value;
  city.innerHTML = '<option value="">-- Select City --</option>';
  if(c && s && countryData[c]){
    const cities = countryData[c].states[s] || [];
    cities.forEach(ci=>{ const o=document.createElement('option'); o.value=ci; o.textContent=ci; city.appendChild(o)});
  }
  updateSubmitState();
});

[...document.querySelectorAll('input,select,textarea')].forEach(el=>{
  el.addEventListener('input', ()=>{
    // clear related error on input
    const id = el.id;
    if(errs[id]) errs[id].textContent = '';
    updateSubmitState();
  });
});

password.addEventListener('input', ()=>{
  const s = strengthOfPwd(password.value);
  document.getElementById('pw-strength').textContent = s;
  updateSubmitState();
});

// on form submit
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  // clear alerts
  alertBox.hidden = true; alertBox.className = 'alert'; alertBox.textContent='';

  // validations
  let ok = true;
  if(!firstName.value.trim()){ errs.firstName.textContent = 'First name required'; ok=false }
  if(!lastName.value.trim()){ errs.lastName.textContent = 'Last name required'; ok=false }
  if(!email.value.trim()){ errs.email.textContent = 'Email required'; ok=false }
  else if(isDisposableDomain(email.value)){ errs.email.textContent = 'Disposable email domains not allowed'; ok=false }
  if(!phone.value.trim()){ errs.phone.textContent = 'Phone is required'; ok=false }
  else if(!validatePhoneForCountry(phone.value.trim(), country.value)){ errs.phone.textContent = 'Phone format invalid for selected country (use +countrycode...)'; ok=false }
  if(!country.value){ errs.country.textContent='Country required'; ok=false }
  if(!state.value){ errs.state.textContent='State required'; ok=false }
  if(!city.value){ errs.city.textContent='City required'; ok=false }
  const genderChecked = !!form.querySelector('input[name="gender"]:checked');
  if(!genderChecked){ errs.gender.textContent='Select gender'; ok=false }
  if(!password.value){ errs.password.textContent='Password required'; ok=false }
  if(password.value !== confirmPassword.value){ errs.confirmPassword.textContent='Passwords do not match'; ok=false }
  if(!terms.checked){ errs.terms.textContent='You must accept Terms & Conditions'; ok=false }

  if(!ok){
    alertBox.hidden = false; alertBox.classList.add('error'); alertBox.textContent = 'Please fix the highlighted errors.';
    return;
  }

  // simulate sending to server (optional) - use fetch to submit.php
  const payload = {
    firstName: firstName.value.trim(), lastName: lastName.value.trim(), email: email.value.trim(), phone: phone.value.trim(), age: document.getElementById('age').value, gender: form.querySelector('input[name="gender"]:checked').value, address: document.getElementById('address').value, country: country.value, state: state.value, city: city.value
  };

  try{
    const res = await fetch('submit.php', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const data = await res.json();
    if(data && data.status === 'success'){
      alertBox.hidden = false; alertBox.classList.add('success'); alertBox.textContent = 'Registration Successful! Your profile has been submitted successfully.';
      form.reset(); document.getElementById('pw-strength').textContent = '-';
      submitBtn.disabled = true;
    } else {
      alertBox.hidden = false; alertBox.classList.add('error'); alertBox.textContent = 'Server error. Try again.';
    }
  }catch(err){
    alertBox.hidden = false; alertBox.classList.add('error'); alertBox.textContent = 'Could not submit (server not running). To test automation, run PHP server or skip fetch.';
  }

});

resetBtn.addEventListener('click', ()=>{ form.reset(); document.getElementById('pw-strength').textContent = '-'; [...document.querySelectorAll('.error')].forEach(e=>e.textContent=''); submitBtn.disabled = true; alertBox.hidden=true });

// initial update
updateSubmitState();
