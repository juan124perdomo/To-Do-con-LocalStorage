const btn = document.getElementById("btnGuardar");
const inputTarea = document.getElementById("inputTarea");
const listaTareas = document.querySelector(".listaTareas");

const KEY = "mis_tareas";

const cargarTareas = ()=>{

    const tareasGuardadas = JSON.parse(localStorage.getItem(KEY)) || [];

    listaTareas.innerHTML = '';

    tareasGuardadas.forEach((tarea,index) => {
        const contenedorTarea = document.createElement('div');
        contenedorTarea.classList.add('contenedorTarea');
        


        const textoTarea = document.createElement('span');
        textoTarea.textContent = tarea.tarea;
        textoTarea.classList.add('textoTarea');

        if(tarea.completada){
            textoTarea.style.textDecoration = "line-through";
            textoTarea.style.opacity = "0.6";
}

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btnEliminar');

        btnEliminar.addEventListener("click",()=>{
        tareasGuardadas.splice(index,1);
        localStorage.setItem(KEY,JSON.stringify(tareasGuardadas));
        cargarTareas(); });

        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.checked = tarea.completada;
        contenedorTarea.appendChild(checkbox);

            checkbox.addEventListener('change',()=>{
                tareasGuardadas[index].completada = checkbox.checked;
                localStorage.setItem(KEY,JSON.stringify(tareasGuardadas));
                cargarTareas();
            })
        
        contenedorTarea.appendChild(checkbox);
        contenedorTarea.appendChild(textoTarea);
        contenedorTarea.appendChild(btnEliminar);
        listaTareas.appendChild(contenedorTarea);




    });
        
}

const guardarTarea = ()=>{
    
    const tareaValue = inputTarea.value.trim();

    if(tareaValue !== ''){
        const tareasActuales = JSON.parse(localStorage.getItem(KEY)) || [];
        tareasActuales.push({
            tarea: tareaValue,
            completada: false
        });
        localStorage.setItem(KEY,JSON.stringify(tareasActuales));
        
        cargarTareas();
        inputTarea.value = '';
    }else{
        alert('El campo no puede estar vacio');
    }
}

const eliminarTareas = ()=>{
    tareasGuardadas.splice(index,1);
    localStorage.setItem(KEY,JSON.stringify(tareasGuardadas));
    cargarTareas();
}

btn.addEventListener('click',guardarTarea);
window.addEventListener('load',cargarTareas);