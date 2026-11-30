"use strict";

const campaign = { repositories: 89, merged: 88, authors: 2 };
const topics = {
  codingTools: {
    title: "How did you roll out AI coding tools to engineers?",
    body: "I wanted engineers to try Claude Code and Codex without anyone passing API keys around, so we serve them through AWS Bedrock. Engineers sign in with company SSO, each person gets their own model access, and usage is costed to the person who ran it. When someone asks what it costs, we have a straight answer, and we can widen access where it’s paying off.",
    next: ["evaluation", "assistant", "agents"],
    terms: /claude|codex|copilot|\bide\b|coding (?:assistant|tool|agent)s?|bedrock|ai.*(?:rollout|roll out)|(?:rollout|roll out).*\bai\b/i
  },
  evaluation: {
    title: "How do you know when to trust AI code review?",
    body: "We measure it. I set up an evaluation lab that runs AI reviewers over merge requests our engineers already reviewed and scores how closely they match. It shows which kinds of changes the AI catches reliably and where it still needs a person. I’d rather earn that trust with numbers than ask for it.",
    next: ["codingTools", "ownership", "lessons"],
    terms: /trust|evaluat|review.*\bai\b|\bai\b.*review|quality|\btest/i
  },
  environments: {
    title: "How does a new service get started?",
    body: "From our service template. One repo already holds the Go API, Lambda functions, Terraform, a local Docker environment, the CI pipeline and OpenAPI docs, and secrets stay encrypted in the repo with SOPS and KMS. A new service starts on the paved road instead of inventing its own, so the engineer’s first week goes to the feature, not the build.",
    next: ["migration", "delivery", "codingTools"],
    terms: /template|new service|scaffold|environment|local dev|onboard|getting started|start a service/i
  },
  brain: {
    title: "Can an agent learn from the last time it got something wrong?",
    body: "That’s why I designed and built a self-learning platform brain. Say an agent calls a deployment healthy and an engineer finds a problem it missed. I want the next run to have that correction, along with the evidence behind it. The agent can draw on that experience right away. Turning it into advice the whole team relies on takes another step.",
    next: ["lessons", "assistant", "ownership"],
    terms: /brain|self.learn|memor(?:y|ies)|learn from|repeat.*mistake/i
  },
  lessons: {
    title: "Who decides which lessons an agent keeps?",
    body: "One bad deploy can teach you something useful. It can also send you chasing a coincidence. I built in a way to check a lesson against what happened, let stale memories expire, and have a person review guidance before it becomes shared practice. The number I’d watch is how often the agent makes the same mistake again.",
    next: ["brain", "oncall", "deliveryFramework"],
    terms: /lessons|forget|shared guidance|knowledge|stale/i
  },
  deliveryFramework: {
    title: "What’s the most interesting thing you’ve built?",
    body: "I helped lead the team that built our agentic delivery framework. Before we built it, two engineers rolled out the same CI change across about 90 repositories. It took a month from the first request to the last merge. Now an engineer can file one ticket and spend their time on the services that need a different fix.",
    next: ["ownership", "backlog", "rollout", "director"],
    terms: /flagship|what.*(?:built|build)|what did you create/i
  },
  handsOn: {
    title: "Do you still get your hands dirty?",
    body: "Yes. Prototyping is one of my favorite parts of the job. I helped design and build an internal AI assistant for Gearbox engineers, and I had a hand in building the delivery framework too. I like taking an idea far enough that another engineer can try it. That first conversation about what worked and what was a pain tells me a lot about where to take the design.",
    next: ["brain", "assistant", "director"],
    terms: /hands.on|hands dirty|still (?:code|build|write)|coding as a director/i
  },
  director: {
    title: "How do you lead an infrastructure org?",
    body: "I pay attention to what engineers keep having to ask us for. Deploying a service is a good example. My team knows how to do that. My job is to help turn what we know into something other teams can use on their own. At Gearbox that meant leading a cloud migration, giving teams a common way to ship, and making sure they could see what happened after a deploy.",
    next: ["team", "oncall", "backlog", "handsOn"],
    terms: /lead.*(?:infra|org|team)|directorship|leadership style|run.*(?:team|org)|technical direction/i
  },
  ownership: {
    title: "Which part of the delivery framework is yours?",
    body: "I helped set the technical direction, led the work alongside the team, and contributed to the implementation. One design choice I care about is who does the checking. An agent can figure out how to change a particular service. Our pipelines can test that change before merge and check the service after deployment. I want the engineer handling an exception to see exactly which check needs their attention.",
    next: ["workflow", "brain", "handsOn", "director"],
    terms: /your role|contribut|ownership|which part|personally|did you lead/i
  },
  workflow: {
    title: "What happens after I file a ticket with the framework?",
    body: "Say you need to change how a CI job authenticates across a fleet of services. You describe the change once. The framework opens the requests together, so one repo doesn’t have to wait for the previous one to finish. Each can merge when its checks pass. If a service needs a different fix, an engineer picks up that specific case. That’s where I want my team spending its time.",
    next: ["rollout", "ownership", "outcome"],
    terms: /after.*ticket|one ticket|parallel|how (?:does |do )?(?:it|the framework|the agents?) works?|pipeline checks/i
  },
  origin: {
    title: "What work do you keep coming back to?",
    body: "I like the stretch between “this works on my laptop” and “somebody else can use it.” There’s usually a surprising amount of work hiding in there. At Gearbox I led a cloud migration that cut deployments from hours to minutes. These days I’m drawn to the same problem with agentic workloads. How much of that trip can we build into the platform so the next engineer gets it for free?",
    next: ["deliveryFramework", "delivery", "rollout"],
    terms: /passion|motivat|enjoy|love|interest|about you/i
  },
  assistant: {
    title: "How do engineers at Gearbox use the AI assistant you helped build?",
    body: "When something breaks, I want the person on call to spend their time figuring out what happened. I helped build our internal AI assistant at Gearbox to help triage incidents and manage the rotation. It picks up smaller jobs for us too, like pulling together release notes.",
    next: ["oncall", "codingTools", "brain"],
    terms: /assistant|release notes|triage|applied ai|ai tools/i
  },
  agents: {
    title: "Where do agents fit on an engineering team?",
    body: "Say we need the same change in dozens of services. The first one might take some thought. By the twentieth, what I want from my team is their judgment on the exceptions. I helped lead the team that built the agents and frameworks that can implement a change, run the checks, and bring the evidence back to an engineer. That’s what I mean by amplifying my team.",
    next: ["rollout", "outcome", "assistant"],
    terms: /agent|framework|amplif|automat|\bai\b/i
  },
  outcome: {
    title: "What do you mean by outcome engineering?",
    body: "A producer has an idea. What they want is a version the game team can try while everybody still remembers why it sounded fun. I’d start there and work backward. What does the ticket have to say? What can the platform build and check? Where does somebody need to make a call? Getting to that first hands-on reaction is the part of product engineering I care about.",
    next: ["delivery", "agents", "origin"],
    terms: /product|outcome|philosophy/i
  },
  rollout: {
    title: "How long did one CI change across ~90 repos take?",
    body: "The old rollout gives us a real yardstick. Two engineers opened about 90 requests for one CI change, and it took a month from the first request to the last merge. 99% of them merged. With the framework we can start all that work from one ticket. We designed for about a day end to end, with each service moving as soon as its own checks pass.",
    next: ["backlog", "workflow", "ownership"],
    terms: /89|90|rollout|fleet|repos|toil|calculat|numbers/i
  },
  backlog: {
    title: "Where does delivery still get stuck waiting?",
    body: "Dependency updates. We looked at more than 2,300 update requests. Even the ones that merged took about a week at the median, and about 1 in 20 were still open after more than 7 months. Opening a request is the easy part. The interesting platform problem is getting the routine ones finished and putting the ones that genuinely need a decision in front of the right engineer.",
    next: ["rollout", "agents", "delivery"],
    terms: /backlog|dependenc|waiting/i
  },
  delivery: {
    title: "How quickly can someone try a change?",
    body: "Our median from opening a merge request to its first dev deployment was 11 minutes. I care about that clock because it ends with something a teammate can try. If the idea misses, we learn that while it’s still cheap to change our minds. The next bit I want to shorten is the distance from someone having the idea to that first merge request.",
    next: ["migration", "outcome", "backlog"],
    terms: /quick|speed|fast|prototype|production|minutes|idea/i
  },
  migration: {
    title: "What did you change to get deployments down to minutes?",
    body: "I led the architecture and migration. We moved delivery from Perforce and Bamboo to GitLab CI/CD, put infrastructure in Terraform, and brought logs and metrics together in Datadog. Most individual environment transitions now take about a minute from the deployment trigger. A benefit I especially liked was seeing new hires arrive already familiar with the tools.",
    next: ["delivery", "team", "rollout"],
    terms: /migrat|deploy|terraform|gitlab|cloud|architecture/i
  },
  oncall: {
    title: "When does a director take a pager?",
    body: "When on-call gets unsustainable, our engineering leaders join the rotation until the workload improves. It’s easier to have an honest conversation about an alert once it’s woken you up, too. I wrote our incident-management framework and launch rotation. The principle behind both is pretty simple: make on-call not suck.",
    next: ["launch", "team", "assistant"],
    terms: /pager|on.call|alert|incident/i
  },
  launch: {
    title: "What do you practice before launch day?",
    body: "We run mock launches so engineers can practice investigating systems they don’t know well. That unfamiliarity matters. On launch day you may be the person holding the pager without being the person who built the service. I want people to have had a chance to work through that together before players are waiting on them.",
    next: ["oncall", "assistant", "career"],
    terms: /launch|rehears|drill/i
  },
  team: {
    title: "What changed as your two-person team grew?",
    body: "Our DevOps team started with two people. As it grew into a cloud infrastructure team, I moved us onto tools new hires were likely to know already: GitLab CI/CD, Terraform and Datadog. I also gave every service the same way to deploy and the same monitoring. New engineers often knew the tools on their first day. Once they understood how one service shipped, they understood the rest.",
    next: ["migration", "director", "oncall"],
    terms: /team|leadership|management|hiring/i
  },
  career: {
    title: "How did a network admin end up building AI tools?",
    body: "I started as a network administrator, led a development team at CGI Federal, then worked in DevOps at Electronic Arts. Now I lead cloud infrastructure at Gearbox and help build tools for our engineers. The jobs sound different on paper. The question I keep coming back to is pretty consistent: what keeps a good engineer from getting their idea into somebody’s hands?",
    next: ["origin", "assistant", "oncall"],
    terms: /career|background|experience|résumé|resume|history|network admin/i
  }
};

