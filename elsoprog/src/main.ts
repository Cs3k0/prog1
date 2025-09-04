import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import type ApiUser from './Userinfo.ts'

async function fetchUsers() {
  const usersDiv = document.getElementById('users');
  if (!usersDiv) return;

  try {
    const response = await fetch('https://retoolapi.dev/0KFbEl/data');
    const users: ApiUser[] = await response.json();

    // Reference date: 2025-09-20 (months are 0-based, so 8 = September)
    const maidate = Date.now();

    usersDiv.innerHTML = `
      <h2 class="mt-4">Users</h2>
      <table class="table table-striped table-bordered">
        <thead class="table-dark">
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Location</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${users.map(user => {
            let isDefined = true;
            let dateAsString = '';
            if (!user.date) {
              isDefined = false;
            } else {
              dateAsString = new Date(user.date).toLocaleDateString()
            }
            const tdStyle = isDefined ? '' : 'background-color: red; color: white;';
            return `
              <tr>
                <td>${user.name}</td>
                <td>${user.age}</td>
                <td>${user.location}</td>
                <td style="${tdStyle}">${dateAsString}</td>
                <td>
                  <button class="btn btn-danger btn-sm delete-row">Delete</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;

    // Add event listeners to delete buttons
    usersDiv.querySelectorAll('.delete-row').forEach(button => {
      button.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const row = target.closest('tr');
        if (row) row.remove();
      });
    });

  } catch (error) {
    usersDiv.innerHTML = `<p style="color:red;">Failed to load users</p>`;
  }


  const addButton = document.getElementById('addUser');
  if (addButton) {
    addButton.onclick = async () => {
      const nameInput = document.getElementById("name") as HTMLInputElement;
      const ageInput = document.getElementById("age") as HTMLInputElement;
      const dateInput = document.getElementById("date") as HTMLInputElement;
      const locationInput = document.getElementById("location") as HTMLInputElement;

      const Name = nameInput.value;
      const Age = Number(ageInput.value);
      const DateVal = dateInput.value;
      const Location = locationInput.value;

      const response = await fetch("https://retoolapi.dev/0KFbEl/data", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: Name,
          age: Age,
          date: DateVal,
          location: Location,
        })
      });

      if (!response.ok) {
        alert("Hiba");
        return;
      }
      await fetchUsers(); 
    };
  }
}

fetchUsers();