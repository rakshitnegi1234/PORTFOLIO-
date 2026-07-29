import { useEffect, useState } from 'react';

const BIO_TEXT =
  'Hi, I am Rakshit - a competitive programmer and full-stack AI developer. I build fast, practical web products with clean interfaces, strong problem-solving, and agent-powered workflows. This Windows XP portfolio lets recruiters explore my projects, resume, games, and AI builds through a desktop experience that feels nostalgic, polished, and interactive.';

const projects = [
  {
    appId: 'hybrid-graph',
    name: 'Hybrid Graph Project',
    type: 'AI Graph Demo',
    url: 'https://www.youtube.com/watch?v=dx9hd3zH8Nk',
    launchLabel: 'Watch demo',
    description: 'A hybrid GraphRAG knowledge retrieval prototype using Neo4j and Pinecone for factual, relationship, semantic, and multi-hop queries.',
    highlights: ['Neo4j + Pinecone', 'GraphRAG retrieval', 'RAGAS faithfulness'],
    status: 'Demo',
    accent: '#1d6fd8',
  },
  {
    appId: 'forgepilot',
    name: 'ForgePilot AI',
    type: 'AI SDE Team',
    url: 'https://ai-sde-team.vercel.app/',
    launchLabel: 'Open app',
    description: 'A multi-agent AI platform that converts natural-language requirements into working full-stack applications with live progress and deployable previews.',
    highlights: ['19-node LangGraph', 'Docker sandboxes', 'Gemini AI'],
    status: 'Live',
    accent: '#0f8f78',
  },
  {
    appId: 'reviewforge',
    name: 'ReviewForge',
    type: 'Review Platform',
    url: 'https://review-forge-five.vercel.app/login',
    launchLabel: 'Open login',
    description: 'An AI-powered GitHub PR review platform with repository connection, webhook setup, PR analysis, review posting, and history tracking.',
    highlights: ['GitHub Webhooks', 'Pinecone RAG', 'Better Auth'],
    status: 'Live',
    accent: '#9b3fcb',
  },
  {
    appId: 'agentforge',
    name: 'AgentForge',
    type: 'Agent Builder',
    url: 'https://agentforge-psi-drab.vercel.app/',
    launchLabel: 'Open app',
    description: 'A deployed multi-agent AI chat platform using microservices, Firebase auth, Redis sessions, MongoDB persistence, and LangGraph routing.',
    highlights: ['Microservices', 'LangGraph agents', 'AWS deployment'],
    status: 'Live',
    accent: '#d5602b',
  },
];

const skillGroups = [
  {
    title: 'Languages',
    items: ['C++ (STL)', 'JavaScript (ES6+)', 'TypeScript', 'Python'],
    accent: '#245edb',
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'LangGraph', 'LangChain'],
    accent: '#0f8f78',
  },
  {
    title: 'Tools & Platforms',
    items: ['Git/GitHub', 'MongoDB', 'Postgres SQL', 'Neo4j', 'Pinecone', 'Docker', 'AWS'],
    accent: '#9b3fcb',
  },
];

const codingStats = [
  '1st Runner-Up in Optica college DSA contest',
  'CodeChef 3-Star, max rating 1610',
  'Solved 500+ algorithmic problems on LeetCode',
];

const contactItems = [
  {
    label: 'Email',
    value: 'rakshitnegi7@gmail.com',
    href: 'mailto:rakshitnegi7@gmail.com',
    action: 'Send mail',
  },
  {
    label: 'Phone',
    value: '+91 9568363935',
    href: 'tel:+919568363935',
    action: 'Call',
  },
];

const profileItems = ['LinkedIn', 'Portfolio', 'LeetCode', 'GitHub'];

const gameShortcuts = [
  {
    appId: 'minesweeper',
    name: 'Minesweeper',
    description: 'Classic 10x10 minefield logic game.',
    icon: 'mine',
  },
  {
    appId: 'mario',
    name: 'Mario.exe',
    description: 'Tiny platform runner with coins and jumping.',
    icon: 'mario',
  },
  {
    appId: 'chess',
    name: 'Chess',
    description: 'Retro chess board for casual moves.',
    icon: 'chess',
  },
];

const MINE_ROWS = 10;
const MINE_COLS = 10;
const MINE_COUNT = 10;

function createMineBoard() {
  const minePositions = new Set();

  while (minePositions.size < MINE_COUNT) {
    const row = Math.floor(Math.random() * MINE_ROWS);
    const col = Math.floor(Math.random() * MINE_COLS);
    minePositions.add(`${row}-${col}`);
  }

  return Array.from({ length: MINE_ROWS }, (_, row) =>
    Array.from({ length: MINE_COLS }, (_, col) => {
      const hasMine = minePositions.has(`${row}-${col}`);

      return {
        row,
        col,
        hasMine,
        adjacentMines: 0,
        revealed: false,
        flagged: false,
      };
    }),
  ).map((rowCells, row, board) =>
    rowCells.map((cell, col) => ({
      ...cell,
      adjacentMines: countAdjacentMines(board, row, col),
    })),
  );
}

function getNeighborPositions(row, col) {
  const positions = [];

  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
      if (rowOffset === 0 && colOffset === 0) continue;

      const nextRow = row + rowOffset;
      const nextCol = col + colOffset;

      if (
        nextRow >= 0 &&
        nextRow < MINE_ROWS &&
        nextCol >= 0 &&
        nextCol < MINE_COLS
      ) {
        positions.push([nextRow, nextCol]);
      }
    }
  }

  return positions;
}

