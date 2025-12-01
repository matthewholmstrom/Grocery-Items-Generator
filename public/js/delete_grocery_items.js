
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
function deleteItem(itemID) {
   

    // JavaScript object that holds the data the we send to the backend.
    let data = {
        id: itemID
    };
    
  
    var xhttp = new XMLHttpRequest();
    xhttp.open("DELETE", `/api/grocery-list-items/${itemID}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

   
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 204) {

         
            // Delete row from the table.
            deleteRow(itemID);
        }
        else if (xhttp.readyState == 4 && xhttp.status != 204) {
            console.log("There was an error with the input.")
        }
    }

    
    // Send request and wait for the response object.
    xhttp.send(JSON.stringify(data));
}

function deleteRow(itemID){

    let table = document.getElementById("items-table");

    
    //iterate through rows
    //and delete the row with the matching ID.
    for (let i = 0, row; row = table.rows[i]; i++) {
       

       if (table.rows[i].getAttribute("data-value") == itemID) {
            table.deleteRow(i);
            deleteDropDownMenu(itemID);
            break;
       }
    }
}


function deleteDropDownMenu(itemID){
  let selectMenu = document.getElementById("mySelect");
  for (let i = 0; i < selectMenu.length; i++){
    if (Number(selectMenu.options[i].value) === Number(itemID)){
      selectMenu[i].remove();
      break;
    } 

  }
}