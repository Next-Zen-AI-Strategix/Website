# Contact Form Enhancement Summary

## Overview
Added optional phone number field and SMS opt-in checkbox to the contact form with proper reCAPTCHA v2 integration and improved UX.

## Changes Made

### 1. **Contact Form Component** (`src/components/Contact.tsx`)
   - ✅ Added optional `phone` field (tel input type)
   - ✅ Added optional `smsOptIn` checkbox
   - ✅ Conditional SMS disclosure text (shows full disclosure only when checkbox is checked)
   - ✅ Phone field displayed on its own row below name and email
   - ✅ Checkbox explicitly labeled as "I agree to receive text messages..." with "(Optional)" tag
   - ✅ Fixed success message behavior: hides reCAPTCHA and submit button when submitted
   - ✅ Form automatically reappears after 5 seconds with reset reCAPTCHA
   - ✅ Updated form state management to include new fields

### 2. **API Route** (`src/app/api/contact/route.ts`)
   - ✅ Added `phone` and `smsOptIn` parameters
   - ✅ Updated email template with smart phone display logic:
     - Shows phone with green ✓ SMS Opt-In badge when both provided
     - Shows phone alone when no SMS opt-in
     - Shows orange warning ⚠️ if SMS opted in without phone
     - Omits phone section entirely if not provided
   - ✅ Updated console logging to track new fields

### 3. **Database Schema**
   - ✅ Created migration `018_add_phone_sms_to_contact.sql`
   - ✅ Added `phone` column (TEXT, optional)
   - ✅ Added `sms_opt_in` column (BOOLEAN, default: false)
   - ✅ Added column comments for documentation
   - ✅ Created script `scripts/apply-phone-migration.js` to apply migration

### 4. **TypeScript Interfaces** (`src/lib/supabase.ts`)
   - ✅ Updated `ContactSubmission` interface with `phone?: string` and `sms_opt_in?: boolean`

### 5. **Content Security Policy** (`next.config.ts`)
   - ✅ Fixed CSP to allow reCAPTCHA scripts from `https://www.google.com` and `https://www.gstatic.com`
   - ✅ Fixed CSP to allow reCAPTCHA frames from `https://recaptcha.google.com`
   - ✅ Removed problematic `frame-ancestors` directive that was blocking Google frames

## Form Behavior

### Field Requirements:
- **Name**: Required ✅
- **Email**: Required ✅
- **Phone**: Optional 📱
- **Interest Area**: Required (dropdown) ✅
- **Project Details**: Required ✅
- **SMS Opt-In Checkbox**: Optional ✓
- **reCAPTCHA v2**: Required ✅

### SMS Disclosure:
- **When checkbox is unchecked**: Shows minimal authorization text
- **When checkbox is checked**: Shows full SMS disclosure with:
  - Terms and Conditions link
  - Privacy Policy link
  - Message frequency and rates warning
  - HELP/STOP instructions
  - Authorization statement

### Success Flow:
1. User fills form and completes reCAPTCHA
2. User clicks "Dispatch Message"
3. Form submits to database and sends email
4. Success message appears ("Message sent successfully! We'll be in touch soon.")
5. reCAPTCHA and submit button hidden during success state
6. After 5 seconds, form reappears with fresh reCAPTCHA
7. All form fields are reset to empty/default values

## Visual Layout

```
┌─────────────────────────────────────────┐
│ Name                 │ Email             │  (2-column grid)
├─────────────────────────────────────────┤
│ Phone Number (Optional)                 │  (full width)
├─────────────────────────────────────────┤
│ Interest Area                           │  (dropdown)
├─────────────────────────────────────────┤
│ Project Details                         │  (textarea)
├─────────────────────────────────────────┤
│ ☐ I agree to receive text messages...  │  (checkbox)
│   (Optional)                            │
├─────────────────────────────────────────┤
│ Authorization text                      │  (dynamic)
├─────────────────────────────────────────┤
│ [reCAPTCHA v2 Checkbox]                 │
├─────────────────────────────────────────┤
│ [Dispatch Message Button]               │
└─────────────────────────────────────────┘
```

## Database Migration

To apply the migration, run:
```bash
node scripts/apply-phone-migration.js
```

Or manually run the SQL in `supabase/migrations/018_add_phone_sms_to_contact.sql`.

## Testing Checklist

- [ ] Form loads with all fields
- [ ] Phone field is optional (form submits without it)
- [ ] SMS checkbox is optional (unchecked by default)
- [ ] Disclosure text changes when checkbox is toggled
- [ ] reCAPTCHA v2 checkbox appears and works
- [ ] Form submits successfully with phone + SMS opt-in
- [ ] Form submits successfully without phone + SMS opt-in
- [ ] Email received with phone number (when provided)
- [ ] Email shows SMS opt-in status
- [ ] Success message appears after submission
- [ ] reCAPTCHA and button disappear during success message
- [ ] Form reappears after 5 seconds with fresh reCAPTCHA
- [ ] No CSP errors in browser console
- [ ] Database stores phone and sms_opt_in correctly

## Environment Variables Required

Ensure these are set in `.env.local`:
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` - reCAPTCHA v2 Checkbox site key
- `RECAPTCHA_SECRET_KEY` - reCAPTCHA v2 secret key
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
- `BREVO_SMTP_LOGIN` - Brevo SMTP username
- `BREVO_SMTP_KEY` - Brevo SMTP password

## Notes

- Phone number validation is basic (HTML5 `tel` type)
- Consider adding phone number format validation/formatting library if needed
- SMS opt-in is stored in database for compliance tracking
- reCAPTCHA token is verified server-side before sending email
- Success message timeout is 5 seconds (adjustable in Contact.tsx)

