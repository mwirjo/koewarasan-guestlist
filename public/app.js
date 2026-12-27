const LDS_ROLES = [
  { value: '', nl: 'Geen / Standaard / None', en: 'None / Standard' },
  { value: 'jv_1', nl: 'JV 1 (Jongevrouw)', en: 'JV 1 (Young Women)' },
  { value: 'jv_2', nl: 'JV 2 (Jongevrouw)', en: 'JV 2 (Young Women)' },
  { value: 'jv_3', nl: 'JV 3 (Jongevrouw)', en: 'JV 3 (Young Women)' },
  { value: 'jm_1', nl: 'JM 1 (Jongeman)', en: 'JM 1 (Young Men)' },
  { value: 'jm_2', nl: 'JM 2 (Jongeman)', en: 'JM 2 (Young Men)' },
  { value: 'jm_3', nl: 'JM 3 (Jongeman)', en: 'JM 3 (Young Men)' },
  { value: 'jv_leider', nl: 'JV leider / JV Leader', en: 'JV Leader / JV leider' },
  { value: 'bishop', nl: 'Bishop / Bisschop', en: 'Bishop / Bisschop' },
  { value: 'jeugdwerk_presidium', nl: 'Jeugdwerk presidium / Primary Presidency', en: 'Primary Presidency / Jeugdwerk presidium' },
  { value: 'ouderlingen_presidium', nl: 'Ouderlingen presidium / Elders Quorum Presidency', en: 'Elders Quorum Presidency / Ouderlingen presidium' },
  { value: 'zhv_presidium', nl: 'ZHV presidium / Relief Society Presidency', en: 'Relief Society Presidency / ZHV presidium' },
];

const I18N = {
  nl: {
    title: 'Guestlist: Brand New Event Koewarasan',
    searchPlaceholder: 'Zoek je naam op de gastenlijst...',
    addBtn: '+ Zet je naam op de lijst',
    liveList: 'Live Gastenlijst',
    openBanner: 'Open voor wijzigingen tot 1 jan — Alleen beheerder na deadline',
    lockedBanner: 'Deadline verstreken (1 jan) — Lijst is vergrendeld. Beheerderslogin vereist.',
    totalsHeader: (g, f) => `Totaal: ${g} Gasten (${f} Families)`,
    totalsFooter: (g, f) => `Totaal: ${g} Gasten · ${f} Families`,
    adminBtn: 'Beheerder / Admin',
    adminUnlocked: 'Beheerder (Ontgrendeld)',
    adminActive: 'Beheerdersmodus actief',
    exportCsv: 'Exporteer CSV',
    lockAdmin: 'Vergrendel',
    modalAdd: 'RSVP toevoegen / bijwerken',
    modalEdit: 'RSVP bijwerken',
    modalSub: 'Vul of wijzig je gastgegevens / Enter or update your guest details',
    familyNameLabel: 'Familienaam / Family Name',
    givenNamesLabel: 'Voornamen / First Names',
    roleLabel: 'Groep / Presidium (LDS)',
    ageLabel: 'Leeftijd / Age',
    pinLabel: 'Persoonlijke 4-cijferige pincode of wachtwoord / PIN',
    pinHintCreate: 'Beschermt je invoer tegen per ongeluk wijzigen.',
    pinHintEdit: 'Vul je persoonlijke pincode in om deze invoer te wijzigen.',
    pinHintAdmin: 'Beheerdersmodus actief: pincode optioneel.',
    attendanceType: 'Aanwezigheidstype / Attendance Type',
    soloBtn: 'Alleen ik / Just Me',
    familyBtn: 'Met gezin / With Family',
    totalAttending: 'Totaal aanwezig / Total Attending',
    notesLabel: 'Opmerkingen (optioneel) / Notes',
    saveBtn: 'Opslaan / Bijwerken',
    cancel: 'Annuleren',
    editBtn: 'Bewerken / Edit',
    deleteBtn: 'Verwijderen',
    soloBadge: 'Individueel (1)',
    familyBadge: (n) => `Gezin van ${n}`,
    empty: 'Geen resultaten. Klik op <strong>+ Zet je naam op de lijst</strong> om je aan te melden.',
    memberNamePh: (i) => `Gezinslid ${i} voornaam`,
    memberAgePh: 'Leeftijd',
    adminLogin: 'Beheerder / Admin Login',
    adminSub: 'Ontgrendel na 1 jan, verwijder of exporteer CSV',
    adminPw: 'Beheerderswachtwoord / Admin Password',
    unlock: 'Ontgrendelen',
    invalidPw: 'Ongeldig beheerderswachtwoord.',
  },
  en: {
    title: 'Guestlist: Brand New Event Koewarasan',
    searchPlaceholder: 'Search your name on the guestlist...',
    addBtn: '+ Add Your Name to the List',
    liveList: 'Live Guest List',
    openBanner: 'Open for edits until Jan 1 — Admin-only after deadline',
    lockedBanner: 'Deadline passed (Jan 1) — List is locked. Admin login required for changes.',
    totalsHeader: (g, f) => `Total: ${g} Guests (${f} Families)`,
    totalsFooter: (g, f) => `Total: ${g} Guests · ${f} Families`,
    adminBtn: 'Admin / Beheerder',
    adminUnlocked: 'Admin (Unlocked)',
    adminActive: 'Admin Mode Active',
    exportCsv: 'Export CSV',
    lockAdmin: 'Lock Admin',
    modalAdd: 'Add / Update Your RSVP',
    modalEdit: 'Update Your RSVP',
    modalSub: 'Enter or update your guest details / Vul of wijzig je gastgegevens',
    familyNameLabel: 'Family Name / Familienaam',
    givenNamesLabel: 'First Names / Voornamen',
    roleLabel: 'Group / Presidency (LDS)',
    ageLabel: 'Age / Leeftijd',
    pinLabel: 'Create/Enter Personal 4-Digit PIN or Password',
    pinHintCreate: 'Protects your entry from accidental edits.',
    pinHintEdit: 'Enter your personal PIN to update this entry.',
    pinHintAdmin: 'Admin mode active: PIN optional for overrides.',
    attendanceType: 'Attendance Type / Aanwezigheidstype',
    soloBtn: 'Just Me / Alleen ik',
    familyBtn: 'With Family / Met gezin',
    totalAttending: 'Total Attending / Totaal aanwezig',
    notesLabel: 'Notes (optional) / Opmerkingen',
    saveBtn: 'Save / Update Entry',
    cancel: 'Cancel',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    soloBadge: 'Individual (1)',
    familyBadge: (n) => `Family of ${n}`,
    empty: 'No matching entries. Click <strong>+ Add Your Name to the List</strong> to RSVP.',
    memberNamePh: (i) => `Family Member ${i} first name`,
    memberAgePh: 'Age',
    adminLogin: 'Admin Login',
    adminSub: 'Unlock edits after Jan 1, delete entries, or export CSV',
    adminPw: 'Admin Password',
    unlock: 'Unlock Admin',
    invalidPw: 'Invalid admin password.',
  },
};