// Each question sits in exactly one place. Nested objects are follow-ups.
const branches = [
  { name: "Agentic delivery", summary: "One ticket across many services",
    tree: { deliveryFramework: { workflow: { rollout: {} }, ownership: {}, agents: {} } } },
  { name: "Technical direction", summary: "Leading an infrastructure org",
    tree: { director: { team: {}, handsOn: {}, outcome: {} } } },
  { name: "Design & architecture", summary: "The paved road, the service template and where work waits",
    tree: { migration: { delivery: {}, backlog: {} }, environments: {} } },
  { name: "Applied AI", summary: "Coding agents, AI review and the engineering assistant",
    tree: { codingTools: { evaluation: {} }, assistant: { brain: { lessons: {} } } } },
  { name: "On-call & incidents", summary: "Rotations, launches and the pager",
    tree: { oncall: { launch: {} } } },
  { name: "Background", summary: "How I got here",
    tree: { career: { origin: {} } } }
];
const topicsIn = tree => Object.entries(tree).flatMap(([id, children]) => [id, ...topicsIn(children)]);
const branchOf = {};
for (const branch of branches) for (const id of topicsIn(branch.tree)) branchOf[id] = branch;
const openBranches = new Set();

const panel = document.querySelector("#ask-panel");
const thread = document.querySelector("#ask-thread");
const launcher = document.querySelector("#ask-launch");
const choices = document.querySelector("#ask-choices");
function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}
function rolloutFigure() {
  const figure = element("figure", "ask-record");
  figure.append(element("figcaption", "", "One CI change · about a month"));
  const grid = element("div", "ask-grid");
  grid.setAttribute("aria-hidden", "true");
  for (let i = 0; i < campaign.repositories; i++) {
    const cell = element("i", i < campaign.merged ? "" : "unmerged");
    cell.style.setProperty("--delay", (i % 18) * 21 + "ms");
    grid.append(cell);
  }
  figure.append(grid, element("strong", "", `${Math.round(campaign.merged / campaign.repositories * 100)}% merged`), element("small", "", `GitLab merge history · ~90 repositories · ${campaign.authors} engineers by hand`));
  return figure;
}
function backlogFigure() {
  const states = [
    { label: "Open", count: 115, value: "7+ months", detail: "Median age of the updates still open, across about 30 repositories." },
    { label: "Merged", count: 1004, value: "~1 week", detail: "Median time from opening a dependency update to merging it." },
    { label: "Closed", count: 1211, value: "Half", detail: "Closed without merging, including updates replaced by newer ones." }
  ];
  const total = states.reduce((sum, state) => sum + state.count, 0);
  const figure = element("figure", "ask-record ask-backlog");
  const title = element("figcaption", "", "2,300+ dependency updates");
  const bar = element("div", "backlog-bar");
  bar.setAttribute("aria-hidden", "true");
  const controls = element("div", "backlog-options");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Inspect dependency requests by status");
  const reading = element("div", "backlog-reading");
  reading.setAttribute("aria-live", "polite");
  function select(selected) {
    const state = states[selected];
    reading.replaceChildren(element("strong", "", state.value), element("p", "", state.detail));
    Array.from(controls.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === selected)));
    Array.from(bar.children).forEach((segment, i) => segment.classList.toggle("selected", i === selected));
  }
  states.forEach((state, i) => {
    const segment = element("i", "");
    segment.style.flexGrow = state.count;
    bar.append(segment);
    const button = element("button", "", state.label + " · " + Math.round(state.count / total * 100) + "%");
    button.onclick = () => {
      select(i);
      gtag("event", "ask_chart_select", { chart: "dependency_updates", option: state.label });
    };
    controls.append(button);
  });
  figure.append(title, bar, controls, reading, element("small", "", "GitLab merge history · late 2026"));
  select(0);
  return figure;
}

