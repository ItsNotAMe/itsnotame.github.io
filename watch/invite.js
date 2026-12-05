'use strict';
const token = location.hash.slice(1);
if (/^[A-Za-z0-9_-]{32}$/.test(token)) {
  const action = document.getElementById('open');
  action.href = 'miyomu://room/' + token;
  action.hidden = false;
  document.getElementById('development').href = 'miyomu-dev://room/' + token;
  document.getElementById('help').hidden = false;
} else {
  document.getElementById('message').textContent = 'This invite is incomplete. Ask your host to share the link again.';
}

