const NotFound = () => {
    return(
    <main className="wrap grid min-h-[calc(100svh-64px)] content-center items-center gap-y-10 pb-[10vh] md:grid-cols-[236px_minmax(0,1fr)] md:content-normal md:gap-x-10 md:pb-[14vh]">
      <div className="cat self-center [--s:3] [--x:-42px] md:[--s:4] md:[--x:-56px]">
        <picture>
          <source media="(min-width: 701px)" srcSet="/images/lost-thread.png" />
          <img className="pixelated absolute top-[110.7px] -left-4 w-[273px] max-w-none md:top-[164.6px] md:left-[-392.5px] md:w-[1020px]" src="/images/lost-thread-small.png" alt="" />
        </picture>
        <img className="cat-img" src="/images/cat-lost-asleep.png" alt="" />
      </div>
      <div className="relative">
        <h1 className="text-2xl md:text-3xl">Oops! This page doesn’t exist</h1>
        <p className="mt-2.5 mb-7 max-w-[46ch] text-[18px] text-soft">The thread ends here. The link may be old or mistyped.</p>
        <a className="btn" href="#dashboard">Back to dashboard</a>
      </div>
    </main>
    )
}

export default NotFound