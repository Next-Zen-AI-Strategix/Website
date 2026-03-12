# 📧 Email Template Testing Checklist

## Test Cases for Contact Form Email Notifications

### Test 1: Complete Form (Phone + SMS Opt-In) ✅
**Input:**
- Name: John Doe
- Email: john@example.com
- Phone: +1 (555) 123-4567
- Interest: AI Strategy & Consulting
- Details: Need AI consultation
- SMS Opt-In: ☑ Checked

**Expected Email:**
```
Name: John Doe
Email: john@example.com
Phone: +1 (555) 123-4567 ✓ SMS Opt-In (green)
Interest Area: AI Strategy & Consulting
Message: Need AI consultation
```

---

### Test 2: Phone Without SMS Opt-In
**Input:**
- Name: Jane Smith
- Email: jane@example.com
- Phone: +1 (555) 987-6543
- Interest: Data & Analytics
- Details: Data project inquiry
- SMS Opt-In: ☐ Unchecked

**Expected Email:**
```
Name: Jane Smith
Email: jane@example.com
Phone: +1 (555) 987-6543
Interest Area: Data & Analytics
Message: Data project inquiry
```
*(No SMS opt-in indicator)*

---

### Test 3: SMS Opt-In Without Phone ⚠️
**Input:**
- Name: Alex Johnson
- Email: alex@example.com
- Phone: *(empty)*
- Interest: Cloud Migration
- Details: Cloud consultation
- SMS Opt-In: ☑ Checked

**Expected Email:**
```
Name: Alex Johnson
Email: alex@example.com
SMS Opt-In: ⚠️ Agreed to SMS but no phone provided (orange)
Interest Area: Cloud Migration
Message: Cloud consultation
```

---

### Test 4: Minimal Form (No Phone, No SMS)
**Input:**
- Name: Sam Wilson
- Email: sam@example.com
- Phone: *(empty)*
- Interest: Cybersecurity Audit
- Details: Security review needed
- SMS Opt-In: ☐ Unchecked

**Expected Email:**
```
Name: Sam Wilson
Email: sam@example.com
Interest Area: Cybersecurity Audit
Message: Security review needed
```
*(No phone or SMS sections)*

---

## Verification Steps

For each test case:

1. **Fill the contact form** with test data
2. **Complete reCAPTCHA** verification
3. **Submit the form**
4. **Check email** at info@nextzenaistrategix.com
5. **Verify email contains**:
   - ✅ Correct name
   - ✅ Correct email (clickable mailto)
   - ✅ Phone (if provided)
   - ✅ SMS opt-in indicator (if applicable)
   - ✅ Interest area
   - ✅ Message content
   - ✅ Timestamp (date and time in ET)
   - ✅ Reply button works
6. **Check database** record in `contact_submissions`:
   - ✅ phone field stored correctly
   - ✅ sms_opt_in boolean stored correctly

---

## Email Visual Verification

### Colors:
- ✅ Header background: Black (#000000)
- ✅ Company name: Zen green (#D4FF00)
- ✅ SMS opt-in (with phone): Zen green (#D4FF00)
- ✅ SMS warning (no phone): Orange (#FFA500)
- ✅ Field labels: Gray (#999999)
- ✅ Content text: Dark gray (#333333)

### Layout:
- ✅ Responsive design (works on mobile)
- ✅ Clean white background
- ✅ Proper spacing between sections
- ✅ Message in bordered box with green accent
- ✅ Reply button centered
- ✅ Footer with timestamp

---

## Database Verification

Check Supabase `contact_submissions` table:

```sql
SELECT 
  name, 
  email, 
  phone, 
  interest, 
  sms_opt_in,
  created_at 
FROM contact_submissions 
ORDER BY created_at DESC 
LIMIT 10;
```

Expected results:
- ✅ phone: NULL or phone number string
- ✅ sms_opt_in: true or false (default: false)

---

## Edge Cases to Test

### Long Phone Numbers:
- International: +91 98765 43210
- With extension: +1 (555) 123-4567 ext. 890

### Special Characters in Message:
- Line breaks
- Quotes: "quoted text"
- Apostrophes: it's, don't
- Emojis: 🚀 📊 💡

### Spam/Bot Detection:
- reCAPTCHA should block bots
- Server-side verification should work

---

## Console Logs to Check

When form is submitted, check terminal for:

```javascript
{
  name: "...",
  email: "...",
  phone: "..." or undefined,
  company: undefined,
  interest: "...",
  smsOptIn: true or false,
  timestamp: "2026-03-12T..."
}
```

---

## Success Criteria

✅ All 4 test cases produce correct emails  
✅ Phone formatting preserved in email  
✅ SMS opt-in indicator shows correctly  
✅ Warning appears when SMS opted without phone  
✅ Email is responsive on mobile  
✅ Reply button works  
✅ Database stores data correctly  
✅ No errors in console  
✅ reCAPTCHA verification works  

---

**Status**: Email template fully implemented and ready for testing! 📧✅

