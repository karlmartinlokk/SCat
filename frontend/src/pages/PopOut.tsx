const PopOut = () => {
    return(
    <div className="wrap flex flex-wrap gap-8 py-6">
      <div className="flex h-[460px] w-[360px] max-w-full flex-col overflow-x-hidden overflow-y-auto bg-white p-3">
        <div className="room knit flex min-h-72 flex-1 flex-col justify-end [--floor:var(--color-sick)]">
          <div className="relative mx-5 my-auto pt-9 pb-1 text-center">
            <h2 className="text-xl text-ink"><a className="decoration-current" href="https://github.com/">CI failed on <span className="font-git wrap-anywhere">feat/offline</span><span className="sr-only"> in timetable-api, open on GitHub</span></a></h2>
          </div>
          <div className="cat h-[170px] w-76 flex-none self-center [--ears:23] [--s:4]">
            <img className="cat-img absolute bottom-0 left-0" src="/images/cat-muri-sick.png" alt="" />
            <span className="cat-tag">Muri</span>
          </div>
        </div>
        <div className="relative mt-2 -mb-1.5">
          {/* The fade and the arrow belong to the side that has more to scroll to */}
          <div className="flex gap-1.5 overflow-x-auto overflow-y-hidden mask-[linear-gradient(90deg,#000_calc(100%-48px),transparent_calc(100%-24px))] [scrollbar-width:none]" role="group" aria-label="Show another cat">
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line text-ink [--tint:var(--color-sick)]" data-name="timetable-api" aria-current="true">timetable-api</button>
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line text-ink [--tint:var(--color-curious)]" data-name="timetable-web">timetable-web</button>
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line" data-name="infra">infra</button>
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line" data-name="design-tokens">design-tokens</button>
          </div>
          <button type="button" className="absolute top-0 -right-1.5 z-1 grid h-11 w-7.5 place-items-center pb-2 text-soft hover:text-ink" tabIndex={-1} aria-label="More repos">
            <svg viewBox="0 0 8 12" width="8" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M1.5 1l5 5-5 5" /></svg>
          </button>
        </div>
      </div>

      <div className="flex h-[460px] w-[360px] max-w-full flex-col overflow-x-hidden overflow-y-auto bg-white p-3">
        <div className="room knit flex min-h-72 flex-1 flex-col justify-end">
          <div className="relative mx-5 my-auto pt-9 pb-1 text-center">
            <h2 className="text-xl text-ink">Nothing needs you</h2>
          </div>
          <div className="cat h-[204px] w-76 flex-none self-center [--s:4]">
            <img className="cat-img absolute bottom-0 left-0" src="/images/cat-muri-awake.png" alt="" />
            <span className="cat-tag">Muri</span>
          </div>
        </div>
        <div className="relative mt-2 -mb-1.5">
          <div className="flex gap-1.5 overflow-x-auto overflow-y-hidden [scrollbar-width:none]" role="group" aria-label="Show another cat">
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line" data-name="timetable-api" aria-current="true">timetable-api</button>
            {/* Just happened, nothing to do about it (a push or a merge) */}
            <button type="button" className="repo-tab first:ml-auto last:mr-auto aria-[current=true]:yarn-line text-ink [--tint:var(--color-info)]" data-name="infra">infra</button>
          </div>
        </div>
      </div>
    </div>
    )
}

export default PopOut