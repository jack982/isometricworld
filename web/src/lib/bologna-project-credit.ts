/** Owner-specified public Bologna credit; only literal text/URLs enter the DOM. */
export const BOLOGNA_PROJECT_CREDIT = {
  id: 'bologna-project-credit',
  prefix: 'Based on ',
  project: 'Isometric World',
  projectUrl: 'https://github.com/krasun/isometricworld',
  middle: ' by Dmytro Krasun (MIT). Bologna adaptation and procedural rendering by ',
  author: 'Jacopo Penazzi',
  authorUrl: 'https://www.jacopopenazzi.it/?utm_source=bolognaisometrica',
  suffix: '.',
} as const;
export const bolognaProjectCreditText = () => {
  const c = BOLOGNA_PROJECT_CREDIT;
  return c.prefix + c.project + c.middle + c.author + c.suffix;
};
export function createBolognaProjectCredit(doc: Document) {
  const c = BOLOGNA_PROJECT_CREDIT, node = doc.createElement('span');
  node.id = c.id; node.className = 'credit bologna-project-credit';
  const project = doc.createElement('a'), author = doc.createElement('a');
  project.href = c.projectUrl; project.textContent = c.project;
  author.href = c.authorUrl; author.textContent = c.author;
  node.append(c.prefix, project, c.middle, author, c.suffix);
  return node;
}
/** Move ONE node between footer and video, retaining clickable links and avoiding duplicated text. */
export function installBolognaProjectCredit(doc: Document, retained: HTMLElement | null) {
  const footer = doc.getElementById('credits')!, video = doc.getElementById('video-credit')!;
  const node = doc.getElementById(BOLOGNA_PROJECT_CREDIT.id) ?? retained ?? createBolognaProjectCredit(doc);
  const sync = () => {
    let target = footer;
    if (doc.body.classList.contains('video')) {
      let slot = doc.getElementById('bologna-project-video-slot');
      if (!slot) { slot = doc.createElement('span'); slot.id = 'bologna-project-video-slot'; video.append(slot); }
      target = slot;
    }
    if (node.parentElement !== target) target.append(node);
  };
  sync();
  const observer = new doc.defaultView!.MutationObserver(sync);
  observer.observe(doc.body, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}
