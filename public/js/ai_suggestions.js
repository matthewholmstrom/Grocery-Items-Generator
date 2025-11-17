document.addEventListener('DOMContentLoaded', () => {
    const suggestionsButton = document.getElementById('suggestions_button');
    const userIdInput = document.getElementById('user_id_input');
  
    suggestionsButton.addEventListener('click', async (event) => {
      event.preventDefault();
  
      const usersId = userIdInput.value.trim();
      if (!usersId) {
        alert('Enter a valid User ID');
        return;
      }
  
      try {
        const response = await fetch(`/ai-suggestions/${usersId}`);
        if (!response.ok) throw new Error('Could not fetch the suggestions');
  
        const data = await response.json();
        // data = { users_id, profile, grocery_list: [...] }
  
        // ---- Profile info ----
        const dietTypeEl = document.getElementById('diet_type');
        const allergiesEl = document.getElementById('allergies');
        const goalEl = document.getElementById('goal');
  
        dietTypeEl.textContent = data.profile?.diet_type || '';
        allergiesEl.textContent = data.profile?.allergies || '';
        goalEl.textContent = data.profile?.goal || '';
  
        // ---- Grocery list ----
        const mealsGroup = document.getElementById('base_meals');
        mealsGroup.innerHTML = '';
  
        const groceryList = data.grocery_list || [];
  
        if (!Array.isArray(groceryList) || groceryList.length === 0) {
          mealsGroup.textContent = 'No grocery items returned.';
          return;
        }
  
        const list = document.createElement('ul');
  
        groceryList.forEach((item) => {
          const li = document.createElement('li');
  
          const name = item.name || 'Item';
          const qty = item.qty ? ` – ${item.qty}` : '';
          const notes = item.notes ? ` (${item.notes})` : '';
  
          li.textContent = `${name}${qty}${notes}`;
          list.appendChild(li);
        });
  
        mealsGroup.appendChild(list);
      } catch (error) {
        console.error(error);
        document.getElementById('base_meals').textContent =
          'Error: could not load suggestions';
      }
    });
  });
  