// Dades sectorials per a idees de contingut
const industryContent = {
    ecommerce: {
        name: "Comerç Electrònic",
        strategyTip: "Fes servir dates especials per maximitzar conversions en campanyes de comerç electrònic.",
        ideas: {
            promotional: ["Oferta del dia", "Flash sale", "Descompte per volum", "Enviament gratis"],
            educational: ["Consells de compra", "Com triar producte", "Guia de talles", "Comparativa de productes"],
            entertaining: ["Productes trending", "Fails de compra divertits", "Testimonis de clients", "Unboxing"],
            testimonial: ["Ressenya de client", "Cas d'èxit", "Abans i després", "Història de client"],
            "behind-the-scenes": ["Procés d'embalatge", "Equip en acció", "Almacén", "Preparació de comandes"],
            tips: ["5 errors a evitar", "Com estalviar en compres", "Millors marques", "Tendències 2024"]
        },
        calendarTasks: [
            "Publicar producte destacat",
            "Oferta especial",
            "Consell de compra",
            "Testimoni de client",
            "Darrere de les càmeres",
            "Trending del mercat",
            "Rifa"
        ]
    },
    restaurant: {
        name: "Restauració",
        strategyTip: "Augmenta la presència local amb ofertes temporals i contingut visual de plats.",
        ideas: {
            promotional: ["Menú del dia", "Happy hour", "Oferta al menú", "Promoció de begudes"],
            educational: ["Recepta fàcil", "Origen del plat", "Consells culinaris", "Maridatge de vins"],
            entertaining: ["Plat viral", "Fails culinaris", "Competència entre xefs", "Reaccions a la menjada"],
            testimonial: ["Client satisfet", "Experiència memorable", "Festa privada", "Esdeveniment especial"],
            "behind-the-scenes": ["Cuina en acció", "Preparació de menjada", "Equip de treball", "Recepció"],
            tips: ["Plats de temporada", "Conservació d'aliments", "Presentació", "Mariatges perfectes"]
        },
        calendarTasks: [
            "Plat especial d'avui",
            "Consell gastronòmic",
            "Recepta pas a pas",
            "Testimoni de client",
            "Darrere de les càmeres del restaurant",
            "Oferta especial",
            "Proper esdeveniment"
        ]
    },
    fitness: {
        name: "Fitness i Salut",
        strategyTip: "Crea contingut motivador i sèries d'exercicis per fidelitzar seguidors.",
        ideas: {
            promotional: ["Membresia especial", "Classe gratuïta", "Descompte en nutrició", "Pack de sessions"],
            educational: ["Exercici del dia", "Rutina d'entrenament", "Nutrició", "Recuperació"],
            entertaining: ["Transformació de client", "Repte de fitness", "Comparació de força", "Competència"],
            testimonial: ["Testimoni d'alumne", "Abans i després", "Històries de superació", "Cases d'èxit"],
            "behind-the-scenes": ["Entrenament personal", "Classes en directe", "Equip del gimnàs", "Instal·lacions"],
            tips: ["Errors comuns", "Dieta per a hipertròfia", "Descans", "Motivació"]
        },
        calendarTasks: [
            "Exercici recomanat",
            "Rutina del dia",
            "Consell nutricional",
            "Transformació client",
            "Sessió en directe",
            "Promoció especial",
            "Motivació del dia"
        ]
    },
    beauty: {
        name: "Bellesa i Cosmètica",
        strategyTip: "Utilitza tutorials curts per connectar amb el públic i mostrar productes en acció.",
        ideas: {
            promotional: ["Producte destacat", "Kit de bellesa", "Descompte en línia", "Oferta del mes"],
            educational: ["Tutorial de maquillatge", "Skincare bàsic", "Cura del cabell", "Consells de bellesa"],
            entertaining: ["Repte de maquillatge", "Fails de bellesa", "Tendències virals", "Comparatives"],
            testimonial: ["Ressenya de producte", "Transformació amb maquillatge", "Opinió de client", "Testimoni"],
            "behind-the-scenes": ["Dia al spa", "Procés d'elaboració", "Equip de treball", "Laboratori"],
            tips: ["Rutina matinal", "Productes recomanats", "Tipus de pell", "Trucs de bellesa"]
        },
        calendarTasks: [
            "Tutorial de maquillatge",
            "Consell de skincare",
            "Producte recomanat",
            "Ressenya de client",
            "Darrere de les càmeres",
            "Oferta especial",
            "Tendència de bellesa"
        ]
    },
    technology: {
        name: "Tecnologia",
        strategyTip: "Explica beneficis pràctics amb demostracions per generar confiança en clients tecnològics.",
        ideas: {
            promotional: ["Llançament de producte", "Descompte en tecnologia", "Pack especial", "Oferta limitada"],
            educational: ["Tutorial tecnològic", "Com usar", "Comparació de productes", "Consells tecnològics"],
            entertaining: ["Unboxing", "Test de velocitat", "Fail de tecnologia", "Tecnologia trending"],
            testimonial: ["Ressenya d'usuari", "Cas d'ús", "Experiència amb producte", "Opinió d'expert"],
            "behind-the-scenes": ["Desenvolupament del producte", "Equip tecnològic", "Procés de fabricació", "Oficina"],
            tips: ["Seguretat digital", "Manteniment", "Actualitzacions", "Apps recomanades"]
        },
        calendarTasks: [
            "Gadget del mes",
            "Tutorial tècnic",
            "Opinió de producte",
            "Unboxing",
            "Darrere de les càmeres",
            "Oferta especial",
            "Noticia tecnològica"
        ]
    },
    education: {
        name: "Educació",
        strategyTip: "Combina testimonis amb consells pràctics per augmentar la confiança dels estudiants.",
        ideas: {
            promotional: ["Inscripció oberta", "Descompte en cursos", "Beca especial", "Promo semestral"],
            educational: ["Lliçó del dia", "Consells d'estudi", "Explicació de tema", "Consell acadèmic"],
            entertaining: ["Alumne destacat", "Assoliments acadèmics", "Competència estudiantil", "Vida al campus"],
            testimonial: ["Graduat exitós", "Experiència d'alumne", "Cas d'èxit", "Transformació"],
            "behind-the-scenes": ["Classe en directe", "Instal·lacions", "Professors en acció", "Dia a l'escola"],
            tips: ["Tècniques d'estudi", "Preparació per a exàmens", "Gestió del temps", "Motivació"]
        },
        calendarTasks: [
            "Consell educatiu",
            "Lliçó del dia",
            "Assoliment estudiantil",
            "Testimoni d'alumne",
            "Recorregut pel campus",
            "Promoció especial",
            "Esdeveniment educatiu"
        ]
    },
    "real-estate": {
        name: "Immobiliari",
        strategyTip: "Enfoca't en la ubicació i els beneficis locals quan comparteixis propietats.",
        ideas: {
            promotional: ["Propietat destacada", "Oferta especial", "Descompte per inversió", "Promo de temporada"],
            educational: ["Consells de compra", "Inversió immobiliària", "Hipoteques", "Tramitologia"],
            entertaining: ["Casa de luxe", "Transformació de propietat", "Barris trending", "Habitatges peculiars"],
            testimonial: ["Client satisfet", "Història de compra", "Transformació de casa", "Èxit de venda"],
            "behind-the-scenes": ["Visita de propietat", "Procés de venda", "Equip en acció", "Oficina"],
            tips: ["Banderes vermelles en compra", "Millores que pugen preu", "Ubicacions ideals", "Inversió intel·ligent"]
        },
        calendarTasks: [
            "Propietat en venda",
            "Consell immobiliari",
            "Tour virtual",
            "Testimoni de client",
            "Darrere de les càmeres",
            "Oferta especial",
            "Projecció immobiliària"
        ]
    },
    marketing: {
        name: "Marketing",
        strategyTip: "Utilitza dades simples per prioritzar canals que ofereixen el millor retorn ràpid.",
        ideas: {
            promotional: ["Servei destacat", "Descompte en estratègia", "Paquet especial", "Oferta limitada"],
            educational: ["Estratègia de marketing", "Consells SEO", "Xarxes socials", "Analítica"],
            entertaining: ["Cas viral", "Fail de marketing", "Tendències de marketing", "Experiment"],
            testimonial: ["Client satisfet", "Cas d'èxit", "ROI de campanya", "Transformació"],
            "behind-the-scenes": ["Sessió de brainstorming", "Equip en reunió", "Creació de contingut", "Oficina"],
            tips: ["Email marketing", "Copywriting", "Prova A/B", "Pressupost de publicitat"]
        },
        calendarTasks: [
            "Estratègia del mes",
            "Consells de marketing",
            "Cas d'èxit",
            "Anàlisi de tendència",
            "Darrere de les càmeres",
            "Oferta especial",
            "Consell de publicitat"
        ]
    }
};

