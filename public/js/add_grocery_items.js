// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let addItemsForm = document.getElementById('add-items-form');

// Adding an event listener which calls a function when the form is submitted.
addItemsForm.addEventListener("submit", function (error) {
    
    // Prevents the default behavior of form submission.
    error.preventDefault();

    // Get form input tags by ID.
    let inputItemName = document.getElementById("input-item_name-ajax");
    let inputQuantity = document.getElementById("input-quantity-ajax");
    let inputIsChecked= document.getElementById("input-is_checked-ajax");
    let inputGroceryListsId = document.getElementById("input-grocery_lists_id-ajax");
    let inputFoodsId = document.getElementById("input-foods_id-ajax");


    // Get the values that the user entered into the form.
    let itemNameValue = inputItemName.value;              /* Used ChatGPT in lines below. It told me that I needed to convert these values to be able to add a grocery item using a form with a checkbox form field */
    let quantityValue = parseInt(inputQuantity.value);    /*https://chatgpt.com/share/692b4dea-6540-800b-89d3-2e89995d979e */
    let isCheckedValue = inputIsChecked.checked ? 1 : 0;  /*https://chatgpt.com/share/692b4dea-6540-800b-89d3-2e89995d979e */
    let groceryListsIdValue = inputGroceryListsId.value;
    let foodsIdValue = inputFoodsId.value;


    // JavaScript object that holds the data the we send to the backend.
    let data = {
        item_name: itemNameValue,
        quantity: quantityValue,
        is_checked: isCheckedValue,
        grocery_lists_id: groceryListsIdValue,
        foods_id: foodsIdValue
    }
   

    // Create a new XMLHttpRequest object
    var xhttp = new XMLHttpRequest();
    xhttp.open("POST", "/api/grocery-list-items", true);
    xhttp.setRequestHeader("Content-type", "application/json");


    // If this is true then we have received a valid response.
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {


             // Adds a new row to the table.
            addRowToItemsTable(xhttp.response);


            // Clears the form's input fields
            inputItemName.value = '';
            inputQuantity.value = '';
            inputIsChecked.value = '';
            inputGroceryListsId.value = '';
            inputFoodsId.value = '';
        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }


    // Sends the request waits for the response object.
    xhttp.send(JSON.stringify(data));

})



// This function creates a new row based on a row in our database table and populates the table in our.hbs file with this row.
addRowToItemsTable = (data) => {

    console.log(data)

    // Get current the table by its ID.
    let Table = document.getElementById("items-table");


    // Get the index of the row where we will enter a new row.
    let newRowIndex = Table.rows.length;


    // This holds reference to the new row from the database query.
    let parsedData = JSON.parse(data);
    let newRow = parsedData[parsedData.length - 1]


    let row = document.createElement("TR");
    let idCell = document.createElement("TD");
    let itemNameCell = document.createElement("TD");
    let quantityCell = document.createElement("TD");
    let isCheckedCell = document.createElement("TD");
    let groceryListsIdCell = document.createElement("TD");
    let foodsIdCell = document.createElement("TD");

    

    // Fills the cells in the new row with data
    idCell.innerText = newRow.id;
    itemNameCell.innerText = newRow.item_name;
    quantityCell.innerText = newRow.quantity;
    isCheckedCell.innerText = newRow.is_checked;
    groceryListsIdCell.innerText = newRow.grocery_lists_id;
    foodsIdCell.innerText = newRow.foods_id;


    deleteCell = document.createElement("button");
    deleteCell.innerHTML = "Delete";
    deleteCell.onclick = function(){
        deleteItem(newRow.id);
    };



    // Append the cells to the new row.
    row.appendChild(idCell);
    row.appendChild(itemNameCell);
    row.appendChild(quantityCell);
    row.appendChild(isCheckedCell);
    row.appendChild(groceryListsIdCell);
    row.appendChild(foodsIdCell);
    
    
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