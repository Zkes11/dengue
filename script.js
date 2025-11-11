// Sistema de evaluación de dengue

// Navegación entre pestañas
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remover active de todos los botones y contenidos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Agregar active al botón y contenido seleccionado
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Mostrar/ocultar campos condicionales
document.querySelectorAll('input[name="fiebre"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const tempGroup = document.getElementById('temp-group');
        const diasGroup = document.getElementById('dias-fiebre-group');
        if (e.target.value === 'si') {
            tempGroup.style.display = 'block';
            diasGroup.style.display = 'block';
        } else {
            tempGroup.style.display = 'none';
            diasGroup.style.display = 'none';
        }
    });
});

document.querySelectorAll('input[name="sangrado"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const tipoGroup = document.getElementById('tipo-sangrado-group');
        if (e.target.value === 'si') {
            tipoGroup.style.display = 'block';
        } else {
            tipoGroup.style.display = 'none';
        }
    });
});

// Actualizar valores de los sliders
document.getElementById('dolor_ocular').addEventListener('input', (e) => {
    document.getElementById('dolor-ocular-value').textContent = e.target.value;
});

document.getElementById('fotosensibilidad').addEventListener('input', (e) => {
    document.getElementById('fotosensibilidad-value').textContent = e.target.value;
});

// Procesamiento del formulario
document.getElementById('dengue-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Recolectar datos del formulario
    const datos = {
        nombre: document.getElementById('nombre').value,
        edad: parseInt(document.getElementById('edad').value),
        sexo: document.getElementById('sexo').value,
        dengue_previo: document.querySelector('input[name="dengue_previo"]:checked').value,
        familiar_dengue: document.querySelector('input[name="familiar_dengue"]:checked').value,
        zona_endemica: document.querySelector('input[name="zona_endemica"]:checked').value,
        fiebre: document.querySelector('input[name="fiebre"]:checked').value,
        temperatura: document.getElementById('temperatura').value ? parseFloat(document.getElementById('temperatura').value) : 0,
        dias_fiebre: document.getElementById('dias_fiebre').value ? parseInt(document.getElementById('dias_fiebre').value) : 0,
        cefalea: document.querySelector('input[name="cefalea"]:checked').value,
        dolor_ocular: parseInt(document.getElementById('dolor_ocular').value),
        fotosensibilidad: parseInt(document.getElementById('fotosensibilidad').value),
        mialgia: document.querySelector('input[name="mialgia"]:checked').value,
        nauseas: document.querySelector('input[name="nauseas"]:checked').value,
        erupcion: document.querySelector('input[name="erupcion"]:checked').value,
        fatiga: document.querySelector('input[name="fatiga"]:checked').value,
        sangrado: document.querySelector('input[name="sangrado"]:checked').value,
        tipos_sangrado: Array.from(document.querySelectorAll('input[name="tipo_sangrado"]:checked')).map(cb => cb.value),
        dolor_abdominal: document.querySelector('input[name="dolor_abdominal"]:checked').value,
        vomitos_persistentes: document.querySelector('input[name="vomitos_persistentes"]:checked').value,
        alteracion_conciencia: document.querySelector('input[name="alteracion_conciencia"]:checked').value,
        dificultad_respiratoria: document.querySelector('input[name="dificultad_respiratoria"]:checked').value,
        edema: document.querySelector('input[name="edema"]:checked').value,
        shock: document.querySelector('input[name="shock"]:checked').value
    };
    
    // Evaluar síntomas
    const resultado = evaluarDengue(datos);
    
    // Mostrar resultado
    mostrarResultado(resultado, datos.nombre);
});

