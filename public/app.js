const state = {
  guests: [],
  adminPassword: sessionStorage.getItem('koewarasan_admin_pw') || '',
  locked: false,
  deadlineIso: '',
  attendanceMode: 'solo',
  familyCount: 2,
  editingGuest: null,
};

const el = {
  headerSummary: document.getElementById('headerSummary'),
  footerTotals: document.getElementById('footerTotals'),
  deadlineBanner: document.getElementById('deadlineBanner'),
  searchInput: document.getElementById('searchInput'),
  openAddBtn: document.getElementById('openAddBtn'),
  adminBar: document.getElementById('adminBar'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  lockAdminBtn: document.getElementById('lockAdminBtn'),
  adminFooterBtn: document.getElementById('adminFooterBtn'),
  guestList: document.getElementById('guestList'),

  rsvpModal: document.getElementById('rsvpModal'),
  rsvpForm: document.getElementById('rsvpForm'),
  rsvpModalTitle: document.getElementById('rsvpModalTitle'),
  closeRsvpX: document.getElementById('closeRsvpX'),
  cancelRsvpBtn: document.getElementById('cancelRsvpBtn'),
  fullNameInput: document.getElementById('fullNameInput'),
  pinInput: document.getElementById('pinInput'),
  pinHint: document.getElementById('pinHint'),
  typeSoloBtn: document.getElementById('typeSoloBtn'),
  typeFamilyBtn: document.getElementById('typeFamilyBtn'),
  familyControls: document.getElementById('familyControls'),
  stepMinusBtn: document.getElementById('stepMinusBtn'),
  stepPlusBtn: document.getElementById('stepPlusBtn'),
  totalAttendingLabel: document.getElementById('totalAttendingLabel'),
  familyMembersBox: document.getElementById('familyMembersBox'),
  notesInput: document.getElementById('notesInput'),
  rsvpError: document.getElementById('rsvpError'),

  adminModal: document.getElementById('adminModal'),
  adminForm: document.getElementById('adminForm'),
  closeAdminX: document.getElementById('closeAdminX'),
  cancelAdminBtn: document.getElementById('cancelAdminBtn'),
  adminPasswordInput: document.getElementById('adminPasswordInput'),
  adminError: document.getElementById('adminError'),
};

function adminHeaders() {
  return state.adminPassword ? { 'x-admin-password': state.adminPassword } : {};
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function syncAdminChrome() {
  const isAdmin = Boolean(state.adminPassword);
  el.adminBar.classList.toggle('hidden', !isAdmin);
  el.adminFooterBtn.textContent = isAdmin ? 'Admin (Unlocked)' : 'Admin';
  const canPublicEdit = !state.locked || isAdmin;
  el.openAddBtn.disabled = !canPublicEdit;
}

function renderFamilyInputs(existingMembers = []) {
  const isFamily = state.attendanceMode === 'family';
  el.familyControls.classList.toggle('hidden', !isFamily);
  if (!isFamily) {
    el.familyMembersBox.innerHTML = '';
    return;
  }
  state.familyCount = Math.max(2, state.familyCount);
  el.totalAttendingLabel.textContent = String(state.familyCount);
  el.stepMinusBtn.disabled = state.familyCount <= 2;

  const extraInputs = state.familyCount - 1;
  el.familyMembersBox.innerHTML = '';
  for (let i = 0; i < extraInputs; i += 1) {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = `Family Member ${i + 1}`;
    input.value = existingMembers[i] || '';
    input.dataset.familyMember = '1';
    el.familyMembersBox.appendChild(input);
  }
}

function setAttendanceMode(mode, existingMembers = []) {
  state.attendanceMode = mode === 'family' ? 'family' : 'solo';
  el.typeSoloBtn.classList.toggle('active', state.attendanceMode === 'solo');
  el.typeFamilyBtn.classList.toggle('active', state.attendanceMode === 'family');
  renderFamilyInputs(existingMembers);
}

function openRsvpModal(guest = null) {
  state.editingGuest = guest;
  el.rsvpError.textContent = '';
  el.rsvpModalTitle.textContent = guest ? 'Update Your RSVP' : 'Add / Update Your RSVP';
  el.fullNameInput.value = guest ? guest.fullName : '';
  el.pinInput.value = '';
  el.pinHint.textContent = state.adminPassword
    ? 'Admin mode active: PIN is optional for overrides.'
    : guest
      ? 'Enter your personal PIN to update this entry.'
      : 'Protects your entry from accidental edits.';
  el.notesInput.value = guest ? guest.notes || '' : '';

  const total = guest ? Number(guest.totalAttending || 1) : 1;
  if (total > 1 || (guest && Array.isArray(guest.familyMembers) && guest.familyMembers.length > 0)) {
    state.familyCount = Math.max(2, total);
    setAttendanceMode('family', guest ? guest.familyMembers || [] : []);
  } else {
    state.familyCount = 2;
    setAttendanceMode('solo', []);
  }

  el.rsvpModal.showModal();
}

function renderGuests() {
  const canEditAny = !state.locked || Boolean(state.adminPassword);
  if (!state.guests.length) {
    el.guestList.innerHTML =
      '<div class="empty-state">No matching entries found. Click <strong>+ Add Your Name to the List</strong> to RSVP.</div>';
    return;
  }

  el.guestList.innerHTML = state.guests
    .map((g) => {
      const total = Math.max(1, Number(g.totalAttending || 1));
      const isSolo = total === 1 && (!g.familyMembers || g.familyMembers.length === 0);
      const badgeText = isSolo ? 'Individual (1)' : `Family of ${total}`;
      const badgeClass = isSolo ? 'badge solo' : 'badge';
      const membersLine = (g.familyMembers || []).filter(Boolean).join(', ');
      const noteSuffix = g.notes ? ` · ${g.notes}` : '';
      const subText = `${membersLine || (isSolo ? 'Attending solo' : 'Family RSVP')}${noteSuffix}`;

      const deleteBtn = state.adminPassword
        ? `<button class="btn-delete" data-delete="${g._id}" type="button">Delete</button>`
        : '';

      return `
        <article class="guest-card">
          <div>
            <div class="guest-title-row">
              <span class="guest-name">${escapeHtml(g.fullName)}</span>
              <span class="${badgeClass}">${escapeHtml(badgeText)}</span>
            </div>
            <div class="guest-sub">${escapeHtml(subText)}</div>
          </div>
          <div class="guest-actions">
            <button class="btn-edit" data-edit="${g._id}" type="button" ${canEditAny ? '' : 'disabled'}>
              <span aria-hidden="true">🔒</span> Edit
            </button>
            ${deleteBtn}
          </div>
        </article>
      `;
    })
    .join('');
}

async function loadGuests() {
  const q = encodeURIComponent(el.searchInput.value.trim());
  const res = await fetch(`/api/guests?q=${q}`);
  const data = await res.json();

  state.guests = data.guests || [];
  state.locked = Boolean(data.locked);
  state.deadlineIso = data.deadlineIso || '';

  const s = data.summary || {};
  const totalGuests = s.totalHeadcount ?? 0;
  const totalFamilies = s.totalEntries ?? state.guests.length;

  el.headerSummary.textContent = `Total: ${totalGuests} Guests (${totalFamilies} Families)`;
  el.footerTotals.textContent = `Total: ${totalGuests} Guests · ${totalFamilies} Families`;

  el.deadlineBanner.classList.toggle('locked', state.locked);
  el.deadlineBanner.textContent = state.locked
    ? 'Deadline passed (Jan 1) — List is locked. Admin login required for changes.'
    : 'Open for edits until Jan 1 — Admin-only after deadline';

  syncAdminChrome();
  renderGuests();
}

el.searchInput.addEventListener('input', () => loadGuests());
el.openAddBtn.addEventListener('click', () => openRsvpModal(null));
el.closeRsvpX.addEventListener('click', () => el.rsvpModal.close());
el.cancelRsvpBtn.addEventListener('click', () => el.rsvpModal.close());

el.typeSoloBtn.addEventListener('click', () => setAttendanceMode('solo', []));
el.typeFamilyBtn.addEventListener('click', () => {
  const current = Array.from(el.familyMembersBox.querySelectorAll('input')).map((i) => i.value);
  setAttendanceMode('family', current);
});

el.stepMinusBtn.addEventListener('click', () => {
  const current = Array.from(el.familyMembersBox.querySelectorAll('input')).map((i) => i.value);
  state.familyCount = Math.max(2, state.familyCount - 1);
  renderFamilyInputs(current);
});

el.stepPlusBtn.addEventListener('click', () => {
  const current = Array.from(el.familyMembersBox.querySelectorAll('input')).map((i) => i.value);
  state.familyCount = Math.min(20, state.familyCount + 1);
  renderFamilyInputs(current);
});

el.guestList.addEventListener('click', async (e) => {
  const editBtn = e.target.closest('[data-edit]');
  if (editBtn) {
    const guest = state.guests.find((g) => g._id === editBtn.dataset.edit);
    if (guest) openRsvpModal(guest);
    return;
  }

  const delBtn = e.target.closest('[data-delete]');
  if (delBtn && state.adminPassword) {
    const res = await fetch(`/api/admin/guests/${delBtn.dataset.delete}`, {
      method: 'DELETE',
      headers: adminHeaders(),
    });
    if (res.ok) await loadGuests();
  }
});

el.rsvpForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  el.rsvpError.textContent = '';

  const fullName = el.fullNameInput.value.trim();
  const pin = el.pinInput.value.trim();
  const isFamily = state.attendanceMode === 'family';
  const familyMembers = isFamily
    ? Array.from(el.familyMembersBox.querySelectorAll('input'))
        .map((i) => i.value.trim())
        .filter(Boolean)
    : [];

  const payload = {
    fullName,
    pin,
    status: 'attending',
    totalAttending: isFamily ? state.familyCount : 1,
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
    if (res.status === 409 || /exists|pin/i.test(data.error || '')) {
      el.rsvpError.textContent = `${data.error} Enter your personal PIN to update that entry.`;
    } else {
      el.rsvpError.textContent = data.error || 'Could not save your RSVP.';
    }
    return;
  }

  el.rsvpModal.close();
  await loadGuests();
});

el.adminFooterBtn.addEventListener('click', () => {
  el.adminError.textContent = '';
  el.adminPasswordInput.value = '';
  el.adminModal.showModal();
});
el.closeAdminX.addEventListener('click', () => el.adminModal.close());
el.cancelAdminBtn.addEventListener('click', () => el.adminModal.close());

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
  syncAdminChrome();
  el.adminModal.close();
  await loadGuests();
});

el.lockAdminBtn.addEventListener('click', async () => {
  state.adminPassword = '';
  sessionStorage.removeItem('koewarasan_admin_pw');
  syncAdminChrome();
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

syncAdminChrome();
loadGuests();