const state = {
  lang: localStorage.getItem('koewarasan_lang') || 'nl',
  guests: [],
  summary: { totalHeadcount: 0, totalEntries: 0 },
  adminPassword: sessionStorage.getItem('koewarasan_admin_pw') || '',
  locked: false,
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
  saveRsvpBtn: document.getElementById('saveRsvpBtn'),
  familyNameInput: document.getElementById('familyNameInput'),
  givenNamesInput: document.getElementById('givenNamesInput'),
  roleSelect: document.getElementById('roleSelect'),
  ageInput: document.getElementById('ageInput'),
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

const t = () => I18N[state.lang] || I18N.nl;

function roleLabel(val) {
  const found = LDS_ROLES.find((r) => r.value === val);
  if (!found || !val) return '';
  return state.lang === 'en' ? found.en : found.nl;
}

function populateRoleSelect(selected = '') {
  el.roleSelect.innerHTML = LDS_ROLES.map(
    (r) => `<option value="${r.value}" ${r.value === selected ? 'selected' : ''}>${state.lang === 'en' ? r.en : r.nl}</option>`
  ).join('');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function adminHeaders() {
  return state.adminPassword ? { 'x-admin-password': state.adminPassword } : {};
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === state.lang));
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) node.textContent = dict[key];
  });
  el.searchInput.placeholder = dict.searchPlaceholder;
  el.openAddBtn.textContent = dict.addBtn;
  el.typeSoloBtn.textContent = dict.soloBtn;
  el.typeFamilyBtn.textContent = dict.familyBtn;
  el.saveRsvpBtn.textContent = dict.saveBtn;
  el.cancelRsvpBtn.textContent = dict.cancel;

  const totalGuests = state.summary.totalHeadcount ?? 0;
  const totalFamilies = state.summary.totalEntries ?? state.guests.length;
  el.headerSummary.textContent = dict.totalsHeader(totalGuests, totalFamilies);
  el.footerTotals.textContent = dict.totalsFooter(totalGuests, totalFamilies);

  el.deadlineBanner.classList.toggle('locked', state.locked);
  el.deadlineBanner.textContent = state.locked ? dict.lockedBanner : dict.openBanner;

  const isAdmin = Boolean(state.adminPassword);
  el.adminBar.classList.toggle('hidden', !isAdmin);
  el.adminFooterBtn.textContent = isAdmin ? dict.adminUnlocked : dict.adminBtn;
  el.openAddBtn.disabled = state.locked && !isAdmin;

  const currentRole = el.roleSelect.value;
  populateRoleSelect(currentRole);
  renderGuests();
}