// Sistema de evaluación completo
function evaluarDengue(datos) {
    let puntuacion = 0;
    let nivel = '';
    let sintomas_presentes = [];
    let signos_alarma = [];
    let recomendaciones = [];
    
    // EVALUACIÓN DE FACTORES DE RIESGO
    
    // Antecedentes de dengue previo (CRÍTICO - aumenta riesgo de dengue grave)
    if (datos.dengue_previo === 'si') {
        puntuacion += 15;
        sintomas_presentes.push('Antecedente de dengue previo (alto riesgo de dengue grave por segunda infección)');
    }
    
    // Familiar con dengue (exposición reciente)
    if (datos.familiar_dengue === 'si') {
        puntuacion += 10;
        sintomas_presentes.push('Familiar cercano con dengue (alta exposición epidemiológica)');
    }
    
    // Zona endémica
    if (datos.zona_endemica === 'si') {
        puntuacion += 8;
        sintomas_presentes.push('Exposición en zona endémica de dengue');
    }
    
    // EVALUACIÓN DE SÍNTOMAS PRINCIPALES
    
    // Fiebre (síntoma cardinal)
    if (datos.fiebre === 'si') {
        if (datos.temperatura >= 39.5) {
            puntuacion += 20;
            sintomas_presentes.push(`Fiebre alta severa (${datos.temperatura}°C) - síntoma cardinal del dengue`);
        } else if (datos.temperatura >= 38.5) {
            puntuacion += 15;
            sintomas_presentes.push(`Fiebre moderada-alta (${datos.temperatura}°C)`);
        } else if (datos.temperatura >= 37.5) {
            puntuacion += 10;
            sintomas_presentes.push(`Fiebre leve (${datos.temperatura}°C)`);
        }
        
        // Duración de la fiebre
        if (datos.dias_fiebre >= 5) {
            puntuacion += 15;
            sintomas_presentes.push(`Fiebre prolongada (${datos.dias_fiebre} días) - fase crítica del dengue`);
        } else if (datos.dias_fiebre >= 3) {
            puntuacion += 10;
            sintomas_presentes.push(`Fiebre de ${datos.dias_fiebre} días de evolución`);
        } else if (datos.dias_fiebre >= 1) {
            puntuacion += 5;
            sintomas_presentes.push(`Fiebre de inicio reciente (${datos.dias_fiebre} día/s)`);
        }
    }
    
    // Cefalea intensa
    if (datos.cefalea === 'si') {
        puntuacion += 12;
        sintomas_presentes.push('Cefalea intensa (dolor de cabeza severo - síntoma característico)');
    }
    
    // Dolor retroocular
    if (datos.dolor_ocular >= 7) {
        puntuacion += 15;
        sintomas_presentes.push(`Dolor retroocular severo (${datos.dolor_ocular}/10) - muy característico del dengue`);
    } else if (datos.dolor_ocular >= 4) {
        puntuacion += 10;
        sintomas_presentes.push(`Dolor retroocular moderado (${datos.dolor_ocular}/10)`);
    } else if (datos.dolor_ocular >= 1) {
        puntuacion += 5;
        sintomas_presentes.push(`Dolor ocular leve (${datos.dolor_ocular}/10)`);
    }
    
    // Fotosensibilidad
    if (datos.fotosensibilidad >= 7) {
        puntuacion += 10;
        sintomas_presentes.push(`Fotosensibilidad severa (${datos.fotosensibilidad}/10) - sensibilidad extrema a la luz`);
    } else if (datos.fotosensibilidad >= 4) {
        puntuacion += 6;
        sintomas_presentes.push(`Fotosensibilidad moderada (${datos.fotosensibilidad}/10)`);
    } else if (datos.fotosensibilidad >= 1) {
        puntuacion += 3;
        sintomas_presentes.push(`Fotosensibilidad leve (${datos.fotosensibilidad}/10)`);
    }
    
    // Mialgias y artralgias (dolores musculares y articulares)
    if (datos.mialgia === 'si') {
        puntuacion += 12;
        sintomas_presentes.push('Mialgias y artralgias severas (dolores musculares y articulares intensos - "fiebre rompehuesos")');
    }
    
    // Náuseas y vómitos
    if (datos.nauseas === 'si') {
        puntuacion += 8;
        sintomas_presentes.push('Náuseas o vómitos presentes');
    }
    
    // Erupción cutánea (rash)
    if (datos.erupcion === 'si') {
        puntuacion += 10;
        sintomas_presentes.push('Erupción cutánea (rash o sarpullido - manifestación cutánea del dengue)');
    }
    
    // Fatiga extrema
    if (datos.fatiga === 'si') {
        puntuacion += 8;
        sintomas_presentes.push('Fatiga o debilidad extrema (astenia severa)');
    }
    
    // SIGNOS DE ALARMA (CRÍTICOS)
    
    // Sangrado (CRÍTICO)
    if (datos.sangrado === 'si') {
        puntuacion += 40;
        
        const descripcionesSangrado = {
            'encias': 'sangrado de encías (gingivorragia)',
            'nasal': 'sangrado nasal (epistaxis)',
            'heces': 'heces oscuras/con sangre (melena/rectorragia)',
            'vomito': 'vómito con sangre (hematemesis)',
            'orina': 'orina con sangre (hematuria)',
            'piel': 'moretones espontáneos (petequias/equimosis)'
        };
        
        if (datos.tipos_sangrado.length > 0) {
            const tipos = datos.tipos_sangrado.map(t => descripcionesSangrado[t]).join(', ');
            signos_alarma.push(`⚠️ MANIFESTACIONES HEMORRÁGICAS: ${tipos.toUpperCase()} - SIGNO DE ALARMA CRÍTICO`);
        } else {
            signos_alarma.push('⚠️ SANGRADO PRESENTE - SIGNO DE ALARMA CRÍTICO');
        }
        
        // Sangrado severo adicional
        if (datos.tipos_sangrado.includes('vomito') || datos.tipos_sangrado.includes('heces')) {
            puntuacion += 30;
            signos_alarma.push('🚨 HEMORRAGIA MAYOR DIGESTIVA - EMERGENCIA MÉDICA INMEDIATA');
        }
    }
    
    // Dolor abdominal intenso
    if (datos.dolor_abdominal === 'si') {
        puntuacion += 35;
        signos_alarma.push('⚠️ DOLOR ABDOMINAL INTENSO Y CONTINUO - Signo de alarma (posible hepatomegalia o extravasación de plasma)');
    }
    
    // Vómitos persistentes
    if (datos.vomitos_persistentes === 'si') {
        puntuacion += 30;
        signos_alarma.push('⚠️ VÓMITOS PERSISTENTES - Signo de alarma (riesgo de deshidratación y shock)');
    }
    
    // Alteración de conciencia
    if (datos.alteracion_conciencia === 'si') {
        puntuacion += 40;
        signos_alarma.push('🚨 ALTERACIÓN DEL ESTADO DE CONCIENCIA - Signo crítico (somnolencia, irritabilidad, letargia - compromiso neurológico)');
    }
    
    // Dificultad respiratoria
    if (datos.dificultad_respiratoria === 'si') {
        puntuacion += 40;
        signos_alarma.push('🚨 DIFICULTAD RESPIRATORIA - Signo crítico (posible extravasación de plasma o derrame pleural)');
    }
    
    // Edema o acumulación de líquidos
    if (datos.edema === 'si') {
        puntuacion += 35;
        signos_alarma.push('⚠️ ACUMULACIÓN DE LÍQUIDOS (EDEMA) - Signo de alarma (extravasación de plasma hacia tejidos)');
    }
    
    // Signos de shock
    if (datos.shock === 'si') {
        puntuacion += 50;
        signos_alarma.push('🚨🚨 SIGNOS DE SHOCK CIRCULATORIO - EMERGENCIA EXTREMA (extremidades frías/pálidas - colapso vascular inminente)');
    }
    
    // EVALUACIÓN POR EDAD (factores de riesgo)
    if (datos.edad < 1) {
        puntuacion += 15;
        sintomas_presentes.push('Lactante menor (grupo de alto riesgo)');
    } else if (datos.edad <= 5) {
        puntuacion += 12;
        sintomas_presentes.push('Edad pediátrica (grupo de riesgo aumentado)');
    } else if (datos.edad >= 65) {
        puntuacion += 12;
        sintomas_presentes.push('Adulto mayor (grupo de riesgo aumentado)');
    }
    
    // DETERMINACIÓN DEL NIVEL DE GRAVEDAD Y RECOMENDACIONES
    
    if (puntuacion >= 150 || signos_alarma.length >= 3 || 
        datos.shock === 'si' || 
        (datos.sangrado === 'si' && (datos.tipos_sangrado.includes('vomito') || datos.tipos_sangrado.includes('heces')))) {
        
        nivel = 'GRAVE - EMERGENCIA MÉDICA';
        recomendaciones = [
            '🚨 ACUDIR INMEDIATAMENTE A URGENCIAS HOSPITALARIAS',
            '🚨 NO ESPERAR - Esta es una situación de EMERGENCIA VITAL',
            'Requiere hospitalización urgente y manejo en unidad de cuidados intensivos',
            'Alto riesgo de dengue grave con posible shock por dengue',
            'Necesita monitoreo constante de signos vitales y hematocrito',
            'Probable necesidad de reposición urgente de líquidos intravenosos',
            'Riesgo de falla orgánica múltiple si no se trata inmediatamente',
            'NO tomar aspirina, ibuprofeno ni antiinflamatorios - aumentan el riesgo de sangrado',
            'NO automedicarse bajo ninguna circunstancia',
            'Informar al personal médico sobre todos los síntomas detalladamente'
        ];
        
    } else if (puntuacion >= 100 || signos_alarma.length >= 1) {
        
        nivel = 'MODERADO-ALTO CON SIGNOS DE ALARMA';
        recomendaciones = [
            '⚠️ BUSCAR ATENCIÓN MÉDICA URGENTE EN LAS PRÓXIMAS HORAS',
            'Presenta signos de alarma que requieren evaluación médica inmediata',
            'Probable dengue con signos de alarma - requiere hospitalización',
            'Necesita vigilancia médica estrecha y estudios de laboratorio urgentes',
            'Monitoreo de plaquetas, hematocrito y signos de extravasación de plasma',
            'Puede requerir hidratación intravenosa y hospitalización preventiva',
            'Fase crítica del dengue entre días 3-7 de enfermedad',
            'NO tomar aspirina, ibuprofeno ni antiinflamatorios',
            'Solo tomar acetaminofén (paracetamol) para la fiebre si lo indica el médico',
            'Hidratación oral abundante mientras acude al hospital',
            'Vigilar aparición de nuevos signos de alarma',
            'Reposo absoluto en cama'
        ];
        
    } else if (puntuacion >= 60) {
        
        nivel = 'MODERADO - PROBABLE DENGUE';
        recomendaciones = [
            'Consultar con médico en las próximas 24 horas',
            'Alta probabilidad de dengue clásico sin signos de alarma',
            'Requiere evaluación médica para confirmación diagnóstica',
            'Necesita exámenes de laboratorio (hemograma completo, plaquetas, hematocrito)',
            'Manejo ambulatorio con vigilancia médica cada 24-48 horas',
            'Hidratación oral abundante: agua, sueros orales, jugos naturales (2-3 litros/día)',
            'Reposo relativo en casa',
            'Acetaminofén (paracetamol) para la fiebre - NUNCA aspirina ni ibuprofeno',
            'Dosis de acetaminofén: adultos 500-1000mg cada 6-8 horas (máximo 4g/día)',
            'Vigilar signos de alarma: dolor abdominal intenso, vómitos persistentes, sangrado',
            'Tomar temperatura cada 4-6 horas y registrarla',
            'Observar si aparece sangrado en encías, nariz o piel',
            'Evitar actividad física intensa',
            'NO automedicarse con otros fármacos',
            'Acudir inmediatamente a urgencias si aparecen signos de alarma',
            'Usar mosquitero para evitar transmitir el virus a otros'
        ];
        
    } else if (puntuacion >= 30) {
        
        nivel = 'LEVE - SOSPECHA DE DENGUE';
        recomendaciones = [
            'Consultar con médico para evaluación en las próximas 48 horas',
            'Síntomas compatibles con dengue u otra enfermedad viral',
            'Requiere evaluación médica para diagnóstico diferencial',
            'Puede ser fase inicial del dengue',
            'Hidratación oral abundante (2-3 litros de agua/día)',
            'Reposo en casa',
            'Acetaminofén para fiebre o dolores (NO aspirina, NO ibuprofeno)',
            'Monitorear evolución de síntomas diariamente',
            'Vigilar si aparecen signos de alarma en los próximos días',
            'Usar repelente de mosquitos y mosquiteros',
            'Evitar que los mosquitos piquen al paciente (para no transmitir)',
            'Eliminar criaderos de mosquitos en casa',
            'Medir temperatura 2-3 veces al día',
            'Si los síntomas empeoran, consultar inmediatamente',
            'Fase de observación: días 3-7 son críticos en el dengue'
        ];
        
    } else {
        
        nivel = 'BAJO RIESGO';
        recomendaciones = [
            'Riesgo bajo de dengue según los síntomas actuales',
            'Sin embargo, si vive en zona endémica o tiene exposición, mantener vigilancia',
            'Consultar médico si desarrolla fiebre alta o síntomas característicos',
            'Mantener medidas de prevención contra mosquitos',
            'Hidratación adecuada diaria',
            'Usar repelente de mosquitos',
            'Eliminar aguas estancadas en casa',
            'Si aparece fiebre súbita, dolor intenso de cabeza o dolor detrás de los ojos, consultar médico',
            'Recordar que el dengue puede iniciar con síntomas leves',
            'Estar atento a la evolución en los próximos días'
        ];
    }
    
    return {
        puntuacion,
        nivel,
        sintomas_presentes,
        signos_alarma,
        recomendaciones
    };
}

