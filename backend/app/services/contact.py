import smtplib
import re
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from os import getenv


class EmailService:
    def __init__(self):
        self.smtp_server = "smtp.gmail.com"
        self.smtp_port = 587
        self.sender_email = getenv("EMAIL_USER")
        self.sender_password = getenv("EMAIL_PASS")
        self.recipient_email = "gowthamarepalli09@gmail.com"

    def send_email(self, to_email: str, subject: str, html_content: str) -> bool:
        """Send email using SMTP"""
        try:
            message = MIMEMultipart("alternative")
            message["From"] = self.sender_email
            message["To"] = to_email
            message["Subject"] = subject
            message.attach(MIMEText(html_content, "html"))

            with smtplib.SMTP(self.smtp_server, self.smtp_port) as server:
                server.starttls()
                server.login(self.sender_email, self.sender_password)
                server.send_message(message)
            
            return True
        except Exception as e:
            print(f"Email sending error: {e}")
            return False

    def send_contact_emails(self, first_name: str, last_name: str, email: str, message: str) -> bool:
        """Send both notification email to owner and auto-reply to user"""
        try:
            # Email to site owner
            owner_email_html = self._get_owner_email_html(first_name, last_name, email, message)
            owner_subject = f"New Contact Form Submission from {first_name} {last_name}"
            
            # Auto-reply to user
            user_email_html = self._get_user_email_html(first_name, message)
            user_subject = "Thank you for contacting me!"

            # Send both emails
            owner_sent = self.send_email(self.recipient_email, owner_subject, owner_email_html)
            user_sent = self.send_email(email, user_subject, user_email_html)

            if owner_sent and user_sent:
                print(f"Contact form submission received from: {email} at {datetime.now().isoformat()}")
                return True
            return False
        except Exception as e:
            print(f"Contact email error: {e}")
            return False

    def _get_owner_email_html(self, first_name: str, last_name: str, email: str, message: str) -> str:
        """Generate HTML for owner notification email"""
        return f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
                New Contact Form Submission
            </h2>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #007bff; margin-top: 0;">Contact Details:</h3>
                <p><strong>Name:</strong> {first_name} {last_name}</p>
                <p><strong>Email:</strong> {email}</p>
            </div>
            
            <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #007bff; margin: 20px 0;">
                <h3 style="color: #333; margin-top: 0;">Message:</h3>
                <p style="line-height: 1.6; color: #555;">{message.replace(chr(10), '<br>')}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 15px; background-color: #e9ecef; border-radius: 5px;">
                <p style="margin: 0; font-size: 12px; color: #666;">
                    This email was sent from your portfolio website contact form.
                    <br>
                    Sent at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
                </p>
            </div>
        </div>
        """

    def _get_user_email_html(self, first_name: str, message: str) -> str:
        """Generate HTML for auto-reply email to user"""
        return f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
                Thanks for getting in touch!
            </h2>

            <p>Hi {first_name},</p>

            <p>
                I really appreciate you reaching out through my portfolio website! I've
                received your message and will get back to you as soon as I can.
            </p>

            <div style="background-color: #f1f3f5; padding: 15px; border-left: 4px solid #007bff; border-radius: 5px; margin: 20px 0;">
                <h4 style="color: #007bff; margin-top: 0;">Your message:</h4>
                <p style="font-style: italic; color: #555;">"{message}"</p>
            </div>

            <p>
                While you're waiting, feel free to check out some of my latest work or
                connect with me on social platforms:
            </p>
            <ul style="padding-left: 20px;">
                <li>
                    <a href="https://www.linkedin.com/in/gowtham-sriram-arepalli-71b79223a/" style="color: #007bff; text-decoration: none;">LinkedIn</a>
                </li>
                <li>
                    <a href="https://github.com/g-1-4" style="color: #007bff; text-decoration: none;">GitHub</a>
                </li>
            </ul>

            <p>
                Talk to you soon!<br>
                <strong>Gowtham Sriram Arepalli</strong>
            </p>

            <div style="margin-top: 30px; padding: 15px; background-color: #e9ecef; border-radius: 5px;">
                <p style="margin: 0; font-size: 12px; color: #666; text-align: center;">
                    This is an automated message—no need to reply. <br>
                    If something is urgent, feel free to contact me directly at
                    <a href="mailto:gowthamarepalli09@gmail.com" style="color: #007bff;">gowthamarepalli09@gmail.com</a>
                </p>
            </div>
        </div>
        """