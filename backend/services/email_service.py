import os
import asyncio
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from pydantic import EmailStr
from typing import Optional

_conf: Optional[ConnectionConfig] = None


def _get_conf() -> ConnectionConfig:
    global _conf
    if _conf is None:
        _conf = ConnectionConfig(
            MAIL_USERNAME=os.getenv("MAIL_USERNAME", ""),
            MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", ""),
            MAIL_FROM=os.getenv("MAIL_FROM", "noreply@todoapp.com"),
            MAIL_FROM_NAME=os.getenv("MAIL_FROM_NAME", "TodoApp"),
            MAIL_PORT=int(os.getenv("MAIL_PORT", "587")),
            MAIL_SERVER=os.getenv("MAIL_SERVER", "smtp.gmail.com"),
            MAIL_STARTTLS=os.getenv("MAIL_STARTTLS", "True").lower() == "true",
            MAIL_SSL_TLS=os.getenv("MAIL_SSL_TLS", "False").lower() == "true",
            USE_CREDENTIALS=True,
            VALIDATE_CERTS=True,
        )
    return _conf


def _build_html(assignee_name: str, task_title: str, task_description: str,
                priority: str, due_date: Optional[str]) -> str:
    priority_colors = {"high": "#ef4444", "medium": "#f59e0b", "low": "#22c55e"}
    priority_color = priority_colors.get(priority, "#6366f1")
    due_section = f"""
        <tr>
          <td style="padding:6px 0;color:#64748b;font-size:14px;">Due Date</td>
          <td style="padding:6px 0;font-size:14px;font-weight:600;color:#1e293b;">{due_date}</td>
        </tr>
    """ if due_date else ""

    return f"""
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;">
              <div style="font-size:36px;margin-bottom:8px;">✅</div>
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:-0.5px;">TodoApp</h1>
              <p style="margin:8px 0 0;color:#c7d2fe;font-size:14px;">Task Management</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:36px 40px;">
              <h2 style="margin:0 0 8px;font-size:20px;font-weight:700;color:#1e293b;">
                You've been assigned a task!
              </h2>
              <p style="margin:0 0 24px;color:#64748b;font-size:15px;line-height:1.6;">
                Hi <strong style="color:#1e293b;">{assignee_name}</strong>,<br/>
                A new task has been assigned to you. Here are the details:
              </p>

              <!-- Task Card -->
              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:24px;margin-bottom:24px;">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
                  <span style="background:{priority_color}15;color:{priority_color};font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;padding:4px 10px;border-radius:99px;border:1px solid {priority_color}40;">
                    {priority} priority
                  </span>
                </div>
                <h3 style="margin:0 0 8px;font-size:18px;font-weight:700;color:#0f172a;line-height:1.3;">
                  {task_title}
                </h3>
                {f'<p style="margin:0 0 16px;color:#475569;font-size:14px;line-height:1.6;">{task_description}</p>' if task_description else ''}

                <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border-top:1px solid #e2e8f0;padding-top:16px;">
                  {due_section}
                </table>
              </div>

              <p style="margin:0;color:#94a3b8;font-size:13px;line-height:1.5;">
                Log in to TodoApp to view full task details, update the status, or reach out to your team.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;border-radius:0 0 16px 16px;padding:20px 40px;text-align:center;border-top:1px solid #e2e8f0;">
              <p style="margin:0;color:#94a3b8;font-size:12px;">
                You received this email because a task was assigned to you in
                <strong style="color:#6366f1;">TodoApp</strong>.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
"""


async def send_task_assignment_email(
    assignee_email: str,
    assignee_name: str,
    task_title: str,
    task_description: str = "",
    priority: str = "medium",
    due_date: Optional[str] = None,
) -> None:
    """Send an email notification when a task is assigned. Silently logs errors."""
    username = os.getenv("MAIL_USERNAME", "")
    if not username or username == "your-gmail@gmail.com":
        print(f"[Email] Skipped — MAIL_USERNAME not configured (would email {assignee_email})")
        return

    html = _build_html(assignee_name, task_title, task_description, priority, due_date)
    message = MessageSchema(
        subject=f"📋 New Task Assigned: {task_title}",
        recipients=[assignee_email],
        body=html,
        subtype=MessageType.html,
    )
    try:
        fm = FastMail(_get_conf())
        await fm.send_message(message)
        print(f"[Email] Sent assignment email to {assignee_email}")
    except Exception as exc:
        print(f"[Email] Failed to send to {assignee_email}: {exc}")
