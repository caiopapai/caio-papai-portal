/* Formulário de contato — INATIVO (STORY 17). Quando o serviço de envio for escolhido,
   preencha ENDPOINT e a chave no formulário de contact/index.html.
   Segurança:
   - nada do que o visitante escreve é inserido como HTML (só textContent);
   - limites de tamanho e validação antes de enviar;
   - campo-armadilha "botcheck" contra robôs + intervalo mínimo antes do envio;
   - o site não guarda nada: o texto vai direto para o serviço de envio. */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('contact-status');
  var button = form.querySelector('button[type="submit"]');
  var openedAt = Date.now();
  var ENDPOINT = '';   // ex.: URL do serviço de envio (STORY 17)
  var EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

  function say(msg, kind) {
    status.textContent = msg;
    status.className = 'contact-status' + (kind ? ' is-' + kind : '');
  }
  function clean(v, max) {
    // remove caracteres de controle (exceto quebras de linha) e corta no limite
    return String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    if (fd.get('botcheck')) return;                 // robô: ignora em silêncio
    if (Date.now() - openedAt < 3000) { say('Aguarde um instante e tente de novo.', 'error'); return; }

    var name = clean(fd.get('name'), 100).replace(/[\r\n]+/g, ' ');
    var email = clean(fd.get('email'), 200).replace(/[\r\n]+/g, '');
    var message = clean(fd.get('message'), 3000);

    if (!name || !email || !message) { say('Preencha nome, e-mail e mensagem.', 'error'); return; }
    if (!EMAIL.test(email)) { say('Esse e-mail não parece válido.', 'error'); return; }
    if (!fd.get('consent')) { say('Marque a caixa de consentimento para enviar.', 'error'); return; }
    var key = String(fd.get('access_key') || '');
    if (!ENDPOINT || !key || key === 'ACCESS_KEY_AQUI') { say('O formulário ainda não está ativo.', 'error'); return; }

    var payload = {
      access_key: key,
      subject: String(fd.get('subject') || ''),
      from_name: String(fd.get('from_name') || ''),
      name: name,
      email: email,
      replyto: email,
      message: message,
      botcheck: false
    };

    button.disabled = true;
    say('Enviando…');
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      referrerPolicy: 'strict-origin'
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success, j: j }; }); })
      .then(function (res) {
        if (res.ok) { form.reset(); openedAt = Date.now(); say('Mensagem enviada. Obrigado — respondo em breve.', 'ok'); }
        else { say('Não foi possível enviar agora. Tente mais tarde.', 'error'); }
      })
      .catch(function () { say('Sem conexão. Tente mais tarde.', 'error'); })
      .then(function () { button.disabled = false; });
  });
})();
