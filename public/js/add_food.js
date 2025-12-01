
// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let addFoodForm = document.getElementById('add-food-form-ajax');

// Adding an event listener which calls a function when the form is submitted.
addFoodForm.addEventListener("submit", function (error) {
    

    // Prevents the default behavior of form submission.
    error.preventDefault();


    let inputName = document.getElementById("input-name");
   

    let nameValue = inputName.value;
    
   
    // JavaScript object that holds the data the we send to the backend.
    let data = {
        name: nameValue

    }
    
    // Create a new XMLHttpRequest object
    var xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/add-food-ajax", true);
    xhttp.setRequestHeader("Content-type", "application/json");

    
    // If this is true then we have received a valid response.
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            
            // Adds a new row to the table.
            addRowToFoodsTable(xhttp.response);


            inputName.value = '';
           
        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }

    // Sends the request waits for the response object.
    xhttp.send(JSON.stringify(data));

})


// This function creates a new row based on a row in our database table and populates the table in our.hbs file with this row.
addRowToFoodsTable = (data) => {

    // Get current the table by its ID.
    let Table = document.getElementById("food-table");

    // Get the index of the row where we will enter a new row.
    let lastRowIndex = Table.rows.length;

     // This holds reference to the new row from the database query.
    let parsedData = JSON.parse(data);
    let newRow = parsedData[parsedData.length - 1]


    // Fills the cells in the new row with data
    let row = document.createElement("TR");
    let idCell = document.createElement("TD");
    let nameCell = document.createElement("TD");

    let deleteCell = document.createElement("TD");

   
    idCell.innerText = newRow.id;
    nameCell.innerText = newRow.name;
    
    deleteCell = document.createElement("button");
    deleteCell.innerHTML = "Delete";
    deleteCell.onclick = function(){
        deleteFood(newRow.id);
    };


    // Append the cells to the new row.
    row.appendChild(idCell);
    row.appendChild(nameCell);

    // This is sets a custom attribute so that the delete function can find this row for deletion.
    row.setAttribute('data-value', newRow.id);

    // Adds the row to the table.
    Table.appendChild(row);

    

    let selectMenu = document.getElementById("mySelect");
    let option = document.createElement("option");
    option.text = newRow.id;
    option.value = newRow.id;
    selectMenu.add(option);
    
}