// Plantilles de disseny
const templates = [
    {
        id: 1,
        name: "Plantilla Instagram - Promoció",
        category: "instagram",
        type: "promotional",
        icon: "📱",
        description: "Disseny vibrant per a promocions a Instagram"
    },
    {
        id: 2,
        name: "Plantilla Instagram - Carrusel",
        category: "instagram",
        type: "carousel",
        icon: "📸",
        description: "Perfecta per a showcases de productes"
    },
    {
        id: 3,
        name: "Plantilla Facebook - Esdeveniment",
        category: "facebook",
        type: "event",
        icon: "🎉",
        description: "Anuncia els teus desenvolupaments de forma atractiva"
    },
    {
        id: 4,
        name: "Plantilla Blog - Article",
        category: "blog",
        type: "article",
        icon: "📝",
        description: "Format professional per a articles"
    },
    {
        id: 5,
        name: "Plantilla Email - Newsletter",
        category: "email",
        type: "newsletter",
        icon: "📧",
        description: "Newsletter neta i efectiva"
    },
    {
        id: 6,
        name: "Plantilla Instagram - Story",
        category: "instagram",
        type: "story",
        icon: "📖",
        description: "Per a stories amb impacte visual"
    }
];

let reminders = [];
let calendarSynced = false;
let currentUser = null;
let currentPlan = null;

