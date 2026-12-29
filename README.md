# Preeti Dudi, Robotics Engineer

Source for my portfolio: **https://preeti-0001.github.io**

M.Tech student in Automation & Robotics at DIAT, Pune (2025 to 2027), with more than three and a half years of production software work before that.

## Live demos on the site

| Demo | Original project |
|---|---|
| LineBot following tape you draw | [Robotics-Workshop](https://github.com/preeti-0001/Robotics-Workshop) (`03_linebot.ino`) |
| Bug2 path planner | [path-planning-algorithms](https://github.com/preeti-0001/path-planning-algorithms) |
| Orange-ball robot control | [Robotics-Workshop](https://github.com/preeti-0001/Robotics-Workshop) |
| Quadcopter cascaded PID | [PID-controller](https://github.com/preeti-0001/PID-controller) |
| Stroop test | [Cognitive-Load-Estimation](https://github.com/preeti-0001/Cognitive-Load-Estimation-using-Red-Light-Pupilometry) |

The planner and quadcopter are JavaScript ports of my Python. `src/sims/sims.test.js` checks them against output recorded from the original scripts. The LineBot demo is a port of its Arduino sketch, checked against motor values worked out by hand.

## One URL per job profile

| URL | Résumé |
|---|---|
| [/](https://preeti-0001.github.io/) and [/robotics/](https://preeti-0001.github.io/robotics/) | Robotics Software Engineer |
| [/embedded/](https://preeti-0001.github.io/embedded/) | Embedded Robotics & Firmware |
| [/computer-vision/](https://preeti-0001.github.io/computer-vision/) | Computer Vision & Perception |
| [/research/](https://preeti-0001.github.io/research/) | Robotics Research, Manipulation & RL |
| [/ai-ml/](https://preeti-0001.github.io/ai-ml/) | AI / ML & Generative AI |
| [/software/](https://preeti-0001.github.io/software/) | Software, Backend & Full-Stack |

Every page shows all projects. Each profile sets its intro, which projects come first, skills, résumé and link preview in `src/profiles.js`. The build writes one `index.html` per profile. To update a résumé, replace the file in `public/resumes/` and keep its name. A new profile also needs a preview image, `public/og/<slug>.png`. Visitors can switch profiles from the job title in the sidebar. Full-size portrait originals stay on my computer in `public/images/`, out of git and the build.

## Run it

```bash
npm install
npm start        # development server
npm test         # check the ports
npm run build    # production build in build/
npm run deploy   # publish build/ to the gh-pages branch
```

Project cards, parts, experience and links are in `src/data.js`. The text and demo behind each card are in `src/details.jsx`, and card pictures in `src/components/Thumb.jsx`.

On Windows, if `npm test` fails with "reading 'config'", open the folder with an uppercase drive letter (`C:\...`).

## Photo credits

Part photos come from Wikimedia Commons. Authors and licences are listed in `credits` in `src/data.js` and shown in the site footer. The two robot images are illustrations assembled from those photos (CC BY-SA 4.0).

## Contact

[LinkedIn](https://www.linkedin.com/in/preeti-dudi) · [GitHub](https://github.com/preeti-0001)
