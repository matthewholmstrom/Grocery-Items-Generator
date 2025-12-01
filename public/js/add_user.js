// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let addUserForm = document.getElementById('add-user-form-ajax');

// Adding an event listener which calls a function when the form is submitted.
addUserForm.addEventListener("submit", function (error) {
    
    // Prevents the default behavior of form submission.
    error.preventDefault();

    // Get form input tags by ID.
    let inputUserName = document.getElementById("input-username");
    let inputPassword = document.getElementById("input-password");
    let inputEmail= document.getElementById("input-email");
    let inputFirstName = document.getElementById("input-first_name");
    let inputLastName = document.getElementById("input-last_name");
 

    // Get the values that the user entered into the form.
    let firstNameValue = inputFirstName.value;
    let lastNameValue = inputLastName.value;
    let usernameValue = inputUserName.value;
    let passwordValue = inputPassword.value;
    let emailValue = inputEmail.value;

    // JavaScript object that holds the data the we send to the backend.
    let data = {
        username: usernameValue,
        password: passwordValue,
        email: emailValue,
        first_name: firstNameValue,
        last_name: lastNameValue
    }
    
    // Create a new XMLHttpRequest object
    var xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/api/users", true);
    xhttp.setRequestHeader("Content-type", "application/json");

    // If this is true then we have received a valid response.
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {


        let response = JSON.parse(xhttp.responseText);

        // Converts the object received from backend into an array
        let dataForTable = JSON.stringify([response.user]);

        // Add new row to table
        // addRowToUserTable(dataForTable);//E

            // Clears the form's input fields
            inputFirstName.value = '';
            inputLastName.value = '';
            inputUserName.value = '';
            inputPassword.value = '';
            inputEmail.value = '';

            // If the user was added into the users table, redirect to the dashboard page.
            if (response.direct) {                 /*used ChatGPT with redirecting to profiles page after adding a user */
        window.location.href = response.direct;    /*https://chatgpt.com/share/692b4195-1e9c-800b-ac3a-f4a0434829dd*/
    }
        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("An error was triggered because of the input.")
        }
    }

    // Sends the request waits for the response object.
    xhttp.send(JSON.stringify(data));

})


// This function creates a new row based on a row in our database table and populates the table in our.hbs file with this row.
addRowToUserTable = (data) => {

    // Get current the table by its ID.
    let Table = document.getElementById("user-table");

    // Get the index of the row where we will enter a new row.
    let lastRowIndex = Table.rows.length;

    // This holds reference to the new row from the database query.
    let parsedData = JSON.parse(data);
    let newRow = parsedData[parsedData.length - 1]

    
    let row = document.createElement("TR");
    let idCell = document.createElement("TD");
    let firstNameCell = document.createElement("TD");
    let lastNameCell = document.createElement("TD");
    let userNameCell = document.createElement("TD");
    let emailCell = document.createElement("TD");
    let passwordCell = document.createElement("TD");
    let deleteCell = document.createElement("TD");

    // Fills the cells in the new row with data
    idCell.innerText = newRow.id;
    firstNameCell.innerText = newRow.first_name;
    lastNameCell.innerText = newRow.last_name;
    userNameCell.innerText = newRow.username;
    passwordCell.innerText = newRow.password;
    emailCell.innerText = newRow.email;
    
    deleteCell = document.createElement("button");
    deleteCell.innerHTML = "Delete";
    deleteCell.onclick = function(){
        deleteUser(newRow.id);
    };


    // Append the cells to the new row.
    row.appendChild(idCell);
    row.appendChild(userNameCell);
    row.appendChild(passwordCell);
    row.appendChild(emailCell);
    row.appendChild(firstNameCell);
    row.appendChild(lastNameCell);
    row.appendChild(deleteCell);

    
    // This is sets a custom attribute so that the delete function can find this row for deletion.
    row.setAttribute('data-value', newRow.id);

    // Adds the row to the table.
    Table.appendChild(row);

}