const subscriptionPlans = [
    {
        id: 'basic',
        name: 'Pla bàsic',
        price: '9,99€ / mes',
        description: 'Inclou funcionalitats bàsiques com calendaris simples de contingut, recomanacions generals i accés limitat a recursos digitals.'
    },
    {
        id: 'standard',
        name: 'Pla estàndard',
        price: '19,99€ / mes',
        description: 'Inclou funcionalitats més completes de planificació, recomanacions més personalitzades i accés ampliat a plantilles i recursos.'
    },
    {
        id: 'premium',
        name: 'Pla premium',
        price: '39,99€ / mes',
        description: 'Inclou les funcionalitats més avançades, automatització ampliada, suport addicional i recursos premium adaptats al tipus de negoci, així com un seguiment personalitzat.'
    }
];

function buildGoogleCalendarUrl(title, details, startDate, endDate) {
    const format = date => date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    return `https://calendar.google.com/calendar/r/eventedit?text=${encodeURIComponent(title)}&details=${encodeURIComponent(details)}&dates=${format(startDate)}/${format(endDate)}`;
}

function syncCalendar() {
    const sector = document.getElementById('sector-select').value;
    if (!sector) {
        alert('Selecciona un sector abans de sincronitzar amb Google Calendar.');
        return;
    }

    const industry = industryContent[sector];
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 0, 0);
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + 1);

    const calendarUrl = buildGoogleCalendarUrl(
        `Planificació ContentFlow - ${industry.name}`,
        `Calendari generat per ContentFlow per al sector ${industry.name}.`,
        startDate,
        endDate
    );

    window.open(calendarUrl, '_blank');
    calendarSynced = true;
    document.getElementById('sync-status').textContent = `Sincronitzat amb Google Calendar - ${now.toLocaleTimeString('ca-ES')}`;
}

function openLoginModal() {
    document.getElementById('auth-modal').style.display = 'flex';
}

function closeAuthModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

