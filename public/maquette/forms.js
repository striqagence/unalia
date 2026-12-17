/* Envoi des formulaires du site vers la collection « Demandes reçues ».
   Progressive enhancement : si JS est absent, la maquette reste inchangée. */
(function () {
  var f = document.getElementById('cform')
  if (!f) return
  var nx = document.getElementById('cnext')
  var steps = f.querySelectorAll('.cst')
  var last = steps[steps.length - 1]

  function get(n) {
    var e = f.querySelector('[name="' + n + '"]')
    return e ? String(e.value || '').trim() : ''
  }
  function subject() {
    var r = f.querySelector('input[name="s"]:checked')
    if (!r || !r.closest) return ''
    var s = r.closest('label').querySelector('span')
    return s ? s.textContent.trim() : ''
  }
  function done(ok) {
    f.style.display = 'none'
    var m = document.createElement('div')
    m.innerHTML = ok
      ? '<div class="nl-ok" style="padding:24px 28px">Merci ! Votre demande a bien été envoyée. Le référent du groupe le plus proche vous recontacte rapidement.</div>'
      : '<div class="nl-ok" style="padding:24px 28px">Une erreur est survenue à l’envoi. Merci de réessayer dans un instant.</div>'
    f.parentNode.insertBefore(m.firstChild, f)
  }

  nx.addEventListener('click', function () {
    if (!last.classList.contains('on')) return // pas encore à la dernière étape
    var consent = f.querySelector('[name="consent"]')
    if (consent && !consent.checked) {
      consent.focus()
      return
    }
    var name = get('name'),
      email = get('email')
    if (!name || !email) return

    var extra = []
    if (get('sector')) extra.push('Secteur : ' + get('sector'))
    var hc = f.querySelector('[name="headcount"]')
    if (hc && hc.value) extra.push('Effectif : ' + hc.value)
    if (get('role')) extra.push('Fonction : ' + get('role'))
    var message = get('description')
    if (extra.length) message += (message ? '\n\n' : '') + extra.join(' · ')

    nx.disabled = true
    fetch('/forms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'besoin',
        subject: subject(),
        name: name,
        email: email,
        phone: get('phone'),
        company: get('company'),
        city: get('city'),
        message: message,
        consent: true,
        hp: get('hp'),
      }),
    })
      .then(function (r) {
        done(r.ok)
      })
      .catch(function () {
        nx.disabled = false
        done(false)
      })
  })
})()

/* Formulaires simples (candidature expert, proposition de territoire). */
;(function () {
  function showDone(form, ok) {
    form.style.display = 'none'
    var m = document.createElement('div')
    m.innerHTML = ok
      ? '<div class="nl-ok" style="padding:24px 28px">Merci ! Votre demande a bien été envoyée. Nous vous recontactons rapidement.</div>'
      : '<div class="nl-ok" style="padding:24px 28px">Une erreur est survenue à l’envoi. Merci de réessayer dans un instant.</div>'
    form.parentNode.insertBefore(m.firstChild, form)
  }
  document.querySelectorAll('form[data-kind]').forEach(function (form) {
    var btn = form.querySelector('button')
    if (!btn) return
    function g(n) {
      var e = form.querySelector('[name="' + n + '"]')
      return e ? String(e.value || '').trim() : ''
    }
    btn.addEventListener('click', function (ev) {
      ev.preventDefault()
      var name = g('name'),
        email = g('email')
      if (!name || !email) {
        var e = form.querySelector('[name="email"]')
        if (e) e.focus()
        return
      }
      var msg = g('networks') ? 'Réseaux locaux : ' + g('networks') : ''
      btn.disabled = true
      fetch('/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: form.getAttribute('data-kind'),
          name: name,
          email: email,
          profession: g('profession'),
          city: g('city'),
          company: g('company'),
          message: msg,
          consent: true,
          hp: g('hp'),
        }),
      })
        .then(function (r) {
          showDone(form, r.ok)
        })
        .catch(function () {
          btn.disabled = false
          showDone(form, false)
        })
    })
  })
})()
