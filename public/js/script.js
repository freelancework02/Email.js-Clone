// Form validation and preview
document.addEventListener('DOMContentLoaded', function() {
    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            const toField = document.getElementById('to');
            const emails = toField.value.split(',').map(email => email.trim());
            
            // Validate email addresses
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => email && !emailRegex.test(email));
            
            if (invalidEmails.length > 0) {
                e.preventDefault();
                alert('Please enter valid email addresses in the "To" field\nInvalid emails: ' + invalidEmails.join(', '));
                toField.focus();
                return false;
            }
            
            // Show loading state
            const submitBtn = e.target.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
            submitBtn.disabled = true;
            
            // Re-enable button after 10 seconds in case of error
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 10000);
        });
    }
    
    // Preview template with current form data
    window.previewWithData = function() {
        const template = document.getElementById('template').value;
        const subject = document.getElementById('subject').value || 'Sample Subject';
        const message = document.getElementById('message').value || 'Sample message content';
        const senderName = document.getElementById('senderName').value || 'Preview User';
        
        // Store data in sessionStorage for preview page
        sessionStorage.setItem('previewData', JSON.stringify({
            template: template,
            subject: subject,
            message: message,
            senderName: senderName
        }));
        
        window.location.href = `/preview?template=${template}`;
    };
});

// Load preview data if available
if (window.location.pathname === '/preview') {
    const previewData = sessionStorage.getItem('previewData');
    if (previewData) {
        // Data is passed via server rendering, so we clear it after use
        sessionStorage.removeItem('previewData');
    }
}