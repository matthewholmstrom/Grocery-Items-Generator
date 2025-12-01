
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
function deleteProfile(profileID) {

    // JavaScript object that holds the data the we send to the backend.
    let data = {
        id: profileID
    };
    

    var xhttp = new XMLHttpRequest();
    xhttp.open("DELETE", `/api/profiles/${profileID}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

    
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 204) {

            // Add the new data to the table
            deleteRow(profileID);
        }
        else if (xhttp.readyState == 4 && xhttp.status != 204) {
            console.log("An error was triggered because of the input.")
        }
    }
    // Send request and wait for the response object.
    xhttp.send(JSON.stringify(data));
}

function deleteRow(profileID){

    let table = document.getElementById("profile-table");
    for (let i = 0, row; row = table.rows[i]; i++) {
       //iterate through rows
       //and delete the row with the matching ID.
       if (table.rows[i].getAttribute("data-value") == profileID) {
            table.deleteRow(i);
            deleteDropDownMenu(profileID);
            break;
       }
    }
}


function deleteDropDownMenu(profileID){
  let selectMenu = document.getElementById("mySelect");
  for (let i = 0; i < selectMenu.length; i++){
    if (Number(selectMenu.options[i].value) === Number(profileID)){
      selectMenu[i].remove();
      break;
    } 

  }
}