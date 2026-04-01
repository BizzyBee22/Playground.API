const API_URL = "https://localhost:7233/api/products";

// GET users
async function getUsers() {
  const res = await fetch(API_URL);
  const data = await res.json();

  const list = document.getElementById("users");
  list.innerHTML = "";

  data.forEach(user => {
  const li = document.createElement("li");
  li.innerHTML = `
    <strong>NAME:</strong> ${user.name}<br>
    <strong>EMAIL:</strong> ${user.email}<br>
    <strong>AGE:</strong> ${user.age}<br><br>
  `;
  list.appendChild(li);
});

}

// POST user
async function addUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = parseInt(document.getElementById("age").value);

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, age })
  });

  getUsers(); // refresh list
}

// Load users on page load
getUsers();
