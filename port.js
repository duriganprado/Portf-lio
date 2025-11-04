const toggle = document.getElementById('toggleTheme');
const sendBtn = document.getElementById('sendBtn');
const yearEl = document.getElementById('year');

toggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
  if(document.body.classList.contains('light')){
    document.documentElement.style.setProperty('--bg','#f6f7fb');
    document.documentElement.style.setProperty('--card','#ffffff');
    document.documentElement.style.setProperty('--white','#0b0b0b');
    document.documentElement.style.setProperty('--muted','#565e66');
  } else {
    document.documentElement.style.setProperty('--bg','#0f1113');
    document.documentElement.style.setProperty('--card','#141617');
    document.documentElement.style.setProperty('--white','#ffffff');
    document.documentElement.style.setProperty('--muted','#9aa0a6');
  }
});

sendBtn.addEventListener('click', ()=>{
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();

  if(!name || !email){
    alert('Preencha nome e e-mail');
    return;
  }

  alert('Mensagem simulada enviada. Configure backend para envio real.');
  document.getElementById('contactForm').reset();
});

yearEl.textContent = new Date().getFullYear();
