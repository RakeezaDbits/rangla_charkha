export default function HexGridBg() {
    return (
        <svg
            id="hex-bg"
            xmlns="http://www.w3.org/2000/svg"
            className="fixed inset-0 w-full h-full z-[1] pointer-events-none opacity-[0.055]"
            aria-hidden
        >
            <defs>
                <pattern id="hexPat" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
                    <polygon
                        points="30,2 58,17 58,37 30,50 2,37 2,17"
                        fill="none"
                        stroke="rgba(200,169,126,0.8)"
                        strokeWidth="0.5"
                    />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexPat)" />
        </svg>
    );
}
