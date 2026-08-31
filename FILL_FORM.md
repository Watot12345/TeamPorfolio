# KRYPTON DEV — Portfolio Content Fill Form
> Fill in every `[ ]` field below with real data, then hand it back and I will update all source files automatically.
> Leave any field as-is if you don't have it yet — it will stay as a placeholder.

---

## 1. COMPANY INFO

```yaml
company_name:        Krypton Dev Digital Solutions Inc.
tagline:             We build digital products that ship.
contact_email:       [ your@email.com ]
contact_phone:       [ +63 XXX XXX XXXX ]   # optional
location:            [ City, Country ]
website_url:         [ https://kryptondev.com ]

# Social links (leave blank if not applicable)
github_org_url:      [ https://github.com/kryptondev ]
facebook_url:        [ ]
linkedin_url:        [ ]
twitter_url:         [ ]
instagram_url:       [ ]
```

---

## 2. TEAM MEMBERS
> Repeat the block below for each member. Currently 4 slots — add more blocks if needed.

### Member 1
```yaml
name:            [ Full Name ]
role:            [ Lead Full-Stack Developer ]   # edit if different
bio:             |
  [ Write 2–3 sentences about this person's specialty,
    passion, and what they bring to the team. ]
skills:
  - [ Skill 1 ]
  - [ Skill 2 ]
  - [ Skill 3 ]
  - [ Skill 4 ]
  - [ Skill 5 ]
github_username: [ github-username ]
cv_file:         [ public/cvs/member1.pdf ]   # path after adding PDF to public/cvs/
avatar_image:    [ public/avatars/member1.jpg ]  # path after adding photo to public/avatars/
```

### Member 2
```yaml
name:            [ Full Name ]
role:            [ Frontend Engineer ]
bio:             |
  [ Write 2–3 sentences. ]
skills:
  - [ Skill 1 ]
  - [ Skill 2 ]
  - [ Skill 3 ]
  - [ Skill 4 ]
  - [ Skill 5 ]
github_username: [ github-username ]
cv_file:         [ public/cvs/member2.pdf ]
avatar_image:    [ public/avatars/member2.jpg ]
```

### Member 3
```yaml
name:            [ Full Name ]
role:            [ Backend & DevOps Engineer ]
bio:             |
  [ Write 2–3 sentences. ]
skills:
  - [ Skill 1 ]
  - [ Skill 2 ]
  - [ Skill 3 ]
  - [ Skill 4 ]
  - [ Skill 5 ]
github_username: [ github-username ]
cv_file:         [ public/cvs/member3.pdf ]
avatar_image:    [ public/avatars/member3.jpg ]
```

### Member 4
```yaml
name:            [ Full Name ]
role:            [ Mobile App Developer ]
bio:             |
  [ Write 2–3 sentences. ]
skills:
  - [ React Native ]
  - [ Flutter ]
  - [ Expo ]
  - [ Skill 4 ]
  - [ Skill 5 ]
github_username: [ github-username ]
cv_file:         [ public/cvs/member4.pdf ]
avatar_image:    [ public/avatars/member4.jpg ]
```

---

## 3. RESULTS / KEY METRICS
> Numbers shown on the homepage counter cards.

```yaml
metric_1:
  value:   [ 47 ]     # integer only
  suffix:  [ + ]      # e.g.  +  %  x
  label:   [ Projects Delivered ]

metric_2:
  value:   [ 98 ]
  suffix:  [ % ]
  label:   [ Client Satisfaction ]

metric_3:
  value:   [ 3 ]
  suffix:  [ x ]
  label:   [ Average ROI Uplift ]

metric_4:
  value:   [ 12 ]
  suffix:  [ + ]
  label:   [ Industries Served ]
```

---

## 4. CASE STUDIES
> STAR format. Three studies are shown by default — add a 4th block if needed.

### Case Study 1
```yaml
tag:       [ E-Commerce ]    # short category label shown on the card
title:     [ Revamping a Struggling Online Store ]

situation: |
  [ Describe the client's problem before you got involved.
    What was broken, slow, or missing? ]

task: |
  [ What were you hired/asked to do? ]

action: |
  [ What did you actually build / change / implement? ]

result: |
  [ One-sentence summary of the outcome. ]

metrics:
  - value: [ 3.2% ]
    label: [ New conversion rate (+300%) ]
  - value: [ 1.1s ]
    label: [ Mobile LCP (was 6.4s) ]
  - value: [ 61% ]
    label: [ Cart abandonment (was 91%) ]
```

### Case Study 2
```yaml
tag:       [ SaaS Dashboard ]
title:     [ Real-Time Analytics Dashboard at Scale ]

situation: |
  [ Describe the situation. ]

task: |
  [ What were you asked to do? ]

action: |
  [ What did you build? ]

result: |
  [ The outcome. ]

metrics:
  - value: [ <800ms ]
    label: [ Data latency (was 45s) ]
  - value: [ 50k+ ]
    label: [ Events/min sustained ]
  - value: [ 99.98% ]
    label: [ Uptime (6-month average) ]
```

