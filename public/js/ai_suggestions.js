document.addEventListener('DOMContentLoaded', async () => {

  
  //Get suggestions_button from ai_suggestions.hbs
  const suggestionsButton = document.getElementById('suggestions_button');
  const userIdInput = document.getElementById('user_id_input');

    suggestionsButton.addEventListener('click', async () => {
        event.preventDefault(); 
        const usersId = userIdInput.value.trim();
        if (!usersId) {
            throw Error('Enter a Valid User ID');
        }


    try {
        const response = await fetch(`/ai-suggestions/${usersId}`);
        if (!response.ok) throw Error('Could not fetch the suggestions');


        //Store the respons object in a constant
        const safeMeals = await response.json();

        
       //Get elements by ID from ai_suggestions.hbs
        dietType = document.getElementById('diet_type')
        allergies = document.getElementById('allergies')
        goal = document.getElementById('goal')

        dietType.innerHTML = safeMeals.profile.diet_type;
        allergies.innerHTML = safeMeals.profile.allergies;
        goal.innerHTML = safeMeals.profile.goal;


        // Display the suggested meals
        const mealsGroup = document.getElementById('base_meals');
        mealsGroup.innerHTML = '';

        //Iterate through all the meals
        safeMeals.grocery_suggestions.forEach(suggestion => {
            const mealSection = document.createElement('section');
           
            const nameOfMeal = document.createElement('h2');
            nameOfMeal.innerHTML = suggestion.meal_name;

            const why = document.createElement('p');
            why.innerHTML = suggestion.why_it_fits_goal;

            const itemList = document.createElement('ul');

            //Iterate through all the ingredients.
            suggestion.grocery_items.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = item;
                itemList.appendChild(li);
            });

            mealSection.appendChild(nameOfMeal);
            mealSection.appendChild(why);
            mealSection.appendChild(itemList);

            mealsGroup.appendChild(mealSection);
        });

        //Error handling
    } catch (error) {
        console.error(error);
        document.getElementById('base_meals').textContent = 'Error: could not load suggestions';
    }
})})