function loginUser() {
    const email = document.getElementById('user-email').value.trim();
    const selectedPlan = document.querySelector('input[name="subscription-plan"]:checked')?.value;

    if (!email) {
        alert('Introdueix el teu email per iniciar sessió.');
        return;
    }
    if (!selectedPlan) {
        alert('Selecciona un pla per continuar.');
        return;
    }

    currentUser = { email };
    currentPlan = subscriptionPlans.find(plan => plan.id === selectedPlan);
    updateAccountStatus();
    renderPlans();
    closeAuthModal();
    alert(`Sessió iniciada com ${email} i pla seleccionat: ${currentPlan.name}`);
}

function updateAccountStatus() {
    document.getElementById('account-status').textContent = currentUser ? currentUser.email : 'No has iniciat sessió';
    document.getElementById('plan-status').textContent = `Pla: ${currentPlan ? currentPlan.name : 'cap'}`;
}

function selectPlan(planId) {
    if (!currentUser) {
        alert('Inicia sessió abans de triar un pla.');
        return;
    }
    currentPlan = subscriptionPlans.find(plan => plan.id === planId);
    updateAccountStatus();
    renderPlans();
    alert(`Has seleccionat el ${currentPlan.name}`);
}

function renderPlans() {
    const plansGrid = document.getElementById('plans-grid');
    if (!plansGrid) {
        return;
    }

    plansGrid.innerHTML = subscriptionPlans.map(plan => `
        <div class="plan-card ${currentPlan?.id === plan.id ? 'selected' : ''}">
            <h4>${plan.name}</h4>
            <p class="plan-price">${plan.price}</p>
            <p>${plan.description}</p>
            <button class="btn btn-primary" onclick="selectPlan('${plan.id}')">${currentPlan?.id === plan.id ? 'Pla actiu' : 'Tria aquest pla'}</button>
        </div>
    `).join('');
}

function syncSocial(network) {
    const networkName = network === 'Xarxa Social' ? 'una xarxa social' : network;
    alert(`Sincronitzant amb ${networkName}. Aquesta opció simula la connexió amb la plataforma seleccionada.`);
}

function promptReminder() {
    const title = prompt('Introdueix un títol per al recordatori:');
    if (!title) {
        return;
    }

    const date = prompt('Introdueix la data del recordatori (YYYY-MM-DD):');
    if (!date) {
        return;
    }

    const time = prompt('Introdueix l’hora del recordatori (HH:MM):');
    if (!time) {
        return;
    }

    const reminder = {
        title,
        date,
        time,
        id: Date.now()
    };

    reminders.push(reminder);
    renderReminders();
    alert('Recordatori afegit correctament. El veureu a la llista de recordatoris.');
}

function renderReminders() {
    const remindersList = document.getElementById('reminders-list');
    remindersList.innerHTML = '';

    if (reminders.length === 0) {
        remindersList.innerHTML = '<p class="empty-state">Cap recordatori creat encara.</p>';
        return;
    }

    reminders.forEach(reminder => {
        const reminderEl = document.createElement('div');
        reminderEl.className = 'reminder-item';
        reminderEl.innerHTML = `
            <div>
                <h4>${reminder.title}</h4>
                <p>${reminder.date} a ${reminder.time}</p>
            </div>
            <span class="reminder-status">Actiu</span>
        `;
        remindersList.appendChild(reminderEl);
    });
}

function renderAnalytics() {
    document.getElementById('metric-views').textContent = '3.240';
    document.getElementById('metric-engagement').textContent = '420';
    document.getElementById('metric-published').textContent = '12';
}

// Gestió de navegació de seccions
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const sectionId = this.getAttribute('data-section');
        
        // Remover classe active de tots els botons
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Amagar totes les seccions
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        // Mostrar la secció seleccionada
        document.getElementById(sectionId).classList.add('active');
    });
});

// Generador de Calendari
document.getElementById('generate-calendar-btn')?.addEventListener('click', function() {
    const sector = document.getElementById('sector-select').value;
    
    if (!sector) {
        alert('Si us plau selecciona un sector');
        return;
    }
    
    // Mostrar calendari
    document.getElementById('calendar-output').style.display = 'grid';
    
    // Generar calendari del mes actual
    generateCalendar();
    generateTasks(sector);
});

