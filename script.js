let currentView = 'capture';
let isTransitioning = false;

// Notificação System
function showNotification(message, duration = 3000) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}

function smoothShowFAQ() {
    if (isTransitioning) return;
    
    isTransitioning = true;
    const container = document.getElementById('appContainer');
    
    setTimeout(() => {
        container.classList.add('show-faq');
        currentView = 'faq';
        isTransitioning = false;
        showNotification('Explore nossa abordagem sensorial');
    }, 50);
}

function smoothShowCapture() {
    if (isTransitioning) return;
    
    isTransitioning = true;
    const container = document.getElementById('appContainer');
    
    setTimeout(() => {
        container.classList.remove('show-faq');
        currentView = 'capture';
        isTransitioning = false;
        showNotification('Complete seu perfil sensorial');
    }, 50);
}

function toggleFAQ(element) {
    if (element.classList.contains('active')) {
        element.classList.remove('active');
        return;
    }
    
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== element) {
            item.classList.remove('active');
        }
    });
    
    element.classList.add('active');
}

// Form submission
document.getElementById('captureForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const originalText = btnText.textContent;
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const experience = document.getElementById('experience').value;
    const frequency = document.getElementById('frequency').value;
    const profile = document.getElementById('profile').value;
    
    if (!name || !email || !whatsapp || !experience || !frequency || !profile) {
        showNotification('Preencha todos os campos para continuar', 4000);
        return;
    }
    
    const whatsappNumber = whatsapp.replace(/\D/g, '');
    if (whatsappNumber.length < 10) {
        showNotification('Digite um WhatsApp válido', 4000);
        return;
    }
    
    // Loading state
    submitBtn.classList.add('loading');
    btnText.textContent = 'Criando jornada...';
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1800));
        
        const experienceLabels = {
            'iniciante': 'Iniciante - Quero aprender',
            'intermediario': 'Intermediário - Já conheço o básico',
            'avancado': 'Avançado - Busco nuances',
            'expert': 'Expert - Procuro raridades'
        };
        
        const frequencyLabels = {
            'diario': 'Diariamente',
            'regular': 'Regularmente',
            'fds': 'Fins de semana',
            'social': 'Ocasiões especiais'
        };
        
        const profileLabels = {
            'suave': 'Suave & Delicado',
            'frutado': 'Frutado & Vibrante',
            'intenso': 'Intenso & Encorpado',
            'complexo': 'Complexo & Aventuroso',
            'surpresa': 'Surpreenda-me'
        };
        
        const message = `Olá! Sou ${name} e quero iniciar minha Jornada Sensorial.\n\n` +
                       `📧 ${email}\n` +
                       `📱 ${whatsapp}\n` +
                       `🎯 ${experienceLabels[experience]}\n` +
                       `⏰ ${frequencyLabels[frequency]}\n` +
                       `👅 ${profileLabels[profile]}\n\n` +
                       `Vamos descobrir meu café ideal!`;
        
        window.open(`https://wa.me/554187627267?text=${encodeURIComponent(message)}`, '_blank');
        
        showNotification('Jornada criada com sucesso!', 5000);
        btnText.textContent = 'Jornada Criada!';
        
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            btnText.textContent = originalText;
            document.getElementById('captureForm').reset();
        }, 3000);
        
    } catch (error) {
        console.error('Erro no processo:', error);
        submitBtn.classList.remove('loading');
        btnText.textContent = originalText;
        showNotification('Ocorreu um erro. Tente novamente.', 4000);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('name').focus();
    
    // Animações iniciais
    setTimeout(() => {
        showNotification('Bem-vindo à sua jornada sensorial', 3000);
    }, 1000);
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && currentView === 'faq') {
        smoothShowCapture();
    }
});