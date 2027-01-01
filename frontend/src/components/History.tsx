const History = () => {
    return(
        <section className="relative" aria-labelledby="history">
            {/* The thread goes through the middle of every ball and ends in the ball on the button.
                Its height follows the list, so this picture only fits these five events. */}
            <picture>
            <source media="(min-width: 701px)" srcSet="/images/history-thread.png" />
            <img className="pixelated absolute top-34 left-[25px] w-26 max-w-none md:left-[34px]" src="/images/history-thread-small.png" alt="" />
            </picture>
            <div className="flex items-center justify-between gap-4">
            <h2 id="history" className="text-xl/11">History</h2>
            <div className="relative min-w-0">
                <button type="button" className="group btn btn-quiet max-w-full min-w-40 justify-between" aria-haspopup="listbox" aria-expanded="false" aria-label="Show history for all repos">
                All repos
                <svg className="flex-none group-aria-expanded:rotate-180" viewBox="0 0 10 6" width="10" height="6" shapeRendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2H4V4H2V2H0z" /></svg>
                </button>
            </div>
        </div>

        <h3 className="mt-6 ml-27.5 text-lg md:ml-31">Today</h3>
        <ol className="mt-2">
        {/* ball-<kind>.png: fail, pass, review, done, push, merge, open. -sick and -curious while it still needs you. */}
        <li className="grid grid-cols-[44px_48px_minmax(0,1fr)] items-start gap-x-2.25 py-2 md:grid-cols-[48px_48px_minmax(0,1fr)_auto] md:gap-x-3.5">
            <time className="leading-12 text-soft">14:32</time>
            <img className="pixelated relative z-1 size-12" src="/images/ball-fail-sick.png" alt="" />
            <p className="text-pretty">CI failed on <a className="font-git font-semibold wrap-anywhere decoration-transparent hover:decoration-current" href="https://github.com/">feat/offline</a><span className="block font-git leading-[1.3] text-soft">timetable-api</span></p>
            <span className="notch col-start-3 mt-1.25 justify-self-start bg-sick px-2.5 py-px text-sm/6 font-semibold md:col-auto md:mt-2.75">Needs you</span>
        </li>
        <li className="grid grid-cols-[44px_48px_minmax(0,1fr)] items-start gap-x-2.25 py-2 md:grid-cols-[48px_48px_minmax(0,1fr)_auto] md:gap-x-3.5">
            <time className="leading-12 text-soft">13:58</time>
            <img className="pixelated relative z-1 size-12" src="/images/ball-review-curious.png" alt="" />
            <p className="text-pretty">Rasmus asked you to review <a className="font-git font-semibold decoration-transparent hover:decoration-current" href="https://github.com/">#48 Cache stop times</a><span className="block font-git leading-[1.3] text-soft">timetable-web</span></p>
            <span className="notch col-start-3 mt-1.25 justify-self-start bg-curious px-2.5 py-px text-sm/6 font-semibold md:col-auto md:mt-2.75">Needs you</span>
        </li>
        <li className="grid grid-cols-[44px_48px_minmax(0,1fr)] items-start gap-x-2.25 py-2 md:grid-cols-[48px_48px_minmax(0,1fr)_auto] md:gap-x-3.5">
            <time className="leading-12 text-soft">13:10</time>
            <img className="pixelated relative z-1 size-12" src="/images/ball-push.png" alt="" />
            <p className="text-pretty">Mari pushed <a className="font-git font-semibold decoration-transparent hover:decoration-current" href="https://github.com/">3 commits</a> to <span className="font-git wrap-anywhere">main</span><span className="block font-git leading-[1.3] text-soft">infra</span></p>
        </li>
        </ol>
        <h3 className="mt-6 ml-27.5 text-lg md:ml-31">Yesterday</h3>
        <ol className="mt-2">
        <li className="grid grid-cols-[44px_48px_minmax(0,1fr)] items-start gap-x-2.25 py-2 md:grid-cols-[48px_48px_minmax(0,1fr)_auto] md:gap-x-3.5">
            <time className="leading-12 text-soft">17:05</time>
            <img className="pixelated relative z-1 size-12" src="/images/ball-push.png" alt="" />
            <p className="text-pretty">Mari pushed <a className="font-git font-semibold decoration-transparent hover:decoration-current" href="https://github.com/">1 commit</a> to <span className="font-git wrap-anywhere">feat/holidays</span><span className="block font-git leading-[1.3] text-soft">timetable-api</span></p>
        </li>
        <li className="grid grid-cols-[44px_48px_minmax(0,1fr)] items-start gap-x-2.25 py-2 md:grid-cols-[48px_48px_minmax(0,1fr)_auto] md:gap-x-3.5">
            <time className="leading-12 text-soft">15:41</time>
            <img className="pixelated relative z-1 size-12" src="/images/ball-merge.png" alt="" />
            <p className="text-pretty">Jonas merged <a className="font-git font-semibold decoration-transparent hover:decoration-current" href="https://github.com/">#31 Move cron to UTC</a> into <span className="font-git wrap-anywhere">main</span><span className="block font-git leading-[1.3] text-soft">infra</span></p>
        </li>
        </ol>
        <button type="button" className="btn btn-quiet mt-7 ml-27.5 max-[359px]:px-2.5 md:ml-31">Show older events</button>
    </section>
    )
}

export default History