const plateForAnswer = {
  deliveryFramework: "fleet", workflow: "fleet", ownership: "fleet",
  oncall: "pager", delivery: "clock"
};

function illustratedPlate(id) {
  const plate = askPlates[id];
  const figure = element("figure", "ask-plate plate-" + id);
  const art = element("div", "plate-art");
  // innerHTML is safe only because plate art is authored in ask-plates.js, never taken from input.
  art.innerHTML = '<svg aria-hidden="true" viewBox="0 18 360 180">' + plate.art + '</svg>';
  const title = element("figcaption", "", plate.title);
  const caption = element("p", "plate-caption", plate.caption);
  figure.append(art, title);
  if (plate.stages) {
    const controls = element("div", "plate-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Explore the delivery steps");
    caption.setAttribute("aria-live", "polite");
    const select = selected => {
      Array.from(controls.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === selected)));
      art.querySelectorAll(".plate-part").forEach((part, i) => part.classList.toggle("highlight", i === selected));
      caption.textContent = plate.notes[selected];
    };
    plate.stages.forEach((stage, i) => {
      const button = element("button", "", stage);
      button.onclick = () => {
        select(i);
        gtag("event", "ask_chart_select", { chart: id, option: stage });
      };
      controls.append(button);
    });
    select(0);
    figure.append(controls);
  }
  figure.append(caption);
  return figure;
}

