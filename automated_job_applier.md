---
description: Automated Job Application Data Filler
---

# Automated Job Applier Workflow

This workflow automates the tedious process of manually filling out repetitive job application forms by scraping your universal profile data and directly injecting it into active portal DOMs.

## 📥 Inputs
1. **Application URLs**: The specific links to the job application portals (e.g. Workday, Greenhouse, Lever, specific company portals).
2. **Resume/Profile Data**: A reference to your resume (e.g. `@[Resume.pdf]`) or the completed local UI profile (`job_applier_ui/index.html`).

---

## 🚀 Execution Steps

### 1. Batch Initialization & Authentication Check
- Deploy `browser_subagent` instances to open the provided list of application links in parallel or rapid succession.
- **Login Wall Protocol**: If a portal requires authentication, use `notify_user` to prompt for login, but do NOT stop the processing of other links in the batch.
- At the transition between authentication and data filling, if any links are ready to be filled, proceed immediately without waiting for the user to finish submitted previous ones.

### 2. Multi-Page Data Extraction & Intelligent Injection
- Once authenticated, deploy the `browser_subagent` to map out every single field on the application page.
- **Batched DOM Extraction**: When parsing the DOM, aggressively extract ALL dropdown options, labels, and required field markers in one pass. This prevents needing to re-read the DOM repeatedly down the line.
- **Input Type Detection**: Pay attention to whether a field is pure text or a 'keyword search' type (e.g. Location autosuggest fields where you must type and then select a dropdown result).
- **Verify Prefilled Data**: If a portal has prefilled details (from previous applications or resume parsing), VERIFY them first. If they are accurate and match the profile data, DO NOT edit them.
- **Targeted Clearing**: If a field is blank or populated with incorrect/stale data, you MUST explicitly erase and clear it out before typing new information.
- **Click-Based Navigation**: Always prefer using explicit click commands on pagination components or section links (e.g., clicking the 'Next' button) over manual scrolling whenever available.
- If the application is multi-page, use these click sequences to powerfully navigate through all the required sections.

### 3. Batched Halt & Verification (CRITICAL SAFETY STEP)
- Fill out each application in the provided list as deeply as possible up until the final review screen.
- **Non-Blocking Operation**: Move to the next job application link in the batch as soon as the current one reaches the review page or hits a login wall.
- **DO NOT SUBMIT**: Under NO circumstances are you allowed to click the final "Submit Application" button autonomously.
- Once all openings in the current batch have been reached (either the review page or a login wall), provide a final report with screenshots for every completed form, asking the user to review all windows and perform final submissions.

### 4. Final Submission
- Once the user explicitly messages you confirming the data is correct (e.g., "looks good", "submit it"), you may trigger the final subagent to click the submission button and finalize the application.

## 💡 Example Usage
```text
Run the @automated_job_applier for https://apply.careers.microsoft.com/careers/apply?pid=1970393556847598
Resume: @[Piyush_Atri_Resume_Mar26.pdf]
```
