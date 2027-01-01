const ServerError = () => {
    return(
    <main className="wrap grid min-h-[calc(100svh-64px)] content-center items-center gap-y-10 pb-[10vh] md:grid-cols-[236px_minmax(0,1fr)] md:content-normal md:gap-x-10 md:pb-[14vh]">
      <div className="cat self-center [--s:3] [--x:-42px] md:[--s:4] md:[--x:-56px]">
        <picture>
          <source media="(min-width: 701px)" srcSet="/images/lost-knot.png" />
          <img className="pixelated absolute top-[99.2px] -left-4 w-[270px] max-w-none md:top-[152.6px] md:left-[-392.5px] md:w-[936px]" src="/images/lost-knot-small.png" alt="" />
        </picture>
        <img className="cat-img" src="/images/cat-lost-uneasy.png" alt="" />
      </div>
      <div className="relative">
        <h1 className="text-2xl md:text-3xl">SCat’s server failed</h1>
        <p className="mt-2.5 mb-7 max-w-[46ch] text-[18px] text-soft">Your repos and GitHub aren’t affected. Try again in a minute.</p>
        <a className="btn" href="#dashboard">Try again</a>
      </div>
    </main>
    )
}

export default ServerError