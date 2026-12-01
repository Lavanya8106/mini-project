
// ==========================================
// SMART ELECTRICITY USAGE ADVISOR
// Complete JavaScript
// ==========================================


// 1. Electricity rate per unit
const electricityRate = 6;


// 2. Store room records
let rooms = [
    {
        name: "Classroom 101",
        type: "Classroom"
    },
    {
        name: "Computer Lab",
        type: "Laboratory"
    },
    {
        name: "Hostel Block A",
        type: "Hostel"
    }
];


// 3. Store appliance records
let appliances = [
    {
        name: "Fan",
        room: "Classroom 101",
        power: 75,
        hours: 8,
        status: "ON"
    },
    {
        name: "Light",
        room: "Classroom 101",
        power: 40,
        hours: 6,
        status: "ON"
    },
    {
        name: "Computer",
        room: "Computer Lab",
        power: 200,
        hours: 5,
        status: "OFF"
    }
];


// 4. Calculate appliance consumption
function calculateEnergy(power, hours, status) {

    if (status === "OFF") {
        return 0;
    }

    return (power * hours) / 1000;
}


// 5. Display current date
function displayDate() {

    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// 6. Update room dropdown
function updateRoomDropdown() {

    const dropdown = document.getElementById("applianceRoom");

    dropdown.innerHTML = "";

    rooms.forEach(room => {

        const option = document.createElement("option");

        option.value = room.name;
        option.textContent = room.name;

        dropdown.appendChild(option);

    });
}


// 7. Display room records
function displayRooms() {

    const table = document.getElementById("roomTableBody");

    table.innerHTML = "";

    rooms.forEach(room => {

        // Calculate consumption for this room
        let roomEnergy = 0;

        appliances.forEach(appliance => {

            if (appliance.room === room.name) {

                roomEnergy += calculateEnergy(
                    appliance.power,
                    appliance.hours,
                    appliance.status
                );

            }

        });

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = room.name;

        const typeCell = document.createElement("td");
        typeCell.textContent = room.type;

        const energyCell = document.createElement("td");
        energyCell.textContent = roomEnergy.toFixed(2) + " kWh";

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className =
            roomEnergy > 5 ? "status high" : "status normal";

        statusBadge.textContent =
            roomEnergy > 5 ? "High Usage" : "Normal";

        statusCell.appendChild(statusBadge);

        row.appendChild(nameCell);
        row.appendChild(typeCell);
        row.appendChild(energyCell);
        row.appendChild(statusCell);

        table.appendChild(row);

    });

}


// 8. Display appliance records
function displayAppliances() {

    const table = document.getElementById("applianceTableBody");

    table.innerHTML = "";

    appliances.forEach(appliance => {

        const energy = calculateEnergy(
            appliance.power,
            appliance.hours,
            appliance.status
        );

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = appliance.name;

        const roomCell = document.createElement("td");
        roomCell.textContent = appliance.room;

        const powerCell = document.createElement("td");
        powerCell.textContent = appliance.power + " W";

        const hoursCell = document.createElement("td");
        hoursCell.textContent = appliance.hours;

        const energyCell = document.createElement("td");
        energyCell.textContent = energy.toFixed(2) + " kWh";

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className =
            appliance.status === "ON"
                ? "status normal"
                : "status high";

        statusBadge.textContent = appliance.status;

        statusCell.appendChild(statusBadge);

        row.appendChild(nameCell);
        row.appendChild(roomCell);
        row.appendChild(powerCell);
        row.appendChild(hoursCell);
        row.appendChild(energyCell);
        row.appendChild(statusCell);

        table.appendChild(row);

    });

}


// 9. Update dashboard calculations
function updateDashboard() {

    let totalEnergy = 0;
    let activeCount = 0;

    appliances.forEach(appliance => {

        totalEnergy += calculateEnergy(
            appliance.power,
            appliance.hours,
            appliance.status
        );

        if (appliance.status === "ON") {
            activeCount++;
        }

    });

    const totalBill = totalEnergy * electricityRate;

    document.getElementById("totalEnergy").textContent =
        totalEnergy.toFixed(2) + " kWh";

    document.getElementById("totalBill").textContent =
        "₹ " + totalBill.toFixed(2);

    document.getElementById("activeAppliances").textContent =
        activeCount;

    document.getElementById("totalAppliances").textContent =
        appliances.length;

}


// 10. Refresh all displayed information
function refreshDashboard() {

    updateRoomDropdown();

    displayRooms();

    displayAppliances();

    updateDashboard();

}


// 11. Show Add Room form
function showRoomForm() {

    document.getElementById("roomForm").style.display = "block";

}


// 12. Hide Add Room form
function hideRoomForm() {

    document.getElementById("roomForm").style.display = "none";

}


// 13. Add a new room
function addRoom() {

    const name = document.getElementById("roomName").value.trim();

    const type = document.getElementById("roomType").value;

    if (name === "") {

        alert("Please enter a room name!");

        return;

    }

    const alreadyExists = rooms.some(room =>
        room.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {

        alert("This room already exists!");

        return;

    }

    rooms.push({
        name: name,
        type: type
    });

    document.getElementById("roomName").value = "";

    hideRoomForm();

    refreshDashboard();

    alert("Room added successfully!");

}


// 14. Show Add Appliance form
function showApplianceForm() {

    updateRoomDropdown();

    document.getElementById("applianceForm").style.display = "block";

}


// 15. Hide Add Appliance form
function hideApplianceForm() {

    document.getElementById("applianceForm").style.display = "none";

}


// 16. Add a new appliance
function addAppliance() {

    const name = document.getElementById("applianceName").value.trim();

    const room = document.getElementById("applianceRoom").value;

    const powerInput = document.getElementById("appliancePower").value;

    const hoursInput = document.getElementById("applianceHours").value;

    const power = Number(powerInput);

    const hours = Number(hoursInput);

    const status = document.getElementById("applianceStatus").value;


    // Validate appliance name
    if (name === "") {

        alert("Please enter an appliance name!");

        return;

    }


    // Validate room selection
    if (!room) {

        alert("Please add a room first!");

        return;

    }


    // Validate power rating
    if (powerInput === "" || !Number.isFinite(power) || power <= 0) {

        alert("Please enter a valid power rating!");

        return;

    }


    // Validate usage hours
    if (
        hoursInput === "" ||
        !Number.isFinite(hours) ||
        hours < 0 ||
        hours > 24
    ) {

        alert("Usage hours must be between 0 and 24!");

        return;

    }


    // Store appliance details
    appliances.push({

        name: name,

        room: room,

        power: power,

        hours: hours,

        status: status

    });


    // Clear input fields
    document.getElementById("applianceName").value = "";

    document.getElementById("appliancePower").value = "";

    document.getElementById("applianceHours").value = "";


    // Hide form and refresh dashboard
    hideApplianceForm();

    refreshDashboard();

    alert("Appliance added successfully!");

}


// 17. Load dashboard when page opens
document.addEventListener("DOMContentLoaded", function() {

    displayDate();

    refreshDashboard();

    console.log("Smart Electricity Usage Advisor loaded successfully!");

});