function mostrarResultado(resultado, nombre) {
    const resultadoDiv = document.getElementById('resultado');
    
    let claseNivel = '';
    if (resultado.nivel.includes('GRAVE')) {
        claseNivel = 'grave';
    } else if (resultado.nivel.includes('MODERADO')) {
        claseNivel = 'moderado';
    } else if (resultado.nivel.includes('LEVE')) {
        claseNivel = 'leve';
    } else {
        claseNivel = 'bajo';
    }
    
    let html = `
        <h3>Resultado de Evaluación para ${nombre}</h3>
        <div class="puntuacion">Puntuación de Riesgo: ${resultado.puntuacion} puntos</div>
        <p><strong>NIVEL DE RIESGO: ${resultado.nivel}</strong></p>
    `;
    
    if (resultado.sintomas_presentes.length > 0) {
        html += `
            <h4>Síntomas y Factores Presentes:</h4>
            <ul>
        `;
        resultado.sintomas_presentes.forEach(sintoma => {
            html += `<li>${sintoma}</li>`;
        });
        html += `</ul>`;
    }
    
    if (resultado.signos_alarma.length > 0) {
        html += `
            <h4 style="color: #ff0000;">🚨 SIGNOS DE ALARMA DETECTADOS:</h4>
            <ul>
        `;
        resultado.signos_alarma.forEach(signo => {
            html += `<li><strong>${signo}</strong></li>`;
        });
        html += `</ul>`;
    }
    
    html += `
        <h4>Recomendaciones:</h4>
        <ul>
    `;
    resultado.recomendaciones.forEach(recomendacion => {
        html += `<li>${recomendacion}</li>`;
    });
    html += `
        </ul>
        <p style="margin-top: 1.5rem; padding: 1rem; background: rgba(0,0,0,0.1); border-radius: 5px;">
            <strong>IMPORTANTE:</strong> Este sistema es solo una herramienta de orientación y NO reemplaza el diagnóstico médico profesional. 
            El dengue es una enfermedad potencialmente grave que requiere evaluación y seguimiento médico especializado. 
            Ante cualquier duda, siempre consulte con un profesional de la salud.
        </p>
    `;
    
    resultadoDiv.innerHTML = html;
    resultadoDiv.className = `resultado ${claseNivel}`;
    resultadoDiv.style.display = 'block';
    
    // Scroll suave al resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}