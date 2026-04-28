function addRow() {
    let name = document.getElementById("movieName").value;
    let rate = document.getElementById("movieRating").value;
    let table = document.getElementById("movieTable");

    // Create new row and cells
    let row = table.insertRow(-1);
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    // Assign values and clear inputs
    cell1.innerHTML = name;
    cell2.innerHTML = rate + "/10";
    
    document.getElementById("movieName").value = "";
    document.getElementById("movieRating").value = "";
}