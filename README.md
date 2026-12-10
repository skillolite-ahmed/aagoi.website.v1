# Amanah Careers — Official Website (Early Access)

> **Official Tagline:** Moving Your Career Forward.  
> **Brand Identity:** Amanah Careers provides personalised halal-focused career intelligence and job-search support for experienced IT and technology professionals. Our services welcome everyone, regardless of faith or background.

---

## 1. Brand Guidelines & Critical Spelling

- **Official Brand Name:** `Amanah Careers`
- **Spelling Requirement:** Use `Amanah Careers` in prose and `AMANAH CAREERS` in uppercase visual labels.
- **Palette System:**
  - Deep Navy: `#152D46`
  - Primary Blue: `#1269A8`
  - Bright Blue: `#1686D9`
  - Teal: `#17A6A0`
  - Off White: `#F7F9FC`
  - Surface White: `#FFFFFF`
  - Secondary Slate: `#526477`
  - Light Border: `#E5EAF0`

---

## 2. Technology Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 8](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Manrope (Headings), Inter (Body)

---

## 3. Project Structure

```text
amanah-careers-website/
├── public/
│   ├── amanah-careers-logo.png             # Full brand logo for light backgrounds
│   ├── amanah-careers-logo-transparent.png # Clean anti-aliased transparent wordmark
│   ├── amanah-careers-logo-white.png       # High-contrast white variant for dark navy surfaces
│   ├── favicon.svg                # Scalable vector brand favicon
│   └── favicon.png                # PNG favicon
├── src/
│   ├── assets/                    # Bundled brand assets
│   ├── components/
│   │   ├── Navbar.tsx             # Responsive header with smooth navigation & CTA
│   │   ├── Hero.tsx               # Two-column hero with animated ecosystem visual
│   │   ├── Purpose.tsx            # Purpose and Islamic source references
│   │   ├── About.tsx              # Career-search challenge and comparison
│   │   ├── Approach.tsx           # Four illustrated career-support services
│   │   ├── HalalScreening.tsx     # Proposed screening research approach
│   │   ├── Audience.tsx           # Who We Help (Experienced professionals & inclusive vision)
│   │   ├── Values.tsx             # Responsive career-support process timeline
│   │   ├── ActionKit.tsx          # Integrated career-support deliverables
│   │   ├── EarlyAccess.tsx        # Client early-access pathway
│   │   ├── Difference.tsx         # Technology, strategy and human understanding
│   │   ├── EthicalFoundation.tsx  # Ethical principles and inclusivity
│   │   ├── Contact.tsx            # Official verified email & phone channels
│   │   └── Footer.tsx             # Deep Navy footer with dynamic copyright
│   ├── config/
│   │   └── site.ts                # Central configuration (brand, forms, contacts, nav)
│   ├── App.tsx                    # Root application component
│   ├── main.tsx                   # React DOM entry point
│   └── index.css                  # Tailwind CSS v4 design tokens and global styles
├── index.html                     # Semantic HTML5, SEO metadata, fonts & Open Graph tags
├── package.json                   # Dependencies and npm scripts
├── tsconfig.json                  # TypeScript compiler options
├── vite.config.ts                 # Vite bundler configuration
└── README.md                      # Project documentation
```

---

## 4. Central Form & Contact Configuration

All enquiry pathways and contact points are managed centrally in `src/config/site.ts`:

- **Client Early-Access Form:** `https://forms.gle/TwFJn46dcSRjpyXh9`
- **Partnership / Collaboration Form:** `https://forms.gle/r735TNUF4Y8gwbf79`
- **Official Website:** `https://www.amanahcareers.com`
- **Official Contact Email:** `founder@amanahcareers.com`
- **Official Telephone:** `+91 9707146758`

---

## 5. Development & Local Testing

### Prerequisites
- Node.js 20.19+ (20.x) or 22.12+ (22.x or supported newer LTS)
- npm (v9+)

### Installation
```bash
npm ci
```

### Start Development Server
```bash
npm run dev
```
Navigate to `http://localhost:5173` to view the live site.

### Build for Production
```bash
npm run build
```
The output directory will be `dist/`.

### Preview Production Build
```bash
npm run preview
```

---

## 6. Git & GitHub Upload Instructions

When ready to publish to a new GitHub repository:

```bash
# 1. Initialize git in the project directory
git init

# 2. Stage all project files
git add .

# 3. Create initial commit
git commit -m "Initial commit: Amanah Careers career-support website"

# 4. Set default branch to main
git branch -M main

# 5. Link to your newly created GitHub repository
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git

# 6. Push code to GitHub
git push -u origin main
```

---

## 7. Vercel Deployment Instructions

1. Go to [Vercel Dashboard](https://vercel.com/new).
2. Click **Add New...** → **Project**.
3. Import your GitHub repository (`<YOUR-REPO-NAME>`).
4. Keep the default Vite build preset:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm ci`
5. Click **Deploy**.
6. Under **Project Settings** → **Domains**, add `www.amanahcareers.com` or your designated custom domain and follow DNS CNAME/A record configuration.
