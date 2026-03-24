---
description: Automated Personalized Job Hunt and Resume Matcher
---

# Automated Job Search Workflow

This workflow automates parsing your resume, dynamically locating career pages from company names, crawling career portals, evaluating Job Descriptions (JDs) for strict relevance during scraping, verifying link integrity, and outputting an organized table complete with video playbacks.

## 📥 Inputs & Configuration
When calling this workflow, the user should provide:
1. **Resume**: A file reference (e.g., `@[Resume.pdf]`) to extract skills and experience.
2. **Career Pages or Companies**: A list of explicit URLs to search, OR simply a list of Company Names (the agent will dynamically find their career portals).
3. **Search Configuration**: By default, you must pull configuration values from `/.agents/workflows/config.js`. If specific inputs are missing from the prompt or config, prompt the user for them sequentially:
   - **Target Openings**: The target number of strictly relevant job openings you want returned (e.g., `5`).
   - **Target Recency**: How recent the postings should be. Options: `1 day`, `3 days`, `1 week`, `2 weeks`, `1 month`.
   - **Location**: Specific cities or countries.
   - **Designations**: Specific roles to filter by. Supports multiple comma-separated values.
   - **Max Pages**: The maximum number of pagination pages to click through per company.

---

## 🚀 Execution Steps

### 0. Input Gathering & Validation (One by One)
- **CRITICAL**: Do NOT ask for all missing inputs at once. You must ask the user for each missing requirement **one by one** sequentially.
- You must explicitly ask the user for every single parameter below, confirming each one individually before asking the next. Refer to `/.agents/workflows/config.js` for the default values if the user hasn't explicitly provided them:
  1. **Resume**: The file reference (e.g., `@[Resume.pdf]`).
  2. **Career Pages or Companies**: The list of URLs to search, or just Company Names.
  3. **Target Openings**: The target number of strictly relevant job openings.
  4. **Target Recency**: How recent the postings should be (1 day, 3 days, 1 week, 2 weeks, 1 month).
  5. **Designations**: Specific roles to filter by. **CRITICAL**: You must ONLY search for these exact keywords provided by the user. Do NOT add, infer, or expand these keywords on your own.
  6. **Location**: Specific cities/countries.
  7. **Max Pages**: The number of pages of the career portal to search.
- Stop and wait for the user to answer the current question before moving to the next. Do not proceed to Step 1 until all 7 inputs have been explicitly answered.

### 1. Resume Analysis
- Use the `view_file` tool to read the user's provided resume.
- Identify the exact total years of experience (YOE), core technical skills, and past job applications.
- **Experience Calculation**: If the total Years of Experience (YOE) is not explicitly listed in the Professional Summary, you MUST mathematically infer the exact number of years and months by parsing the explicit start and end dates within the Work Experience section.
- **Identify Core Domain**: Strictly establish the user's domain (e.g. Web Backend vs. Systems Programming vs. UI) to avoid misalignments later.

### 2. Configure Constraints
- Parse the requested configuration.
- **Strict Keyword Adherence**: Formulate the search terms using ONLY the exact designations provided by the user in Step 0. Do NOT attempt to "optimize" or broaden the search by adding related titles (e.g., if the user provides "Backend Engineer", do NOT search for "Software Engineer" unless it was also explicitly provided).
- Systematically test these exact terms across the career portals with the requested recency limits.

### 3. Dynamic Career Page Discovery
- **CRITICAL: Official Portals Only**: You must actively use the `search_web` tool to find the **official** careers or jobs page hosted on the company's own domain or their dedicated ATS (e.g., Greenhouse, Lever, Workday, MyWorkdayJobs). 
- **FORBIDDEN**: Do NOT use third-party job aggregators or social platforms (e.g., LinkedIn, Instahyre, Indeed, Wellfound, Glassdoor) for scraping. If a search result points to one of these, ignore it and continue searching for the official company-hosted portal.
- Compile these discovered official URLs into a definitive list.

