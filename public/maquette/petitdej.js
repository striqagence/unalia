/* Inscription au petit-déjeuner du groupe (page « Venir à un petit-déjeuner »).
   Envoie la demande vers la collection « Demandes reçues » (type « event »).
   Amélioration progressive : sans JS, la maquette reste affichée. */
(function () {
  var f = document.getElementById('pdjform-f')
  if (!f) return

  function val(n) {
    var e = f.querySelector('[name="' + n + '"]')
    return e ? String(e.value || '').trim() : ''
  }
  function done(ok) {
    f.style.display = 'none'
    var m = document.createElement('div')
    m.className = 'nl-ok'
    m.style.padding = '24px 28px'
    m.textContent = ok
      ? 'Merci ! Votre demande est bien envoyée. Le référent du groupe d’Erstein vous confirme votre venue.'
      : 'Une erreur est survenue à l’envoi. Merci de réessayer dans un instant.'
    f.parentNode.insertBefore(m, f)
  }

  var sending = false
  function submit() {
    if (sending) return
    var name = val('name'),
      email = val('email')
    var consent = f.querySelector('[name="consent"]')
    if (!name) {
      f.querySelector('[name="name"]').focus()
      return
    }
    if (!email) {
      f.querySelector('[name="email"]').focus()
      return
    }
    if (consent && !consent.checked) {
      consent.focus()
      return
    }
    var cfg = window.__PDJ || {}
    var msg = val('message'),
      date = val('date')
    if (date) msg = (msg ? msg + '\n\n' : '') + 'Date souhaitée : ' + date
    var body = {
      type: 'event',
      subject: cfg.subject || 'Petit-déjeuner Unalia Erstein',
      name: name,
      email: email,
      phone: val('phone'),
      company: val('company'),
      message: msg,
      consent: true,
    }
    if (cfg.group) body.group = cfg.group

    sending = true
    var b = f.querySelector('button')
    if (b) b.disabled = true
    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
      .then(function (r) {
        done(r.ok)
      })
      .catch(function () {
        done(false)
      })
  }

  f.addEventListener('submit', function (ev) {
    ev.preventDefault()
    submit()
  })
  var btn = f.querySelector('button')
  if (btn)
    btn.addEventListener('click', function (ev) {
      ev.preventDefault()
      submit()
    })
})()