function generateCalendar() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    // Actualizar títol del mes
    const monthName = new Date(year, month).toLocaleDateString('ca-ES', { month: 'long', year: 'numeric' });
    document.getElementById('current-month').textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);
    
    // Obtenir primer dia del mes i nombre de dies
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Generar dies del calendari
    const calendarGrid = document.getElementById('calendar-days');
    calendarGrid.innerHTML = '';
    
    // Dies buits al inici
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.style.opacity = '0.3';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Dies del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = day;
        
        // Marcar alguns dies amb contingut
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
                <p>Dia ${index + 1} de cada setmana</p>
            </div>
            <div class="task-status">Programat</div>
        `;
        tasksList.appendChild(taskEl);
    });
}

// Generador d'Idees
document.getElementById('generate-ideas-btn')?.addEventListener('click', function() {
    const businessType = document.getElementById('business-type').value;
    const contentType = document.getElementById('content-type').value;
    
    if (!businessType || !contentType) {
        alert('Si us plau completa tots els camps');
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
            'Promo', 'Educatiu', 'Entreteniment', 
            'Testimoni', 'Darrere de càmeres', 'Consell'
        ];
        
        ideaCard.innerHTML = `
            <div class="idea-header">
                <span class="idea-category">${categories[index % categories.length]}</span>
                <span class="idea-icon">✨</span>
            </div>
            <h4>${idea}</h4>
            <p>Idea de contingut ${contentType === 'promotional' ? 'promocional' : 
                contentType === 'educational' ? 'educatiu' : 
                contentType === 'entertaining' ? 'd\'entreteniment' : 
                contentType === 'testimonial' ? 'de testimoni' :
                contentType === 'behind-the-scenes' ? 'darrere de les càmeres' : 'de consell'}</p>
            <div class="idea-strategy">Consell estratègic: ${industry.strategyTip || 'Coneix el teu públic i adapta el format segons el canal.'}</div>
            <div class="idea-tips">
                <strong>Consell:</strong> Publica aquesta idea en horari de major activitat a les xarxes
            </div>
        `;
        
        ideasGrid.appendChild(ideaCard);
    });
    
    ideasContainer.style.display = 'block';
}

// Gestió de Plantilles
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
                    <button class="btn btn-secondary" onclick="previewTemplate(${template.id})">Previsualitzar</button>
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
        <p style="margin-top: 20px; color: #64748b;">Nom de la plantilla: <strong>${template.name}</strong></p>
        <p style="color: #64748b;">Descripció: ${template.description}</p>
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
            <label>Títol</label>
            <input type="text" placeholder="Introdueix el títol del contingut">
        </div>
        <div class="template-editor-field">
            <label>Descripció</label>
            <textarea placeholder="Escriu la teva descripció"></textarea>
        </div>
        <div class="template-editor-field">
            <label>Imatge</label>
            <input type="file" accept="image/*">
        </div>
        <div class="template-editor-field">
            <label>Etiquetes</label>
            <input type="text" placeholder="#etiqueta1 #etiqueta2">
        </div>
    `;
    
    modal.style.display = 'flex';
}

function closeTemplateModal() {
    document.getElementById('template-modal').style.display = 'none';
}

// Tancar modal al fer clic fora
document.getElementById('template-modal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        this.style.display = 'none';
    }
});

// Gestió de la Guia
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

// Renderitzar plantilles al carregat
document.addEventListener('DOMContentLoaded', function() {
    renderTemplates('all');
    renderAnalytics();
    renderPlans();
    updateAccountStatus();
    
    // Simular que hi ha contingut guardat
    console.log('ContentFlow carregat correctament');
});

// Funció per guardar progrés (simulada)
function saveProgress() {
    console.log('Progrés guardat');
    alert('El teu progrés ha estat guardat');
}

// Afegir événements als botons de publicació
window.publishContent = function() {
    alert('¡Contingut publicat amb èxit!');
};

window.scheduleContent = function() {
    const date = prompt('¿Quan desitges publicar? (YYYY-MM-DD)');
    if (date) {
        alert(`Contingut programat per a ${date}`);
    }
};
