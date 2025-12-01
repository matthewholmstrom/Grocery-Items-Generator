// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let addListForm = document.getElementById('add-grocery-form');

// Adding an event listener which calls a function when the form is submitted.
addListForm.addEventListener("submit", function (error) {
    
     // Prevents the default behavior of form submission.
    error.preventDefault();

    
    // Get form input tags by ID.
    let inputTitle = document.getElementById("input-title-ajax");
    let inputUsersId = document.getElementById("input-users_id-ajax");

    let titleValue = inputTitle.value;
    let usersIdValue = inputUsersId.value;
 

    // JavaScript object that holds the data the we send to the backend.
    let data = {
        title: titleValue,
        users_id: usersIdValue
       
    }
    

    var xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/api/grocery-lists", true);
    xhttp.setRequestHeader("Content-type", "application/json");

   
    // If this is true then we have received a valid response.
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

   
            addRowToListTable(xhttp.response);

            
            // Clears the form's input fields
            inputTitle.value = '';
            inputUsersId.value = ''
        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }


    xhttp.send(JSON.stringify(data));

})

addRowToListTable = (data) => {

    
    let currentTable = document.getElementById("grocery-table");

    
    
    // Get the index of the row where we will enter a new row.
    let lastRowIndex = currentTable.rows.length;

   
    let parsedData = JSON.parse(data);
    let newRow = parsedData[parsedData.length - 1]

 
    let row = document.createElement("TR");
    let idCell = document.createElement("TD");
    let titleCell = document.createElement("TD");
    let users_idCell = document.createElement("TD");

    let deleteCell = document.createElement("TD");

  
    idCell.innerText = newRow.id;
    titleCell.innerText = newRow.title;
    users_idCell.innerText = newRow.users_id;
 
    
    deleteCell = document.createElement("button");
    deleteCell.innerHTML = "Delete";
    deleteCell.onclick = function(){
        deleteList(newRow.id);
    };

    // Fills the cells in the new row with data
    row.appendChild(idCell);
    row.appendChild(titleCell);
    row.appendChild(users_idCell);
    row.appendChild(deleteCell);
    
   
    row.setAttribute('data-value', newRow.id);
    

    // Adds the row to the table.
    currentTable.appendChild(row);

   
    let selectMenu = document.getElementById("mySelect");
    let option = document.createElement("option");
    option.text = newRow.title
    option.value = newRow.id;
    selectMenu.add(option);
  
}