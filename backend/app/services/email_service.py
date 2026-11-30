import smtplib
import logging
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings

logger = logging.getLogger(__name__)

GUIDE_HTML = """\
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#020617;font-family:system-ui,-apple-system,sans-serif">
  <table width="100%%" cellpadding="0" cellspacing="0">
    <tr><td align="center" style="padding:40px 20px">
      <table style="max-width:560px;width:100%%;background:#0f1117;border-radius:12px;overflow:hidden">
        <tr><td style="padding:32px 28px;text-align:center">
          <h1 style="color:#f7f8f8;font-size:22px;margin:0 0 8px">📈 Guia: Como Crescer no Instagram em 2026</h1>
          <p style="color:#8a8f98;font-size:14px;line-height:1.6;margin:0 0 20px">
            %s
          </p>
        </td></tr>
        <tr><td style="padding:24px 28px;background:#1a1d23">
          <table width="100%%">
            <tr>
              <td style="width:50%%;padding:0 10px;vertical-align:top">
                <h3 style="color:#d0d6e0;font-size:13px;margin:0 0 6px">🎯 1. Conteúdo consistente</h3>
                <p style="color:#8a8f98;font-size:12px;margin:0;line-height:1.5">Publique Reels diariamente. O algoritmo prioriza vídeos curtos nos primeiros 60 minutos.</p>
              </td>
              <td style="width:50%%;padding:0 10px;vertical-align:top">
                <h3 style="color:#d0d6e0;font-size:13px;margin:0 0 6px">⚡ 2. Engajamento inicial</h3>
                <p style="color:#8a8f98;font-size:12px;margin:0;line-height:1.5">Ative o algoritmo logo após publicar. Curtidas e visualizações nos primeiros minutos sinalizam relevância.</p>
              </td>
            </tr>
            <tr><td colspan="2" style="padding:10px 0"></td></tr>
            <tr>
              <td style="width:50%%;padding:0 10px;vertical-align:top">
                <h3 style="color:#d0d6e0;font-size:13px;margin:0 0 6px">👥 3. Seguidores segmentados</h3>
                <p style="color:#8a8f98;font-size:12px;margin:0;line-height:1.5">Escolha seguidores brasileiros para manter o perfil relevante para o algoritmo local.</p>
              </td>
              <td style="width:50%%;padding:0 10px;vertical-align:top">
                <h3 style="color:#d0d6e0;font-size:13px;margin:0 0 6px">🔄 4. Garantia de reposição</h3>
                <p style="color:#8a8f98;font-size:12px;margin:0;line-height:1.5">Se seus números caírem, a gente repõe. Sem custo extra, sem burocracia.</p>
              </td>
            </tr>
          </table>
        </td></tr>
        <tr><td style="padding:20px 28px;text-align:center">
          <p style="color:#62666d;font-size:11px;margin:0">
            Quer começar agora?<br>
            <a href="https://cloustore.online/register" style="color:#7170ff;text-decoration:none">Crie sua conta grátis no Clou →</a>
          </p>
        </td></tr>
      </table>
      <p style="color:#4a4d52;font-size:10px;margin:20px 0 0;text-align:center">
        Clou · Franco da Rocha, SP · Brasil<br>
        Se não quiser receber mais emails, responda com "sair".
      </p>
    </td></tr>
  </table>
</body>
</html>
"""


def send_guide_email(recipient_name: str, recipient_email: str) -> bool:
    """Envia o guia de Instagram por email. Retorna True se enviou com sucesso."""
    if not settings.SMTP_USER or not settings.SMTP_PASSWORD:
        logger.warning("SMTP não configurado — email não enviado")
        return False

    greeting = f"Olá, {recipient_name}! Preparamos um guia rápido com as estratégias que estão funcionando agora para crescer no Instagram. Segue abaixo:"
    html = GUIDE_HTML % greeting

    msg = MIMEMultipart("alternative")
    msg["Subject"] = "📈 Guia Grátis: Como Crescer no Instagram em 2026"
    msg["From"] = f"{settings.SMTP_FROM_NAME} <{settings.SMTP_FROM or settings.SMTP_USER}>"
    msg["To"] = recipient_email
    msg.attach(MIMEText(html, "html"))

    try:
        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
            server.starttls()
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
        logger.info(f"Guia enviado para {recipient_email}")
        return True
    except Exception as e:
        logger.error(f"Falha ao enviar email para {recipient_email}: {e}")
        return False