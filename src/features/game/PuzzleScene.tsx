import { type PuzzleSceneId } from '../../data/puzzles';

interface PuzzleSceneProps {
  scene: PuzzleSceneId;
  viewBox?: string;
  className?: string;
}

const Casa = () => (
  <>
    <rect width="100" height="100" fill="#bfe3ff" />
    <circle cx="84" cy="15" r="9" fill="#fde047" />
    <circle cx="84" cy="15" r="13" fill="#fde047" opacity="0.35" />
    <rect y="72" width="100" height="28" fill="#86efac" />
    <rect x="8" y="52" width="9" height="26" fill="#a16207" rx="2" />
    <circle cx="12" cy="44" r="12" fill="#22c55e" />
    <circle cx="22" cy="49" r="9" fill="#16a34a" />
    <circle cx="6" cy="52" r="7" fill="#4ade80" />
    <rect x="38" y="50" width="34" height="26" fill="#fecaca" />
    <polygon points="33,51 55,30 77,51" fill="#f97316" />
    <rect x="52" y="60" width="8" height="16" fill="#92400e" rx="1" />
    <circle cx="58" cy="68" r="1" fill="#fde68a" />
    <rect x="41" y="57" width="8" height="8" fill="#93c5fd" rx="1" />
    <rect x="61" y="57" width="8" height="8" fill="#93c5fd" rx="1" />
    <circle cx="18" cy="80" r="3" fill="#f472b6" />
    <circle cx="30" cy="86" r="3" fill="#fbbf24" />
    <circle cx="72" cy="82" r="3" fill="#f472b6" />
    <circle cx="88" cy="76" r="2.5" fill="#fb7185" />
  </>
);

const Rio = () => (
  <>
    <rect width="100" height="100" fill="#bae6fd" />
    <circle cx="18" cy="16" r="9" fill="#fde047" />
    <polygon points="0,55 24,38 48,55" fill="#86efac" />
    <polygon points="40,55 66,34 100,55" fill="#4ade80" />
    <rect y="55" width="100" height="45" fill="#38bdf8" />
    <rect y="66" width="100" height="4" fill="#7dd3fc" opacity="0.8" />
    <rect y="80" width="100" height="4" fill="#7dd3fc" opacity="0.8" />
    <rect x="0" y="70" width="14" height="30" fill="#16a34a" rx="4" />
    <rect x="86" y="68" width="14" height="32" fill="#15803d" rx="4" />
    <ellipse cx="40" cy="74" rx="8" ry="4" fill="#f97316" />
    <polygon points="48,74 55,69 55,79" fill="#fb923c" />
    <circle cx="37" cy="73" r="1" fill="#1e293b" />
    <ellipse cx="70" cy="87" rx="7" ry="3.5" fill="#fbbf24" />
    <polygon points="63,87 57,83 57,91" fill="#fcd34d" />
    <circle cx="73" cy="86" r="1" fill="#1e293b" />
    <rect x="16" y="62" width="3" height="24" fill="#15803d" rx="1.5" />
    <rect x="22" y="58" width="3" height="28" fill="#16a34a" rx="1.5" />
    <circle cx="17" cy="61" r="2.5" fill="#f472b6" />
    <circle cx="23" cy="57" r="2.5" fill="#f472b6" />
  </>
);

const Arbol = () => (
  <>
    <rect width="100" height="100" fill="#cffafe" />
    <circle cx="82" cy="14" r="8" fill="#fde047" />
    <rect y="76" width="100" height="24" fill="#86efac" />
    <rect x="46" y="54" width="10" height="28" fill="#92400e" rx="2" />
    <circle cx="51" cy="38" r="24" fill="#22c55e" />
    <circle cx="32" cy="46" r="14" fill="#16a34a" />
    <circle cx="70" cy="45" r="15" fill="#16a34a" />
    <circle cx="51" cy="24" r="14" fill="#4ade80" />
    <ellipse cx="51" cy="47" rx="10" ry="5" fill="#78350f" />
    <ellipse cx="51" cy="46" rx="6" ry="3" fill="#b45309" />
    <circle cx="34" cy="33" r="4" fill="#f97316" />
    <circle cx="34" cy="33" r="2" fill="#fef3c7" />
    <polygon points="30,33 27,31 27,35" fill="#ea580c" />
    <circle cx="68" cy="31" r="4" fill="#fb7185" />
    <circle cx="68" cy="31" r="2" fill="#fef3c7" />
    <polygon points="72,31 75,29 75,33" fill="#e11d48" />
    <circle cx="18" cy="82" r="3" fill="#f472b6" />
    <circle cx="30" cy="88" r="3" fill="#fbbf24" />
    <circle cx="72" cy="84" r="3" fill="#a78bfa" />
    <circle cx="86" cy="89" r="2.5" fill="#f472b6" />
  </>
);

export const PuzzleScene = ({
  scene,
  viewBox = '0 0 100 100',
  className,
}: PuzzleSceneProps) => (
  <svg
    viewBox={viewBox}
    className={className}
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {scene === 'casa' && <Casa />}
    {scene === 'rio' && <Rio />}
    {scene === 'arbol' && <Arbol />}
  </svg>
);