const back = document.querySelector("#ask-back");
const forward = document.querySelector("#ask-forward");
const index = document.querySelector("#ask-index");
const locationLabel = document.querySelector("#ask-location");
const visits = [];
let position = -1;

const explored = new Set();

function questionButton(id, method) {
  const button = element("button", "", topics[id].title);
  button.type = "button";
  button.onclick = () => visit(id, undefined, method);
  return button;
}

// GA must not receive personal data, and visitors sometimes type their email or phone number.
const redact = text => text.replace(/\S+@\S+/g, "[email]").replace(/\+?\d[\d\s().-]{6,}\d/g, "[number]").slice(0, 100);

function visit(key, prompt, method) {
  if (topics[key]) explored.add(key);
  visits.splice(position + 1);
  visits.push({ key, prompt });
  position = visits.length - 1;
  render();
  if (method) gtag("event", "ask_question", {
    method,
    topic_id: key || "no_match",
    branch: branchOf[key]?.name || "none",
    question: redact(prompt || topics[key].title)
  });
}

// Light the wires from the root down to every read question. Siblings above the
// last lit child carry the wire past themselves, so the path stays unbroken.
function wire(list, items) {
  const last = items.map(([, lit]) => lit).lastIndexOf(true);
  items.forEach(([item, lit], i) => {
    item.classList.toggle("lit", lit);
    item.classList.toggle("wire-in", i <= last);
    item.classList.toggle("wire-through", i < last);
    list.append(item);
  });
  return list;
}

