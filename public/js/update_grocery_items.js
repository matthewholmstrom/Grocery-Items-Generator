// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let updateItemForm = document.getElementById('update-items-form-ajax');


updateItemForm.addEventListener("submit", function (error) {
   
    
    error.preventDefault();

   
    let inputItemsId = document.getElementById("mySelect");
    let inputItemName = document.getElementById("input-item_name-update");
    let inputQuantity = document.getElementById("input-quantity-update");
    let inputIsChecked = document.getElementById("input-is_checked-update");
    let inputListId = document.getElementById("input-grocery_lists_id-update");
    let inputFoodsId = document.getElementById("input-foods_id-update");


    // Get the values from the form fields
    let itemsIdValue = inputItemsId.value;
    let itemsNameValue = inputItemName.value;           /* Used ChatGPT in lines below. It told me that I needed to convert these values to be able to add a grocery item using a form with a checkbox form field */
    let quantityValue = parseInt(inputQuantity.value);  /*https://chatgpt.com/share/692b4dea-6540-800b-89d3-2e89995d979e */
    let isCheckedValue = inputIsChecked.checked ? 1 : 0;   /*https://chatgpt.com/share/692b4dea-6540-800b-89d3-2e89995d979e */
    let listIdValue = inputListId.value; 
    let foodsIdValue = inputFoodsId.value;


    //JavaScript object that holds the data the we send to the backend.
    let data = {

        items_id: itemsIdValue,
        item_name: itemsNameValue,
        quantity: quantityValue,
        is_checked: isCheckedValue,
        grocery_lists_id: listIdValue,
        foods_id: foodsIdValue
    }
    

    //Create the reqquest object
    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", `/api/grocery-list-items/${itemsIdValue}`, true);
    xhttp.setRequestHeader("Content-type", "application/json");

  
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            
            updateRow(xhttp.response, itemsIdValue);

        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }


    // Send the request and wait for the response
    xhttp.send(JSON.stringify(data));

})


function updateRow(data, itemID){
    let parsedData = JSON.parse(data);

    
    let table = document.getElementById("items-table");
    
    //iterate through rows
    //rows would be accessed using the "row" variable assigned in the for loop
    for (let i = 0, row; row = table.rows[i]; i++) {
      

       if (table.rows[i].getAttribute("data-value") == itemID) {
 
            //Used ChatGPT for help with updating rows in a table. Used the cells() method like in the ChatGPT prompt below.
            // https://chatgpt.com/share/692b524a-ac74-800b-b8a1-e18ae9bd6808
            let itemsNameCell = row.cells[1];
            let quantityCell = row.cells[2];
            let isCheckedCell = row.cells[3];
            let listIdCell = row.cells[4];
            let foodsIdCell = row.cells[5];

            
            itemsNameCell.innerHTML = parsedData.item_name;
            quantityCell.innerHTML = parsedData.quantity;
            isCheckedCell.innerHTML = parsedData.is_checked;
            listIdCell.innerHTML = parsedData.grocery_lists_id;
            foodsIdCell.innerHTML = parsedData.foods_id;
          
       }
    }
}
