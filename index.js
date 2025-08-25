document.addEventListener('DOMContentLoaded', () => {
    console.log("El sitio web ha cargado correctamente.");
    
    
    const formulario = document.getElementById('formulario-registro');

    if (formulario) {
        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault(); 

            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;

            
            console.log("--- Prueba del formulario ---");
            console.log("Nombre:", nombre);
            console.log("Email:", email);
            console.log("Teléfono:", telefono);
            console.log("---------------------------");

           
            alert(`¡Gracias por registrarte, ${nombre}! Te contactaremos pronto.`);

           
            formulario.reset();
        });
    } else {
        console.error("No se encontró el formulario de registro con el ID 'formulario-registro'.");
    }
})

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('formulario-registro');
    const tablaRegistros = document.getElementById('tabla-registros') ? document.getElementById('tabla-registros').querySelector('tbody') : null;

    
    if (tablaRegistros) {
        cargarLeads();
    }


    if (formulario) {
        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();

            if (!nombre || !email) {
                alert('Por favor, completa los campos de nombre y correo electrónico.');
                return;
            }

            const lead = { nombre, email, telefono };
            
            const idLead = formulario.dataset.editingId;

            if (idLead) {
                actualizarLead(idLead, lead);
                delete formulario.dataset.editingId;
            } else {
                crearLead(lead);
            }

            formulario.reset();
        });
    }
    
    function crearLead(lead) {
        let leads = JSON.parse(localStorage.getItem('leads')) || [];
        lead.id = Date.now(); 
        leads.push(lead);
        localStorage.setItem('leads', JSON.stringify(leads));
        if (tablaRegistros) {
            cargarLeads();
        }
        console.log("Nuevo LEAD CREADO:", lead);
        alert(`¡Gracias ${lead.nombre}! Tu contacto ha sido registrado. Te enviaremos información de marketing exclusiva.`);
    }

    
    function cargarLeads() {
        const leads = JSON.parse(localStorage.getItem('leads')) || [];
        tablaRegistros.innerHTML = ''; 

        if (leads.length === 0) {
            tablaRegistros.innerHTML = '<tr><td colspan="4">No hay leads registrados aún.</td></tr>';
            return;
        }

        leads.forEach(lead => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${lead.nombre}</td>
                <td>${lead.email}</td>
                <td>${lead.telefono || 'N/A'}</td>
                <td>
                    <button class="btn btn-warning btn-sm editar-btn" data-id="${lead.id}">Editar</button>
                    <button class="btn btn-danger btn-sm eliminar-btn" data-id="${lead.id}">Eliminar</button>
                </td>
            `;
            tablaRegistros.appendChild(fila);
        });
        
        asignarEventos();
        console.log("Leads CARGADOS:", leads);
    }
    
    
    function actualizarLead(id, nuevoLead) {
        let leads = JSON.parse(localStorage.getItem('leads')) || [];
        const index = leads.findIndex(l => l.id == id);
        if (index !== -1) {
            leads[index] = { ...nuevoLead, id: Number(id) };
            localStorage.setItem('leads', JSON.stringify(leads));
            cargarLeads();
            console.log("LEAD ACTUALIZADO:", leads[index]);
            alert(`¡Lead de ${nuevoLead.nombre} actualizado!`);
        }
    }

    
    function eliminarLead(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este lead?')) {
            let leads = JSON.parse(localStorage.getItem('leads')) || [];
            const leadsFiltrados = leads.filter(l => l.id != id);
            localStorage.setItem('leads', JSON.stringify(leadsFiltrados));
            cargarLeads();
            console.log("LEAD ELIMINADO con ID:", id);
            alert("Lead eliminado.");
        }
    }

    
    function asignarEventos() {
        document.querySelectorAll('.editar-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                let leads = JSON.parse(localStorage.getItem('leads')) || [];
                const leadAEditar = leads.find(l => l.id == id);
                
                if (leadAEditar) {
                    document.getElementById('nombre').value = leadAEditar.nombre;
                    document.getElementById('email').value = leadAEditar.email;
                    document.getElementById('telefono').value = leadAEditar.telefono || '';
                    formulario.dataset.editingId = id;
                    console.log("Cargando datos para edición del lead con ID:", id);
                }
            });
        });

        
        document.querySelectorAll('.eliminar-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                eliminarLead(e.target.dataset.id);
            });
        });
    }

    const leadsIniciales = JSON.parse(localStorage.getItem('leads'));
    if (!leadsIniciales) {
        const leadDemo = { nombre: "Nayiz", email: "nayiz.accesorios@email.com", telefono: "3224774876" };
        crearLead(leadDemo);
    }
});
