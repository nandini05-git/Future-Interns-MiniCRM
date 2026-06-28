let leads = JSON.parse(localStorage.getItem("leads")) || [];

displayLeads();

function addLead() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const source = document.getElementById("source").value.trim();
    const status = document.getElementById("status").value;

    if(name==="" || email==="" || source===""){
        alert("Please fill all fields");
        return;
    }

    leads.push({
        name,
        email,
        source,
        status
    });

    saveData();

    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("source").value="";
    document.getElementById("status").value="New";

    displayLeads();
}

function displayLeads(){

    const table=document.getElementById("leadTable");

    table.innerHTML="";

    leads.forEach((lead,index)=>{

        table.innerHTML+=`
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>
            <td>${lead.status}</td>
            <td>
                <button class="deleteBtn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

}

function deleteLead(index){

    if(confirm("Delete this lead?")){
        leads.splice(index,1);
        saveData();
        displayLeads();
    }

}

function saveData(){

    localStorage.setItem("leads",JSON.stringify(leads));

}