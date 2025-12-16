const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();

// Template functions (defined at top level)
function cricketTemplate(data) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            .cricket-template {
                font-family: Arial, sans-serif;
                max-width: 600px;
                margin: 0 auto;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 10px;
            }
            .cricket-header {
                text-align: center;
                padding: 20px;
                background: rgba(255,255,255,0.1);
                border-radius: 8px;
                margin-bottom: 20px;
            }
            .cricket-content {
                background: white;
                color: #333;
                padding: 25px;
                border-radius: 8px;
                margin: 20px 0;
            }
            .cricket-stats {
                display: flex;
                justify-content: space-around;
                background: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
                margin: 20px 0;
            }
            .stat-item {
                text-align: center;
            }
            .cricket-footer {
                text-align: center;
                padding: 20px;
                border-top: 2px solid rgba(255,255,255,0.2);
                margin-top: 20px;
            }
        </style>
    </head>
    <body>
        <div class="cricket-template" id="email-template">
            <div class="cricket-header">
                <h1>🏏 Cricket Updates</h1>
                <h2>${data.subject}</h2>
                <p>Your source for the latest in cricket world</p>
            </div>
            
            <div class="cricket-content">
                <h3>Dear Cricket Enthusiast,</h3>
                <p>${data.message}</p>
                
                <div class="cricket-stats">
                    <div class="stat-item">
                        <h4>🏆</h4>
                        <p>Tournaments</p>
                    </div>
                    <div class="stat-item">
                        <h4>⭐</h4>
                        <p>Player Stats</p>
                    </div>
                    <div class="stat-item">
                        <h4>📅</h4>
                        <p>Match Schedule</p>
                    </div>
                </div>
                
                <p>Stay tuned for more exciting cricket action!</p>
            </div>
            
            <div class="cricket-footer">
                <p>Sent by: ${data.senderName}</p>
                <p>© 2024 Cricket Updates. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>`;
}

function tennisTemplate(data) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            .tennis-template {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                max-width: 600px;
                margin: 0 auto;
                background: linear-gradient(to right, #00b09b, #96c93d);
                color: white;
                padding: 20px;
                border-radius: 10px;
            }
            .tennis-header {
                text-align: center;
                padding: 30px;
                background: rgba(255,255,255,0.15);
                border-radius: 10px;
                margin-bottom: 25px;
            }
            .tennis-content {
                background: white;
                color: #2c3e50;
                padding: 30px;
                border-radius: 10px;
                margin: 20px 0;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .tournament-info {
                background: #f8f9fa;
                padding: 20px;
                border-left: 4px solid #00b09b;
                margin: 20px 0;
            }
            .tennis-footer {
                text-align: center;
                padding: 20px;
                margin-top: 20px;
                border-top: 2px solid rgba(255,255,255,0.3);
            }
        </style>
    </head>
    <body>
        <div class="tennis-template" id="email-template">
            <div class="tennis-header">
                <h1>🎾 Tennis Club Newsletter</h1>
                <h2>${data.subject}</h2>
                <p>Serving up the latest tennis news</p>
            </div>
            
            <div class="tennis-content">
                <h3>Hello Tennis Fan,</h3>
                <p>${data.message}</p>
                
                <div class="tournament-info">
                    <h4>🏆 Upcoming Tournament</h4>
                    <p>Grand Slam Season is approaching! Get ready for exciting matches.</p>
                    <ul>
                        <li>Australian Open: January</li>
                        <li>French Open: May</li>
                        <li>Wimbledon: July</li>
                        <li>US Open: August</li>
                    </ul>
                </div>
                
                <p>Keep practicing and see you on the court!</p>
            </div>
            
            <div class="tennis-footer">
                <p>Best regards,<br>${data.senderName}</p>
                <p>Love means nothing in tennis, but everything in life!</p>
            </div>
        </div>
    </body>
    </html>`;
}

