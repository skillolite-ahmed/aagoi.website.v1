AMANAH CAREERS — RENAME-ONLY MIGRATION

Use this on your latest GitHub checkout to preserve any edits made since December 7.
1. Download and extract this ZIP outside the repository. Keep rebrand.py and assets/ together.
2. Open a terminal inside your website repository (the folder with package.json and src/). Start with a clean Git working tree or back up your changes.
3. Run: python3 /path/to/Amanah-Careers-Rebrand-Tools/rebrand.py .
   This is a dry run; it only lists the files it would update.
4. Run the same command with --apply after reviewing the list.
5. Review git diff and git status. Run npm ci and npm run build in your normal development environment. Commit the changes after reviewing the website.

The script updates branding in text source files, filenames of known old logo assets, HTML metadata, package names and the small Difference visual hub. It retains actual old URLs/email addresses until you confirm the replacement endpoints. Existing replacement logos are not overwritten. The supplied PNG wordmarks are temporary typeset assets, not an approved new logo. The generic A favicon remains.

External Google Forms, Vercel domains, GitHub repository names and email accounts must be updated separately, if appropriate.
