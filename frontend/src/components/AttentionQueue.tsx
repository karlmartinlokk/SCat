const AttentionQueue = () => {
    return(
        <>
        {/* What needs you: the first band is large, the rest wait below it */}
        <div className="queue">
        {/* Band, first in the queue. Sick: bg-sick, text-sick-ink, --ears 23. Curious: bg-curious, text-curious-ink, no --ears. */}
        <section className="knit overflow-clip bg-sick">
            <div className="wrap grid grid-cols-[114px_minmax(0,1fr)] items-center gap-x-3 pt-4 md:min-h-41 md:grid-cols-[188px_minmax(0,1fr)_auto] md:gap-x-6 md:pt-0 lg:min-h-54 lg:grid-cols-[236px_minmax(0,1fr)_auto]">
            <div className="cat mb-1.5 [--ears:23] [--x:-22px] md:mb-0 md:[--s:3] md:[--x:-30px] lg:[--s:4] lg:[--x:-48px]">
                <img className="cat-img md:-mt-3" src="/images/cat-muri-sick.png" alt="" />
                <span className="cat-tag">Muri</span>
            </div>
            <div className="min-h-19 self-center pb-3.5 md:min-h-0 md:py-4">
                <h2 className="text-[23px]/[1.15] text-ink md:text-2xl lg:text-[35px]/[1.15]">CI failed on <span className="font-git wrap-anywhere">feat/offline</span></h2>
                <p className="mt-2 text-sick-ink md:text-lg">
                <button type="button" className="text-btn -my-2.5 min-h-0 py-2.5 text-left font-git font-semibold text-ink" aria-label="Show history for timetable-api">timetable-api</button><span className="block sm:inline"><span className="hidden sm:inline">, </span>today at 14:32</span>
                </p>
            </div>
            <div className="col-span-full mb-4 flex flex-wrap gap-2.5 md:col-auto md:mb-0 md:flex-col md:flex-nowrap">
                <a className="btn flex-1 max-[359px]:px-2.5 md:flex-none" href="https://github.com/">
                Open the failed run
                <svg className="flex-none" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 3.5h-3v9h9v-3M9.5 3h3.5v3.5M12.8 3.2L7.5 8.5" /></svg>
                <span className="sr-only"> in timetable-api on GitHub</span>
                </a>
                {/* Only when something else is waiting too */}
                <button type="button" className="btn btn-ghost max-[359px]:flex-1 max-[359px]:px-2.5" aria-label="Snooze timetable-api">Snooze</button>
            </div>
            </div>
        </section>

        {/* Band, waiting. Sick: bg-sick-soft, text-sick-ink, --ears 23. */}
        <section className="knit queued bg-curious-soft">
            <div className="wrap grid w-[calc(100%-16px)] grid-cols-[114px_minmax(0,1fr)] items-center gap-x-3 pt-4 md:min-h-[126px] md:w-[min(1120px,100%-32px)] md:grid-cols-[188px_minmax(0,1fr)_auto] md:gap-x-6 md:pt-0 lg:grid-cols-[236px_minmax(0,1fr)_auto]">
            <div className="cat mb-1.5 [--x:-22px] md:mb-0 md:[--x:-12px] lg:[--x:6px]">
                <img className="cat-img" src="/images/cat-kiki-curious.png" alt="" />
                <span className="cat-tag">Kiki</span>
            </div>
            <div className="min-h-19 self-center pb-3.5 md:min-h-0 md:py-4">
                <h2 className="text-[20px]/[1.25] text-ink md:text-[22px]/[1.25]">Rasmus wants your review on <span className="font-git">#48</span></h2>
                <p className="text-curious-ink">
                <button type="button" className="text-btn -my-2.5 min-h-0 py-2.5 text-left font-git font-semibold text-ink" aria-label="Show history for timetable-web">timetable-web</button><span className="block sm:inline"><span className="hidden sm:inline">, </span>today at 13:58</span>
                </p>
            </div>
            <div className="col-span-full mb-4 flex flex-wrap gap-2.5 md:col-auto md:mb-0 md:flex-col md:flex-nowrap">
                <a className="btn flex-1 max-[359px]:px-2.5 md:flex-none" href="https://github.com/">
                <span>Review <span className="font-git">#48</span></span>
                <svg className="flex-none" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 3.5h-3v9h9v-3M9.5 3h3.5v3.5M12.8 3.2L7.5 8.5" /></svg>
                <span className="sr-only"> in timetable-web on GitHub</span>
                </a>
            </div>
            </div>
        </section>

        {/* Band, just fixed: green for a few seconds, no button, then it leaves. First in the queue it is large, with plain bg-ok. */}
        <section className="knit queued bg-ok">
            <div className="wrap grid w-[calc(100%-16px)] grid-cols-[114px_minmax(0,1fr)] items-center gap-x-3 pt-4 md:min-h-[126px] md:w-[min(1120px,100%-32px)] md:grid-cols-[188px_minmax(0,1fr)_auto] md:gap-x-6 md:pt-0 lg:grid-cols-[236px_minmax(0,1fr)_auto]">
            <div className="cat [--x:-22px] md:[--x:-12px] lg:[--x:6px]">
                <img className="cat-img" src="/images/cat-tom-awake.png" alt="" />
                <span className="cat-tag">Tom</span>
            </div>
            <div className="min-h-19 self-center pb-3.5 md:min-h-0 md:py-4">
                <h2 className="text-[20px]/[1.25] text-ink md:text-[22px]/[1.25]">CI passed on <span className="font-git wrap-anywhere">main</span></h2>
                <p className="text-ok-ink">
                <button type="button" className="text-btn -my-2.5 min-h-0 py-2.5 text-left font-git font-semibold text-ink" aria-label="Show history for infra">infra</button><span className="block sm:inline"><span className="hidden sm:inline">, </span>today at 14:55</span>
                </p>
            </div>
            </div>
        </section>
        </div>
        </>
    )
}

export default AttentionQueue