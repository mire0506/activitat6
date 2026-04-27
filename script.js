// Dades sectorials per a idees de contingut
const industryContent = {
    ecommerce: {
        name: "Comerç Electrònic",
        ideas: {
            promotional: ["Oferta del dia", "Flash sale", "Descuento por volumen", "Envío gratis"],
            educational: ["Consells de compra", "Com triar producte", "Guía de tames", "Comparativa productes"],
            entertaining: ["Trending productos", "Fails de compra divertits", "Testimonios de clients", "Unboxing"],
            testimonial: ["Review de client", "Caso de éxito", "Antes y después", "Historia de cliente"],
            "behind-the-scenes": ["Proceso de empaque", "Equipo en acción", "Almacén", "Preparación de pedidos"],
            tips: ["5 errores a evitar", "Cómo ahorrar en compras", "Mejores marcas", "Tendencias 2024"]
        },
        calendarTasks: [
            "Publicar producto destacado",
            "Oferta especial",
            "Consejo de compra",
            "Testimonio de cliente",
            "Detrás de cámaras",
            "Trending del mercado",
            "Giveaway"
        ]
    },
    restaurant: {
        name: "Restauració",
        ideas: {
            promotional: ["Menú del día", "Happy hour", "Oferta en menú", "Promoción de bebidas"],
            educational: ["Receta fácil", "Origen del plato", "Tips culinarios", "Maridaje de vinos"],
            entertaining: ["Plato viral", "Fails culinarios", "Competencia entre chefs", "Reacciones a comida"],
            testimonial: ["Cliente satisfecho", "Experiencia memorable", "Fiesta privada", "Evento especial"],
            "behind-the-scenes": ["Cocina en acción", "Preparación de comida", "Equipo de trabajo", "Recepción"],
            tips: ["Platos de temporada", "Conservación de alimentos", "Presentación", "Maridajes perfectos"]
        },
        calendarTasks: [
            "Plato especial de hoy",
            "Consejo gastronómico",
            "Receta paso a paso",
            "Testimonio de cliente",
            "Backstage del restaurante",
            "Oferta especial",
            "Evento próximo"
        ]
    },
    fitness: {
        name: "Fitness i Salut",
        ideas: {
            promotional: ["Membresía especial", "Clase gratuita", "Descuento en nutrición", "Pack de sesiones"],
            educational: ["Ejercicio del día", "Rutina de entrenamiento", "Nutrición", "Recuperación"],
            entertaining: ["Transformación de cliente", "Reto de fitness", "Comparación de fuerza", "Competencia"],
            testimonial: ["Testimonio de alumno", "Antes y después", "Historias de superación", "Casos de éxito"],
            "behind-the-scenes": ["Entrenamiento personal", "Clases en vivo", "Equipo del gimnasio", "Instalaciones"],
            tips: ["Errores comunes", "Dieta para hipertrofia", "Descanso", "Motivación"]
        },
        calendarTasks: [
            "Ejercicio recomendado",
            "Rutina del día",
            "Consejo nutricional",
            "Transformación cliente",
            "Sesión en directo",
            "Promoción especial",
            "Motivación del día"
        ]
    },
    beauty: {
        name: "Belleza y Cosmética",
        ideas: {
            promotional: ["Producto destacado", "Kit de belleza", "Descuento en línea", "Oferta del mes"],
            educational: ["Tutorial de maquillaje", "Skincare básico", "Cuidado del cabello", "Tips de belleza"],
            entertaining: ["Reto de maquillaje", "Fails de belleza", "Tendencias virales", "Comparativas"],
            testimonial: ["Review de producto", "Transformación con makeup", "Reseña de cliente", "Testimonio"],
            "behind-the-scenes": ["Día en el spa", "Proceso de elaboración", "Equipo de trabajo", "Laboratorio"],
            tips: ["Rutina matinal", "Productos recomendados", "Tipos de piel", "Trucos de belleza"]
        },
        calendarTasks: [
            "Tutorial de maquillaje",
            "Consejo de skincare",
            "Producto recomendado",
            "Review de cliente",
            "Detrás de cámaras",
            "Oferta especial",
            "Tendencia de belleza"
        ]
    },
    technology: {
        name: "Tecnologia",
        ideas: {
            promotional: ["Lanzamiento de producto", "Descuento en tech", "Bundle especial", "Oferta limitada"],
            educational: ["Tutorial tech", "Cómo usar", "Comparación de productos", "Tips tecnológicos"],
            entertaining: ["Unboxing", "Test de velocidad", "Fail de tech", "Trending tech"],
            testimonial: ["Review de usuario", "Caso de uso", "Experiencia con producto", "Opinión de experto"],
            "behind-the-scenes": ["Desarrollo del producto", "Equipo tech", "Proceso de fabricación", "Oficina"],
            tips: ["Seguridad digital", "Mantenimiento", "Actualizaciones", "Apps recomendadas"]
        },
        calendarTasks: [
            "Gadget del mes",
            "Tutorial técnico",
            "Reseña de producto",
            "Unboxing",
            "Detrás de cámaras",
            "Oferta especial",
            "Noticia tecnológica"
        ]
    },
    education: {
        name: "Educació",
        ideas: {
            promotional: ["Inscripción abierta", "Descuento en cursos", "Beca especial", "Promo semestral"],
            educational: ["Lección del día", "Tips de estudio", "Explicación de tema", "Consejo académico"],
            entertaining: ["Estudiante destacado", "Logros académicos", "Competencia estudiantil", "Vida en campus"],
            testimonial: ["Egresado exitoso", "Experiencia de alumno", "Caso de éxito", "Transformación"],
            "behind-the-scenes": ["Clase en vivo", "Instalaciones", "Profesores en acción", "Día en la escuela"],
            tips: ["Técnicas de estudio", "Preparación para exámenes", "Gestión del tiempo", "Motivación"]
        },
        calendarTasks: [
            "Consejo educativo",
            "Lección del día",
            "Logro estudiantil",
            "Testimonio de alumno",
            "Recorrido por campus",
            "Promoción especial",
            "Evento educativo"
        ]
    },
    "real-estate": {
        name: "Immobiliari",
        ideas: {
            promotional: ["Propiedad destacada", "Oferta especial", "Descuento por inversión", "Promo de temporada"],
            educational: ["Consejos de compra", "Inversión inmobiliaria", "Hipotecas", "Tramitología"],
            entertaining: ["Casa de lujo", "Transformación de propiedad", "Barrios trending", "Viviendas peculiares"],
            testimonial: ["Cliente satisfecho", "Historia de compra", "Transformación de casa", "Éxito de venta"],
            "behind-the-scenes": ["Visita de inmueble", "Proceso de venta", "Equipo en acción", "Oficina"],
            tips: ["Red flags en compra", "Mejoras que suben precio", "Ubicaciones ideales", "Inversión inteligente"]
        },
        calendarTasks: [
            "Propiedad en venta",
            "Consejo inmobiliario",
            "Tour virtual",
            "Testimonio de cliente",
            "Detrás de cámaras",
            "Oferta especial",
            "Proyección inmobiliaria"
        ]
    },
    marketing: {
        name: "Marketing",
        ideas: {
            promotional: ["Servicio destacado", "Descuento en estrategia", "Paquete especial", "Oferta limitada"],
            educational: ["Estrategia de marketing", "SEO tips", "Redes sociales", "Analytics"],
            entertaining: ["Caso viral", "Fail de marketing", "Tendencias de marketing", "Experimento"],
            testimonial: ["Cliente satisfecho", "Caso de éxito", "ROI de campaña", "Transformación"],
            "behind-the-scenes": ["Sesión de brainstorming", "Equipo en reunión", "Creación de contenido", "Oficina"],
            tips: ["Email marketing", "Copywriting", "A/B testing", "Presupuesto de ads"]
        },
        calendarTasks: [
            "Estrategia del mes",
            "Tips de marketing",
            "Caso de éxito",
            "Análisis de tendencia",
            "Detrás de cámaras",
            "Oferta especial",
            "Consejo de publicidad"
        ]
    }
};

