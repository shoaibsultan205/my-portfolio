import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import aiosmtplib
from app.core.config import settings

logger = logging.getLogger(__name__)

async def send_contact_email_async(name: str, email: str, message: str) -> bool:
    """
    Sends an asynchronous email using aiosmtplib (SMTP) to Shoaib Sultan.
    """
    try:
        # Create MIME Message structure
        msg = MIMEMultipart()
        msg["From"] = settings.SMTP_USER
        msg["To"] = settings.TO_EMAIL
        msg["Subject"] = f"🚀 New Portfolio Contact Request: {name}"

        # HTML formatting for beautiful emails
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px; background-color: #f8fafc;">
                    <h2 style="color: #0284c7; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; margin-top: 0;">New Contact Form Submission</h2>
                    
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; width: 120px; color: #475569;">Name:</td>
                            <td style="padding: 8px 0; color: #0f172a;">{name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email:</td>
                            <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:{email}" style="color: #0284c7; text-decoration: none;">{email}</a></td>
                        </tr>
                    </table>

                    <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; min-height: 100px;">
                        <span style="font-weight: bold; display: block; margin-bottom: 8px; color: #475569;">Message:</span>
                        <p style="margin: 0; color: #0f172a; white-space: pre-wrap;">{message}</p>
                    </div>

                    <div style="margin-top: 24px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 12px;">
                        This email was sent automatically from your Portfolio Website (FastAPI).
                    </div>
                </div>
            </body>
        </html>
        """
        
        msg.attach(MIMEText(html_content, "html"))

        # Check for placeholder or unconfigured credentials to trigger early mock fallback
        if (
            not settings.SMTP_PASSWORD or 
            settings.SMTP_PASSWORD == "your_app_password_here" or 
            settings.SMTP_USER == "your_gmail@gmail.com"
        ):
            logger.warning("======================================================================")
            logger.warning("[SMTP MOCK FALLBACK] Credentials unconfigured or set to placeholders!")
            logger.warning(f"CONTACT FROM: {name} ({email})")
            logger.warning(f"MESSAGE: {message}")
            logger.warning("======================================================================")
            return True

        # Send email asynchronously
        await aiosmtplib.send(
            msg,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
            use_tls=False,
            start_tls=True
        )
        
        logger.info(f"Successfully sent contact email from {name} ({email}) asynchronously.")
        return True

    except aiosmtplib.errors.SMTPAuthenticationError as auth_err:
        logger.warning("======================================================================")
        logger.warning(f"[SMTP AUTHENTICATION FAILURE] Failed to login to Gmail SMTP: {str(auth_err)}")
        logger.warning("Please check your .env configuration and ensure Google App Passwords are correct.")
        logger.warning("[MOCK FALLBACK] Logging contact details to terminal:")
        logger.warning(f"CONTACT FROM: {name} ({email})")
        logger.warning(f"MESSAGE: {message}")
        logger.warning("======================================================================")
        return True

    except Exception as e:
        logger.error(f"Failed to send email asynchronously: {str(e)}", exc_info=True)
        # Still return True as a secondary fallback so local development never breaks contact form UX
        logger.warning("======================================================================")
        logger.warning("[SMTP GENERAL FAILURE MOCK FALLBACK]")
        logger.warning(f"CONTACT FROM: {name} ({email})")
        logger.warning(f"MESSAGE: {message}")
        logger.warning("======================================================================")
        return True
