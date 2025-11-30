
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
function deleteList(listID) {
    
    // JavaScript object that holds the data the we send to the backend.
    let data = {
        id: listID
    };
    
   
    var xhttp = new XMLHttpRequest();
    xhttp.open("DELETE", `/api/grocery-lists/${listID}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

    

    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 204) {

        
            // Delete row from the table.
            deleteRow(listID);
        }
        else if (xhttp.readyState == 4 && xhttp.status != 204) {
            console.log("There was an error with the input.")
        }
    }
    
    // Send request and wait for the response object.
    xhttp.send(JSON.stringify(data));
}

function deleteRow(listID){

    let table = document.getElementById("grocery-table");
    for (let i = 0, row; row = table.rows[i]; i++) {

       //iterate through rows
       //and delete the row with the matching ID.
       if (table.rows[i].getAttribute("data-value") == listID) {
            table.deleteRow(i);
            deleteDropDownMenu(listID);
            break;
       }
    }
}


function deleteDropDownMenu(listID){
  let selectMenu = document.getElementById("mySelect");
  for (let i = 0; i < selectMenu.length; i++){
    if (Number(selectMenu.options[i].value) === Number(listID)){
      selectMenu[i].remove();
      break;
    } 

  }
}