
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
function deleteFood(foodID) {
    
    // JavaScript object that holds the data the we send to the backend.
    let data = {
        id: foodID
    };
    
  
    var xhttp = new XMLHttpRequest();
    xhttp.open("DELETE", "/delete-food-ajax", true);
    xhttp.setRequestHeader("Content-type", "application/json");

 
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 204) {

            // Delete row from the table.
            deleteRow(foodID);
        }
        else if (xhttp.readyState == 4 && xhttp.status != 204) {
            console.log("There was an error with the input.")
        }
    }
    
    // Send request and wait for the response object.
    xhttp.send(JSON.stringify(data));
}

function deleteRow(foodID){

    let table = document.getElementById("food-table");

    //iterate through rows
    //and delete the row with the matching ID.
    for (let i = 0, row; row = table.rows[i]; i++) {
      
       if (table.rows[i].getAttribute("data-value") == foodID) {
            table.deleteRow(i);
            deleteDropDownMenu(foodID);
            break;
       }
    }
}


function deleteDropDownMenu(foodID){
  let selectMenu = document.getElementById("mySelect");
  for (let i = 0; i < selectMenu.length; i++){
    if (Number(selectMenu.options[i].value) === Number(foodID)){
      selectMenu[i].remove();
      break;
    } 

  }
}