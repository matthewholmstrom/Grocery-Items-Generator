// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
// Getting the form by its ID.
let updateFoodForm = document.getElementById('update-food-form-ajax');


updateFoodForm.addEventListener("submit", function (error) {
   
    
    error.preventDefault();

    
    let inputFoodsId = document.getElementById("mySelect");
    let inputName = document.getElementById("input-food-update");

    
    // Get the values from the form fields
    let FoodsIdValue = inputFoodsId.value;
    let NameValue = inputName.value;
    
   
    //JavaScript object that holds the data the we send to the backend.
    let data = {
        id: FoodsIdValue,
        name: NameValue
    }
    
    //Create the reqquest object
    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", "/put-food-ajax", true);
    xhttp.setRequestHeader("Content-type", "application/json");

  
    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

         
            updateRow(xhttp.response, FoodsIdValue);

        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }

    // Send the request and wait for the response
    xhttp.send(JSON.stringify(data));

})


function updateRow(data, foodID){
    let parsedData = JSON.parse(data);
    
    let table = document.getElementById("food-table");

    for (let i = 0, row; row = table.rows[i]; i++) {

       //iterate through rows
       //rows would be accessed using the "row" variable assigned in the for loop
       if (table.rows[i].getAttribute("data-value") == foodID) {

           //Used ChatGPT for help with updating rows in a table. Used the cells() method like in the ChatGPT prompt below.
           // https://chatgpt.com/share/692b524a-ac74-800b-b8a1-e18ae9bd6808
           let foodNameCell = row.cells[1];

           foodNameCell.innerHTML.parsedData.name;

       }
    }
}



