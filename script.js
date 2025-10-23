document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler: builds mailto link (no backend included)
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const company = encodeURIComponent(document.getElementById('company').value.trim());
  const email = encodeURIComponent(document.getElementById('email').value.trim());
  const message = encodeURIComponent(document.getElementById('message').value.trim());
  const subject = encodeURIComponent('Dataset Inquiry — Cartini Aerial');
  const body = encodeURIComponent('Name: ' + decodeURIComponent(name) + '\\nCompany: ' + decodeURIComponent(company) + '\\nEmail: ' + decodeURIComponent(email) + '\\n\\nMessage:\\n' + decodeURIComponent(message));
  // opens default mail client with prefilled message
  window.location.href = 'mailto:dean.cartini@example.com?subject=' + subject + '&body=' + body;
});

// Sample download: create a tiny placeholder zip (server-side needed for real files)
// For demo we leave a client-side link to sample-pack.zip that is included in the package.