function countAdjacentMines(board, row, col) {
  return getNeighborPositions(row, col).filter(
    ([nextRow, nextCol]) => board[nextRow][nextCol].hasMine,
  ).length;
}

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

function revealSafeArea(board, startRow, startCol) {
  const nextBoard = cloneBoard(board);
  const queue = [[startRow, startCol]];
  const visited = new Set();

  while (queue.length > 0) {
    const [row, col] = queue.shift();
    const key = `${row}-${col}`;
    const cell = nextBoard[row][col];

    if (visited.has(key) || cell.flagged || cell.revealed) continue;

    visited.add(key);
    cell.revealed = true;

    if (cell.adjacentMines === 0 && !cell.hasMine) {
      getNeighborPositions(row, col).forEach(([nextRow, nextCol]) => {
        const nextCell = nextBoard[nextRow][nextCol];

        if (!nextCell.hasMine && !nextCell.flagged) {
          queue.push([nextRow, nextCol]);
        }
      });
    }
  }

  return nextBoard;
}

function revealAllMines(board) {
  return board.map((row) =>
    row.map((cell) => ({
      ...cell,
      revealed: cell.revealed || cell.hasMine,
    })),
  );
}

function hasWon(board) {
  return board
    .flat()
    .every((cell) => cell.hasMine || cell.revealed);
}

function ExplorerShell({ title, children, empty }) {
  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-2 border-b border-[#aca899] bg-[#f3f1e8] px-2 text-xs">
        <button type="button" className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-0.5">
          Back
        </button>
        <button type="button" className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-0.5">
          Search
        </button>
        <button type="button" className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-0.5">
          Folders
        </button>
      </div>

      <div className="flex h-8 items-center gap-2 border-b border-[#aca899] bg-[#fbfbf8] px-2 text-xs">
        <span className="text-[#555]">Address</span>
        <div className="flex-1 border border-[#7f9db9] bg-white px-2 py-0.5">
          C:\Portfolio\{title}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[170px_1fr]">
        <aside className="border-r border-[#91a7cf] bg-gradient-to-b from-[#dbe8fb] to-[#b8cef2] p-3 text-xs">
          <div className="rounded bg-white/70 p-2 shadow">
            <h3 className="mb-2 font-bold text-[#0f308b]">File and Folder Tasks</h3>
            <p>Open, organize, and inspect portfolio items.</p>
          </div>
          <div className="mt-3 rounded bg-white/70 p-2 shadow">
            <h3 className="mb-2 font-bold text-[#0f308b]">Details</h3>
            <p>{empty ? 'This folder is empty.' : `${projects.length} project folders`}</p>
          </div>
        </aside>

        <section className="overflow-auto bg-white p-4">
          {children}
        </section>
      </div>
    </div>
  );
}

function ProjectBadge({ accent, label }) {
  return (
    <span
      className="rounded-sm border border-black/15 px-2 py-0.5 text-[11px] font-bold text-white"
      style={{
        background: `linear-gradient(180deg, ${accent}, #16336f)`,
      }}
    >
      {label}
    </span>
  );
}

function ProjectFolderIcon({ accent, label }) {
  return (
    <span className="relative mb-2 block h-16 w-20">
      <span className="absolute left-1 top-2 h-4 w-9 rounded-t-sm border border-[#b78c1a] bg-[#f9d66a]" />
      <span className="absolute bottom-0 left-0 h-12 w-20 rounded-sm border border-[#b78c1a] bg-gradient-to-b from-[#ffe889] to-[#d7a928] shadow-[2px_3px_4px_rgba(0,0,0,0.24)]" />
      <span
        className="absolute bottom-2 left-3 grid h-8 w-14 place-items-center rounded-sm border border-white/60 text-[11px] font-black text-white shadow-inner"
        style={{ backgroundColor: accent }}
      >
        {label}
      </span>
    </span>
  );
}

