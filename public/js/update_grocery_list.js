// The foundation and structure for the code in this file was built using the Oregon State University Ecampus' Node JS Starter App https://github.com/osu-cs340-ecampus/nodejs-starter-app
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
    xhttp.open("PUT", `/api/grocery-lists/${listIDValue}`, true);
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

function updateRow(data, listID) {
    let parsedData = JSON.parse(data);
    let table = document.getElementById("grocery-table");

    
    for (let i = 0, row; row = table.rows[i]; i++) {
       
        if (row.getAttribute("data-value") == listID) {

           
            //Getting row cells that correspond to our database columns.
            //Used ChatGPT for help with updating rows in a table. Used the cells() method like in the ChatGPT prompt below.
            // https://chatgpt.com/share/692b524a-ac74-800b-b8a1-e18ae9bd6808
            let titleCell = row.cells[1]; 
            let usersIdCell = row.cells[2]; 


            //Filling the cells with the correct data.
            titleCell.innerHTML = parsedData.title;
            usersIdCell.innerHTML = parsedData.users_id;
            
           
        }
    }
}