function sportsTemplate(data) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            .sports-template {
                font-family: 'Arial', sans-serif;
                max-width: 600px;
                margin: 0 auto;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                padding: 20px;
                border-radius: 10px;
            }
            .sports-header {
                text-align: center;
                padding: 25px;
                background: rgba(0,0,0,0.2);
                border-radius: 10px;
                margin-bottom: 20px;
            }
            .sports-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 15px;
                margin: 20px 0;
            }
            .sport-card {
                background: rgba(255,255,255,0.9);
                color: #333;
                padding: 15px;
                border-radius: 8px;
                text-align: center;
            }
            .sports-content {
                background: white;
                color: #333;
                padding: 25px;
                border-radius: 10px;
                margin: 20px 0;
            }
            .sports-footer {
                text-align: center;
                padding: 20px;
                border-top: 2px solid rgba(255,255,255,0.3);
                margin-top: 20px;
            }
        </style>
    </head>
    <body>
        <div class="sports-template" id="email-template">
            <div class="sports-header">
                <h1>⚽ Sports Digest</h1>
                <h2>${data.subject}</h2>
                <p>All sports, all the time!</p>
            </div>
            
            <div class="sports-grid">
                <div class="sport-card">
                    <h3>⚽</h3>
                    <p>Football</p>
                </div>
                <div class="sport-card">
                    <h3>🏀</h3>
                    <p>Basketball</p>
                </div>
                <div class="sport-card">
                    <h3>🎾</h3>
                    <p>Tennis</p>
                </div>
                <div class="sport-card">
                    <h3>🏏</h3>
                    <p>Cricket</p>
                </div>
                <div class="sport-card">
                    <h3>🏊</h3>
                    <p>Swimming</p>
                </div>
                <div class="sport-card">
                    <h3>🏃</h3>
                    <p>Athletics</p>
                </div>
            </div>
            
            <div class="sports-content">
                <h3>Sports Enthusiast,</h3>
                <p>${data.message}</p>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h4>🏆 This Week's Highlights</h4>
                    <ul>
                        <li>Champions League matches</li>
                        <li>NBA playoffs update</li>
                        <li>Grand Slam preparations</li>
                        <li>Olympic qualifiers</li>
                    </ul>
                </div>
                
                <p>Stay active, stay healthy!</p>
            </div>
            
            <div class="sports-footer">
                <p>Yours in sports,<br>${data.senderName}</p>
                <p>"Sports do not build character. They reveal it." - Heywood Broun</p>
            </div>
        </div>
    </body>
    </html>`;
}

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Email transporter configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/preview', (req, res) => {
    const template = req.query.template || 'cricket';
    
    // Sample data for preview
    const previewData = {
        subject: 'Sample Subject',
        message: 'This is a sample message for preview. You can customize this when sending the actual email.',
        senderName: 'Preview User'
    };
    
    // Get the template HTML for preview
    let templateHtml = '';
    if (template === 'cricket') {
        templateHtml = cricketTemplate(previewData);
    } else if (template === 'tennis') {
        templateHtml = tennisTemplate(previewData);
    } else if (template === 'sports') {
        templateHtml = sportsTemplate(previewData);
    }
    
    res.render('preview', { 
        template: template,
        templateHtml: templateHtml
    });
});

app.post('/send-email', async (req, res) => {
    try {
        const { 
            to, 
            cc, 
            bcc, 
            subject, 
            message, 
            template,
            senderName 
        } = req.body;

        // Create template data
        const templateData = {
            subject: subject || 'No Subject',
            message: message || 'No Message',
            senderName: senderName || 'Email Template App'
        };

        // Get template HTML
        let htmlContent = '';
        if (template === 'cricket') {
            htmlContent = cricketTemplate(templateData);
        } else if (template === 'tennis') {
            htmlContent = tennisTemplate(templateData);
        } else if (template === 'sports') {
            htmlContent = sportsTemplate(templateData);
        }

        // Email options
        const mailOptions = {
            from: `"${senderName || 'Email Template App'}" <${process.env.SMTP_USER}>`,
            to: to,
            cc: cc || undefined,
            bcc: bcc || undefined,
            subject: subject || 'No Subject',
            html: htmlContent,
            text: message || 'No Message'
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        
        res.render('result', { 
            success: true, 
            messageId: info.messageId,
            template: template
        });
        
    } catch (error) {
        console.error('Error sending email:', error);
        res.render('result', { 
            success: false, 
            error: error.message 
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});