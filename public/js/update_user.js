
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let updateUserForm = document.getElementById('update-user-form-ajax');

// Modify the objects we need
updateUserForm.addEventListener("submit", function (error) {
   
    // Prevent the form from submitting
    error.preventDefault();


    let inputUserId = document.getElementById("mySelect");
    let inputUsername = document.getElementById("input-username-update");
    let inputPassword = document.getElementById("input-password-update");
    let inputEmail = document.getElementById("input-email-update");
    let inputFirstName = document.getElementById("input-first_name-update");
    let inputLastName = document.getElementById("input-last_name-update");
   

    // Get the values from the form fields
    let UserIdValue = inputUserId.value;
    let UsernameValue = inputUsername.value;
    let PasswordValue = inputPassword.value;
    let EmailValue = inputEmail.value;
    let FirstNameValue = inputFirstName.value;
    let LastNameValue = inputLastName.value;
   

     //JavaScript object that holds the data the we send to the backend.
    let data = {

        id: UserIdValue,
        username: UsernameValue,
        password: PasswordValue,
        email: EmailValue,
        first_name: FirstNameValue,
        last_name: LastNameValue
        
    }
    
   
    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", `/api/users/${UserIdValue}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

  
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            
            updateRow(xhttp.response, UserIdValue);

        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an input error.")
        }
    }

    // Send the request and wait for the response
    xhttp.send(JSON.stringify(data));

})


function updateRow(data, userID){
    let parsedData = JSON.parse(data);
    
    let table = document.getElementById("user-table");

    for (let i = 0, row; row = table.rows[i]; i++) {
       

       if (table.rows[i].getAttribute("data-value") == userID) {

            //Getting row cells that correspond to our database columns.
            //Used ChatGPT for help with updating rows in a table. Used the cells() method like in the ChatGPT prompt below.
            // https://chatgpt.com/share/692b524a-ac74-800b-b8a1-e18ae9bd6808
            let usernameCell = row.cells[1];
            let passwordCell = row.cells[2];
            let emailCell = row.cells[3];
            let first_nameCell = row.cells[4];
            let last_nameCell = row.cells[5];

            
            //Filling the cells with the correct data.
            usernameCell.innerHTML = parsedData.username;
            passwordCell.innerHTML = parsedData.password;
            emailCell.innerHTML = parsedData.email;
            first_nameCell.innerHTML = parsedData.first_name;
            last_nameCell.innerHTML = parsedData.last_name;
          
    }
}}