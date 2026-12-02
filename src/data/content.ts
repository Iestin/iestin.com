import aquariumDark from '../assets/projects/aquarium-dark.webp';
import aquariumLivestock from '../assets/projects/aquarium-livestock.webp';
import aquariumLog from '../assets/projects/aquarium-log.webp';
import fetch2m from '../assets/projects/fetch-2m.webp';
import fetch500k from '../assets/projects/fetch-500k.webp';
import fetchScene from '../assets/projects/fetch-scene.webp';
import recallFetch2018Fetch from '../assets/projects/recall-fetch-2018-fetch.webp';
import recallFetch2018Recall from '../assets/projects/recall-fetch-2018-recall.webp';
import recallFetchEpisode from '../assets/projects/recall-fetch-episode.webp';
import recallFetchTrees from '../assets/projects/recall-fetch-trees.webp';
import stardewNight from '../assets/projects/stardew-night.webp';
import stardewPlan from '../assets/projects/stardew-plan.webp';
import stardewSummer from '../assets/projects/stardew-summer.webp';
import stardewTrees from '../assets/projects/stardew-trees.webp';

export interface Role {
  title: string;
  dates: string;
  points: string[];
}

/** Profile links shown at the top of Career. */
export const profiles: Array<{ label: string; url: string }> = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/iestin/' },
  { label: 'GitHub', url: 'https://github.com/Iestin' },
];

export const employer = 'Tech Abilities, LLC (Earnware)';

export const roles: Role[] = [
  {
    title: 'Senior Software Developer',
    dates: 'June 2023 – Present',
    points: [
      'Own the backend of a daily lead-distribution pipeline, working directly with the Co-Owner and the Director of Delivery.',
      'Re-architected the pipeline onto PostgreSQL with staged migrations and a written rollout plan.',
      'Trained two developers through onboarding, pairing and code review.',
    ],
  },
  {
    title: 'Software Engineer',
    dates: 'March 2019 – June 2023',
    points: [
      'Built an email service provider integration, contact sharing between brands and automated DNS management.',
      'Migrated platform configuration to AWS Secrets Manager.',
      'Built reporting and admin tools in React and TypeScript.',
    ],
  },
];

