const state = {
  guests: [],
  adminPassword: sessionStorage.getItem('koewarasan_admin_pw') || '',
  locked: false,
  deadlineIso: '',
};

const el = {
  banner: document.getElementById('deadlineBanner'),
  statEntries: document.getElementById('statEntries'),
  statAttending: document.getElementById('statAttending'),
  statHeadcount: document.getElementById('statHeadcount'),
  statDeclined: document.getElementById('statDeclined'),
  searchInput: document.getElementById('searchInput'),
  guestList: document.getElementById('guestList'),
  adminToggleBtn: document.getElementById('adminToggleBtn'),
  adminBar: document.getElementById('adminBar'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  lockAdminBtn: document.getElementById('lockAdminBtn'),
  openRsvpBtn: document.getElementById('openRsvpBtn'),
  rsvpModal: document.getElementById('rsvpModal'),
  rsvpForm: document.getElementById('rsvpForm'),
  closeRsvpBtn: document.getElementById('closeRsvpBtn'),
  fullNameInput: document.getElementById('fullNameInput'),
  pinInput: document.getElementById('pinInput'),
  statusInput: document.getElementById('statusInput'),
  headcountRow: document.getElementById('headcountRow'),
  totalAttendingInput: document.getElementById('totalAttendingInput'),
  familyMembersBox: document.getElementById('familyMembersBox'),
  notesInput: document.getElementById('notesInput'),
  rsvpError: document.getElementById('rsvpError'),
  adminModal: document.getElementById('adminModal'),
  adminForm: document.getElementById('adminForm'),
  closeAdminBtn: document.getElementById('closeAdminBtn'),
  adminPasswordInput: document.getElementById('adminPasswordInput'),
  adminError: document.getElementById('adminError'),
};

function adminHeaders() {
  return state.adminPassword ? { 'x-admin-password': state.adminPassword } : {};
}

function syncAdminUi() {
  const isAdmin = Boolean(state.adminPassword);
  el.adminBar.classList.toggle('hidden', !isAdmin);
  el.adminToggleBtn.textContent = isAdmin ? 'Admin Unlocked' : 'Admin';
}

function renderFamilyInputs(existingMembers = []) {
  const isAttending = el.statusInput.value === 'attending';
  el.headcountRow.classList.toggle('hidden', !isAttending);
  if (!isAttending) {
    el.familyMembersBox.innerHTML = '';
    return;
  }
  const total = Math.max(1, Number.parseInt(el.totalAttendingInput.value, 10) || 1);
  const extraCount = total - 1;
  el.familyMembersBox.innerHTML = '';
  for (let i = 0; i < extraCount; i += 1) {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = `Family member ${i + 1} full name`;
    input.value = existingMembers[i] || '';
    input.dataset.familyMember = '1';
    el.familyMembersBox.appendChild(input);
  }
}

function openRsvpModal(guest = null) {
  el.rsvpError.textContent = '';
  el.fullNameInput.value = guest ? guest.fullName : '';
  el.pinInput.value = '';
  el.statusInput.value = guest ? guest.status : 'attending';
  el.totalAttendingInput.value = guest ? Math.max(1, guest.totalAttending || 1) : 1;
  el.notesInput.value = guest ? guest.notes || '' : '';
  renderFamilyInputs(guest ? guest.familyMembers || [] : []);
  el.rsvpModal.showModal();
}

function renderGuests() {
  if (!state.guests.length) {
    el.guestList.innerHTML = '<p class="guest-meta">No matching RSVP entries yet.</p>';
    return;
  }
  el.guestList.innerHTML = state.guests
    .map((g) => {
      const members = (g.familyMembers || []).join(', ');
      const meta = [
        `Status: ${g.status}`,
        g.status === 'attending' ? `Headcount: ${g.totalAttending}` : null,
        members ? `Family: ${members}` : null,
        g.notes ? `Notes: ${g.notes}` : null,
      ]
        .filter(Boolean)
        .join(' · ');

      const deleteBtn = state.adminPassword
        ? `<button class="btn btn-danger" data-delete="${g._id}" type="button">Delete</button>`
        : '';

      return `
        <article class="guest-card">
          <div>
            <strong>${escapeHtml(g.fullName)}</strong>
            <div class="guest-meta">${escapeHtml(meta)}</div>
          </div>
          <div class="guest-actions">
            <button class="btn btn-ghost" data-edit="${g._id}" type="button">Edit</button>
            ${deleteBtn}
          </div>
        </article>
      `;
    })
    .join('');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadGuests() {
  const q = encodeURIComponent(el.searchInput.value.trim());
  const res = await fetch(`/api/guests?q=${q}`);
  const data = await res.json();
  state.guests = data.guests || [];
  state.locked = Boolean(data.locked);
  state.deadlineIso = data.deadlineIso || '';

  const s = data.summary || {};
  el.statEntries.textContent = s.totalEntries ?? 0;
  el.statAttending.textContent = s.attendingEntries ?? 0;
  el.statHeadcount.textContent = s.totalHeadcount ?? 0;
  el.statDeclined.textContent = s.declinedEntries ?? 0;

  const formatted = state.deadlineIso
    ? new Date(state.deadlineIso).toLocaleString('en-GB', { timeZone: 'America/Paramaribo' })
    : '';
  el.banner.textContent = state.locked
    ? `RSVP editing locked (deadline ${formatted} Paramaribo). Admin override active only.`
    : `Open until ${formatted} (America/Paramaribo)`;

  renderGuests();
}

el.searchInput.addEventListener('input', () => loadGuests());
el.statusInput.addEventListener('change', () => renderFamilyInputs());
el.totalAttendingInput.addEventListener('input', () => {
  const current = Array.from(el.familyMembersBox.querySelectorAll('input')).map((i) => i.value);
  renderFamilyInputs(current);
});

el.openRsvpBtn.addEventListener('click', () => openRsvpModal());
el.closeRsvpBtn.addEventListener('click', () => el.rsvpModal.close());

el.guestList.addEventListener('click', async (e) => {
  const editId = e.target.dataset.edit;
  if (editId) {
    const guest = state.guests.find((g) => g._id === editId);
    if (guest) openRsvpModal(guest);
    return;
  }
  const delId = e.target.dataset.delete;
  if (delId && state.adminPassword) {
    const res = await fetch(`/api/admin/guests/${delId}`, {
      method: 'DELETE',
      headers: adminHeaders(),
    });
    if (res.ok) await loadGuests();
  }
});

el.rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  el.rsvpError.textContent = '';
  const familyMembers = Array.from(el.familyMembersBox.querySelectorAll('input'))
    .map((i) => i.value.trim())
    .filter(Boolean);

  const payload = {
    fullName: el.fullNameInput.value.trim(),
    pin: el.pinInput.value.trim(),
    status: el.statusInput.value,
    totalAttending: Number.parseInt(el.totalAttendingInput.value, 10) || 1,
    familyMembers,
    notes: el.notesInput.value.trim(),
  };

  const res = await fetch('/api/rsvp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...adminHeaders(),
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    el.rsvpError.textContent = data.error || 'Could not save RSVP.';
    return;
  }

  el.rsvpModal.close();
  await loadGuests();
});