function ProjectsExplorer({ onOpenWindow }) {
  return (
    <ExplorerShell title="AI Projects">
      <div className="mb-4 border border-[#b7c9e5] bg-gradient-to-r from-[#eef6ff] via-white to-[#f6fbff] p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0f308b]">Rakshit\\AI Projects</h2>
            <p className="mt-1 max-w-2xl text-sm leading-5 text-[#344057]">
              Live AI builds, product demos, and deployed agent tools collected in one portfolio folder.
            </p>
          </div>
          <div className="flex gap-2 text-xs">
            <ProjectBadge accent="#245edb" label={`${projects.length} items`} />
            <ProjectBadge accent="#148264" label="Live links" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded border border-[#c7d8f2] bg-[#fbfdff] p-3 shadow-[1px_2px_4px_rgba(49,106,197,0.16)] hover:border-[#7f9db9] hover:bg-[#eef6ff]"
          >
            <button
              type="button"
              onClick={() => onOpenWindow(project.appId)}
              onDoubleClick={() => onOpenWindow(project.appId)}
              className="flex w-full flex-col items-center rounded-sm p-2 text-center hover:bg-[#dcebff]"
              title={project.description}
            >
              <ProjectFolderIcon
                accent={project.accent}
                label={project.name
                  .split(' ')
                  .map((word) => word[0])
                  .join('')
                  .slice(0, 3)}
              />
              <span className="text-sm font-bold text-[#0f308b]">{project.name}</span>
              <span className="mt-1 text-xs text-[#555]">{project.type}</span>
            </button>

            <p className="mt-2 min-h-12 text-xs leading-5 text-[#333]">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-sm border border-[#c8c2ad] bg-[#fff8d6] px-1.5 py-0.5 text-[11px] text-[#5a4c10]"
                >
                  {highlight}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#d8e3f4] pt-3">
              <span className="text-[11px] font-bold uppercase text-[#316ac5]">
                {project.status}
              </span>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-[#7f9db9] bg-white px-2 py-1 text-xs font-bold text-[#0f308b] hover:bg-[#eef6ff]"
              >
                {project.launchLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </ExplorerShell>
  );
}

function ProjectDetailApp({ project }) {
  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-4 border-b border-[#aca899] bg-[#f3f1e8] px-3 text-xs">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Favorites</span>
        <span>Tools</span>
        <span>Help</span>
      </div>

      <div className="flex h-8 items-center gap-2 border-b border-[#aca899] bg-[#fbfbf8] px-2 text-xs">
        <span className="text-[#555]">Address</span>
        <div className="min-w-0 flex-1 truncate border border-[#7f9db9] bg-white px-2 py-0.5">
          {project.url}
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[190px_1fr] overflow-hidden">
        <aside className="border-r border-[#91a7cf] bg-gradient-to-b from-[#dbe8fb] to-[#b8cef2] p-3 text-xs">
          <div className="rounded bg-white/75 p-2 shadow">
            <h3 className="mb-2 font-bold text-[#0f308b]">Project Tasks</h3>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="block rounded-sm border border-[#7f9db9] bg-white px-2 py-1 text-center font-bold text-[#0f308b] hover:bg-[#eef6ff]"
            >
              {project.launchLabel}
            </a>
          </div>
          <div className="mt-3 rounded bg-white/75 p-2 shadow">
            <h3 className="mb-2 font-bold text-[#0f308b]">Details</h3>
            <p>{project.type}</p>
            <p className="mt-1">{project.status}</p>
          </div>
        </aside>

        <section className="min-h-0 overflow-auto bg-white p-5">
          <div className="mb-5 flex flex-wrap items-start gap-5">
            <ProjectFolderIcon
              accent={project.accent}
              label={project.name
                .split(' ')
                .map((word) => word[0])
                .join('')
                .slice(0, 3)}
            />
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold text-[#0f308b]">{project.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#333]">
                {project.description}
              </p>
            </div>
          </div>

          <div
            className="mb-5 h-24 border border-[#8ea7d6] p-3 text-white shadow-inner"
            style={{
              background: `linear-gradient(135deg, ${project.accent}, #0b1d42)`,
            }}
          >
            <div className="text-xs font-bold uppercase opacity-85">Project Folder</div>
            <div className="mt-3 text-xl font-black">{project.name}</div>
          </div>

          <h3 className="mb-2 text-sm font-bold text-[#0f308b]">Highlights</h3>
          <div className="grid gap-2 sm:grid-cols-3">
            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="border border-[#d8e3f4] bg-[#f8fbff] p-3 text-sm font-bold text-[#26344f]"
              >
                {highlight}
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="border-t border-[#aca899] bg-[#ece9d8] px-2 py-1 text-xs">
        {project.name}
      </div>
    </div>
  );
}

function TrashExplorer() {
  return (
    <ExplorerShell title="Recycle Bin" empty>
      <div className="flex h-full min-h-48 items-center justify-center text-sm text-[#555]">
        This folder is empty.
      </div>
    </ExplorerShell>
  );
}

function GameIcon({ type }) {
  if (type === 'mine') {
    return (
      <span className="grid h-14 w-14 grid-cols-3 gap-[2px] rounded-sm border-2 border-[#777] bg-[#c0c0c0] p-1">
        {Array.from({ length: 9 }).map((_, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className={`grid place-items-center border border-b-[#777] border-l-white border-r-[#777] border-t-white text-[9px] font-bold ${
              index === 4 ? 'bg-[#c90000] text-white' : 'bg-[#d7d7d7] text-[#0058e6]'
            }`}
          >
            {index === 4 ? '*' : index === 1 ? '1' : ''}
          </span>
        ))}
      </span>
    );
  }

  if (type === 'mario') {
    return (
      <span className="relative grid h-14 w-14 place-items-center rounded bg-[#63b8ff] shadow-inner">
        <span className="absolute bottom-0 h-4 w-full bg-[#3cad3c]" />
        <span className="z-10 text-3xl">M</span>
      </span>
    );
  }

  return (
    <span className="grid h-14 w-14 grid-cols-2 overflow-hidden rounded border border-[#333]">
      <span className="bg-white" />
      <span className="bg-[#333]" />
      <span className="bg-[#333]" />
      <span className="bg-white" />
    </span>
  );
}

function GamesFolder({ onOpenWindow }) {
  return (
    <ExplorerShell title="Games">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-5">
        {gameShortcuts.map((game) => (
          <button
            key={game.appId}
            type="button"
            onDoubleClick={() => onOpenWindow(game.appId)}
            onClick={() => onOpenWindow(game.appId)}
            className="flex flex-col items-center rounded p-2 text-center hover:bg-[#dcebff]"
            title={game.description}
          >
            <GameIcon type={game.icon} />
            <span className="mt-2 text-sm font-semibold">{game.name}</span>
            <span className="mt-1 text-xs text-[#555]">{game.description}</span>
          </button>
        ))}
      </div>
    </ExplorerShell>
  );
}

function NotepadApp() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    setTypedText('');
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedText(BIO_TEXT.slice(0, index));

      if (index >= BIO_TEXT.length) {
        window.clearInterval(interval);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex h-full flex-col bg-white text-[#111]">
      <div className="flex h-7 items-center gap-4 border-b border-[#d6d3c7] bg-[#ece9d8] px-2 text-xs">
        <span>File</span>
        <span>Edit</span>
        <span>Format</span>
        <span>View</span>
        <span>Help</span>
      </div>
      <textarea
        className="h-full resize-none bg-white p-3 text-sm leading-6 outline-none [font-family:'Lucida_Console','Courier_New',monospace]"
        value={`${typedText}${typedText.length < BIO_TEXT.length ? '|' : ''}`}
        readOnly
        aria-label="About me bio"
      />
    </div>
  );
}

function ResumeViewer() {
  return (
    <div className="flex h-full flex-col bg-[#7f7f7f]">
      <div className="flex h-8 items-center justify-between border-b border-[#aca899] bg-[#ece9d8] px-3 text-xs text-[#111]">
        <span>Resume.pdf</span>
        <a
          href="/Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-0.5 hover:bg-white"
        >
          Open in new tab
        </a>
      </div>
      <div className="min-h-0 flex-1 p-2">
        <iframe
          src="/Resume.pdf"
          title="Resume PDF"
          className="h-full w-full border border-[#333] bg-white"
        />
      </div>
    </div>
  );
}

function DriveCard({ iconLabel, name, detail, percent, color = '#5b5be8' }) {
  return (
    <button
      type="button"
      className="flex min-w-64 items-center gap-4 rounded border border-transparent p-2 text-left hover:border-[#7f9db9] hover:bg-[#eef5ff]"
    >
      <div className="grid h-12 w-12 place-items-center rounded bg-gradient-to-b from-[#fafafa] to-[#d2d2d2] text-lg font-bold text-[#245edb] shadow-inner">
        {iconLabel}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-bold">{name}</div>
        <div className="mt-1 h-3 w-full border border-[#8a8a8a] bg-white">
          <div
            className="h-full"
            style={{ width: `${percent}%`, backgroundColor: color }}
          />
        </div>
        <div className="mt-1 text-xs text-[#555]">{detail}</div>
      </div>
    </button>
  );
}

function MyComputerApp() {
  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-4 border-b border-[#aca899] bg-[#f3f1e8] px-3 text-xs">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Favorites</span>
        <span>Tools</span>
        <span>Help</span>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-5">
        <h2 className="mb-3 text-sm font-bold">System Information</h2>
        <div className="mb-6 h-px bg-[#d2d0c2]" />

        <dl className="space-y-3 text-sm">
          <div>
            <dt className="inline font-bold">OS: </dt>
            <dd className="inline">Windows XP Professional (Portfolio Edition)</dd>
          </div>
          <div>
            <dt className="inline font-bold">Processor: </dt>
            <dd className="inline">Creative Mind(TM) @ Maximum GHz</dd>
          </div>
          <div>
            <dt className="inline font-bold">RAM: </dt>
            <dd className="inline">Unlimited Imagination MB</dd>
          </div>
          <div>
            <dt className="inline font-bold">User: </dt>
            <dd className="inline">Rakshit</dd>
          </div>
          <div>
            <dt className="inline font-bold">Location: </dt>
            <dd className="inline">Portfolio Desktop</dd>
          </div>
        </dl>

        <h2 className="mb-3 mt-7 text-sm font-bold">Drives</h2>
        <div className="mb-3 h-px bg-[#d2d0c2]" />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <DriveCard
            iconLabel="C:\\"
            name="Local Disk (C:)"
            detail="Core system files"
            percent={72}
            color="#413bd8"
          />
          <DriveCard
            iconLabel="D:"
            name="Portfolio (D:)"
            detail="Projects, skills, and experience"
            percent={46}
            color="#7b5ce8"
          />
          <DriveCard
            iconLabel="Y:"
            name="YouTube (Y:)"
            detail="Open Internet Explorer to watch videos"
            percent={90}
            color="#29a8d8"
          />
        </div>
      </div>

      <div className="border-t border-[#aca899] bg-[#ece9d8] px-2 py-1 text-xs">
        My Computer
      </div>
    </div>
  );
}

function SkillsApp() {
  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-4 border-b border-[#aca899] bg-[#f3f1e8] px-3 text-xs">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Favorites</span>
        <span>Tools</span>
        <span>Help</span>
      </div>

      <div className="min-h-0 flex-1 overflow-auto bg-white">
        <section className="border-b border-[#b7c9e5] bg-gradient-to-r from-[#eef6ff] via-white to-[#f6fbff] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0f308b]">Skills</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-[#344057]">
                Full-stack AI development stack pulled from the updated resume.
              </p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-sm border border-[#7f9db9] bg-gradient-to-b from-[#ffffff] to-[#d8e7ff] text-2xl font-black text-[#245edb] shadow-inner">
              SK
            </div>
          </div>
        </section>

        <section className="grid gap-4 p-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="border border-[#c7d8f2] bg-[#fbfdff] p-3 shadow-[1px_2px_4px_rgba(49,106,197,0.14)]"
            >
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="h-8 w-2 rounded-sm"
                  style={{ backgroundColor: group.accent }}
                />
                <h3 className="text-sm font-bold text-[#0f308b]">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-[#b7c9e5] bg-white px-2 py-1 text-xs font-bold text-[#26344f]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="px-5 pb-5">
          <div className="border border-[#d8e3f4] bg-[#f8fbff] p-4">
            <h3 className="mb-3 text-sm font-bold text-[#0f308b]">
              Competitive Programming
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {codingStats.map((stat) => (
                <div
                  key={stat}
                  className="border-l-4 border-[#245edb] bg-white px-3 py-2 text-sm font-semibold text-[#26344f]"
                >
                  {stat}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="border-t border-[#aca899] bg-[#ece9d8] px-2 py-1 text-xs">
        Skills from Resume.pdf
      </div>
    </div>
  );
}

function ContactApp() {
  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-4 border-b border-[#aca899] bg-[#f3f1e8] px-3 text-xs">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Favorites</span>
        <span>Tools</span>
        <span>Help</span>
      </div>

      <div className="min-h-0 flex-1 overflow-auto bg-white p-5">
        <div className="mb-5 border border-[#b7c9e5] bg-gradient-to-r from-[#eef6ff] via-white to-[#f6fbff] p-4">
          <h2 className="text-2xl font-bold text-[#0f308b]">Contact Rakshit</h2>
          <p className="mt-1 text-sm leading-6 text-[#344057]">
            Competitive programmer and full-stack AI developer.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group border border-[#c7d8f2] bg-[#fbfdff] p-4 shadow-[1px_2px_4px_rgba(49,106,197,0.14)] hover:border-[#7f9db9] hover:bg-[#eef6ff]"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase text-[#316ac5]">
                  {item.label}
                </span>
                <span className="rounded-sm border border-[#7f9db9] bg-white px-2 py-1 text-xs font-bold text-[#0f308b] group-hover:bg-[#f8fbff]">
                  {item.action}
                </span>
              </div>
              <div className="break-words text-lg font-bold text-[#111]">
                {item.value}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-5 border border-[#d8e3f4] bg-[#f8fbff] p-4">
          <h3 className="mb-3 text-sm font-bold text-[#0f308b]">
            Profiles Listed On Resume
          </h3>
          <div className="flex flex-wrap gap-2">
            {profileItems.map((profile) => (
              <span
                key={profile}
                className="rounded-sm border border-[#b7c9e5] bg-white px-3 py-1.5 text-sm font-bold text-[#26344f]"
              >
                {profile}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#aca899] bg-[#ece9d8] px-2 py-1 text-xs">
        Contact details from Resume.pdf
      </div>
    </div>
  );
}

function getYouTubeVideoId(value) {
  const trimmedValue = value.trim();

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmedValue)) {
    return trimmedValue;
  }

  try {
    const url = new URL(trimmedValue);
    const hostname = url.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      return url.pathname.split('/').filter(Boolean)[0] ?? null;
    }

    if (hostname.endsWith('youtube.com')) {
      if (url.pathname === '/watch') {
        return url.searchParams.get('v');
      }

      const [, type, id] = url.pathname.split('/');
      if (['embed', 'shorts', 'live'].includes(type)) {
        return id;
      }
    }
  } catch {
    return null;
  }

  return null;
}

const IE_HOME = {
  address: 'https://www.youtube.com/',
  type: 'home',
};

const IE_DEFAULT_VIDEO = {
  address: 'https://www.youtube.com/watch?v=dx9hd3zH8Nk',
  type: 'video',
  videoId: 'dx9hd3zH8Nk',
};

const youtubeHomeCategories = [
  'All',
  'FIFA World Cup',
  'Live',
  'Music',
  'Cristiano Ronaldo',
  'Mixes',
  'News',
  'Machine learning',
  'AI',
  'Pop Music',
  'Soundtracks',
  'Recently uploaded',
];

const youtubeHomeVideos = [
  {
    title: 'BRAZIL VS NORWAY ROUND OF 16 FIFA WORLD CUP LIVE MATCH REACTION',
    channel: 'Divyansh',
    meta: '3.9K watching',
    badge: 'LIVE',
    videoId: '08tL8ekwwM0',
    gradient: 'from-[#f5d90a] via-[#14a552] to-[#0b43b6]',
  },
  {
    title: 'Dictator Mbappe ft. Cristiano Ronaldo (Official Music Video)',
    channel: 'Pass Dribble Score',
    meta: '25K views • 1 month ago',
    badge: '3:06',
    videoId: 'dQw4w9WgXcQ',
    gradient: 'from-[#222] via-[#7f1d1d] to-[#111827]',
  },
  {
    title: 'Hybrid Graph Project - AI System Demo',
    channel: 'Rakshit Dev',
    meta: 'New upload',
    badge: '8:42',
    videoId: 'dx9hd3zH8Nk',
    gradient: 'from-[#0ea5e9] via-[#22c55e] to-[#111827]',
  },
];

function ExplorerButton({ children, disabled = false, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-0.5 text-[#111] hover:bg-white disabled:cursor-default disabled:opacity-45 disabled:hover:bg-[#fafafa]"
    >
      {children}
    </button>
  );
}

function InternetExplorerApp() {
  const [address, setAddress] = useState(IE_DEFAULT_VIDEO.address);
  const [history, setHistory] = useState([IE_DEFAULT_VIDEO]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);
  const [error, setError] = useState('');
  const currentPage = history[historyIndex];

  function loadVideo(event) {
    event.preventDefault();

    const nextVideoId = getYouTubeVideoId(address);

    if (!nextVideoId) {
      setError('Paste a YouTube video, Shorts, Live, youtu.be link, or video ID.');
      return;
    }

    const nextPage = {
      address,
      type: 'video',
      videoId: nextVideoId,
    };

    setHistory((currentHistory) => [
      ...currentHistory.slice(0, historyIndex + 1),
      nextPage,
    ]);
    setHistoryIndex((currentIndex) => currentIndex + 1);
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  function goBack() {
    setHistoryIndex((currentIndex) => {
      const nextIndex = Math.max(0, currentIndex - 1);
      setAddress(history[nextIndex].address);
      return nextIndex;
    });
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  function goForward() {
    setHistoryIndex((currentIndex) => {
      const nextIndex = Math.min(history.length - 1, currentIndex + 1);
      setAddress(history[nextIndex].address);
      return nextIndex;
    });
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  function refreshPage() {
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  function goHome() {
    setAddress(IE_HOME.address);
    setHistory((currentHistory) => [
      ...currentHistory.slice(0, historyIndex + 1),
      IE_HOME,
    ]);
    setHistoryIndex((currentIndex) => currentIndex + 1);
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  function openHomeVideo(video) {
    const nextPage = {
      address: `https://youtu.be/${video.videoId}`,
      type: 'video',
      videoId: video.videoId,
    };

    setAddress(nextPage.address);
    setHistory((currentHistory) => [
      ...currentHistory.slice(0, historyIndex + 1),
      nextPage,
    ]);
    setHistoryIndex((currentIndex) => currentIndex + 1);
    setReloadKey((currentKey) => currentKey + 1);
    setError('');
  }

  return (
    <div className="flex h-full flex-col bg-[#ece9d8] text-[#111]">
      <div className="flex h-8 items-center gap-2 border-b border-[#aca899] bg-[#f3f1e8] px-2 text-xs">
        <ExplorerButton disabled={historyIndex === 0} onClick={goBack}>
          Back
        </ExplorerButton>
        <ExplorerButton
          disabled={historyIndex >= history.length - 1}
          onClick={goForward}
        >
          Forward
        </ExplorerButton>
        <ExplorerButton onClick={refreshPage}>
          Refresh
        </ExplorerButton>
        <ExplorerButton onClick={goHome}>
          Home
        </ExplorerButton>
      </div>

      <form
        onSubmit={loadVideo}
        className="flex h-9 items-center gap-2 border-b border-[#aca899] bg-[#fbfbf8] px-2 text-xs"
      >
        <span className="text-[#555]">Address</span>
        <input
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="min-w-0 flex-1 border border-[#7f9db9] bg-white px-2 py-1 outline-none"
          aria-label="YouTube address"
        />
        <button
          type="submit"
          className="rounded border border-[#aca899] bg-[#fafafa] px-3 py-1 hover:bg-white"
        >
          Go
        </button>
      </form>

      {error && (
        <div className="border-b border-[#d6d3c7] bg-[#fff8d7] px-3 py-2 text-xs text-[#7a4b00]">
          {error}
        </div>
      )}

      {currentPage.type === 'home' ? (
        <YouTubeHomePage onOpenVideo={openHomeVideo} />
      ) : (
        <div className="min-h-0 flex-1 bg-black">
          <iframe
            key={`${currentPage.videoId}-${reloadKey}`}
            src={`https://www.youtube-nocookie.com/embed/${currentPage.videoId}`}
            title="YouTube video player"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}

      <div className="border-t border-[#aca899] bg-[#ece9d8] px-2 py-1 text-xs">
        Internet zone | Paste a YouTube video URL and press Go
      </div>
    </div>
  );
}

function YouTubeHomePage({ onOpenVideo }) {
  return (
    <div className="min-h-0 flex-1 overflow-auto bg-[#0f0f0f] p-4 text-white">
      <div className="mb-5 flex gap-2 overflow-hidden">
        {youtubeHomeCategories.map((category, index) => (
          <button
            key={category}
            type="button"
            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              index === 0
                ? 'bg-white text-[#0f0f0f]'
                : 'bg-[#272727] text-[#f1f1f1] hover:bg-[#3f3f3f]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2">
        {youtubeHomeVideos.map((video) => (
          <button
            key={video.title}
            type="button"
            onClick={() => onOpenVideo(video)}
            className="group text-left"
          >
            <div
              className={`relative mb-3 aspect-video overflow-hidden rounded-xl bg-gradient-to-br ${video.gradient}`}
            >
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute left-4 top-4 rounded bg-black/80 px-2 py-1 text-lg font-black">
                {video.title.includes('BRAZIL') ? 'BRA' : 'PLAY'}
              </div>
              <div className="absolute inset-x-5 bottom-7 text-4xl font-black italic tracking-tight text-white drop-shadow-[2px_3px_0_rgba(0,0,0,0.7)]">
                WATCH ALONG
              </div>
              <div className="absolute bottom-2 right-2 rounded bg-black/85 px-2 py-1 text-xs font-bold">
                {video.badge}
              </div>
            </div>

            <div className="flex gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#245edb] text-xs font-bold">
                {video.channel.slice(0, 1)}
              </div>
              <div>
                <h3 className="line-clamp-2 text-sm font-bold leading-5 text-[#f1f1f1] group-hover:text-white">
                  {video.title}
                </h3>
                <p className="mt-1 text-xs text-[#aaa]">{video.channel}</p>
                <p className="text-xs text-[#aaa]">{video.meta}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function MinesweeperApp() {
  const [board, setBoard] = useState(() => createMineBoard());
  const [status, setStatus] = useState('playing');

  const flagsUsed = board.flat().filter((cell) => cell.flagged).length;

  function resetGame() {
    setBoard(createMineBoard());
    setStatus('playing');
  }

  function revealCell(row, col) {
    if (status !== 'playing') return;

    const cell = board[row][col];
    if (cell.revealed || cell.flagged) return;

    if (cell.hasMine) {
      setBoard(revealAllMines(board));
      setStatus('lost');
      return;
    }

    const nextBoard = revealSafeArea(board, row, col);
    setBoard(nextBoard);

    if (hasWon(nextBoard)) {
      setStatus('won');
    }
  }

  function toggleFlag(event, row, col) {
    event.preventDefault();
    event.stopPropagation();

    if (status !== 'playing') return;

    setBoard((currentBoard) =>
      currentBoard.map((boardRow, rowIndex) =>
        boardRow.map((cell, colIndex) => {
          if (rowIndex !== row || colIndex !== col || cell.revealed) {
            return cell;
          }

          return {
            ...cell,
            flagged: !cell.flagged,
          };
        }),
      ),
    );
  }

  function faceLabel() {
    if (status === 'lost') return ':(';
    if (status === 'won') return 'B)';
    return ':)';
  }

  return (
    <div
      className="flex h-full flex-col items-center bg-[#c0c0c0] p-3 text-[#111]"
      onContextMenu={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <div className="mb-3 flex w-full items-center justify-between border-2 border-b-white border-l-[#808080] border-r-white border-t-[#808080] bg-[#c0c0c0] p-2">
        <div className="min-w-16 bg-black px-2 py-1 text-right font-mono text-xl font-bold text-[#ff1d1d]">
          {String(flagsUsed).padStart(3, '0')}
        </div>
        <button
          type="button"
          onClick={resetGame}
          className="grid h-9 w-9 place-items-center border-2 border-b-[#808080] border-l-white border-r-[#808080] border-t-white bg-[#c0c0c0] font-mono text-sm font-bold active:border-b-white active:border-l-[#808080] active:border-r-white active:border-t-[#808080]"
          aria-label="Reset Minesweeper"
        >
          {faceLabel()}
        </button>
        <div className="min-w-16 bg-black px-2 py-1 text-right font-mono text-xl font-bold text-[#ff1d1d]">
          {String(MINE_COUNT - flagsUsed).padStart(3, '0')}
        </div>
      </div>

      <div
        className="grid border-4 border-b-white border-l-[#808080] border-r-white border-t-[#808080]"
        style={{
          gridTemplateColumns: `repeat(${MINE_COLS}, 28px)`,
          gridTemplateRows: `repeat(${MINE_ROWS}, 28px)`,
        }}
      >
        {board.flat().map((cell) => {
          const showMine = cell.revealed && cell.hasMine;
          const showNumber =
            cell.revealed && !cell.hasMine && cell.adjacentMines > 0;

          return (
            <button
              key={`${cell.row}-${cell.col}`}
              type="button"
              onClick={() => revealCell(cell.row, cell.col)}
              onContextMenu={(event) => toggleFlag(event, cell.row, cell.col)}
              className={`grid h-7 w-7 place-items-center font-mono text-sm font-black leading-none ${
                cell.revealed
                  ? 'border border-[#808080] bg-[#c0c0c0]'
                  : 'border-2 border-b-[#808080] border-l-white border-r-[#808080] border-t-white bg-[#c0c0c0] active:border-b-white active:border-l-[#808080] active:border-r-white active:border-t-[#808080]'
              } ${numberColor(cell.adjacentMines)}`}
              aria-label={`Minesweeper cell ${cell.row + 1}, ${cell.col + 1}`}
            >
              {cell.flagged && !cell.revealed ? 'F' : ''}
              {showMine ? '*' : ''}
              {showNumber ? cell.adjacentMines : ''}
            </button>
          );
        })}
      </div>

      <div className="mt-3 min-h-5 text-center text-xs font-bold">
        {status === 'lost' && 'Game over. Click the face to reset.'}
        {status === 'won' && 'You cleared the board.'}
        {status === 'playing' && 'Left click to reveal. Right click to flag.'}
      </div>
    </div>
  );
}

function MarioApp({ active }) {
  const [mario, setMario] = useState({ x: 40, y: 0 });
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState([
    { id: 1, x: 170, y: 92 },
    { id: 2, x: 310, y: 52 },
    { id: 3, x: 460, y: 104 },
  ]);

  function moveMario(dx, jump = false) {
    setMario((currentMario) => {
      const nextX = Math.min(Math.max(currentMario.x + dx, 20), 540);
      return {
        x: nextX,
        y: jump ? 72 : 0,
      };
    });

    if (jump) {
      window.setTimeout(() => {
        setMario((currentMario) => ({ ...currentMario, y: 0 }));
      }, 220);
    }
  }

  useEffect(() => {
    const collectedCoin = coins.find(
      (coin) =>
        Math.abs(coin.x - mario.x) < 36 &&
        Math.abs(coin.y - (170 - mario.y)) < 64,
    );

    if (!collectedCoin) return;

    setCoins((currentCoins) =>
      currentCoins.filter((coin) => coin.id !== collectedCoin.id),
    );
    setScore((currentScore) => currentScore + 100);
  }, [coins, mario]);

  function handleKeyDown(event) {
    if (!active) return;

    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' '].includes(event.key)) {
      event.preventDefault();
    }

    if (event.key === 'ArrowLeft') moveMario(-22);
    if (event.key === 'ArrowRight') moveMario(22);
    if (event.key === 'ArrowUp' || event.key === ' ') moveMario(0, true);
  }

  function resetGame() {
    setMario({ x: 40, y: 0 });
    setScore(0);
    setCoins([
      { id: 1, x: 170, y: 92 },
      { id: 2, x: 310, y: 52 },
      { id: 3, x: 460, y: 104 },
    ]);
  }

  return (
    <div
      className="flex h-full flex-col bg-[#7ecbff] text-[#111] outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-center justify-between bg-[#ece9d8] px-3 py-2 text-xs">
        <span className="font-bold">Score: {score}</span>
        <span>Click here, then use arrows. Space jumps.</span>
        <button
          type="button"
          onClick={resetGame}
          className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-1"
        >
          Reset
        </button>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden bg-gradient-to-b from-[#67c6ff] to-[#d9f5ff]">
        <div className="absolute bottom-0 h-20 w-full bg-[#2da234]" />
        <div className="absolute bottom-20 left-36 h-8 w-28 bg-[#b66a2f]" />
        <div className="absolute bottom-32 left-72 h-8 w-28 bg-[#b66a2f]" />
        <div className="absolute bottom-20 left-[460px] h-8 w-24 bg-[#b66a2f]" />

        {coins.map((coin) => (
          <span
            key={coin.id}
            className="absolute grid h-7 w-7 place-items-center rounded-full border-2 border-[#b8860b] bg-[#ffd84a] text-xs font-bold"
            style={{ left: coin.x, top: coin.y }}
          >
            $
          </span>
        ))}

        <div
          className="absolute grid h-12 w-10 place-items-center rounded-t-lg bg-[#d92323] text-xl font-black text-white shadow-[0_4px_0_#7a1515]"
          style={{ left: mario.x, bottom: 76 + mario.y }}
        >
          M
        </div>
      </div>
    </div>
  );
}

const initialChessBoard = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'],
];

const chessPieces = {
  K: '♔',
  Q: '♕',
  R: '♖',
  B: '♗',
  N: '♘',
  P: '♙',
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
};

function ChessApp() {
  const [board, setBoard] = useState(() => cloneChessBoard(initialChessBoard));
  const [selectedSquare, setSelectedSquare] = useState(null);

  function handleSquareClick(row, col) {
    const piece = board[row][col];

    if (!selectedSquare) {
      if (piece) setSelectedSquare({ row, col });
      return;
    }

    setBoard((currentBoard) => {
      const nextBoard = cloneChessBoard(currentBoard);
      nextBoard[row][col] = nextBoard[selectedSquare.row][selectedSquare.col];
      nextBoard[selectedSquare.row][selectedSquare.col] = '';
      return nextBoard;
    });
    setSelectedSquare(null);
  }

  function resetBoard() {
    setBoard(cloneChessBoard(initialChessBoard));
    setSelectedSquare(null);
  }

  return (
    <div className="flex h-full flex-col items-center bg-[#ece9d8] p-3 text-[#111]">
      <div className="mb-3 flex w-full items-center justify-between text-xs">
        <span>Click a piece, then click a target square.</span>
        <button
          type="button"
          onClick={resetBoard}
          className="rounded border border-[#aca899] bg-[#fafafa] px-2 py-1"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-8 border-4 border-[#704214] shadow">
        {board.map((rowCells, row) =>
          rowCells.map((piece, col) => {
            const dark = (row + col) % 2 === 1;
            const selected =
              selectedSquare?.row === row && selectedSquare?.col === col;

            return (
              <button
                // eslint-disable-next-line react/no-array-index-key
                key={`${row}-${col}`}
                type="button"
                onClick={() => handleSquareClick(row, col)}
                className={`grid h-12 w-12 place-items-center text-3xl ${
                  dark ? 'bg-[#8b5a2b]' : 'bg-[#f0d9b5]'
                } ${selected ? 'outline-4 outline-[#316ac5]' : ''}`}
              >
                {chessPieces[piece] ?? ''}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}

function cloneChessBoard(board) {
  return board.map((row) => [...row]);
}

function numberColor(number) {
  const colors = {
    1: 'text-[#0000ff]',
    2: 'text-[#008000]',
    3: 'text-[#ff0000]',
    4: 'text-[#000080]',
    5: 'text-[#800000]',
    6: 'text-[#008080]',
    7: 'text-black',
    8: 'text-[#808080]',
  };

  return colors[number] ?? 'text-black';
}

const appContent = {
  github: {
    heading: 'Github',
    body: 'Github profile link will be connected later. For now this behaves like a normal desktop app window.',
  },
};

export default function WindowContent({ appId, active, onOpenWindow }) {
  if (appId === 'projects') return <ProjectsExplorer onOpenWindow={onOpenWindow} />;
  const project = projects.find((item) => item.appId === appId);
  if (project) return <ProjectDetailApp project={project} />;
  if (appId === 'games') return <GamesFolder onOpenWindow={onOpenWindow} />;
  if (appId === 'about') return <NotepadApp />;
  if (appId === 'skills') return <SkillsApp />;
  if (appId === 'contact') return <ContactApp />;
  if (appId === 'resume') return <ResumeViewer />;
  if (appId === 'recycle') return <TrashExplorer />;
  if (appId === 'computer') return <MyComputerApp />;
  if (appId === 'browser') return <InternetExplorerApp />;
  if (appId === 'minesweeper') return <MinesweeperApp />;
  if (appId === 'mario') return <MarioApp active={active} />;
  if (appId === 'chess') return <ChessApp />;

  const content = appContent[appId] ?? {
    heading: 'Application',
    body: 'This app window is ready for content.',
  };

  return (
    <div className="h-full overflow-auto bg-[#ece9d8] p-5 text-[#111]">
      <h2 className="mb-3 text-xl font-bold text-[#0f308b]">{content.heading}</h2>
      <p className="max-w-prose text-sm leading-6">{content.body}</p>
    </div>
  );
}
