function Logo() {
    return (
        <div className="flex items-center gap-2">
        {/* Logo Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400">
            <span className="text-2xl font-extrabold text-black">F</span>
        </div>

        {/* Brand Name */}
        <h1 className="text-2xl font-bold tracking-tight text-white">
            Fit<span className="text-lime-400">Genie</span>
        </h1>
        </div>
    );
}

export default Logo;