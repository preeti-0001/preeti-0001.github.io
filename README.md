# Preeti Dudi, Robotics Engineer

Source for my portfolio: **https://preeti-0001.github.io**

M.Tech student in Automation & Robotics at DIAT, Pune (2025 to 2027), with four years of production software work before that.

## Live demos on the site

| Demo | Original project |
|---|---|
| LineBot following tape you draw | [Robotics-Workshop](https://github.com/preeti-0001/Robotics-Workshop) (`03_linebot.ino`) |
| Bug2 path planner | [path-planning-algorithms](https://github.com/preeti-0001/path-planning-algorithms) |
| Orange-ball robot control | [Robotics-Workshop](https://github.com/preeti-0001/Robotics-Workshop) |
| Quadcopter cascaded PID | [PID-controller](https://github.com/preeti-0001/PID-controller) |
| Stroop test | [Cognitive-Load-Estimation](https://github.com/preeti-0001/Cognitive-Load-Estimation-using-Red-Light-Pupilometry) |

The planner and quadcopter are JavaScript ports of my Python. `src/sims/sims.test.js` checks them against output recorded from the original scripts. The LineBot demo is a port of its Arduino sketch, checked against motor values worked out by hand.

## Run it

```bash
npm install
npm start        # development server
npm test         # check the ports
npm run build    # production build in build/
npm run deploy   # publish build/ to the gh-pages branch
```

Parts, projects, experience, skills and links are in `src/data.js`. The rest of the text is in `src/App.jsx`.

On Windows, if `npm test` fails with "reading 'config'", open the folder with an uppercase drive letter (`C:\...`).

## Photo credits

Part photos come from Wikimedia Commons. Authors and licences are listed in `credits` in `src/data.js` and shown in the site footer. The two robot images are illustrations assembled from those photos (CC BY-SA 4.0).

## Contact

[LinkedIn](https://www.linkedin.com/in/preeti-dudi) · [GitHub](https://github.com/preeti-0001)
