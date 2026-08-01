const userList = document.getElementById('user-list');
const summary = document.getElementById('summary');

async function loadUsers() {
  const response = await fetch('/api/users');
  const users = await response.json();

  renderUsers(users);
  renderSummary(users);
}

function renderSummary(users) {
  const availableCount = users.filter(user => user.available).length;
  summary.textContent = `${availableCount} of ${users.length} available`;
}

function renderUsers(users) {
  userList.innerHTML = '';

  users.forEach(user => {
    const item = document.createElement('li');
    item.className = `user-item ${user.available ? 'is-available' : 'is-away'}`;

    item.innerHTML = `
      <div class="user-meta">
        <div class="avatar">${user.name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()}</div>
        <div>
          <div class="user-name">${user.name}</div>
          <div class="user-email">${user.email}</div>
        </div>
      </div>
      <div class="user-meta">
        <span class="status-pill ${user.available ? 'available' : 'away'}">${user.available ? 'Available' : 'Away'}</span>
        <label class="switch">
          <input type="checkbox" ${user.available ? 'checked' : ''} data-user-id="${user.id}" />
        </label>
      </div>
    `;

    userList.appendChild(item);
  });

  userList.querySelectorAll('input[type="checkbox"]').forEach(toggle => {
    toggle.addEventListener('change', async event => {
      const userId = event.target.dataset.userId;
      const isAvailable = event.target.checked;

      const response = await fetch(`/api/users/${userId}/availability`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ available: isAvailable })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        const listItem = event.target.closest('.user-item');
        listItem.classList.toggle('is-available', updatedUser.available);
        listItem.classList.toggle('is-away', !updatedUser.available);
        listItem.querySelector('.status-pill').textContent = updatedUser.available ? 'Available' : 'Away';
        listItem.querySelector('.status-pill').className = `status-pill ${updatedUser.available ? 'available' : 'away'}`;
        renderSummary(await fetch('/api/users').then(res => res.json()));
      }
    });
  });
}

loadUsers();
