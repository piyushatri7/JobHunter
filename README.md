# 💼 JobHunter

**JobHunter** is an automated suite of Antigravity workflows for job search and application filling.

## 🚀 Workflows
- **🔍 [Search](file:///Users/piyush/IdeaProjects/JobHunter-1/automated_job_search.md)**: Finds and evaluates jobs from official company portals based on your resume and YOE.
- **📝 [Apply](file:///Users/piyush/IdeaProjects/JobHunter-1/automated_job_applier.md)**: Automatically fills application forms (Workday, Greenhouse, etc.) but **never submits** without your review.

## ⚙️ Setup
1.  **Configure Profile**: Fill in your details in [`config.js`](file:///Users/piyush/IdeaProjects/JobHunter-1/config.js).
2.  **Define Search**: Set your `targetOpenings` and `designations` in the same config.
3.  **Run**:
    - `Run the @automated_job_search workflow`
    - `Run the @automated_job_applier for [JOB_URL]`

## ✨ Features
- 🎯 **Strict Matching**: Only applies to roles that fit your resume/YOE.
- 🎬 **Playbacks**: Embeds video recordings of the scraping process.
- 🛡️ **Privacy**: Blocks tracking and accepts only necessary cookies.
- ⚖️ **Safety**: Human-in-the-loop — you perform the final "Submit" click.

