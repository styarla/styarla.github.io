const form = document.querySelector<HTMLFormElement>('.mail-back')!;
const deliveryNote = document.getElementById('delivery')!;
const copyButton = form.querySelector<HTMLButtonElement>('.copy-draft')!;
const messageField = form.querySelector('textarea')!;

for (const field of [messageField, form.querySelector<HTMLInputElement>('[name="name"]')!]) {
  field.addEventListener('input', () => {
    field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter more than spaces.' : '');
  });
}

function draft() {
  const fields = new FormData(form);
  const name = String(fields.get('name')).trim();
  const email = String(fields.get('email')).trim();
  const message = messageField.value.trim().replace(/\n/g, '\r\n');
  return {
    subject: 'A postcard from ' + name,
    body: ['Dear Shrina,', '', message, '', name, email].join('\r\n'),
  };
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const { subject, body } = draft();
  const mailto = `${form.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.open(mailto, "_blank", "noopener,noreferrer");
  deliveryNote.textContent = 'Send in your email app. No draft? Copy your note and use the address below.';
  copyButton.hidden = false;
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft().body);
    deliveryNote.textContent = 'Copied! Paste your note into an email to the address below.';
  } catch {
    messageField.select();
    deliveryNote.textContent = 'Your message is selected. Copy it and email me at the address below.';
  }
});