el.adminToggleBtn.addEventListener('click', () => {
  el.adminError.textContent = '';
  el.adminPasswordInput.value = '';
  el.adminModal.showModal();
});
el.closeAdminBtn.addEventListener('click', () => el.adminModal.close());

el.adminForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  el.adminError.textContent = '';
  const pw = el.adminPasswordInput.value;
  const res = await fetch('/api/admin-verify', {
    method: 'POST',
    headers: { 'x-admin-password': pw },
  });
  if (!res.ok) {
    el.adminError.textContent = 'Invalid admin password.';
    return;
  }
  state.adminPassword = pw;
  sessionStorage.setItem('koewarasan_admin_pw', pw);
  syncAdminUi();
  el.adminModal.close();
  await loadGuests();
});

el.lockAdminBtn.addEventListener('click', async () => {
  state.adminPassword = '';
  sessionStorage.removeItem('koewarasan_admin_pw');
  syncAdminUi();
  await loadGuests();
});

el.exportCsvBtn.addEventListener('click', async () => {
  const res = await fetch('/api/admin/export.csv', { headers: adminHeaders() });
  if (!res.ok) return;
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'koewarasan-guestlist.csv';
  a.click();
  URL.revokeObjectURL(url);
});

syncAdminUi();
loadGuests();