function renderFamilyMemberRows(existingMembers = []) {
  const isFamily = state.attendanceMode === 'family';
  el.familyControls.classList.toggle('hidden', !isFamily);
  if (!isFamily) {
    el.familyMembersBox.innerHTML = '';
    return;
  }
  state.familyCount = Math.max(2, state.familyCount);
  el.totalAttendingLabel.textContent = String(state.familyCount);
  el.stepMinusBtn.disabled = state.familyCount <= 2;

  const dict = t();
  const extraCount = state.familyCount - 1;
  el.familyMembersBox.innerHTML = '';
  for (let i = 0; i < extraCount; i += 1) {
    const m = existingMembers[i] || {};
    const row = document.createElement('div');
    row.className = 'member-card';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = dict.memberNamePh(i + 1);
    nameInput.value = typeof m === 'string' ? m : m.name || '';
    nameInput.dataset.memberName = '1';

    const roleSel = document.createElement('select');
    roleSel.dataset.memberRole = '1';
    roleSel.innerHTML = LDS_ROLES.map(
      (r) => `<option value="${r.value}" ${(m.role || '') === r.value ? 'selected' : ''}>${state.lang === 'en' ? r.en : r.nl}</option>`
    ).join('');

    const ageInput = document.createElement('input');
    ageInput.type = 'number';
    ageInput.min = '0';
    ageInput.max = '125';
    ageInput.placeholder = dict.memberAgePh;
    ageInput.value = m.age ?? '';
    ageInput.dataset.memberAge = '1';

    row.append(nameInput, roleSel, ageInput);
    el.familyMembersBox.appendChild(row);
  }
}

function setAttendanceMode(mode, existingMembers = []) {
  state.attendanceMode = mode === 'family' ? 'family' : 'solo';
  el.typeSoloBtn.classList.toggle('active', state.attendanceMode === 'solo');
  el.typeFamilyBtn.classList.toggle('active', state.attendanceMode === 'family');
  renderFamilyMemberRows(existingMembers);
}

function openRsvpModal(guest = null) {
  const dict = t();
  state.editingGuest = guest;
  el.rsvpError.textContent = '';
  el.rsvpModalTitle.textContent = guest ? dict.modalEdit : dict.modalAdd;

  const fallbackParts = (guest?.fullName || '').trim().split(/\s+/);
  el.familyNameInput.value = guest?.familyName || (fallbackParts.length > 1 ? fallbackParts.slice(-1)[0] : '');
  el.givenNamesInput.value = guest?.givenNames || (fallbackParts.length > 1 ? fallbackParts.slice(0, -1).join(' ') : guest?.fullName || '');
  populateRoleSelect(guest?.role || '');
  el.ageInput.value = guest?.age ?? '';
  el.pinInput.value = '';
  el.pinHint.textContent = state.adminPassword ? dict.pinHintAdmin : guest ? dict.pinHintEdit : dict.pinHintCreate;
  el.notesInput.value = guest?.notes || '';

  const total = guest ? Number(guest.totalAttending || 1) : 1;
  const members = Array.isArray(guest?.familyMembersDetailed) && guest.familyMembersDetailed.length
    ? guest.familyMembersDetailed
    : (guest?.familyMembers || []).map((name) => ({ name, role: '', age: '' }));

  if (total > 1 || members.length > 0) {
    state.familyCount = Math.max(2, total);
    setAttendanceMode('family', members);
  } else {
    state.familyCount = 2;
    setAttendanceMode('solo', []);
  }
  el.rsvpModal.showModal();
}

