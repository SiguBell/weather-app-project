



export function createListOfLocations(locations, onLocationSelected) 
  { 
    locationTeller.innerHTML = "";
    let list = document.createElement("ol");
    locationTeller.appendChild(list);

    locations.forEach(location => 
        {
            let listItem = document.createElement("li");
            listItem.textContent = `${location.name}, ${location.country}`;
            list.appendChild(listItem);
            let selectBtn = document.createElement("button");
            selectBtn.textContent = "Select"; 
            selectBtn.addEventListener("click", () => {  onLocationSelected(location);})
            listItem.appendChild(selectBtn);
          
        })
  }