export const skills: Array<{ group: string; items: string }> = [
  { group: 'Languages', items: 'TypeScript, JavaScript, SQL, Python, C#, C++, Java' },
  { group: 'Backend', items: 'Node.js, REST APIs, Docker, CI/CD' },
  { group: 'Frontend', items: 'React' },
  { group: 'AWS', items: 'Lambda, ECS, CDK' },
  { group: 'Data', items: 'PostgreSQL, DynamoDB, Elasticsearch, Redis' },
  { group: 'Other', items: 'Unity, AI-assisted development (Claude Code)' },
];

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectSection {
  title: string;
  paras: string[];
  images?: ProjectImage[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  stack: string[];
  body: string[];
  sections?: ProjectSection[];
  /** YouTube video id, shown as an embedded player. */
  video?: { id: string; title: string };
  link?: string;
  linkLabel?: string;
  /** Public GitHub repository, shown as a "Code on GitHub" link. */
  repo?: string;
}

export const projects: Project[] = [
  {
    slug: 'senior-project',
    name: 'Senior project: machine learning in Unity',
    tagline: 'Teaching a dog to fetch with reinforcement learning, 2018',
    stack: ['Unity', 'C#', 'ML-Agents', 'TensorFlow', 'Reinforcement learning'],
    body: [
      'My senior project at SUNY Fredonia, done with a project partner in 2018, a few months after Unity released its machine-learning toolkit. We trained an agent, a "dog", by reinforcement learning: it starts out moving at random and learns from rewards and penalties alone.',
    ],
    video: { id: 'nn_Q-3JmBFo', title: 'Senior project showcase video' },
    sections: [
      {
        title: 'Two tasks',
        paras: [
          'In the first, which we built together, the dog learns to find its owner on a 30 by 30 field. It can turn left, turn right or move forward, and it "sees" by casting 20 rays around itself. Reaching the owner earns +1 and leaving the field costs 1, with a tiny penalty every step so that it hurries.',
          'The second, Fetch, I built on my own. The dog has to pick up a ball first and then bring it to its owner.',
        ],
        images: [
          {
            src: fetchScene,
            alt: 'A green square field seen from above, with a small checkered cube, a red ball and a pale cylinder.',
            caption: 'Fetch: the dog (checkered cube) heads for the ball, with its owner at the lower left.',
          },
        ],
      },
      {
        title: 'Designing the rewards',
        paras: [
          'With small rewards, the dog learned to skip the ball. Fetching it took longer, every step cost a little, and so going straight to the owner scored better. That is the agent doing exactly what the numbers told it to.',
          'I made the rewards much sharper: +2 for the ball, +20 for delivering it, a penalty for arriving without it and a bigger one for leaving the field. After that it fetched the ball most of the time.',
        ],
      },
      {
        title: 'How long to train',
        paras: [
          'The simple task leveled off after about 100,000 of its 500,000 training steps. Fetch was still improving unevenly at 500,000, and I estimated it had only worked out the goal at around 400,000.',
          'Scaling by that ratio suggested 2 million steps. I ran it, and the curves took on the same shape as the simple task: reward climbing then flattening, random choices falling, episodes getting shorter.',
        ],
        images: [
          {
            src: fetch500k,
            alt: 'Three training graphs for Fetch over 500,000 steps: reward rising unevenly, entropy falling with bumps, and episode length staying high before dropping.',
            caption: 'Fetch at 500,000 steps: reward, randomness and episode length.',
          },
          {
            src: fetch2m,
            alt: 'The same three graphs for Fetch over 2 million steps, each leveling off cleanly.',
            caption: 'Fetch at 2 million steps.',
          },
        ],
      },
      {
        title: 'What it never learned',
        paras: [
          "Even after 2 million steps, if the dog couldn't see the ball it sometimes didn't bother looking and went straight to its owner. As I wrote in the paper, that's not much different from a real dog.",
        ],
      },
    ],
  },
  {
    slug: 'recall-and-fetch',
    name: 'Recall and Fetch',
    tagline: 'My 2018 senior project, rebuilt in Python',
    stack: ['Python', 'PyTorch', 'Gymnasium', 'Stable-Baselines3', 'Reinforcement learning'],
    body: [
      'Eight years after my senior project, I rebuilt it without Unity. The same two games are now plain Python, and the learning algorithm, PPO, is one I wrote myself instead of taking it from a toolkit. Then I added something new: squirrels, to see whether the dog could learn self-control.',
    ],
    sections: [
      {
        title: 'The same two games',
        paras: [
          'Both are played on a 30 by 30 field with no walls, using the rewards from the 2018 paper. In Recall the dog learns to go to its owner; the name is the dog-training term for coming when called. In Fetch it has to pick up a ball first.',
          'One thing changed. In 2018 the dog picked the ball up by touching it. Now picking up is an action the dog has to choose, with a switch for the old behavior so the two can be compared. The dog is also told whether it is carrying the ball, because its 20 rays of sight cannot see a ball it is holding.',
          'The drawings are made to work without color: every kind of object has its own shape.',
        ],
        images: [
          {
            src: recallFetchEpisode,
            alt: 'An animated top-down view of a square field. A blue dart, the dog, curves up to a green circle, the ball, then carries it to an orange star, the owner, leaving a dashed trail.',
            caption: 'A dog trained for 500,000 steps fetches the ball and brings it to its owner.',
          },
        ],
      },
      {
        title: 'Checking the games first',
        paras: [
          'Reinforcement learning fails quietly. A bug usually shows up as an agent that does not learn, not as a crash. So before writing my own PPO, I trained both games with an existing one, from Stable-Baselines3, to prove they can be learned.',
          'Each trained dog was scored over 1,000 games on layouts it had never started from. Recall reached 100% after 500,000 steps. Fetch averaged 83% across five training runs, and 98.5% after 2 million steps. A dog moving at random manages 6.5% and 0.1%.',
        ],
      },
      {
        title: 'What the numbers showed',
        paras: [
          'Results vary a lot from one training run to the next. A single run made choosing to pick up look better than automatic pickup. Five runs each showed no real difference.',
          'The shortcut from 2018 came back too. At 500,000 steps, the most common failure in Fetch is going straight to the owner without the ball. By 2 million steps it happens in fewer than 1 game in 200.',
        ],
      },
      {
        title: 'My own PPO',
        paras: [
          'The PPO is written from scratch in PyTorch, from the networks to the training loop, with tests for each part. It matches Stable-Baselines3 on CartPole, a standard test problem, and on both games: 99.9% on Recall and 99.2% on Fetch after 2 million steps.',
        ],
      },
      {
        title: 'Compared with 2018',
        paras: [
          'Set up like 2018, with automatic pickup and three actions, the new curves have the same shapes as the ones in the paper. Reward climbs and then flattens, randomness falls, and episode length spikes while the dog wanders before it learns where to go. The new dog learns faster: Fetch is close to its best score by 500,000 steps, where in 2018 it needed about 600,000.',
          'Rebuilding it also turned up something odd in the 2018 graphs. Rewards at the end of a game seem to have been counted about three times: Recall levels off near 3, though the most a game can score is 1.',
        ],
        images: [
          {
            src: recallFetch2018Recall,
            alt: 'Recall training graphs over 500,000 steps. Top row from 2018, bottom row from the rebuild: reward rises then flattens, entropy falls, and episode length spikes early then settles near 40 steps in both.',
            caption: 'Recall over 500,000 steps: the 2018 graphs on top, the rebuild below.',
          },
          {
            src: recallFetch2018Fetch,
            alt: 'Fetch training graphs over 2 million steps. Top row from 2018, bottom row from the rebuild, with the same three shapes as for Recall.',
            caption: 'Fetch over 2 million steps.',
          },
        ],
      },
      {
        title: 'Trees and squirrels',
        paras: [
          'Beyond 2018, the field can now have trees, which block both movement and sight, and squirrels. They wander, run from the dog and climb a tree to be safe. The dog catches one just by touching it, like an instinct, while picking up the ball stays a skill it has to learn.',
          'The plan was a test of self-control. A catch is fun right away, but the owner is annoyed by it, so on balance it is a mistake. Getting there took several experiments, and they taught more than the plan did.',
          'A distraction worth less than the goal is never chased. A reward later counts for less than one now, and a chase delays getting home, so ignoring squirrels was simply the better deal.',
          'A reward the dog has never had cannot tempt it. A running squirrel was never caught by chance, so the dog never found out that catching paid. It took a first stage with squirrels sitting still.',
          'Then the timing of the scolding mattered. When the owner\'s annoyance came at the end of the game, the dog kept catching squirrels and then stopped coming home, to put the penalty off. When it came straight after the catch, catches fell from about 0.8 a game to about 0.1, and the dog still came home every time. It is the same rule as in real dog training: correction has to come right away.',
          'The squirrel can learn as well. Dog and squirrel train in turns, and whichever is not learning is frozen, so to the learner it is just part of the game. Learned squirrels escape about 70% of the time.',
        ],
        images: [
          {
            src: recallFetchTrees,
            alt: 'Four fields side by side, each with hatched circles for trees, a pink diamond for a squirrel, an orange star for the owner and a blue dart for the dog with a dashed trail.',
            caption: 'Four games against squirrels that are learning too. Trees are hatched circles and squirrels are diamonds.',
          },
        ],
      },
    ],
    repo: 'https://github.com/Iestin/recall-and-fetch',
  },
  {
    slug: 'health-diary',
    name: 'Health diary',
    tagline: 'A private health diary that looks for patterns in how you feel',
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Next.js', 'React Native'],
    body: [
      'A web and mobile app for logging symptoms, meals, medication and sleep, and for finding out what might be linked to what. I use it myself, so the code is private.',
    ],
    sections: [
      {
        title: 'Pattern detection',
        paras: [
          'The core is statistics, not a language model. The detector compares what happened on a day with how I felt that day and up to two days later.',
          "It scores each pair with Fisher's exact test and relative risk, then applies a Benjamini-Hochberg correction so that testing hundreds of pairs doesn't produce false links.",
          'About 20 kinds of data feed it, from foods and nutrients to sleep, weather and heart rate.',
        ],
      },
      {
        title: 'AI assistant',
        paras: [
          'A chat assistant answers questions about your own entries, using about 15 tools to look things up.',
          'It is told not to diagnose. Questions about cause go through the detector, so the answer comes from the numbers and not from a guess.',
        ],
      },
      {
        title: 'Privacy',
        paras: [
          'Health data is encrypted field by field with AES-256-GCM.',
          'A second model call judges whether a detected link is plausible. Only the two names in the pair are sent, never the entries behind them.',
        ],
      },
      {
        title: 'Running it',
        paras: [
          'Tests run on every change, the database is backed up nightly in encrypted form, and the hosting suspends when idle to keep the cost low.',
        ],
      },
    ],
  },
  {
    slug: 'local-ai',
    name: 'Local AI stack',
    tagline: 'Three tools for running AI models on my own hardware',
    stack: ['Python', 'Flask', 'Ollama', 'Docker', 'SQLite', 'Claude Code'],
    body: [
      'Small open models run well on a home machine, but out of the box they can only chat. These three projects fit together to make them useful: a proxy that gives every model tools, a chat app, and a pipeline that puts the models to work writing code.',
    ],
    sections: [
      {
        title: 'hooty-ai: the proxy',
        paras: [
          'Sits between any app and Ollama, the program that runs the models. Apps talk to it exactly as they would to Ollama, and every model gains tools: web search, a calculator, reading files and web pages, sandboxed Python and a persistent memory.',
          "Models that can call tools do so directly. For the ones that can't, it works out what the question needs, runs the tool first and hands the model the result.",
          'It also routes each request to a suitable model (coding, vision, reasoning or chat) and has a dashboard for managing models. This one is public.',
        ],
      },
      {
        title: 'cove-chat: the chat app',
        paras: [
          'A chat interface for local models that works from any device on my network, phone included.',
          'It remembers facts across conversations and can search a personal knowledge base of uploaded documents, both using full-text search in SQLite.',
        ],
      },
      {
        title: 'code-conductor: task to pull request',
        paras: [
          'Give it a task and it produces a pull request for me to review. Claude Code plans the work and splits it into parts that touch different files. Local models draft the parts in parallel, with the work isolated in Docker containers. Claude Code then reviews the result, fixes what the local models got wrong, runs the tests and opens the pull request.',
          'The order of steps is fixed in code, so the models do the work but never decide what happens next. A web page shows the logs live and has a screen for reviewing and merging.',
          'I tested it by having it build a small aquarium log app, which it did over 28 merged pull requests.',
        ],
      },
    ],
    link: 'https://github.com/Iestin/hooty-ai',
    linkLabel: 'hooty-ai on GitHub',
  },
  {
    slug: 'stardew-crops',
    name: 'Stardew crop margins',
    tagline: 'A profit calculator for Stardew Valley crops and fruit trees',
    stack: ['Svelte', 'TypeScript', 'Vite', 'Cloudflare Workers'],
    body: [
      'Years ago I made a spreadsheet of every Stardew Valley crop, one sheet per season, to work out which ones were worth the seeds. This is that spreadsheet rebuilt as a web app, with the planning tools the spreadsheet never had.',
    ],
    sections: [
      {
        title: 'Season tables',
        paras: [
          'Each season has a table of every crop: harvests, costs, revenue and profit, sortable by any column. Fruit trees get a table of their own, with profit over three years, how much fruit the first season gives and the date a sapling pays for itself.',
        ],
        images: [
          {
            src: stardewSummer,
            alt: 'A wooden sign reading Stardew Crop Margins above a parchment table of summer crops, sorted by profit with Starfruit at the top.',
            caption: 'The summer table, sorted by profit.',
          },
          {
            src: stardewTrees,
            alt: 'A table of spring fruit trees, Cherry and Apricot, with their three-year profit, sapling and fruit prices, first-season fruit and payback date.',
            caption: 'Spring fruit trees, planted on Winter 1 so the first season is full.',
          },
        ],
      },
      {
        title: 'Planning a farm',
        paras: [
          'Custom tables are for planning a real farm. You pick crops, plant days, plot counts, fertilizer, where the seeds come from and your professions, and add fruit trees outdoors or in the greenhouse. Tables save in the browser and can be exported to a file, to back them up or move them to another device.',
        ],
        images: [
          {
            src: stardewPlan,
            alt: 'A custom plan named Year 2 spring, with cauliflower, potato and strawberry rows, two fruit tree rows and totals for cost, revenue and profit.',
            caption: 'A plan for a second spring: three crops, four cherry trees in the greenhouse and two apple trees outside.',
          },
        ],
      },
      {
        title: 'Getting the numbers right',
        paras: [
          'My old spreadsheet counted one harvest too many for most crops. The last one has to be ready by day 28, so only 27 days are usable after planting on day 1.',
          'Fertilizer and the Agriculturist profession speed crops up by adding their bonuses together, and the game rounds the days saved up, so the calculator does the same. Crops that grow across two seasons, like corn, keep producing through both.',
          'Fruit trees are worked out day by day, because their fruit gets better every year and the first season is often only partly in season.',
        ],
      },
      {
        title: 'The look',
        paras: [
          'Wooden frames, parchment, pixel fonts and trees that change color with the season. All of it is drawn for this app in CSS and small grids of text, not taken from the game.',
        ],
        images: [
          {
            src: stardewNight,
            alt: 'The fall fruit tree table at night, above a dark blue sky and orange pixel-art trees standing on grass.',
            caption: 'Night mode follows the system setting. In fall the trees turn orange.',
          },
        ],
      },
    ],
    link: 'https://iestin.com/p/stardew-crops/',
    linkLabel: 'Open the calculator',
    repo: 'https://github.com/Iestin/stardew-crops',
  },
  {
    slug: 'aquarium-diary',
    name: 'Aquarium Diary',
    tagline: 'An Android app for logging tanks, water and livestock',
    stack: ['React', 'TypeScript', 'Capacitor', 'IndexedDB', 'Tailwind'],
    body: [
      'A diary for aquarium tanks, built for one Android phone. It records water tests, maintenance and everything that happens to the animals, and it keeps all of it on the phone.',
    ],
    sections: [
      {
        title: 'One timeline',
        paras: [
          'Six kinds of entry share one log: water tests, water changes, additive doses, filter cleanings, medical events and deaths. Each tank shows them as a single timeline, grouped by day, with a filter for each kind.',
          'Medical covers illness, injury, recovery, pregnancy, births, eggs and molting. Tapping any entry opens it for editing.',
        ],
        images: [
          {
            src: aquariumLog,
            alt: 'Three phone screens: a list of two tanks with their latest water values, a tank log with a water test, a dose, a water change and snail eggs, and a menu of the six kinds of entry.',
            caption: 'The tank list, one tank\'s log, and the menu for adding an entry.',
          },
        ],
      },
      {
        title: 'Graphs and livestock',
        paras: [
          'Any water parameter can be graphed over 30 days, 90 days, a year or everything. Water changes are drawn as dashed lines, so you can see nitrate drop after each one.',
          'Each tank lists its species with a count. Snails and shrimp are hard to count, so a count can be marked as an estimate and is shown as ~30.',
          'Logging a death subtracts from the count and a birth adds to it. Editing or deleting the entry puts the numbers back. Tapping a species shows its history: when it was added, count changes, illnesses and deaths.',
        ],
        images: [
          {
            src: aquariumLivestock,
            alt: 'Three phone screens: a nitrate graph rising and falling with dashed lines at each water change, a livestock list with one count shown as about 30, and the history of the neon tetras.',
            caption: 'Nitrate over 90 days, the livestock list, and one species\' history.',
          },
        ],
      },
      {
        title: 'No server',
        paras: [
          'There is no account and no server. The data lives in the phone\'s own database, and a backup is a single file exported through Android\'s share sheet. Backups from older versions still import.',
          'It is a web app wrapped as an Android app with Capacitor. Tests cover the parts that change data, and every push runs them and publishes a signed build, so an update installs over the last version and keeps the data.',
        ],
      },
      {
        title: 'The look',
        paras: [
          'The header is a water gradient with a wave for its bottom edge, and each kind of entry has its own icon tile. Dark mode follows the phone\'s setting.',
        ],
        images: [
          {
            src: aquariumDark,
            alt: 'The same app in dark mode: the tank list, a tank log and the medical form with Molted selected, in deep navy with teal accents.',
            caption: 'Dark mode, with the medical form on the right.',
          },
        ],
      },
    ],
    link: 'https://github.com/Iestin/aquarium-diary/releases/latest',
    linkLabel: 'Download for Android',
    repo: 'https://github.com/Iestin/aquarium-diary',
  },
  {
    slug: 'this-site',
    name: 'This site',
    tagline: 'A desktop in the browser',
    stack: ['React', 'TypeScript', 'Vite', 'Cloudflare R2'],
    body: [
      'The fourth version of iestin.com. The first three are in the trash.',
    ],
    sections: [
      {
        title: 'How it works',
        paras: [
          'The windows are a small window manager written for this site: dragging, resizing, stacking, minimizing and keyboard focus, with no UI libraries.',
          'Photos are not part of the site itself. They live in a Cloudflare R2 bucket beside a list of titles and tags, and the gallery builds its filters from that list. A small script resizes each photo, strips its location data and uploads it.',
          'Shutterbug, the game, is written from scratch too. It has three levels, limited film and animals that each move in their own way.',
        ],
      },
    ],
    repo: 'https://github.com/Iestin/iestin.com',
  },
];
