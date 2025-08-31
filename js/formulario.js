document.getElementById("agendaForm").addEventListener("submit", function(event) {
    event.preventDefault();

    
    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;
    let servicio = document.getElementById("servicio").value;

    
    if (!nombre || !telefono || !fecha || !hora || !servicio) {
        alert("⚠️ Por favor complete todos los campos");
        return;
    }

    
    let regexTel = /^[0-9]{7,10}$/;
    if (!regexTel.test(telefono)) {
        alert("⚠️ El teléfono debe tener entre 7 y 10 dígitos numéricos");
        return;
    }

    
    let citas = JSON.parse(localStorage.getItem("citas")) || [];
    citas.push({ nombre, telefono, fecha, hora, servicio });

    localStorage.setItem("citas", JSON.stringify(citas));

    alert("✅ Cita agendada correctamente y guardada en localStorage");

    location.reload()
});