### Case Study 3
```yaml
tag:       [ Mobile App ]
title:     [ Cross-Platform Delivery App from Zero ]

situation: |
  [ Describe the situation. ]

task: |
  [ What were you asked to do? ]

action: |
  [ What did you build? ]

result: |
  [ The outcome. ]

metrics:
  - value: [ 83 days ]
    label: [ Delivery (12-week deadline) ]
  - value: [ 40 ]
    label: [ Users onboarded in week 1 ]
  - value: [ 4.7★ ]
    label: [ App store rating ]
```

---

## 5. GALLERY / PROJECTS SHOWCASE
> Each item is a card in the deck. Currently 8 slots — add more if needed.

```yaml
project_1:
  label:     [ E-Commerce Storefront ]
  tag:       [ Web App ]
  image:     [ public/gallery/project1.jpg ]   # add image here, or leave blank for placeholder sketch

project_2:
  label:     [ Analytics Dashboard ]
  tag:       [ SaaS ]
  image:     [ public/gallery/project2.jpg ]

project_3:
  label:     [ Driver Mobile App ]
  tag:       [ iOS & Android ]
  image:     [ public/gallery/project3.jpg ]

project_4:
  label:     [ Corporate Portfolio ]
  tag:       [ Website ]
  image:     [ public/gallery/project4.jpg ]

project_5:
  label:     [ Booking Platform ]
  tag:       [ Mobile App ]
  image:     [ public/gallery/project5.jpg ]

project_6:
  label:     [ CRM System ]
  tag:       [ Enterprise ]
  image:     [ public/gallery/project6.jpg ]

project_7:
  label:     [ Fitness Tracker App ]
  tag:       [ iOS & Android ]
  image:     [ public/gallery/project7.jpg ]

project_8:
  label:     [ Real-Time Chat App ]
  tag:       [ Mobile App ]
  image:     [ public/gallery/project8.jpg ]
```

---

## 6. TESTIMONIALS
> Client quotes shown in the rotating carousel. Four slots by default.

### Testimonial 1
```yaml
quote: |
  [ "Write the exact quote from the client here — keep it 2–4 sentences." ]
client_name:  [ Client Full Name ]
client_role:  [ CEO, Company Name ]
```

### Testimonial 2
```yaml
quote: |
  [ "Write the exact quote." ]
client_name:  [ Client Full Name ]
client_role:  [ Founder, Company Name ]
```

### Testimonial 3
```yaml
quote: |
  [ "Write the exact quote." ]
client_name:  [ Client Full Name ]
client_role:  [ CTO, Company Name ]
```

### Testimonial 4
```yaml
quote: |
  [ "Write the exact quote." ]
client_name:  [ Client Full Name ]
client_role:  [ Founder, Company Name ]
```

---

## 7. CONTACT FORM BACKEND
> Where should submitted contact forms be sent?

```yaml
# Option A — Resend (recommended, already used in your personal portfolio)
resend_api_key:     [ re_XXXXXXXXXXXXXX ]
resend_to_email:    [ your@email.com ]
resend_from_email:  [ noreply@kryptondev.com ]

# Option B — Just email (mailto: fallback, no backend needed)
mailto_address:     [ your@email.com ]

# Option C — Leave as placeholder (form shows success but doesn't send)
use_placeholder:    true
```

---

## 8. TECH STACK ADDITIONS / REMOVALS
> List any icons you want added or removed from the stack grid.

```yaml
# Add these technologies (just the name — I'll find the icon)
add:
  - [ Technology Name ]
  - [ Technology Name ]

# Remove these technologies from the current list
remove:
  - [ Technology Name ]
  - [ Technology Name ]
```

---

## 9. ABOUT SECTION — CUSTOM COPY  *(optional)*
> If you want to write your own About/Mission paragraph instead of the generated one, paste it here.

```
[ Leave blank to keep the current generated copy, or write your own below: ]
```

---

## 10. HERO — CUSTOM HEADLINE  *(optional)*
> The current headline is:  **"We build digital products that ship."**
> Change it here if you want something different.

```
main_line:   [ We build digital products that ship. ]
accent_line: [ products that ship. ]   # this renders in handwriting font
subtitle:    [ A tight-knit team of full-stack engineers and designers who build
               web apps, mobile apps (iOS & Android), and everything in between —
               clean, fast, and shipped on time. ]
```

---

## HOW TO USE THIS FILE

1. **Fill in every `[ ]` field** with your real content above.
2. **Save this file** as `FILL_FORM.md` in the project root.
3. **Hand it back** — say *"apply the fill form"* and I will automatically:
   - Update `src/data/team.ts` with real names, bios, GitHub usernames
   - Update `src/data/results.ts` with real metrics
   - Update `src/data/caseStudies.ts` with real STAR content
   - Update `src/data/galleryItems.ts` with real project info
   - Update `src/data/testimonials.ts` with real client quotes
   - Wire up the contact form backend (Resend or mailto)
   - Add real CV PDFs to `public/cvs/` paths
   - Add real avatar photos to `public/avatars/` paths
   - Add real gallery images to `public/gallery/` paths

> **You don't need to touch any code.** Just fill in this file.
