const footerLinks = {
  导航: [
    { label: "展示模块", href: "#showcase" },
    { label: "项目案例", href: "#projects" },
    { label: "技术日志", href: "#logs" },
    { label: "访客留言", href: "#messages" },
  ],
  资源: [
    { label: "站内 AI 咨询", href: "#assistant" },
    { label: "API 文档", href: "/api/docs" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#fbf8f3]/80 dark:border-stone-800 dark:bg-stone-900/80">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <p className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              个人品牌网站
            </p>
            <p className="mt-3 text-sm leading-7 text-stone-500 dark:text-stone-400">
              用代码构建个人影响力。展示、沉淀、连接 — 不止是作品集。
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c46b38] dark:text-amber-400">
                {title}
              </p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") || link.href.startsWith("/") ? (
                      <a
                        href={link.href}
                        className="text-sm text-stone-600 transition hover:text-[#c46b38] dark:text-stone-400 dark:hover:text-amber-400"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-stone-600 transition hover:text-[#c46b38] dark:text-stone-400 dark:hover:text-amber-400"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-stone-200 pt-6 text-center text-xs text-stone-400 dark:border-stone-800 dark:text-stone-500">
          <p>© {new Date().getFullYear()} 个人品牌网站. 保留所有权利.</p>
          <p className="mt-1">
            基于 React · Vite · NestJS · PostgreSQL 构建
          </p>
        </div>
      </div>
    </footer>
  );
}