// Plantilles de disseny
const templates = [
    {
        id: 1,
        name: "Plantilla Instagram - Promoción",
        category: "instagram",
        type: "promotional",
        icon: "📱",
        description: "Diseño vibrante para promociones en Instagram"
    },
    {
        id: 2,
        name: "Plantilla Instagram - Carrusel",
        category: "instagram",
        type: "carousel",
        icon: "📸",
        description: "Perfecta para showcases de productos"
    },
    {
        id: 3,
        name: "Plantilla Facebook - Evento",
        category: "facebook",
        type: "event",
        icon: "🎉",
        description: "Anuncia tus eventos de forma atractiva"
    },
    {
        id: 4,
        name: "Plantilla Blog - Artículo",
        category: "blog",
        type: "article",
        icon: "📝",
        description: "Formato profesional para artículos"
    },
    {
        id: 5,
        name: "Plantilla Email - Newsletter",
        category: "email",
        type: "newsletter",
        icon: "📧",
        description: "Newsletter limpia y efectiva"
    },
    {
        id: 6,
        name: "Plantilla Instagram - Story",
        category: "instagram",
        type: "story",
        icon: "📖",
        description: "Para stories con impacto visual"
    }
];

// Gestión de navegación de secciones
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const sectionId = this.getAttribute('data-section');
        
        // Remover clase active de todos los botones
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Ocultar todas las secciones
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        // Mostrar la sección seleccionada
        document.getElementById(sectionId).classList.add('active');
    });
});

