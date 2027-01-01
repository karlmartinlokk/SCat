const Login = () => {
    return(
        <main className="relative h-svh min-h-[540px] overflow-hidden md:min-h-[560px]" aria-label="Login page">
        <span className="absolute top-[9px] left-4 font-name text-[34px]/none tracking-[0.02em] md:top-5 md:left-8"><b className="text-[1.24em]/[0.8] font-normal">SC</b>at</span>
        <div className="absolute inset-0 flex flex-col items-center px-6 pt-[12svh] pb-6 text-center md:justify-center md:pt-0">
            <h1 className="text-[38px]/[1.15] font-medium md:text-[46px]/[1.15]">Ready to start?</h1>
            <div className="relative mt-[4svh] md:mt-[clamp(26px,5svh,44px)]">
            <picture>
                <source media="(min-width: 701px)" srcSet="/images/login-yarn.png" />
                <img className="pixelated absolute top-0 -left-15 w-[327px] max-w-none md:left-[-321px] md:w-[882px]" src="/images/login-yarn-small.png" alt="" />
            </picture>
            <a href="/auth/github" className="relative flex h-[63px] w-[231px] items-center justify-center gap-3 pb-[3px] font-login text-[30px]/none font-normal no-underline text-white" aria-label="Sign in with GitHub">
                <svg viewBox="0 0 16 16" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" /></svg>
                GitHub
            </a>

            </div>
            <p className="relative mt-5 max-w-[290px] leading-normal text-balance md:mt-6" role="status">Log in, follow a repo, and your first cat moves in.</p>
        </div>
        </main>
    )
}

export default Login