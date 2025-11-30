// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let addProfileForm = document.getElementById('add-profile-form');

// Creating an event listener for the form.
addProfileForm.addEventListener("submit", function (error) {
    
    // Preventing the default form submission action.
    error.preventDefault();

      // Get form input tags by ID.
    let inputDietType = document.getElementById("input-diet_type-ajax");
    let inputAllergies = document.getElementById("input-allergies-ajax");
    let inputGoal = document.getElementById("input-goal-ajax");
    let inputUsers_Id = document.getElementById("input-users_id-ajax");
    

    // Get the values that were entered into the form.
    let dietTypeValue = inputDietType.value;
    let allergiesValue = inputAllergies.value;
    let goalValue = inputGoal.value;
    let users_IdValue = inputUsers_Id.value;

    //JavaScript object that holds the data the we send to the backend.
    let data = {
        diet_type: dietTypeValue,
        allergies: allergiesValue,
        goal: goalValue,
        users_id: users_IdValue
    }
    
    // Create an XMLHttpRequest
    var xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/api/profiles", true);
    xhttp.setRequestHeader("Content-type", "application/json");

  
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 201) {

            // Adds a new row to the table.
           // addRowToProfilesTable(xhttp.response);//


            inputDietType.value = '';
            inputAllergies.value = '';
            inputGoal.value = '';
            inputUsers_Id.value = '';

            window.location.href = '/dashboard';     /*used idea from ChatGPT below for redirecting to dashboard page after adding a profile */
        }                                            /*https://chatgpt.com/share/692b4195-1e9c-800b-ac3a-f4a0434829dd*/
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }

    // Send the request and wait for the response object.
    xhttp.send(JSON.stringify(data));

})


// This function creates a new row based on a row in our database table and populates the table in our.hbs file with this row.
addRowToProfilesTable = (data) => {

    // Get current the table by its ID.
    let Table = document.getElementById("profile-table");

    // Get the index where we should insert the new row.
    let newRowIndex = Table.rows.length;

    
    // This holds reference to the new row from the database query.
    let parsedData = JSON.parse(data);
    let newRow = parsedData[parsedData.length - 1]

    // Create rows and cells
    let row = document.createElement("TR");
    let dietTypeCell = document.createElement("TD");
    let allergiesCell = document.createElement("TD");
    let goalCell = document.createElement("TD");
    let userIdCell = document.createElement("TD");
    let idCell = document.createElement("TD");

    let deleteCell = document.createElement("TD");


    // Fill the cells with correct data
    dietTypeCell.innerText = newRow.diet_type;
    allergiesCell.innerText = newRow.allergies;
    goalCell.innerText = newRow.goal;
    userIdCell.innerText = newRow.users_id;
    idCell.innerText = newRow.id;
    
    deleteCell = document.createElement("button");
    deleteCell.innerHTML = "Delete";
    deleteCell.onclick = function(){
        deleteProfile(newRow.id);
    };


    // Append the cells to the row 
    row.appendChild(dietTypeCell);
    row.appendChild(allergiesCell);
    row.appendChild(goalCell);
    row.appendChild(userIdCell);
    row.appendChild(idCell);
    row.appendChild(deleteCell);
    
    // Add a custom row attribute so the deleteRow function can find a newly added row
    row.setAttribute('data-value', newRow.id);

    // Add the row to the table
   Table.appendChild(row);

    let selectMenu = document.getElementById("mySelect");
    let option = document.createElement("option");
    option.text = newRow.id;
    option.value = newRow.id;
    selectMenu.add(option);
 
}