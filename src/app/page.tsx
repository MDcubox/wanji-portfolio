const categories = [
  {
    number: "01",
    title: "游戏产品设计",
    english: "Game Product Design",
    description:
      "面向真实商业目标，完成从用户研究、信息架构、交互设计到视觉落地的完整产品体验设计。",
    items: ["棋牌游戏", "系统体验", "国际化设计", "商业化设计"],
  },
  {
    number: "02",
    title: "UX 研究与设计体系",
    english: "UX Strategy & Systems",
    description:
      "沉淀用户研究、行为分析、设计规范与复杂系统设计方法，建立可复用的体验框架。",
    items: ["用户研究", "信息架构", "设计系统", "数据驱动设计","体验策略"],
  },
  {
  number: "03",
  title: "视觉设计与动效",
  english: "Visual Design & Motion",
  description:
    "覆盖游戏 GUI、场景、图标、视觉体系与交互动效，关注视觉语言如何服务产品体验与反馈效率。",
  items: ["GUI", "场景设计", "UI 动效", "视觉体系"],
},
  {
    number: "04",
    title: "未来交互实验室",
    english: "Future Interface Lab",
    description:
      "探索人形机器人、仿生交互、情感智能与未来人机关系中的产品和体验设计机会。",
    items: ["人形机器人", "情感交互", "仿生界面", "HRI"],
  },
  {
    number: "05",
    title: "生成式创作实验室",
    english: "AI Creative Lab",
    description:
      "围绕 AI 音乐、生成式影像与创作工作流，研究从概念、提示词到成品发布的完整过程。",
    items: ["AI 音乐", "生成式影像", "提示词设计", "创作工作流"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#151515]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#" className="text-sm font-medium tracking-wide">
          WANJI
        </a>

        <nav className="hidden gap-8 text-sm text-neutral-600 md:flex">
          <a href="#work" className="transition hover:text-black">
            Work
          </a>
          <a href="#about" className="transition hover:text-black">
            About
          </a>
          <a href="#contact" className="transition hover:text-black">
            Contact
          </a>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-10 md:pb-36 md:pt-28">
        <p className="mb-8 text-xs uppercase tracking-[0.32em] text-neutral-500">
          Senior UX Designer / Creative Technologist
        </p>

        <h1 className="max-w-5xl text-5xl font-medium leading-[1.05] tracking-[-0.04em] md:text-8xl">
          设计产品体验，
          <br />
          也探索未来交互。
        </h1>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <p className="max-w-xl text-lg leading-8 text-neutral-600">
            高级用户体验设计师，专注游戏产品、复杂系统体验、人形机器人与
            AI 生成式创作。
          </p>

          <p className="max-w-lg text-base leading-7 text-neutral-500 md:justify-self-end">
            我的工作横跨商业产品与实验性项目，关注用户行为、系统逻辑、视觉表达和技术之间的关系。
          </p>
        </div>
      </section>

      <section
        id="work"
        className="border-t border-black/10 bg-white px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex items-end justify-between">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-neutral-500">
                Selected Fields
              </p>
              <h2 className="text-4xl font-medium tracking-[-0.03em] md:text-6xl">
                四个核心领域
              </h2>
            </div>

            <p className="hidden max-w-sm text-right text-sm leading-6 text-neutral-500 md:block">
              既包括成熟商业项目，也包括面向未来的个人研究与实验。
            </p>
          </div>

          <div className="border-t border-black/15">
            {categories.map((category) => (
              <article
                key={category.number}
                className="group grid gap-6 border-b border-black/15 py-10 transition md:grid-cols-[100px_1fr_1fr] md:py-14"
              >
                <span className="text-sm text-neutral-400">
                  {category.number}
                </span>

                <div>
                  <p className="mb-3 text-sm text-neutral-500">
                    {category.english}
                  </p>
                  <h3 className="text-3xl font-medium tracking-[-0.02em] md:text-5xl">
                    {category.title}
                  </h3>
                </div>

                <div className="md:pl-10">
                  <p className="max-w-xl text-base leading-7 text-neutral-600">
                    {category.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/15 px-3 py-1.5 text-xs text-neutral-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:px-10 md:py-32"
      >
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-neutral-500">
            About
          </p>
          <h2 className="text-4xl font-medium tracking-[-0.03em] md:text-6xl">
            不只是界面设计。
          </h2>
        </div>

        <div className="max-w-xl">
          <p className="text-lg leading-8 text-neutral-700">
            我关注一个产品为什么存在、用户如何理解它、系统如何运行，以及设计如何最终转化为商业价值与长期体验。
          </p>

          <p className="mt-6 text-base leading-7 text-neutral-500">
            工作内容涵盖游戏 UX/UI、用户研究、复杂系统设计、设计规范、AI
            创作流程和未来人机交互研究。
          </p>
        </div>
      </section>

      <footer
        id="contact"
        className="border-t border-black/10 bg-[#151515] px-6 py-20 text-white md:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-white/50">
              Contact
            </p>
            <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.03em] md:text-6xl">
              一起讨论产品、创意与未来体验。
            </h2>
          </div>

          <a
            href="mailto:your-email@example.com"
            className="text-base text-white/70 underline decoration-white/30 underline-offset-8 transition hover:text-white"
          >
            your-email@example.com
          </a>
        </div>
      </footer>
    </main>
  );
}