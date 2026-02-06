document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('login-form');
  if(!form) return;
  // add an inline error element
  const err = document.createElement('div'); err.id = 'login-error'; err.style.color = '#ffdddd'; err.style.marginTop = '8px'; err.style.display = 'none'; form.appendChild(err);
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    if(!user || !pass){
      err.innerText = 'Enter username and password'; err.style.display = 'block'; return;
    }
    // enforce admin/admin credentials for demo
    if(user === 'admin' && pass === 'admin'){
      window.location.href = 'index.html';
    } else {
      err.innerText = 'Invalid username or password'; err.style.display = 'block';
    }
  });
});