// Generador de Calendario
document.getElementById('generate-calendar-btn')?.addEventListener('click', function() {
    const sector = document.getElementById('sector-select').value;
    
    if (!sector) {
        alert('Por favor selecciona un sector');
        return;
    }
    
    // Mostrar calendario
    document.getElementById('calendar-output').style.display = 'grid';
    
    // Generar calendario del mes actual
    generateCalendar();
    generateTasks(sector);
});

function generateCalendar() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    // Actualizar título del mes
    const monthName = new Date(year, month).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
    document.getElementById('current-month').textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);
    
    // Obtener primer día del mes y número de días
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Generar días del calendario
    const calendarGrid = document.getElementById('calendar-days');
    calendarGrid.innerHTML = '';
    
    // Días vacíos al inicio
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.style.opacity = '0.3';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = day;
        
        // Marcar algunos días con contenido
        if (day % 3 === 0) {
            dayEl.classList.add('has-content');
        }
        
        calendarGrid.appendChild(dayEl);
    }
}

function generateTasks(sector) {
    const industry = industryContent[sector];
    const tasks = industry.calendarTasks;
    
    const tasksList = document.getElementById('tasks-list');
    tasksList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const taskEl = document.createElement('div');
        taskEl.className = 'task-item';
        taskEl.innerHTML = `
            <div class="task-info">
                <h4>${task}</h4>
                <p>Día ${index + 1} de cada semana</p>
            </div>
            <div class="task-status">Programado</div>
        `;
        tasksList.appendChild(taskEl);
    });
}

// Generador de Ideas
document.getElementById('generate-ideas-btn')?.addEventListener('click', function() {
    const businessType = document.getElementById('business-type').value;
    const contentType = document.getElementById('content-type').value;
    
    if (!businessType || !contentType) {
        alert('Por favor completa todos los campos');
        return;
    }
    
    generateIdeas(businessType, contentType);
});

function generateIdeas(businessType, contentType) {
    const industry = industryContent[businessType];
    const ideas = industry.ideas[contentType] || [];
    
    const ideasContainer = document.getElementById('ideas-output');
    const ideasGrid = document.getElementById('ideas-grid');
    ideasGrid.innerHTML = '';
    
    ideas.forEach((idea, index) => {
        const ideaCard = document.createElement('div');
        ideaCard.className = 'idea-card';
        
        const categories = [
            'Promo', 'Educativo', 'Entretenimiento', 
            'Testimonio', 'Backstage', 'Consejo'
        ];
        
        ideaCard.innerHTML = `
            <div class="idea-header">
                <span class="idea-category">${categories[index % categories.length]}</span>
                <span class="idea-icon">✨</span>
            </div>
            <h4>${idea}</h4>
            <p>Idea de contenido ${contentType === 'promotional' ? 'promocional' : 
                contentType === 'educational' ? 'educativo' : 
                contentType === 'entertaining' ? 'de entretenimiento' : 
                contentType === 'testimonial' ? 'de testimonio' :
                contentType === 'behind-the-scenes' ? 'backstage' : 'de consejo'}</p>
            <div class="idea-tips">
                <strong>Consejo:</strong> Publica esta idea en horario de mayor actividad en redes
            </div>
        `;
        
        ideasGrid.appendChild(ideaCard);
    });
    
    ideasContainer.style.display = 'block';
}