function renderGuests() {
  const dict = t();
  const canEditAny = !state.locked || Boolean(state.adminPassword);
  if (!state.guests.length) {
    el.guestList.innerHTML = `<div class="empty-state">${dict.empty}</div>`;
    return;
  }

  el.guestList.innerHTML = state.guests
    .map((g) => {
      const total = Math.max(1, Number(g.totalAttending || 1));
      const isSolo = total === 1 && (!g.familyMembers || g.familyMembers.length === 0);
      const badgeText = isSolo ? dict.soloBadge : dict.familyBadge(total);
      const roleTag = roleLabel(g.role);
      const ageTag = g.age !== undefined && g.age !== null && g.age !== '' ? ` · ${g.age}` : '';
      const displayName = g.familyName && g.givenNames ? `${g.givenNames} ${g.familyName}` : g.fullName;

      const memberSummary = Array.isArray(g.familyMembersDetailed) && g.familyMembersDetailed.length
        ? g.familyMembersDetailed
            .map((m) => {
              const r = roleLabel(m.role);
              const a = m.age ? ` (${m.age})` : '';
              return `${m.name}${a}${r ? ` — ${r}` : ''}`;
            })
            .join(', ')
        : (g.familyMembers || []).join(', ');

      const notePart = g.notes ? ` · ${g.notes}` : '';
      const delBtn = state.adminPassword
        ? `<button class="btn-delete" data-delete="${g._id}" type="button">${dict.deleteBtn}</button>`
        : '';

      return `
        <article class="guest-card">
          <div>
            <div class="guest-title-row">
              <span class="guest-name">${escapeHtml(displayName)}${escapeHtml(ageTag)}</span>
              <span class="badge ${isSolo ? 'solo' : ''}">${escapeHtml(badgeText)}</span>
              ${roleTag ? `<span class="badge lds">${escapeHtml(roleTag)}</span>` : ''}
            </div>
            <div class="guest-sub">${escapeHtml(memberSummary || notePart)}</div>
          </div>
          <div class="guest-actions">
            <button class="btn-edit" data-edit="${g._id}" type="button" ${canEditAny ? '' : 'disabled'}>
              <span aria-hidden="true">🔒</span> ${dict.editBtn}
            </button>
            ${delBtn}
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
  state.summary = data.summary || { totalHeadcount: 0, totalEntries: state.guests.length };
  state.locked = Boolean(data.locked);
  applyLanguage();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem('koewarasan_lang', state.lang);
    applyLanguage();
  });
});

el.searchInput.addEventListener('input', () => loadGuests());
el.openAddBtn.addEventListener('click', () => openRsvpModal(null));
el.closeRsvpX.addEventListener('click', () => el.rsvpModal.close());
el.cancelRsvpBtn.addEventListener('click', () => el.rsvpModal.close());

el.typeSoloBtn.addEventListener('click', () => setAttendanceMode('solo', []));
el.typeFamilyBtn.addEventListener('click', () => {
  const rows = Array.from(el.familyMembersBox.querySelectorAll('.member-card')).map((r) => ({
    name: r.querySelector('[data-member-name]').value,
    role: r.querySelector('[data-member-role]').value,
    age: r.querySelector('[data-member-age]').value,
  }));
  setAttendanceMode('family', rows);
});

el.stepMinusBtn.addEventListener('click', () => {
  const rows = Array.from(el.familyMembersBox.querySelectorAll('.member-card')).map((r) => ({
    name: r.querySelector('[data-member-name]').value,
    role: r.querySelector('[data-member-role]').value,
    age: r.querySelector('[data-member-age]').value,
  }));
  state.familyCount = Math.max(2, state.familyCount - 1);
  renderFamilyMemberRows(rows);
});

el.stepPlusBtn.addEventListener('click', () => {
  const rows = Array.from(el.familyMembersBox.querySelectorAll('.member-card')).map((r) => ({
    name: r.querySelector('[data-member-name]').value,
    role: r.querySelector('[data-member-role]').value,
    age: r.querySelector('[data-member-age]').value,
  }));
  state.familyCount = Math.min(20, state.familyCount + 1);
  renderFamilyMemberRows(rows);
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

  const familyName = el.familyNameInput.value.trim();
  const givenNames = el.givenNamesInput.value.trim();
  const fullName = `${givenNames} ${familyName}`.trim();
  const isFamily = state.attendanceMode === 'family';

  const familyMembersDetailed = isFamily
    ? Array.from(el.familyMembersBox.querySelectorAll('.member-card'))
        .map((r) => ({
          name: r.querySelector('[data-member-name]').value.trim(),
          role: r.querySelector('[data-member-role]').value,
          age: r.querySelector('[data-member-age]').value ? Number(r.querySelector('[data-member-age]').value) : null,
        }))
        .filter((m) => m.name)
    : [];

  const payload = {
    fullName,
    familyName,
    givenNames,
    role: el.roleSelect.value,
    age: el.ageInput.value ? Number(el.ageInput.value) : null,
    pin: el.pinInput.value.trim(),
    status: 'attending',
    totalAttending: isFamily ? state.familyCount : 1,
    familyMembers: familyMembersDetailed.map((m) => m.name),
    familyMembersDetailed,
    notes: el.notesInput.value.trim(),
  };

  const res = await fetch('/api/rsvp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...adminHeaders() },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    el.rsvpError.textContent = data.error || 'Fout bij opslaan / Could not save.';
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
    el.adminError.textContent = t().invalidPw;
    return;
  }
  state.adminPassword = pw;
  sessionStorage.setItem('koewarasan_admin_pw', pw);
  el.adminModal.close();
  await loadGuests();
});

el.lockAdminBtn.addEventListener('click', async () => {
  state.adminPassword = '';
  sessionStorage.removeItem('koewarasan_admin_pw');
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

populateRoleSelect();
applyLanguage();
loadGuests();