function conversationTree() {
  const current = visits.slice(0, position).map(step => step.key).filter(key => topics[key]).at(-1);
  if (current) openBranches.add(branchOf[current].name);
  const hasRead = tree => topicsIn(tree).some(id => explored.has(id));

  function questions(tree) {
    return wire(element("ul", ""), Object.entries(tree).map(([id, children]) => {
      const item = element("li", "map-junction");
      const button = questionButton(id, "tree");
      button.className = "map-node";
      if (explored.has(id)) button.classList.add("visited");
      if (id === current) button.setAttribute("aria-current", "step");
      else if (explored.has(id)) button.setAttribute("aria-label", topics[id].title + " (read)");
      item.append(button);
      if (Object.keys(children).length) item.append(questions(children));
      return [item, hasRead({ [id]: children })];
    }));
  }

  const branchItems = branches.map((branch, i) => {
    const ids = topicsIn(branch.tree);
    const read = ids.filter(id => explored.has(id)).length;
    const item = element("li", "map-junction map-branch");
    const toggle = element("button", "map-branch-node");
    toggle.type = "button";
    const label = element("span", "map-branch-label");
    label.append(element("strong", "", branch.name), element("small", "", branch.summary));
    toggle.append(element("span", "map-number", String(i + 1).padStart(2, "0")), label, element("span", "map-progress", `${read} of ${ids.length} read`));
    const list = questions(branch.tree);
    const setOpen = open => {
      list.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open) openBranches.add(branch.name);
      else openBranches.delete(branch.name);
    };
    setOpen(openBranches.has(branch.name));
    toggle.onclick = () => {
      setOpen(list.hidden);
      gtag("event", "ask_branch_toggle", { branch: branch.name, open: !list.hidden });
    };
    item.append(toggle, list);
    return [item, read > 0];
  });

  const map = element("section", "ask-map");
  const key = element("div", "map-key");
  key.append(element("strong", "", "Conversation tree"), element("span", "current", "Here"), element("span", "visited", "Read"), element("span", "", "Not read yet"));
  const start = element("li", "map-start");
  start.append(element("span", "map-start-node", "Pick a branch, then a question"), wire(element("ul", ""), branchItems));
  const root = element("ul", "map-root");
  root.append(start);
  map.append(key, root);
  return map;
}

