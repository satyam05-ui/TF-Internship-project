interface HeaderProps { taskCount: number }
export function Header({ taskCount }: HeaderProps) {
  return <header className="topbar">
    <a className="brand" href="#home" aria-label="TF home"><span className="brand-mark">TF</span><span>TF</span></a>
    <div className="header-right"><span className="live-dot" /> <span>{taskCount} open {taskCount === 1 ? 'task' : 'tasks'}</span><div className="avatar" aria-label="User profile">U</div></div>
  </header>
}
