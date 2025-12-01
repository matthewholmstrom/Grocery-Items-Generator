// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let updateProfileForm = document.getElementById('update-profile-form-ajax');


updateProfileForm.addEventListener("submit", function (error) {
   
   
    error.preventDefault();

    
    let inputProfileId = document.getElementById("mySelect");
    let inputDietType = document.getElementById("input-diet_type-update");
    let inputAllergies = document.getElementById("input-allergies-update");
    let inputGoal = document.getElementById("input-goal-update");
    let inputUsersId = document.getElementById("input-users_id-update");
   

    // Get the values from the form fields
    let ProfileIdValue = inputProfileId.value;
    let DietTypeVaule = inputDietType.value;
    let AllergiesValue = inputAllergies.value;
    let GoalValue = inputGoal.value;
    let UsersIdValue = inputUsersId.value;



    //JavaScript object that holds the data the we send to the backend.
    let data = {
        diet_type: DietTypeVaule,
        allergies: AllergiesValue,
        goal: GoalValue,
        users_id: UsersIdValue,
        id: ProfileIdValue
    }
    
    
    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", `/api/profiles/${ProfileIdValue}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

   
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            
            updateRow(xhttp.response, ProfileIdValue);

        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }

    // Send the request and wait for the response
    xhttp.send(JSON.stringify(data));

})


function updateRow(data, profileID){
    let parsedData = JSON.parse(data);
    
    let table = document.getElementById("profile-table");

    for (let i = 0, row; row = table.rows[i]; i++) {
       
       if (table.rows[i].getAttribute("data-value") == profileID) {

            //Getting row cells that correspond to our database columns.
            //Used ChatGPT for help with updating rows in a table. Used the cells() method like in the ChatGPT prompt below.
            // https://chatgpt.com/share/692b524a-ac74-800b-b8a1-e18ae9bd6808
            let dietTypeCell = row.cells[0]; 
            let allergiesCell = row.cells[1];
            let goalCell = row.cells[2]; 
            let usersIdCell = row.cells[3]; 

            //Filling the cells with the correct data.
            dietTypeCell.innerHTML = parsedData.diet_type;
            allergiesCell.innerHTML = parsedData.allergies;
            goalCell.innerHTML = parsedData.goal;
            usersIdCell.innerHTML = parsedData.users_id;
       }
    }
}