### 4. Career Page Crawling (Parallel Execution)
- Use `task_boundary` to group the searches.
- For each company URL (dynamically discovered or explicitly provided), invoke a separate parallel `browser_subagent`.
- **Subagent Instructions**:
  - **Cookie Preferences**: If asked for cookie preferences upon loading a page, immediately accept the MINIMUM possible cookies (e.g. click "Reject All" or "Necessary Only").
  - **Location Permissions**: If the site asks for your location permission, you MUST explicitly deny or block it. Do not allow location tracking.
  - **Clear Inputs**: Before typing anything into a search bar, filter, or input field, you MUST explicitly clear/delete the existing value so that the existing value doesn't corrupt your new query.
  - Navigate to the provided URL.
  - Navigate to the provided URL.
  - **Keyword-First Protocol**: You MUST first type and search for the exact **Designations** (keywords) provided. Only *after* the keyword search results are loaded should you apply the additional filters (**Location** and **Recency**) in the UI.
  - **10-Minute Timeout**: If a search for a single company takes more than **10 minutes** to complete (including filtering and JD evaluation), you MUST stop the search for that company and move to the next one in the list.
  - **Zero-Matches Rule**: If the keyword search or the subsequent filters result in zero matches for the exact keywords provided, **STOP** the search for that company immediately. Do NOT attempt to remove filters or search for alternative roles.
  - **Quality Rule**: A "zero result" is better than a "bad result". Only proceed if there are exact keyword matches.
  - Only after the filters are applied and the result set is narrowed should you browse through the search results up to the configured **Max Pages**.
  - Click on promising job postings to read the Job Description (JD).
  - **In-Phase YOE Filtering**: Evaluate the Required Years of Experience explicitly *during* the crawl phase itself. If a role does not match the user's YOE range (or domain expertise), discard it immediately. Do not include it in the final report.
  - **Close Tab**: When you have completed the search, you MUST explicitly use your `close_browser_window` tool (or shortcut) to actively destroy the browser tab BEFORE reporting your results back to me. Do not leave hanging/orphaned tabs.
  - Finally, after validating the tab is closed, return a consolidated list of the perfectly matched jobs including: *Company, Title, Location, Exact URL to JD, Explicit YOE required, and Date Posted.*

### 5. Strict Relevance Matching
- Cross-reference the extracted JDs against the user's resume.
- **Strict YOE Filtering**: Discard ANY roles that fall outside the user's actual Years of Experience range. Do NOT include senior stretch roles if they exceed the user's YOE.
- **Strict Domain Filtering**: Discard roles that require domain expertise the user lacks (e.g. strictly filter out 'Systems Programming' or 'Kernel Development' if the resume is strictly application/web-focused). 
- Only proceed with roles that are exact matches.

### 6. Final Link Verification
- Before trusting a link to go into the final results, use `read_url_content` or a validation `browser_subagent` to explicitly test that the `Link to Job Description` actually resolves to an active JD (avoiding 404s or broken portal links). Discard any role whose link fails validation.

### 7. Generate Output Table & Playbacks
- Create a markdown artifact (e.g., `job_hunt_results.md`).
- Present the final curated list of verified, strictly matched jobs in a Markdown table:
  
| Company Name | Job Designation | Location | Link to Job Description | Required YOE | Date Posted |
|---|---|---|---|---|---|
| (Name) | (Title) | (City) | [Apply Here](URL) | (e.g., 3+ years) | (e.g., 2 days ago) |

- **Video Playbacks**: Directly below the table, you MUST embed the WebP recordings ONLY for the companies that successfully resulted in a **final shortlisted job**. Do NOT embed playbacks for companies where the search yielded zero matching results. Use markdown syntax (`![Company Name Search Playback](/path/to/recording.webp)`) for the successful companies so the user can watch the successful scraping paths.

## 💡 Example Usage Prompt
```text
Run the automated job search workflow. 
Resume: @[Piyush_Resume.pdf]
Links: https://stripe.com/jobs, https://careers.uber.com
Config: Target Openings=3, Target Recency="1 week", Location="Bengaluru, India", Designations="Backend Engineer, Software Engineer", Max Pages=1
```
