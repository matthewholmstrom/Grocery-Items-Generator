
// Getting the form by its ID.
let updateListForm = document.getElementById('update-grocery-form-ajax');


updateListForm.addEventListener("submit", function (error) {
   
   
    error.preventDefault();

  
    let inputListId = document.getElementById("mySelect");
    let inputTitle = document.getElementById("input-title-update");
    let inputUsersId = document.getElementById("input-users_id-update");

    
    // Get the values from the form fields
    let listIDValue = inputListId.value;
    let TitleValue = inputTitle.value;
    let UsersIdValue = inputUsersId.value;
    
    

    //JavaScript object that holds the data the we send to the backend.
    let data = {

        id: listIDValue,
        title: TitleValue,
        users_id: UsersIdValue,
    }
    
   

    var xhttp = new XMLHttpRequest();
    xhttp.open("PUT", "/put-grocery-ajax", true);
    xhttp.setRequestHeader("Content-type", "application/json");

   

    xhttp.onreadystatechange = () => {
        if (xhttp.readyState == 4 && xhttp.status == 200) {

            

            updateRow(xhttp.response, listIDValue);

        }
        else if (xhttp.readyState == 4 && xhttp.status != 200) {
            console.log("There was an error with the input.")
        }
    }

    // Send the request and wait for the response
    xhttp.send(JSON.stringify(data));

})


function updateRow(data, listID){
    let parsedData = JSON.parse(data);
    console.log(parsedData);

    let table = document.getElementById("grocery-table");

    for (let i = 0, row; row = table.rows[i]; i++) {
    
        //iterate through rows
       //rows would be accessed using the "row" variable assigned in the for loop
       if (table.rows[i].getAttribute("data-value") == listID) {

            
            // Get the location of the row where we found the matching list id.
            let updateRowIndex = table.getElementsByTagName("tr")[i];

            let td = updateRowIndex.getElementsByTagName("td")[2];

            td.innerHTML = parsedData[0].id; 
       }
    }
}