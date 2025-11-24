// Discord Webhook Integration
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone') || 'Not provided',
                service: formData.get('service'),
                message: formData.get('message')
            };
            
            // Show loading message
            formMessage.classList.remove('hidden', 'text-green-600', 'text-red-600');
            formMessage.classList.add('text-blue-600');
            formMessage.innerHTML = '<p><i class="fas fa-spinner fa-spin mr-2"></i> Sending your message...</p>';
            formMessage.classList.remove('hidden');
            
            // Send to Discord webhook
            sendToDiscordWebhook(data)
                .then(response => {
                    if (response.ok) {
                        formMessage.classList.remove('text-blue-600', 'text-red-600');
                        formMessage.classList.add('text-green-600');
                        formMessage.innerHTML = '<p><i class="fas fa-check-circle mr-2"></i> Thank you! Your message has been sent successfully.</p>';
                        contactForm.reset();
                    } else {
                        throw new Error('Failed to send message');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    formMessage.classList.remove('text-blue-600', 'text-green-600');
                    formMessage.classList.add('text-red-600');
                    formMessage.innerHTML = '<p><i class="fas fa-exclamation-circle mr-2"></i> Sorry, there was an error sending your message. Please try again.</p>';
                });
        });
    }
});

// Function to send data to Discord webhook
async function sendToDiscordWebhook(data) {
    // Use the webhook URL from config
    const webhookURL = CONFIG.DISCORD_WEBHOOK_URL;
    
    // Create embed message for Discord
    const embed = {
        title: 'New Contact Form Submission',
        color: 3447003, // Blue color
        timestamp: new Date().toISOString(),
        fields: [
            {
                name: 'Name',
                value: data.name,
                inline: true
            },
            {
                name: 'Email',
                value: data.email,
                inline: true
            },
            {
                name: 'Phone',
                value: data.phone,
                inline: true
            },
            {
                name: 'Service Interested In',
                value: data.service,
                inline: false
            },
            {
                name: 'Message',
                value: data.message,
                inline: false
            }
        ],
        footer: {
            text: 'TOATL ENTITY DEV Contact Form'
        }
    };
    
    // Check if webhook URL is configured
    if (!webhookURL || webhookURL === 'YOUR_DISCORD_WEBHOOK_URL_HERE') {
        console.error('Discord webhook URL not configured');
        throw new Error('Discord webhook URL not configured. Please set it in config.js');
    }
    
    // Send POST request to Discord webhook
    const response = await fetch(webhookURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            embeds: [embed]
        })
    });
    
    return response;
}