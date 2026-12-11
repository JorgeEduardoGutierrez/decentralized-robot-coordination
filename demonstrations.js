const descriptions = {
  advance: {
    summary: "The escape agent predicts a conflict along the proposed route. The arm changes posture before the base reaches the affected part of the route.",
    detail: "The base keeps its route and the arm uses one escape action in this replay.",
  },
  replan: {
    summary: "The escape agent identifies a base transition that would cause an overlap. The navigation agent finds another route while the arm holds its posture during replanning.",
    detail: "The accepted route uses 18 base actions after one transition is blocked.",
  },
  clear: {
    summary: "The base follows the reviewed route. The reaching agent begins moving the arm when the bottle comes into its workspace.",
    detail: "The base takes 12 actions and the arm takes 11 reaching actions. The sampled poses show no geometric overlap.",
  },
  control: {
    summary: "The base follows its original route, carrying the mounted arm toward the sofa.",
    detail: "The arm and sofa share three cells at the first archived pose with a detected overlap.",
  },
};

const replay = document.querySelector("#replay");
const replayTitle = document.querySelector("#replay-title");
const replayDescription = document.querySelector("#replay-description");
const replayDetail = document.querySelector("#replay-detail");
const replayStatus = document.querySelector("#replay-status");
const replayMoments = document.querySelector("#replay-moments");
let selectedCase = document.querySelector(".case[aria-current]");
descriptions.pause = { summary: replayDescription.textContent, detail: "" };

document.querySelector("#replay-cases").addEventListener("click", (event) => {
  const nextCase = event.target.closest("a[data-case]");
  if (!nextCase || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();

  if (nextCase === selectedCase) {
    return;
  }

  replay.pause();
  replay.poster = nextCase.querySelector("img").src;
  replay.src = nextCase.href;
  replay.querySelector("a").href = nextCase.href;
  replay.querySelector("a").textContent = "Open this replay";
  replayTitle.textContent = nextCase.querySelector("strong").textContent;

  const description = descriptions[nextCase.dataset.case];
  replayDescription.textContent = description.summary;
  replayDetail.textContent = description.detail;
  replayMoments.hidden = nextCase.dataset.case !== "pause";

  selectedCase.removeAttribute("aria-current");
  nextCase.setAttribute("aria-current", "true");
  selectedCase = nextCase;
  replayStatus.textContent = replayTitle.textContent + " selected.";

  if (window.matchMedia("(max-width: 43rem)").matches) {
    replay.scrollIntoView({ block: "nearest" });
  }
});

replayMoments.hidden = false;
replayMoments.addEventListener("click", (event) => {
  const moment = event.target.closest("button[data-time]");
  if (!moment) {
    return;
  }
  replay.currentTime = Number(moment.dataset.time);
  replayStatus.textContent = moment.textContent.trim() + " selected.";
});
