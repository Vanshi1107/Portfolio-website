export interface Tool {
  name: string;
  /** File in public/logos/. */
  logo?: string;
  /** Text tile for tools without an official logo. */
  mark?: string;
  /** Projects on this site that use the tool. */
  usedIn?: string;
}
export interface Group {
  file: string;
  tools: Tool[];
}

const USED: Record<string, string> = {
  Python: 'Student Root', 'C++': 'MetroGo', JavaScript: 'MetroGo', 'scikit-learn': 'Student Root',
  FastAPI: 'Student Root', 'REST APIs': 'MetroGo, Student Root', React: 'Student Root',
  HTML: 'MetroGo, Student Root', CSS: 'MetroGo, Student Root', PostgreSQL: 'Student Root',
  SQLite: 'MetroGo', SQL: 'MetroGo, Student Root', Git: 'MetroGo, Student Root',
  GitHub: 'MetroGo', Vercel: 'MetroGo, Student Root',
};

const LOGO: Record<string, string> = {
  Python: 'python.svg', 'C++': 'cplusplus.svg', JavaScript: 'javascript.svg',
  LangChain: 'langchain.svg', LangGraph: 'langgraph.svg',
  'scikit-learn': 'scikitlearn.svg', Pandas: 'pandas.svg', NumPy: 'numpy.svg',
  FastAPI: 'fastapi.svg', 'Node.js': 'nodejs.svg',
  React: 'react.svg', HTML: 'html5.svg', CSS: 'css3.svg', 'Tailwind CSS': 'tailwindcss.svg', Streamlit: 'streamlit.svg',
  PostgreSQL: 'postgresql.svg', SQLite: 'sqlite.svg', MongoDB: 'mongodb.svg',
  Git: 'git.svg', GitHub: 'github.svg', 'VS Code': 'vscode.svg', Vercel: 'vercel.svg',
};

const MARK: Record<string, string> = { C: 'C', SQL: 'SQL', 'REST APIs': '{ }' };

const GROUPS: [string, string[]][] = [
  ['languages/', ['Python', 'C', 'C++', 'JavaScript']],
  ['ai-llm/', ['LangChain', 'LangGraph']],
  ['ml-data/', ['scikit-learn', 'Pandas', 'NumPy']],
  ['backend-apis/', ['FastAPI', 'Node.js', 'REST APIs']],
  ['frontend/', ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Streamlit']],
  ['databases/', ['PostgreSQL', 'SQLite', 'SQL', 'MongoDB']],
  ['tools-deploy/', ['Git', 'GitHub', 'VS Code', 'Vercel']],
];

export const groups: Group[] = GROUPS.map(([file, names]) => ({
  file,
  tools: names.map((name) => ({ name, logo: LOGO[name], mark: MARK[name], usedIn: USED[name] })),
}));
