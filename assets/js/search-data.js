// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-i-will-be-joining-upenn-cis-as-a-ph-d-student-starting-fall-2025-advised-by-prof-jiatao-gu",
          title: 'I will be joining UPenn CIS as a Ph.D. student starting Fall 2025,...',
          description: "",
          section: "News",},{id: "news-our-paper-jump-your-steps-optimizing-sampling-schedule-of-discrete-diffusion-models-has-been-accepted-at-iclr-2025-mentor-chieh-hsin-jesse-lai",
          title: 'Our paper “Jump Your Steps: Optimizing Sampling Schedule of Discrete Diffusion Models” has...',
          description: "",
          section: "News",},{id: "news-our-paper-concept-trak-understanding-how-diffusion-models-learn-concepts-through-concept-attribution-has-been-accepted-at-iclr-2026-mentor-chieh-hsin-jesse-lai",
          title: 'Our paper “Concept-TRAK: Understanding how diffusion models learn concepts through concept attribution” has...',
          description: "",
          section: "News",},{id: "news-i-started-a-part-time-research-internship-at-roblox-mentored-by-guande-he",
          title: 'I started a part-time research internship at Roblox, mentored by Guande He.',
          description: "",
          section: "News",},{id: "news-excited-to-release-ar-video-flowmap-few-step-ar-video-generation-without-dmd-hooray-mentor-guande-he",
          title: 'Excited to release AR Video FlowMap! Few-step AR video generation without DMD. Hooray!...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%65%6E%6B%65%65%6A%75%6E%69%6F%72%31@%73%6E%75.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=H8N2tHgAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
