# Portfolio
Needs Node.js 18 or newer.

    npm install
    npm run dev      # open the address it prints
    npm run build    # production files in dist/

## Customize
- Text, links, skills, projects: src/data.js (tab title: index.html)
- Photos: src/assets/images/ (profile.jpg, project1.jpg, ...)
- Resume: put your PDF in src/assets/resume/
- Contact form: set formEndpoint in src/data.js (e.g. a Formspree URL)
Restart npm run dev if a newly added file doesn't appear.
