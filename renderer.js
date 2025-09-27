async function refreshItems() {
  const items = await window.api.getItems();
  const tbody = document.querySelector('#items-table tbody');
  tbody.innerHTML = '';
  items.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>${item.price.toFixed(2)}</td>
      <td>
        <button class="btn btn-sm btn-warning edit-btn" data-id="${item.id}">Edit</button>
        <button class="btn btn-sm btn-danger delete-btn" data-id="${item.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = e.target.getAttribute('data-id');
      const item = items.find(i => i.id === parseInt(id));
      document.getElementById('item-id').value = item.id;
      document.getElementById('item-name').value = item.name;
      document.getElementById('item-quantity').value = item.quantity;
      document.getElementById('item-price').value = item.price;
    };
  });
  
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.onclick = async (e) => {
      const id = e.target.getAttribute('data-id');
      await window.api.deleteItem(parseInt(id));
      refreshItems();
    };
  });
}

document.getElementById('item-form').onsubmit = async (e) => {
  e.preventDefault();
  const id = document.getElementById('item-id').value;
  const item = {
    name: document.getElementById('item-name').value,
    quantity: parseInt(document.getElementById('item-quantity').value),
    price: parseFloat(document.getElementById('item-price').value)
  };
  
  if (id) {
    item.id = parseInt(id);
    await window.api.updateItem(item);
  } else {
    await window.api.addItem(item);
  }
  e.target.reset();
  document.getElementById('item-id').value = '';
  refreshItems();
};

document.getElementById('cancel-btn').onclick = (e) => {
  document.getElementById('item-id').value = '';
  document.getElementById('item-form').reset();
};

refreshItems();