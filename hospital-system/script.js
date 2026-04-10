let patients = JSON.parse(localStorage.getItem("patients")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// Add Patient
function addPatient() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let disease = document.getElementById("disease").value;

    if(name === "" || age === "" || disease === "") {
        alert("Fill all fields!");
        return;
    }

    patients.push({name, age, disease});
    localStorage.setItem("patients", JSON.stringify(patients));

    displayPatients();
}

// Display Patients
function displayPatients(listData = patients) {
    let list = document.getElementById("patientList");
    list.innerHTML = "";

    listData.forEach((p, index) => {
        list.innerHTML += `
        <li>
            ${p.name} | Age: ${p.age} | Disease: ${p.disease}
            <button onclick="deletePatient(${index})">❌</button>
        </li>`;
    });
}

// Delete Patient
function deletePatient(index) {
    patients.splice(index, 1);
    localStorage.setItem("patients", JSON.stringify(patients));
    displayPatients();
}

// Search Patient
function searchPatient() {
    let search = document.getElementById("search").value.toLowerCase();

    let filtered = patients.filter(p => 
        p.name.toLowerCase().includes(search)
    );

    displayPatients(filtered);
}

// Book Appointment
function bookAppointment() {
    let patientName = document.getElementById("patientName").value;
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;

    if(patientName === "" || doctor === "" || date === "") {
        alert("Enter all details!");
        return;
    }

    appointments.push({patientName, doctor, date});
    localStorage.setItem("appointments", JSON.stringify(appointments));

    displayAppointments();
}

// Display Appointments
function displayAppointments() {
    let list = document.getElementById("appointmentList");
    list.innerHTML = "";

    appointments.forEach((a, index) => {
        list.innerHTML += `
        <li>
            ${a.patientName} - ${a.doctor} - ${a.date}
        </li>`;
    });
}

// Initial Load
displayPatients();
displayAppointments();