---
name: External mail hostname
description: Secure client hostname requirement for the externally hosted Falcon Contracting mailbox.
---

Use `decp10.mihanvps.com` as the incoming and outgoing server hostname in external email clients.

**Why:** The service at `mail.falconcontractinginc.com` presents a TLS certificate whose only valid name is `decp10.mihanvps.com`. Strict phone and laptop clients can reject the branded hostname with a certificate mismatch even though cPanel Webmail works.

**How to apply:** Configure IMAP on port 993 with SSL/TLS and SMTP on port 465 with SSL/TLS, or port 587 with STARTTLS. Use the full mailbox address as the username and enable SMTP authentication.

## Email migration requirement

The client wants to move from cPanel-hosted email to Google Workspace while retaining the existing business email address and email history.

**Why:** The user explicitly described those requirements for the client's transition.

**How to apply:** Treat copying existing mail and redirecting new incoming mail as separate operations. Preserve access to the source mailbox until imports, incoming delivery, and outgoing delivery have been verified. The hostname above describes the old hosting service, not Google's mail settings.