// Gestión de Plantilles
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        renderTemplates(filter);
    });
});

function renderTemplates(filter = 'all') {
    const templatesGrid = document.querySelector('.templates-grid');
    templatesGrid.innerHTML = '';
    
    const filtered = filter === 'all' 
        ? templates 
        : templates.filter(t => t.category === filter);
    
    filtered.forEach(template => {
        const templateCard = document.createElement('div');
        templateCard.className = 'template-card';
        templateCard.innerHTML = `
            <div class="template-preview">${template.icon}</div>
            <div class="template-info">
                <h4>${template.name}</h4>
                <p>${template.description}</p>
                <div class="template-actions">
                    <button class="btn btn-secondary" onclick="previewTemplate(${template.id})">Previsualizar</button>
                    <button class="btn btn-primary" onclick="useTemplate(${template.id})">Usar</button>
                </div>
            </div>
        `;
        templatesGrid.appendChild(templateCard);
    });
}

function previewTemplate(templateId) {
    const template = templates.find(t => t.id === templateId);
    const modal = document.getElementById('template-modal');
    
    document.getElementById('modal-title').textContent = template.name;
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="template-preview" style="height: 300px; font-size: 80px;">
            ${template.icon}
        </div>
        <p style="margin-top: 20px; color: #64748b;">Nombre de la plantilla: <strong>${template.name}</strong></p>
        <p style="color: #64748b;">Descripción: ${template.description}</p>
    `;
    
    modal.style.display = 'flex';
}

function useTemplate(templateId) {
    const template = templates.find(t => t.id === templateId);
    
    const modal = document.getElementById('template-modal');
    document.getElementById('modal-title').textContent = `Editar: ${template.name}`;
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="template-editor-field">
            <label>Título</label>
            <input type="text" placeholder="Ingresa el título del contenido">
        </div>
        <div class="template-editor-field">
            <label>Descripción</label>
            <textarea placeholder="Escribe tu descripción"></textarea>
        </div>
        <div class="template-editor-field">
            <label>Imagen</label>
            <input type="file" accept="image/*">
        </div>
        <div class="template-editor-field">
            <label>Hashtags</label>
            <input type="text" placeholder="#hashtag1 #hashtag2">
        </div>
    `;
    
    modal.style.display = 'flex';
}

function closeTemplateModal() {
    document.getElementById('template-modal').style.display = 'none';
}

// Cerrar modal al hacer clic fuera
document.getElementById('template-modal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
});

// Gestión de la Guía
document.querySelectorAll('.step-header').forEach(header => {
    header.addEventListener('click', function() {
        const content = this.nextElementSibling;
        const toggle = this.querySelector('.step-toggle');
        
        if (content.style.display === 'none') {
            content.style.display = 'block';
            toggle.classList.add('open');
        } else {
            content.style.display = 'none';
            toggle.classList.remove('open');
        }
    });
});

// Renderizar plantillas al cargar
document.addEventListener('DOMContentLoaded', function() {
    renderTemplates('all');
    
    // Simular que hay contenido guardado
    console.log('ContentFlow cargado correctamente');
});

// Función para guardar progreso (simulada)
function saveProgress() {
    console.log('Progreso guardado');
    alert('Tu progreso ha sido guardado');
}

// Agregar eventos a botones de publicación
window.publishContent = function() {
    alert('¡Contenido publicado exitosamente!');
};

window.scheduleContent = function() {
    const date = prompt('¿Cuándo deseas publicar? (YYYY-MM-DD)');
    if (date) {
        alert(`Contenido programado para ${date}`);
    }
};