function render(focus = true) {
  const { key, prompt } = visits[position];
  const topic = topics[key];
  const directory = key === "directory";
  thread.replaceChildren();
  choices.replaceChildren();
  choices.hidden = directory;
  locationLabel.textContent = directory ? "All questions" : branchOf[key]?.name || "Your question";
  index.disabled = directory;
  back.disabled = position === 0;
  forward.disabled = position === visits.length - 1;

  if (directory) {
    thread.append(conversationTree());
  } else {
    const group = element("article", "ask-turn");
    group.append(element("h3", "ask-prompt", prompt || topic.title), element("p", "ask-speaker", "Caleb"), element("p", "ask-answer", topic?.body || "I’d be happy to talk that one through over email. In here, try asking me about a rollout, the tools we use, or what happens when the pager goes off."));
    if (!topic) {
      const email = element("a", "ask-email", "Email Caleb ↗");
      email.href = "mailto:caleb.tote@gmail.com";
      group.append(email);
    }
    const illustration = plateForAnswer[key];
    const record = { rollout: rolloutFigure, backlog: backlogFigure }[key];
    if (illustration || record) {
      const text = element("div", "ask-reading");
      text.append(...Array.from(group.children));
      group.replaceChildren(text, illustration ? illustratedPlate(illustration) : record());
      group.classList.add("illustrated");
    }
    thread.append(group);
    choices.append(element("p", "ask-branch-label", "Keep going"), ...(topic?.next || ["assistant", "rollout", "oncall"]).map(id => questionButton(id, "follow_up")));
  }
  thread.scrollTop = 0;
  if (focus) thread.focus({preventScroll: true});
}

index.onclick = () => {
  visit("directory");
  gtag("event", "ask_tree_open", { questions_read: explored.size });
};
back.onclick = () => { if (position > 0) { position--; render(); gtag("event", "ask_history", { direction: "back" }); } };
forward.onclick = () => { if (position < visits.length - 1) { position++; render(); gtag("event", "ask_history", { direction: "forward" }); } };
const projectLauncher = document.querySelector("#ask-project");
let opener = launcher;
projectLauncher.hidden = false;
projectLauncher.onclick = () => {
  opener = projectLauncher;
  panel.showModal();
  gtag("event", "ask_open", { entry_point: "project_button" });
  if (visits[position]?.key !== "workflow") visit("workflow", undefined, "project_button");
};
launcher.hidden = false;
launcher.onclick = () => {
  opener = launcher;
  panel.showModal();
  gtag("event", "ask_open", { entry_point: "launcher" });
  if (!visits.length) visit("deliveryFramework", undefined, "start");
};
document.querySelector("#ask-close").onclick = () => panel.close();
panel.addEventListener("click", event => { if (event.target === panel) panel.close(); });
panel.addEventListener("close", () => {
  gtag("event", "ask_close", { questions_read: explored.size, steps: visits.length });
  opener.focus({preventScroll:true});
});
document.querySelector("#ask-form").onsubmit = event => {
  event.preventDefault();
  const input = document.querySelector("#ask-text");
  const prompt = input.value.trim();
  if (!prompt) return;
  const search = prompt.replace(/\b(?:agentic delivery|delivery framework)\b/gi, "").trim() || prompt;
  const match = Object.entries(topics).find(([, item]) => item.title.toLowerCase() === prompt.toLowerCase())
    || Object.entries(topics).find(([, item]) => item.terms.test(search));
  visit(match?.[0] || (/framework/i.test(prompt) ? "deliveryFramework" : undefined), prompt, "typed");
  input.value = "";
};
