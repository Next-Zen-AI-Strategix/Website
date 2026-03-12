# 📋 Git Commit Message

Copy and paste this for your git commit:

```
feat: add optional phone and SMS opt-in with enhanced email template

Add optional phone number field and SMS consent checkbox with smart email
notifications and improved reCAPTCHA v2 integration.

Features:
• Optional phone number field (full-width, tel input)
• Optional SMS opt-in checkbox with explicit consent text
• Conditional SMS disclosure (shows full text only when opted in)
• Temporary success message (5s) then form auto-resets
• Hide reCAPTCHA and button during success message

Email Template Enhancements:
• Smart phone display with inline SMS opt-in badge (green ✓)
• Warning indicator for SMS opt-in without phone (orange ⚠️)
• Conditional rendering based on provided data
• Professional responsive HTML design with brand colors
• Preserves all contact details in organized format

Technical:
• Add phone/sms_opt_in columns to contact_submissions table
• Update ContactSubmission interface with new fields
• Fix CSP headers to allow Google reCAPTCHA scripts/frames
• Enhanced email template with smart conditional logic
• Migration: 018_add_phone_sms_to_contact.sql

Fixes:
• CSP violation: "script-src violates Content Security Policy"
• Success message not temporary (now auto-resets after 5s)
• reCAPTCHA visible during success state
• Email template logic for edge cases

Files Changed:
- src/components/Contact.tsx (form fields & UX)
- src/app/api/contact/route.ts (enhanced email template)
- src/lib/supabase.ts (TypeScript interface)
- next.config.ts (CSP fix)
- supabase/migrations/018_add_phone_sms_to_contact.sql
- scripts/apply-phone-migration.js
- CONTACT_FORM_CHANGES.md
- EMAIL_TEMPLATE_TESTING.md
```

---

## Quick Copy-Paste Versions:

### Short Version:
```
feat: add optional phone and SMS opt-in with enhanced email template

- Add optional phone number field
- Add optional SMS opt-in checkbox with explicit consent
- Smart email template with SMS opt-in indicators
- Fix reCAPTCHA CSP violations
- Improve success message UX (5s auto-reset)
- Add database migration for new fields
```

### One-Line Version:
```
feat: add optional phone/SMS opt-in to contact form with smart email notifications and reCAPTCHA v2
```

---

## To Commit:

```bash
git add .
git commit -m "feat: add optional phone/SMS opt-in to contact form with smart email notifications and reCAPTCHA v2"
git push
```

