// Getting the form by its ID.
let updateProfileForm = document.getElementById('update-profile-form-ajax');


updateProfileForm.addEventListener("submit", function (error) {
   
   
    error.preventDefault();

    
    let inputUsersId = document.getElementById("mySelect");
    let inputDietType = document.getElementById("input-diet_type-update");
    let inputAllergies = document.getElementById("input-allergies-update");
    let inputGoal = document.getElementById("input-goal-update");
   

    // Get the values from the form fields
    let UsersIdValue = inputUsersId.value;
    let DietTypeVaule = inputDietType.value;
    let allergiesValue = inputAllergies.value
    let goalValue = inputGoal.value



    //JavaScript object that holds the data the we send to the backend.
    let data = {
        diet_type: DietTypeVaule,
        allergies: allergiesValue,
        goal: goalValue,
        users_id: UsersIdValue
    }
    
    
    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", "/put-profile-ajax", true);
    xhttp.setRequestHeader("Content-type", "application/json");

   
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            
            updateRow(xhttp.response, UsersIdValue);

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
       //iterate through rows
       //rows would be accessed using the "row" variable assigned in the for loop
       if (table.rows[i].getAttribute("data-value") == profileID) {

            // Get the location of the row where we found the matching profile id.
            let updateRowIndex = table.getElementsByTagName("tr")[i];

            // Get td of user id
            let td = updateRowIndex.getElementsByTagName("td")[3];

            // Reassign user id to our value we updated to
            td.innerHTML = parsedData[0].id; 
       }
    }
}